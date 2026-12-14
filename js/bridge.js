import { practiceRound, potRoll } from './battle-practice.js'
// Only this module talks to the RIKI bot. The UI's HTTP and event clients
// both use it, including when the Mini App is opened on GitHub Pages.
const query = new URLSearchParams(location.search)
const handle = (key, fallback) => (/^[\w]{3,32}$/.test(query.get(key) || '') ? query.get(key) : fallback)
export const rikiBot = handle('bot', 'riki_gamebot')
export const rikiGiftBot = handle('gb', 'Sewentyzz_riki')
const telegram = window.Telegram?.WebApp
const profile = telegram?.initDataUnsafe?.user || {}
const apiOrigin = (() => {
  const configured = document.querySelector('meta[name="riki-api"]')?.content
  const requested = configured || query.get('api')
  if (!requested) return ''
  const url = new URL(requested)
  if (
    (configured && url.protocol === 'https:') ||
    url.origin === location.origin ||
    (url.protocol === 'https:' && /^[\w-]+\.trycloudflare\.com$/.test(url.hostname))
  )
    return url.origin + (/^\/t\/[\w-]+$/.test(url.pathname) ? url.pathname : '')
  throw new Error('Unconfigured RIKI API host')
})()
const catalog = fetch('./boxes.json').then((r) => r.json())
const storageKey = 'riki_v5' + (rikiBot === 'riki_gamebot' ? '' : '_' + rikiBot.toLowerCase())
let wallet = { bal: 0, inv: [], tix: 0 }
let account = {}
let local = {}
if (!apiOrigin) {
  try {
    local = JSON.parse(localStorage.getItem(storageKey)) || {}
  } catch {}
  wallet = { ...wallet, ...local }
}
const save = () => {
  if (!apiOrigin) localStorage.setItem(storageKey, JSON.stringify(wallet))
}
async function api(path, body) {
  if (!apiOrigin) throw new Error('Open RIKI in Telegram to connect to the bot')
  const response = await fetch(apiOrigin + '/api/' + path, {
    method: body ? 'POST' : 'GET',
    redirect: 'error',
    headers: { 'Content-Type': 'application/json', 'X-Init-Data': telegram?.initData || '' },
    body: body && JSON.stringify(body),
  })
  const data = await response.json()
  if (!response.ok)
    throw Object.assign(new Error(data.error || 'RIKI API error'), {
      status: response.status,
      code: data.code,
    })
  return data
}
// A live round may carry an empty photo or an older "bot:" token.
export function playerPhoto(player, team = 'pvp') {
  if (player.bot || Number(player.uid) < 0) {
    if (player.photo && !/^(bot:|\.?\/?icon\.png)/.test(player.photo)) return player.photo
    if (team === 'pvp' && [-21, -22].includes(player.uid)) team = player.uid === -21 ? 'ice' : 'ember'
    if (team === 'rocket') {
      const key = ['l', 'i0', 'f0', 'i1', 'f1', 'i2', 'f2', 'r'][Math.abs(Number(player.uid) || 0) % 8]
      return './assets/pvp/home-pvp-ava-' + key + '.webp'
    }
    return './assets/avatars/bots/' + team + '.webp'
  }
  return player.photo || ''
}

function preferenceKey() {
  return 'riki_anon_' + rikiBot + '_' + (account.id || profile.id || 0)
}

function privacy() {
  const anonymousMode = account.anonymous ?? localStorage.getItem(preferenceKey()) === '1'
  return {
    anonymousMode,
    anonIdentity: anonymousMode
      ? {
          nickname: 'Anonymous',
          avatarUrl: './assets/avatars/bots/pvp.webp',
          playerId: String(account.id || profile.id || 0),
        }
      : null,
  }
}

function playerDetails() {
  if (privacy().anonymousMode)
    return { name: 'Anonymous', photo: './assets/avatars/bots/pvp.webp', anonymous: true }
  return { name: profile.first_name, photo: profile.photo_url }
}

let boot
async function user(refresh) {
  if (apiOrigin) {
    if (!boot)
      boot = api('ping')
        .then((data) => {
          account = data
          wallet = data.wallet
        })
        .catch((e) => {
          boot = null
          throw e
        })
    await boot
    if (refresh) wallet = await api('wallet')
  }
  const id = String(account.id || profile.id || 0)
  return {
    id,
    dbId: id,
    firstName: profile.first_name || account.name || 'Guest',
    lastName: profile.last_name || '',
    username: profile.username || '',
    photoUrl: profile.photo_url || account.photo || './icon.png',
    languageCode: profile.language_code || 'en',
    locale: localStorage.getItem('riki_locale') || 'en',
    isPremium: !!profile.is_premium,
    isActive: true,
    isInf: false,
    vipLevel: Math.max(0, vip().level),
    withdrawEnabled: false,
    pvpEnabled: !account.off?.includes('pvp'),
    tvtEnabled: !account.off?.includes('tvt'),
    ...privacy(),
    balance: wallet.bal,
    memo: 'dep_' + id,
    ref: id !== '0' ? 'ref_' + id : '',
    referralPercent: account.ref?.pct ?? 10,
  }
}
const games = Object.fromEntries(
  ['mines', 'dice', 'plinko', 'tvt', 'spins', 'race'].map((k) => [k, { enabled: true }]),
)
const gifts = () =>
  wallet.inv.map((it) => ({
    id: it.id,
    quickSellPrice: it.v,
    status: 'unboxed',
    name: it.nm || it.sh?.replaceAll('_', ' '),
    title: it.nm || it.sh?.replaceAll('_', ' '),
    collectionName: it.nm || it.sh?.replaceAll('_', ' '),
    slug: it.sh?.replaceAll('_', ''),
    price: it.v,
    num: it.n,
    giftType: 'portals',
    attributes: { model: it.m },
  }))
async function request(path, body, params) {
  if (path.startsWith('/task-v2/')) return tasks(path)
  if (path.startsWith('/giveaway/')) return giveaways(path, body)
  if (path.startsWith('/giftbox/') && /\/(preview|unbox(?:-free|-daily)?)$/.test(path)) {
    const box = (await catalog).find((b) => String(b.id) === path.split('/')[2])
    if (!box) throw new Error('Unknown box')
    if (path.endsWith('/preview')) return box
    return openBox(box, body)
  }
  if (path.endsWith('/sell')) return sellGift(path.split('/').at(-2))
  if (path.startsWith('/mines/verify/')) {
    const row = (await rounds('mines')).find((r) => String(r.roundId) === path.split('/').at(-1))
    if (!row) throw new Error('Round not found')
    return { ...row, serverSeedRevealed: false, gridSize: 25 }
  }
  if (path.startsWith('/mines/')) return mines(path.split('/')[2], body)
  if (path.startsWith('/spins/')) return spins(path.split('/')[2], body)

  switch (path) {
    case '/health':
      return { status: 'ok', maintenance: !!account.maint }
    case '/config':
      if (online) await user()
      for (const key of Object.keys(games)) games[key].enabled = !account.off?.includes(key)
      return { games }
    case '/user':
      return { user: await user() }
    case '/user/info':
      return { user: await user(true), giftBoxes: await catalog }
    case '/user/locale':
      localStorage.setItem('riki_locale', body.locale)
      return { user: await user() }
    case '/user/anonymous-mode':
      if (online && typeof account.anonymous === 'boolean') {
        const result = await api('profile/anonymous', { enabled: !!body.enabled })
        account.anonymous = result.anonymous
      }
      localStorage.setItem(preferenceKey(), body.enabled ? '1' : '0')
      return privacy()
    case '/user/referrals': {
      if (!online) return { referrals: [], total: 0, offset: 0, limit: 20 }
      const data = await api('referrals?page=' + (Number(params.page) || 1))
      return {
        ...data,
        referrals: data.referrals.map((item, i) => ({ ...item, id: item.id ?? data.offset + i })),
      }
    }
    case '/user/referrals-total':
      if (online) {
        const latest = await api('ping')
        account.ref = latest.ref
      }
      return {
        totalReferralEarnings: account.ref?.earn || 0,
        referralTicketsDailyCap: account.ref?.day || 0,
        referralTicketsPerInvite: account.ref?.tix || 0,
        referralTicketsToday: account.ref?.today || 0,
        referralTicketsTotal: account.ref?.total || 0,
      }
    case '/giftbox/available':
      return { giftBoxes: await catalog }
    case '/gift/user':
    case '/gift/user-crash':
      if (online) await user(true)
      return { gifts: gifts() }
    case '/contract/available-gifts':
      return { gifts: await availableGifts() }
    case '/tickets/balance':
      return { ticketBalance: wallet.tix, balance: wallet.tix }
    case '/gift/top-live-unboxed':
    case '/giftbox/daily-latest-hits':
      return getFeed()
    case '/leaderboard/exchange-info':
      return { enabled: false, pointsPerTicket: 0, ticketBalance: wallet.tix }
    case '/pvp/highlights': {
      const round = await liveRead('pvp')
      const highlight = (r) =>
        r && {
          winner: r.n,
          isBot: !!r.bot,
          participants: r.pl?.length,
          amountTon: r.tot,
          chance: r.ch / 100,
        }
      return { last: highlight(round.hist?.[0]), biggest: highlight(round.top) }
    }
    case '/pvp/hub':
      return hub()
    case '/vip/me':
      if (online) await user(true)
      return vip()
    case '/vip/playbonus/claim':
      return playBonus()
    case '/gift/deposit-prices':
      return []
    case '/gift/upgrade/targets':
      return upgradeTargets(body)
    case '/gift/upgrade':
    case '/contract/execute':
      return craft(path, body)
    case '/stars/enabled':
      return { enabled: online && (await api('deposit/info')).stars }
    case '/stars/create-invoice':
      return { invoiceUrl: (await api('stars/invoice', { stars: body.amount })).link }
    case '/ton/create-transaction':
      return tonTransfer(body)
    case '/payment/methods':
      return { cryptobotDepositEnabled: false, xrocketDepositEnabled: false }
    case '/leaderboard':
    case '/leaderboard/pvp':
      return rankings(path)
    case '/leaderboard/me':
    case '/leaderboard/pvp/me':
      return rankings(path)
    case '/tvt/config':
      return tvtConfig
  }
  if (path.endsWith('/daily-availability')) {
    const next = apiOrigin ? (await api('game/state')).dailyNext : (wallet.daily || 0) + 86400000
    return { available: next <= Date.now(), canOpen: next <= Date.now(), nextAvailableAt: next }
  }
  throw new Error('Unavailable in RIKI')
}
export const rikiTransport = (AxiosError) => async (config) => {
  const path = config.url.split('?')[0]
  const body = typeof config.data === 'string' ? JSON.parse(config.data) : config.data
  try {
    const data = await request(path, body || {}, {
      ...Object.fromEntries(new URL(config.url, location.href).searchParams),
      ...config.params,
    })
    return { data, status: 200, statusText: 'OK', config, headers: {} }
  } catch (e) {
    console.warn('RIKI request', path, e.message)
    throw new AxiosError(e.message, e.code, config, null, {
      status: e.status || 400,
      data: { error: e.message, message: e.message, code: e.code },
    })
  }
}
const listeners = new Map()
function publish(event, data) {
  for (const handler of listeners.get(event) || []) handler(data)
}
async function eventRequest(event, data) {
  if (event === 'balance:get') return { ok: true, balance: (await user(true)).balance }
  if (event === 'subscribe' || event === 'unsubscribe' || event === 'campaign:check_reward')
    return { ok: true }
  if (event.endsWith(':get_user_gifts') || event === 'race:get_gifts' || event.endsWith(':gifts'))
    return { ok: true, gifts: gifts() }
  if (event.endsWith(':sell_gift')) return { ok: true, ...(await sellGift(data.giftId)) }
  if (event === 'dice:history') return { ok: true, rolls: await rounds('dice') }
  if (event === 'plinko:history') return { ok: true, drops: await rounds('plinko') }
  if (event === 'pvp:get_history' || event === 'pvp:get_game_details') {
    const records = (await liveRead('pvp')).hist || []
    const games = records
      .filter((r) => r.pl && (!data.userId || r.uids?.includes(Number(data.userId))))
      .map((r) => {
        const record = pvpView({
          id: r.id,
          players: r.pl,
          phase: 'done',
          winner: r.wuid,
          now: r.t,
          hash: r.hash,
          seed: r.seed,
          roll: r.roll,
        })
        return { ...record, state: 'FINISHED', finishedAt: r.t, createdAt: r.t, completedAt: r.t }
      })
    if (event === 'pvp:get_game_details') {
      const game = games.find((g) => g.gameId === String(data.gameId))
      return { ok: !!game, game }
    }
    const offset = data.offset || 0
    const end = offset + (data.limit || 20)
    return { ok: true, games: games.slice(offset, end), total: games.length, hasMore: end < games.length }
  }
  if (event.endsWith(':history')) return { ok: true, games: [], rounds: [], rolls: [], drops: [], total: 0 }
  if (event === 'dice:get_state' || event === 'plinko:get_state') {
    return { ok: true, config: rikiSocket[event.split(':')[0]], balance: wallet.bal }
  }
  if (event === 'dice:roll' || event === 'plinko:drop') return play(event, data)
  if (event.startsWith('pvp:') || event.startsWith('tvt:')) return live(event, data)
  if (event.startsWith('race:')) return race(event, data)
  console.warn('RIKI event', event)
  return { ok: false, error: 'UNAVAILABLE' }
}
export const rikiSocket = {
  connected: true,
  active: true,
  connect() {
    return this
  },
  disconnect() {},
  timeout(ms) {
    return {
      emit(name, data, done) {
        const timer = setTimeout(() => {
          if (done) {
            done(new Error('Timeout'))
            done = null
          }
        }, ms)
        rikiSocket.emit(name, data, (result) => {
          clearTimeout(timer)
          done?.(null, result)
        })
      },
    }
  },
  listeners(name) {
    return [...(listeners.get(name) || [])]
  },
  on(name, fn) {
    if (!listeners.has(name)) listeners.set(name, new Set())
    listeners.get(name).add(fn)
    return this
  },
  off(name, fn) {
    if (fn) listeners.get(name)?.delete(fn)
    else listeners.delete(name)
    return this
  },
  emit(name, data, callback) {
    if (typeof data === 'function') {
      callback = data
      data = null
    }
    eventRequest(name, data).then(
      (r) => callback?.(r),
      (e) => callback?.({ ok: false, error: e.message }),
    )
    return this
  },
}

const slug = (name) =>
  String(name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
const localGifts = new Set([
  'algorithmcup',
  'artisanbrick',
  'astralshard',
  'bdaycandle',
  'berrybox',
  'bigyear',
  'blingbinky',
  'bondedring',
  'bowtie',
  'bunnymuffin',
  'candycane',
  'chillflame',
  'cloverpin',
  'cookieheart',
  'crystalball',
  'cupidcharm',
  'deskcalendar',
  'diamondring',
  'durovscap',
  'durovsglasses',
  'easteregg',
  'electricskull',
  'eternalcandle',
  'eternalrose',
  'evileye',
  'faithamulet',
  'flyingbroom',
  'freshsocks',
  'gemsignet',
  'genielamp',
  'gingercookie',
  'hangingstar',
  'happybrownie',
  'heartlocket',
  'heroichelmet',
  'hexpot',
  'holidaydrink',
  'homemadecake',
  'hypnolollipop',
  'icecream',
  'inputkey',
  'instantramen',
  'intelligencecup',
  'iongem',
  'ionicdryer',
  'jackinthebox',
  'jellybunny',
  'jesterhat',
  'jinglebells',
  'jollychimp',
  'joyfulbundle',
  'khabibspapakha',
  'kissedfrog',
  'libertyfigure',
  'lightsword',
  'lolpop',
  'lootbag',
  'lovecandle',
  'lovepotion',
  'lowrider',
  'lunarsnake',
  'lushbouquet',
  'madpumpkin',
  'magicpotion',
  'mightyarm',
  'minioscar',
  'moneypot',
  'moodpack',
  'moonpendant',
  'moussecake',
  'nailbracelet',
  'nekohelmet',
  'partysparkler',
  'perfumebottle',
  'petsnake',
  'plushpepe',
  'poolfloat',
  'preciouspeach',
  'prettyposy',
  'rarebird',
  'recordplayer',
  'restlessjar',
  'sakuraflower',
  'santahat',
  'scaredcat',
  'sharptongue',
  'signetring',
  'skullflower',
  'skystilettos',
  'sleighbell',
  'snakebox',
  'snoopcigar',
  'snoopdogg',
  'snowglobe',
  'snowmittens',
  'spicedwine',
  'springbasket',
  'spyagaric',
  'starnotepad',
  'stellarrocket',
  'surgeboard',
  'swagbag',
  'swisswatch',
  'tamagadget',
  'timelessbook',
  'tophat',
  'toybear',
  'trappedheart',
  'ufcstrike',
  'valentinebox',
  'vicecream',
  'victorymedal',
  'vintagecigar',
  'voodoodoll',
  'westsidesign',
  'whipcupcake',
  'winterwreath',
  'witchhat',
  'xmasstocking',
])
// Use the supplied Epic PNGs for static gift cards, including the balance variants.
const epicPng = new Set([
  'bondedring',
  'gemsignet',
  'grambalance0002',
  'grambalance001',
  'grambalance005',
  'grambalance01',
  'grambalance02',
  'grambalance03',
  'grambalance05',
  'grambalance10',
  'grambalance20',
  'grambalance50',
  'heartlocket',
  'hoarsehorse',
  'icecream',
  'ionicdryer',
  'jollychimp',
  'lushbouquet',
  'mightyarm',
  'nekohelmet',
  'plushpepe',
  'preciouspeach',
  'resistancedog',
  'scaredcat',
  'signetring',
  'snoopcigar',
  'spicedwine',
  'toybear',
  'vicecream',
  'westsidesign',
  'whipcupcake',
])
export function rikiImage(item) {
  const name = slug(item.collectionName || item.slug)
  const key = slug(item.slug)
  const image = epicPng.has(key) ? key : name
  if (epicPng.has(image)) return './assets/placeholders/' + image + '.png'
  if (localGifts.has(name)) return './assets/gifts/' + name + '.webp'
  if (['mythmask', 'finepen', 'luckylocket', 'miragelamp'].includes(name))
    return './assets/gifts/' + name + '.png'
  if (name.startsWith('grambalance')) return './assets/placeholders/grambalance01.png'
}
const now = () => new Date().toISOString()
const money = (n) => Math.round(n * 1e6) / 1e6
const uid = () => crypto.randomUUID()
const online = !!apiOrigin
function debit(amount) {
  if (online || !(amount > 0) || amount > wallet.bal) throw new Error('Insufficient balance')
  wallet.bal = money(wallet.bal - amount)
  save()
}
function credit(amount) {
  if (online || !Number.isFinite(amount) || amount < 0) throw new Error('Invalid reward')
  wallet.bal = money(wallet.bal + amount)
  save()
}
async function game(key, body) {
  const r = await api('game/' + key, body)
  wallet.bal = r.bal
  wallet.inv = (r.items || []).concat(wallet.inv.filter((x) => !r.used?.includes(x.id)))
  return r
}
let previews
async function getFeed() {
  if (!online && !previews)
    previews = fetch('./assets/demo-drops.json')
      .then((r) => r.json())
      .catch(() => [])
  const list = online ? (await api('feed')).list : [...(wallet.myFeed || []), ...(await previews)]
  return list.slice(0, 14).map((x) => {
    const name = x.sh ? x.n : null
    const key = name ? slug(name) : 'grambalance01'
    return {
      title: name || 'GRAM',
      slug: key,
      collectionName: name,
      price: x.v,
      source: x.game || 'box',
      boxPrice: x.cost || 0,
      timestamp: x.t,
      visual: { collectionName: name, slug: key, kind: name ? 'portals' : 'balance', model: x.m || null },
    }
  })
}
async function refreshFeed() {
  if (document.hidden) return
  try {
    publish('live:recent_drops', await getFeed())
  } catch {}
}
setTimeout(refreshFeed, 1000)
if (online) setInterval(refreshFeed, 12000)
async function openBox(box, body) {
  const boost = box.type === 'farm' ? Number(body.multiplier || 1) : 1
  const daily = box.type === 'daily'
  let prize, value
  if (online) {
    if (box.type === 'free' && !(await api('game/state')).freebox)
      await api('promo', { code: body.promoCode })
    const r = await game(daily ? 'daily' : 'box', { id: box.key, boost })
    prize = r.items?.[0]
    value = r.o.v
  } else {
    if (box.type === 'free') throw new Error('Enter a promo code in Telegram')
    if (daily) {
      if (Date.now() < (wallet.daily || 0) + 86400000) throw new Error('Come back later')
      wallet.daily = Date.now()
    } else debit(box.price * boost)
    const budget = daily ? 0.01 : money(box.price * boost)
    const options = box.collections.filter(
      (x) => x.type !== 'balance' && x.floorPriceTon > 0 && x.floorPriceTon <= budget * 3,
    )
    if (options.length && Math.random() < 0.28) {
      const c = options[Math.floor(Math.random() * options.length)]
      value = c.floorPriceTon
      prize = {
        id: uid(),
        nm: c.name,
        sh: c.name.toLowerCase().replaceAll(' ', '_'),
        v: value,
        m: c.attributes?.model,
      }
      wallet.inv.unshift(prize)
    } else {
      value = daily
        ? [0.002, 0.005, 0.01, 0.05][Math.floor(Math.random() * 4)]
        : money(budget * [0.15, 0.35, 0.6, 0.9, 1.4][Math.floor(Math.random() * 5)])
      credit(value)
    }
    if (box.type === 'farm') {
      const progress = practiceProgress()
      for (const [id, threshold] of farmGoals) {
        if (boost >= threshold) progress.counts[id] = (progress.counts[id] || 0) + 1
      }
    }
    wallet.myFeed = [
      { t: Date.now(), v: value, n: prize?.nm, sh: prize?.sh, game: 'box', cost: budget },
      ...(wallet.myFeed || []),
    ].slice(0, 20)
    save()
  }
  setTimeout(refreshFeed, 1200)
  const name = prize?.nm || value + ' GRAM Balance'
  return {
    outcome: prize ? 'gift' : 'balance',
    newBalance: wallet.bal,
    gift: {
      id: prize?.id || uid(),
      name,
      collectionName: prize?.nm || null,
      slug: prize ? slug(name) : 'grambalance01',
      price: value,
      type: prize ? 'gift' : 'balance',
      giftType: 'portals',
      unboxedAt: now(),
      attributes: { model: prize?.m || null },
      giftBoxTitle: box.title,
    },
  }
}
async function sellGift(id) {
  const item = wallet.inv.find((it) => String(it.id) === String(id))
  if (!item) throw new Error('Gift unavailable')
  const paid = money(item.v)
  if (online) wallet.bal = (await api('wallet/op', { id: uid(), game: 'sell', del: [id], delta: paid })).bal
  wallet.inv = wallet.inv.filter((it) => it !== item)
  if (!online) credit(paid)
  return { success: true, newBalance: wallet.bal, balance: wallet.bal, soldPrice: paid, amount: paid }
}
function wager(data) {
  const item = wallet.inv.find((it) => String(it.id) === String(data.giftId))
  return {
    amount: item ? 0 : Number(data.amountTon),
    items: item ? [item.id] : [],
    stake: item?.v || Number(data.amountTon),
  }
}
function demoStake(bet) {
  if (bet.items.length) {
    wallet.inv = wallet.inv.filter((it) => !bet.items.includes(it.id))
    save()
  } else debit(bet.amount)
}
async function play(event, data) {
  const dice = event === 'dice:roll'
  const bet = wager(data)
  let result, m, pay, r
  if (dice) {
    const over = data.direction === 'over'
    const chanceBp = over ? 9999 - data.targetBp : data.targetBp
    if (online) r = await game('dice', { ...bet, over, t: data.targetBp / 100 })
    else demoStake(bet)
    const rollBp = r ? Math.round(r.r * 100) : Math.floor(Math.random() * 10000)
    m = r?.m || 9800 / chanceBp
    const win = r ? r.win : over ? rollBp > data.targetBp : rollBp < data.targetBp
    pay = r?.pay ?? (win ? money(bet.stake * m) : 0)
    result = {
      ...data,
      rollId: uid(),
      rollBp,
      domainScale: 10000,
      roll: Math.floor(rollBp / 100),
      chanceBp,
      chance: chanceBp / 100,
      win,
    }
  } else {
    const { rows, multipliers } = rikiSocket.plinko.difficulties[data.difficulty]
    if (online)
      r = await game('plinko', { ...bet, d: data.difficulty === 'medium' ? 'med' : data.difficulty })
    else demoStake(bet)
    const bits = r?.bits || Array.from({ length: rows }, () => (Math.random() < 0.5 ? 1 : 0))
    const binIndex = bits.reduce((s, n) => s + n, 0)
    m = multipliers[binIndex]
    pay = r?.pay ?? money(bet.stake * m)
    result = { ...data, dropId: uid(), binIndex, rows, multipliers, bits }
  }
  if (!online) credit(pay)
  Object.assign(result, {
    configVersion: 0,
    betAmountTon: bet.stake,
    stakeTon: bet.stake,
    multiplier: m,
    payoutTon: pay,
    payoutBalanceTon: r?.cash ?? pay,
    balanceAfter: wallet.bal,
    createdAt: now(),
  })
  remember(dice ? 'dice' : 'plinko', result)
  return { ok: true, [dice ? 'roll' : 'drop']: result }
}
const tables = {}
for (let n = 1; n <= 24; n++) {
  let multiplier = 1
  tables[n] = [1]
  for (let i = 0; i < 25 - n; i++) {
    multiplier *= (25 - i) / (25 - n - i)
    tables[n].push(Math.floor(multiplier * 97) / 100)
  }
}
let mineState = wallet.mineState
function mineView(r = {}) {
  const s = mineState
  const opened = s.open.length
  const table = tables[s.n]
  return {
    roundId: s.id,
    state: r.cancelled ? 'cancelled' : r.lost ? 'lost' : r.end ? 'cashed_out' : 'active',
    balance: wallet.bal,
    openedTiles: s.open,
    gemsOpened: opened,
    betAmountTon: s.bet,
    minesCount: s.n,
    multiplierTable: table,
    currentMultiplier: table[opened],
    nextMultiplier: table[opened + 1],
    potentialPayoutTon: money(s.bet * table[opened]),
    minePositions: r.mines,
    bustedTile: r.hit,
    payoutTon: r.pay || 0,
    serverSeedHash: s.hash,
    createdAt: s.time,
  }
}
async function mines(action, b) {
  if (action === 'config')
    return {
      enabled: true,
      minMines: 1,
      maxMines: 24,
      minBetTon: 0.1,
      maxBetTon: 100,
      multiplierTables: tables,
    }
  if (action === 'gifts') return { gifts: gifts() }
  if (action === 'history') return { rows: await rounds('mines') }
  if (action === 'active') {
    if (online) {
      const s = (await api('game/state')).mines
      mineState = s ? { ...s, id: s.nonce, time: now() } : null
    }
    return { round: mineState ? mineView() : null }
  }
  if (action === 'bet') {
    if (mineState) throw new Error('Active round exists')
    const bet = wager(b)
    const n = b.minesCount
    if (online) {
      const r = await game('mines/start', { ...bet, n })
      mineState = { ...r, id: r.nonce, open: [], time: now() }
    } else {
      const originalGift = wallet.inv.find((it) => bet.items.includes(it.id))
      demoStake(bet)
      const bombs = new Set()
      while (bombs.size < n) bombs.add(Math.floor(Math.random() * 25))
      mineState = { originalGift, n, bet: bet.stake, id: uid(), open: [], bombs: [...bombs], time: now() }
      wallet.mineState = mineState
      save()
    }
    if (b.autoMode) {
      const count = Math.min(Math.max(1, Number(b.gemsTarget) || 1), 25 - n)
      for (let tile = 0; tile < count; tile++) {
        const result = await mines('open', { roundId: mineState.id, tileIndex: tile })
        if (result.state !== 'active') return result
      }
      return mines('cashout', { roundId: mineState.id })
    }
    return mineView()
  }
  if (!mineState || mineState.id !== b.roundId) throw new Error('Round not found')
  const s = mineState
  let r
  if (online) {
    r = await game('mines/' + (action === 'open' ? 'pick' : action), { i: b.tileIndex })
    s.open = r.open || s.open
  } else if (action === 'cancel') {
    if (s.open.length) throw new Error('Round already started')
    if (s.originalGift) wallet.inv.unshift(s.originalGift)
    else credit(s.bet)
    r = { cancelled: true, end: true }
  } else {
    const lost = action === 'open' && s.bombs.includes(b.tileIndex)
    if (action === 'open' && !lost && !s.open.includes(b.tileIndex)) s.open.push(b.tileIndex)
    const end = lost || action !== 'open' || s.open.length === 25 - s.n
    const pay = end && !lost ? money(s.bet * tables[s.n][s.open.length]) : 0
    r = { lost, end, hit: lost ? b.tileIndex : null, mines: end ? s.bombs : undefined, pay }
    if (pay) credit(pay)
  }
  const view = mineView(r)
  if (r.end && !r.cancelled)
    remember('mines', { ...view, finishedAt: now(), finalMultiplier: r.lost ? 0 : view.currentMultiplier })
  if (r.end || action === 'cancel') {
    mineState = null
    delete wallet.mineState
  }
  save()
  return view
}

function vip() {
  const keys = ['iron', 'bronze', 'silver', 'gold', 'platinum', 'diamond', 'obsidian']
  const turnoverTon = wallet.turnover || wallet.wag || 0
  const levels = [1000, 5000, 10000, 25000, 50000, 250000, 1000000].map((thresholdTon, level) => ({
    thresholdTon,
    level,
    key: keys[level],
    reached: thresholdTon <= turnoverTon,
    rewardType: 'nft',
  }))
  const pendingTon = Math.max(0, money(Math.floor(turnoverTon * 500) / 1e6 - (wallet.pb || 0)))
  const level = levels.filter((l) => l.reached).length - 1
  return {
    enabled: true,
    turnoverTon,
    levels,
    level,
    levelKey: keys[level],
    nextLevel: levels[level + 1],
    playBonus: { pendingTon, claimUnlocked: online && pendingTon > 0, unlockLevel: 0 },
  }
}

const spinSymbols = [
  [1.6, 3.5, 9],
  [2, 4.5, 11],
  [3, 6.5, 18],
  [4.4, 9, 26],
  [6.6, 13, 44],
  [11, 22, 88],
  [18, 44, 175],
  [35, 88, 440],
  [120, 280, 2500],
]
const spinConfig = {
  enabled: true,
  configVersion: 1,
  minBetTon: 0.05,
  maxBetTon: 500,
  anteCostMultiplier: 1.25,
  buyFeatureCostMultiplier: 100,
  bonus: { spins: 10, retriggerSpins: 0 },
  symbols: spinSymbols
    .map((p, i) => ({
      key: 't' + (i + 1),
      base: { 8: p[0], 9: p[0], 10: p[1], 11: p[1], 12: p[2] },
    }))
    .concat({ key: 'pepe', base: {} }),
}
let previousSpin = null
async function spins(action, b) {
  if (action === 'state')
    return {
      balance: wallet.bal,
      config: spinConfig,
      serverNow: now(),
      recentRounds: previousSpin ? [previousSpin] : [],
    }
  if (action === 'history') return { rounds: await rounds('spins') }
  if (action === 'ack') return { ok: true }
  if (action !== 'spin') throw new Error('No round available')
  let payoutTon = 0,
    payoutBalanceTon = 0
  const spins = []
  const bet = b.betTon
  if (b.buyFeature) {
    if (online) await game('spins', { bet, buy: true })
    else debit(100 * bet)
  }
  for (let i = 0; i < (b.buyFeature ? 10 : 1); i++) {
    let grid, pay
    if (online) {
      const r = await game('spins', { bet, dc: b.ante })
      grid = r.grid
      pay = r.pay
      payoutBalanceTon += r.cash
    } else {
      if (!b.buyFeature) debit(bet * (b.ante ? 1.25 : 1))
      grid = Array.from({ length: 25 }, () => Math.floor(Math.random() ** 1.5 * 9))
      pay =
        spinSymbols.reduce((total, rewards, j) => {
          const count = grid.filter((x) => x === j).length
          return total + (count < 8 ? 0 : bet * rewards[count < 10 ? 0 : count < 12 ? 1 : 2])
        }, 0) * (b.buyFeature ? 10 : 1)
      credit(pay)
      payoutBalanceTon += pay
    }
    payoutTon += pay
    const board = grid.map((index) => 't' + (index + 1))
    const symbol = board.find((k) => board.filter((v) => v === k).length >= 8)
    const kind = (b.buyFeature ? 'fs_' : '') + (pay ? 'win' : 'loss')
    spins.push({
      kind,
      board,
      payoutTon: pay,
      steps:
        pay && symbol
          ? [{ board, symbol, amountTon: pay, count: board.filter((v) => v === symbol).length }]
          : [],
    })
  }
  previousSpin = {
    roundId: Date.now(),
    createdAt: now(),
    configVersion: 1,
    betTon: bet,
    ante: b.ante,
    buyFeature: b.buyFeature,
    bonusTriggered: b.buyFeature,
    payoutTon,
    payoutBalanceTon,
    costTon: b.expectedCostTon,
    multiplier: payoutTon / bet,
  }
  remember('spins', previousSpin)
  return { round: previousSpin, script: { spins }, balance: wallet.bal, serverNow: now() }
}

let giftIndex
async function availableGifts() {
  if (!giftIndex) {
    const raw = online ? await api('catalog') : await fetch('./catalog.json').then((r) => r.json())
    giftIndex = raw.gifts.map(([name, sh, floorPriceTon], i) => ({
      id: i + 1,
      type: 'collection',
      name,
      collectionName: name,
      sh,
      slug: slug(name),
      floorPriceTon,
    }))
  }
  return giftIndex
}
function selectedItems(body) {
  return body.items
    .map((v) => wallet.inv.find((it) => String(it.id) === String(v.giftId ?? v.id)))
    .filter(Boolean)
}
async function upgradeTargets(body) {
  const stakeTon = selectedItems(body).reduce((n, item) => n + item.v, 0)
  return {
    stakeTon,
    gifts: (await availableGifts()).filter(
      (g) => g.floorPriceTon > stakeTon * 1.05 && g.floorPriceTon <= stakeTon * 200,
    ),
    variants: [],
  }
}
async function craft(path, body) {
  const upgrade = path === '/gift/upgrade'
  const selected = selectedItems(body)
  const items = selected.map((it) => it.id)
  if (!items.length || items.length !== body.items.length) throw new Error('Select gifts')
  const stake = selected.reduce((n, item) => n + item.v, 0)
  const pool = await availableGifts()
  let target = pool.find((g) => g.id === body.collectionId)
  let success
  if (online) {
    const r = await game(upgrade ? 'upgrade' : 'crafts', {
      items,
      to: target?.sh,
      mode: { x2: 'safe', x8: 'normal', x100: 'risky' }[body.mode],
    })
    success = r.win
  } else {
    if (!upgrade) {
      const value = stake * (0.5 + Math.random() * (Number(body.mode.slice(1)) - 0.5))
      target = pool.reduce((best, g) =>
        Math.abs(g.floorPriceTon - value) < Math.abs(best.floorPriceTon - value) ? g : best,
      )
    }
    if (!target) throw new Error('Select a target')
    success = !upgrade || Math.random() < (0.95 * stake) / target.floorPriceTon
    wallet.inv = wallet.inv.filter((it) => !items.includes(it.id))
    if (success) wallet.inv.unshift({ id: uid(), nm: target.name, sh: target.sh, v: target.floorPriceTon })
    save()
  }
  const reward = success ? gifts()[0] : null
  return { success, newGift: reward, upgradedGift: reward, itemsPriceTonSum: stake }
}

const tvtConfig = {
  enabled: true,
  commissionBps: 0,
  giftsEnabled: true,
  maxGiftsPerStake: 10,
  minStakeTon: 0.1,
  minBetTon: 0.1,
  maxBetTon: 1000,
  countdownMs: 20000,
  revealMs: 8700,
}
function pvpView(r) {
  const totalValue = r.players.reduce((total, p) => total + p.amt, 0)
  const players = r.players.map((p) => {
    const gifts = p.gifts.map((g, i) => ({
      id: g.iid || i,
      title: g.n,
      name: g.n,
      slug: slug(g.n),
      collectionName: g.n,
      price: g.p,
      giftType: 'portals',
    }))
    return {
      playerId: String(p.uid),
      username: p.name,
      photoUrl: playerPhoto(p),
      isBot: p.bot,
      bet: {
        ton: p.ton,
        tonAmount: p.ton,
        totalValue: p.amt,
        gifts,
        giftsCount: gifts.length,
        winChance: (p.amt / totalValue) * 100,
      },
    }
  })
  const ton = r.players.reduce((total, p) => total + p.ton, 0)
  const potGifts = players.flatMap((p) => p.bet.gifts)
  const winner = players.find((p) => p.playerId === String(r.winner))
  return {
    stateVersion: r.now,
    state: r.phase !== 'wait' ? 'DRAWING' : r.endAt ? 'COUNTDOWN' : 'WAITING',
    gameId: String(r.id),
    players,
    playersCount: players.length,
    minPlayers: 2,
    potValue: totalValue,
    pot: {
      totalValue,
      totalTon: ton,
      tonAmount: ton,
      gifts: potGifts,
      giftsCount: potGifts.length,
      totalGifts: potGifts.length,
    },
    countdownEndsAt: r.endAt || null,
    secondsRemaining: r.endAt ? Math.max(0, Math.ceil((r.endAt - r.now) / 1000)) : undefined,
    animationTimeLeft: r.spinAt ? Math.max(0, r.spinAt + 19100 - r.now) : 0,
    provablyFair: {
      serverSeedHash: r.hash,
      serverSeed: r.seed,
      clientSeeds: r.players.map((p) => p.cs || ''),
      nonce: r.id,
      result: r.roll,
      calculationFormula: 'SHA-256(serverSeed + ":" + clientSeeds.join(",")), first 52 bits × 100 / 2^52',
    },
    winner: winner && {
      ...winner,
      winChance: winner.bet.winChance,
      actualPrize: { ton, gifts: potGifts, totalValue },
    },
  }
}
function teamGifts(items = []) {
  return items.map((g, i) => ({
    id: g.iid || i,
    key: g.sh || slug(g.n),
    title: g.n,
    name: g.n,
    collectionName: g.n,
    slug: slug(g.n),
    price: g.p,
    priceTon: g.p,
    giftType: 'portals',
    attributes: { model: g.m },
  }))
}
function tvtView(r) {
  const players = [],
    pools = { ice: 0, ember: 0 }
  for (const [name, team] of [
    ['ice', 'ice'],
    ['fire', 'ember'],
  ]) {
    for (const p of r[name]) {
      pools[team] += p.amt
      players.push({
        team,
        playerId: String(p.uid),
        username: p.name,
        photoUrl: playerPhoto(p, team),
        isBot: p.bot,
        stakeTon: p.amt,
        tonAmount: p.ton,
        giftsCount: p.gifts.length,
        gifts: teamGifts(p.gifts),
      })
    }
  }
  const round = {
    roundId: String(r.id),
    provablyFair: { serverSeedHash: r.hash || '', serverSeed: r.seed, rollHex: r.rollHex },
    stateVersion: r.now,
    state: r.phase === 'wait' ? 'open' : r.phase === 'play' ? 'locked' : 'settled',
    players,
    pools,
    poolsNano: { ice: String(Math.round(pools.ice * 1e9)), ember: String(Math.round(pools.ember * 1e9)) },
    playersCountByTeam: { ice: r.ice.length, ember: r.fire.length },
    poolGifts: { ice: r.ice.flatMap((p) => p.gifts).length, ember: r.fire.flatMap((p) => p.gifts).length },
    poolTopGifts: {
      ice: teamGifts(r.ice.flatMap((p) => p.gifts)).slice(0, 3),
      ember: teamGifts(r.fire.flatMap((p) => p.gifts)).slice(0, 3),
    },
    opposedAt: r.endAt ? r.endAt - (online ? 20000 : 12000) : null,
    lockAt: r.endAt || null,
    lockedAt: r.playAt || null,
    settledAt: r.doneAt || null,
    nextRoundAt: r.doneAt ? r.doneAt + 9000 : null,
    winnerTeam: r.win === 'fire' ? 'ember' : r.win,
    playersCount: players.length,
  }
  const result = r.phase === 'done' && r.hist?.find((h) => h.id === r.id)
  if (result) fillTeamResult(round, result)
  return round
}
function fillTeamResult(round, record, selected) {
  const payouts = round.players.map((p) => {
    const item = record.pl.find((x) => String(x.uid) === p.playerId)
    const won = p.team === round.winnerTeam
    const giftsWon = teamGifts(item.received)
    const amount = item.tonPayout || 0
    const payoutTon = won
      ? money(amount + [...p.gifts, ...giftsWon].reduce((v, gift) => v + gift.price, 0))
      : 0
    return {
      ...p,
      won,
      stakeTonAmount: p.tonAmount,
      stakeGifts: p.gifts,
      stakeGiftsCount: p.giftsCount,
      sharePct: (p.stakeTon * 100) / (round.pools[p.team] || 1),
      payoutTon,
      tonPayout: amount,
      giftsWon,
      giftsWonCount: giftsWon.length,
      giftsLost: won ? [] : p.gifts,
      giftsLostCount: won ? 0 : p.giftsCount,
      changeGifts: [],
      changeGiftsCount: 0,
    }
  })
  const my = payouts.find((x) => x.playerId === String(account.id || profile.id || 0))
  round.my = my
  round.result = {
    roundId: round.roundId,
    nextRoundAt: round.nextRoundAt,
    winnerTeam: round.winnerTeam,
    pools: round.pools,
    payouts,
    my,
    player: payouts.find((x) => x.playerId === String(selected)),
    winnersCount: payouts.filter((x) => x.won).length,
    losersCount: payouts.filter((x) => !x.won).length,
  }
  return round
}
function teamRecord(record, selected) {
  const roster = (side) =>
    record.pl.filter((p) => p.team === side).map((p) => ({ ...p, gifts: p.gifts || [], ton: p.ton ?? p.amt }))
  const round = tvtView({
    ...record,
    phase: 'done',
    now: record.t,
    doneAt: record.t,
    ice: roster('ice'),
    fire: roster('fire'),
  })
  return fillTeamResult(round, record, selected)
}
function practiceBattle(key, stake) {
  return practiceRound(
    key,
    {
      id: account.id || profile.id || 0,
      details: { ...playerDetails(), name: playerDetails().name || 'You' },
      balance: () => wallet.bal,
      take(ton, items) {
        if (ton) debit(ton)
        wallet.inv = wallet.inv.filter((item) => !items.some((g) => g.iid === item.id))
        save()
      },
      pay(ton, items) {
        wallet.inv.push(...items.map(({ iid, n, p, ...item }) => ({ ...item, id: iid, nm: n, v: p })))
        credit(ton)
        publish('balance:update', { newBalance: wallet.bal })
      },
    },
    stake,
  )
}

async function liveRead(key) {
  const r = online ? await api('live?g=' + key) : await practiceBattle(key)
  // Earlier RIKI servers sent the seeds and winner without the number needed to start the carousel.
  if (key === 'pvp' && r.phase !== 'wait' && r.seed && !Number.isFinite(r.roll)) {
    r.roll = await potRoll(r.players, r.seed)
  }
  return r
}
async function hub() {
  const [solo, team] = await Promise.all([liveRead('pvp'), liveRead('tvt')])
  return {
    online: { pvp: solo.players.length, tvt: team.ice.length + team.fire.length },
    serverNow: solo.now,
    builtAt: solo.now,
    pvp: pvpView(solo),
    tvt: tvtView(team),
  }
}
const currentRounds = {}
async function live(event, data) {
  const team = event.startsWith('tvt:')
  const g = team ? 'tvt' : 'pvp'
  const stake = data?.bet || data?.additionalBet || data
  let r
  if (team && ['tvt:get_history', 'tvt:get_player', 'tvt:get_round'].includes(event)) {
    const snapshot = await liveRead(g)
    const records = (snapshot.hist || []).filter((x) => x.pl)
    if (event === 'tvt:get_history') {
      const rounds = records
        .filter(
          (x) =>
            (!data.beforeId || x.id < data.beforeId) && (!data.mine || x.uids?.includes(Number(account.id))),
        )
        .slice(0, data.limit || 20)
        .map((x) => teamRecord(x))
      return { ok: true, rounds }
    }
    const record = records.find((x) => String(x.id) === String(data.roundId))
    const round = record
      ? teamRecord(record, data.playerId)
      : String(snapshot.id) === String(data.roundId)
        ? tvtView(snapshot)
        : null
    const player = round?.players.find((x) => x.playerId === String(data.playerId))
    return { ok: !!round, round, gifts: player?.gifts || [] }
  }
  if (event.endsWith(':get_state')) r = await liveRead(g)
  else if (['tvt:stake', 'pvp:place_bet', 'pvp:increase_bet'].includes(event)) {
    const ids = (stake.gifts || []).map((x) => String(x.giftId ?? x.id))
    const items = wallet.inv.filter((it) => ids.includes(String(it.id)))
    if (items.length !== ids.length) throw new Error('Gift unavailable')
    const command = {
      ...playerDetails(),
      g,
      roundId: data.gameId ?? data.roundId ?? currentRounds[g],
      team: stake.team === 'ember' ? 'fire' : 'ice',
      ton: stake.tonAmount ?? stake.amountTon ?? 0,
      gifts: items.map((it) => ({ ...it, iid: it.id, n: it.nm, p: it.v })),
    }
    r = online ? await api('live/bet', command) : await practiceBattle(g, command)
    wallet.bal = r.bal
    wallet.inv = wallet.inv.filter((it) => !items.includes(it))
  } else return { ok: false, error: 'UNAVAILABLE' }
  currentRounds[g] = r.id
  return team
    ? { ok: true, balance: wallet.bal, config: tvtConfig, round: tvtView(r), serverNow: r.now }
    : { ok: true, balance: wallet.bal, gameId: String(r.id), game: pvpView(r) }
}
let settledRound,
  refreshing = false,
  lastLiveRound
async function pollLive() {
  if (refreshing || document.hidden || !location.hash.includes('/pvp')) return
  refreshing = true
  try {
    const path = location.hash.split('?')[0]
    const team = path.endsWith('/tvt')
    if (!team && !path.endsWith('/classic')) {
      publish('pvp:hub_state', await hub())
      return
    }
    const state = await live(team ? 'tvt:get_state' : 'pvp:get_state')
    publish(team ? 'tvt:round' : 'pvp:game_state', state)
    if (team && state.round.result && settledRound !== state.round.roundId) {
      const { round, serverNow } = state
      publish('tvt:round_settled', { ...round.result, serverNow, stateVersion: round.stateVersion + 0.5 })
      settledRound = round.roundId
    }
    const round = state.gameId || state.round?.roundId
    if (lastLiveRound && round !== lastLiveRound) {
      const fresh = await user(true)
      publish('balance:update', { newBalance: fresh.balance })
      publish('balance:refresh', {})
    }
    lastLiveRound = round
  } catch (err) {
    console.warn('Round update failed', err.message)
  } finally {
    refreshing = false
  }
}
setInterval(pollLive, online ? 900 : 450)
document.addEventListener('visibilitychange', pollLive)

const racers = ['pepe', 'dog', 'cat', 'frog', 'chimp', 'snoop']
const raceConfig = {
  minBet: 0.1,
  maxBet: 100,
  maxUserPayout: 3000,
  maxUserStake: 200,
  bettingMs: 15000,
  raceMs: 10000,
  resultMs: 5000,
  coefficients: [5.7, 5.7, 5.7, 5.7, 5.7, 5.7],
}
let raceRound = online ? null : wallet.raceRound
function raceState() {
  const t = Date.now()
  const start = Math.floor(t / 30000) * 30000
  if (raceRound && !raceRound.paid && t >= raceRound.start + 25000) {
    raceRound.paid = true
    for (const bet of raceRound.mine) {
      bet.payout = bet.racerId === raceRound.order[0] ? bet.potentialPayout : 0
      bet.settled = true
      bet.status = bet.payout ? 'WON' : 'LOST'
      credit(bet.payout)
    }
    if (raceRound.mine.length) publish('balance:update', { newBalance: wallet.bal })
  }
  if (!raceRound || raceRound.start !== start) {
    raceRound = { start, mine: [], order: [...racers] }
    for (let i = racers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[raceRound.order[i], raceRound.order[j]] = [raceRound.order[j], raceRound.order[i]]
    }
  }
  const id = String(start)
  const status = t < start + 15000 ? 'OPEN' : t < start + 25000 ? 'RACING' : 'FINISHED'
  const { mine, order } = raceRound
  const iso = (ms) => new Date(start + ms).toISOString()
  return {
    ok: true,
    serverTime: t,
    enabled: true,
    balance: wallet.bal,
    viewerId: 'guest',
    mine,
    history: [],
    audience: [],
    totals: mine.map((b) => ({ roundId: id, racerId: b.racerId, stake: b.stake, players: 1, bets: 1 })),
    targetRoundId: status === 'OPEN' ? id : null,
    current: {
      id,
      economy: { probabilities: racers.map(() => 1 / 6) },
      number: Math.floor(start / 30000),
      status,
      config: raceConfig,
      configVersion: 1,
      opensAt: iso(0),
      closesAt: iso(15000),
      finishesAt: iso(25000),
      endsAt: iso(30000),
      finishOrder: status === 'OPEN' ? null : order,
    },
  }
}
async function race(event, data = {}) {
  if (online && event === 'race:bet') {
    try {
      const result = await game('race', data)
      if (result.replayed) await user(true)
      return { ok: true, bets: result.bets, balance: wallet.bal, replayed: result.replayed }
    } catch (e) {
      return { ok: false, error: e.code || 'ROUND_CLOSED' }
    }
  }
  const roundId = data?.roundId
  const state = online
    ? await api('race' + (roundId ? '?round=' + encodeURIComponent(roundId) : ''))
    : raceState()
  if (event === 'race:verify') return { ok: true, ...state.current }
  if (event === 'race:get_history')
    return {
      ok: true,
      items: data?.mine ? state.history.filter((r) => r.mine?.length) : state.history,
      recent: state.history,
      nextCursor: null,
    }
  if (event === 'race:get_bets')
    return {
      ok: true,
      items: state.audience,
      totals: state.totals,
      summary: state.current.summary,
      nextCursor: null,
    }
  if (event === 'race:get_result')
    return {
      ok: true,
      round: state.current,
      winners: state.audience.filter((b) => b.payout > 0),
      totals: state.totals,
      nextCursor: null,
    }
  if (event === 'race:get_state') return state
  if (event === 'race:bet') {
    if (state.targetRoundId !== data.roundId) return { ok: false, error: 'ROUND_CLOSED' }
    const items = data.bets
      .filter((b) => b.gift)
      .map((b) => wallet.inv.find((g) => String(g.id) === String(b.gift.id)))
    if (items.some((it) => !it) || new Set(items).size !== items.length)
      return { ok: false, error: 'GIFT_UNAVAILABLE' }
    const bets = data.bets
      .map((b) => ({
        ...b,
        amount: b.gift ? items.find((g) => String(g.id) === String(b.gift.id)).v : b.amount,
      }))
      .map((b) => ({
        id: uid(),
        roundId: data.roundId,
        stake: b.amount,
        potentialPayout: money(b.amount * 5.7),
        racerId: b.racerId,
        status: 'ACTIVE',
        createdAt: now(),
        coefficient: 5.7,
      }))
    const total = data.bets.reduce((n, b) => n + (b.amount || 0), 0)
    if (total > 0) debit(total)
    wallet.inv = wallet.inv.filter((it) => !items.includes(it))
    raceRound.mine.push(...bets)
    wallet.raceRound = raceRound
    save()
    return { ok: true, bets, balance: wallet.bal }
  }
  return { ok: true, rounds: [], bets: [], gifts: [], winners: [] }
}
let pollingRace = false
setInterval(async () => {
  if (pollingRace || document.hidden || (!location.hash.includes('/race') && !raceRound?.mine.length)) return
  pollingRace = true
  try {
    const snapshot = await race('race:get_state')
    publish('race:round', snapshot)
    if (snapshot.mine.some((b) => b.settled)) {
      publish('race:settled', { roundId: snapshot.current.id, bets: snapshot.mine })
      if (wallet.bal !== snapshot.balance) {
        wallet.bal = snapshot.balance
        publish('balance:update', { newBalance: snapshot.balance })
      }
    }
  } catch (e) {
    console.warn('Race refresh', e.message)
  } finally {
    pollingRace = false
  }
}, 1000)
export const rocketClient = {
  async giftTiers() {
    const pool = await availableGifts()
    return pool
      .map((g) => ({ slug: g.slug, name: g.name, priceTon: g.floorPriceTon, imageUrl: rikiImage(g) }))
      .filter((g) => g.imageUrl && g.priceTon > 0)
      .sort((a, b) => a.priceTon - b.priceTon)
  },
  sellGift,
  playerDetails,
  online,
  api,
  debit,
  credit,
  get gifts() {
    return gifts()
  },
  async refresh() {
    await user(true)
    return wallet.bal
  },
  async join(roundId, ton, auto, selection) {
    const picked = selection.map((g) => wallet.inv.find((it) => String(it.id) === String(g.id)))
    if (picked.some((g) => !g)) throw new Error('Gift unavailable')
    if (online) {
      const items = picked.map((it) => ({ id: it.id, sh: it.sh, n: it.nm, p: it.v, m: it.m, ms: it.ms }))
      const result = await api('live/bet', {
        ...playerDetails(),
        g: 'rocket',
        roundId,
        ton,
        auto,
        gifts: items,
      })
      wallet.inv = wallet.inv.filter((it) => !picked.includes(it))
      return result
    }
    if (picked.length) {
      wallet.inv = wallet.inv.filter((it) => !picked.includes(it))
      save()
    } else debit(ton)
  },
  get balance() {
    return wallet.bal
  },
  set balance(value) {
    wallet.bal = value
  },
  get id() {
    return account.id || profile.id || 0
  },
}

// Mirror tasks.py for browser practice. Live progress and rewards always come from RIKI.
const farmGoals = [
  ['lf50', 50, 3, 400],
  ['lf10', 10, 5, 150],
  ['lf2', 2, 25, 100],
  ['lf100', 1, 100, 200],
]
function practiceProgress() {
  const now = Date.now() / 1000
  const end = (Math.floor((now - 57600) / 86400) + 1) * 86400 + 57600
  const day = Math.floor((now + 18000) / 86400)
  const progress = (wallet.practiceTasks ??= { claimed: {}, days: 0, limited: 0 })
  if (progress.end !== end) {
    progress.end = end
    progress.counts = {}
  }
  progress.day = day
  return progress
}
function practiceTasks(claim) {
  const p = practiceProgress()
  function row(id, n, r, need, progress, period, extra) {
    const prog = Math.min(need, progress)
    const st = p.claimed[id] === period ? 'done' : prog >= need ? 'claim' : 'go'
    return { id, n, r, need, prog, st, period, ...extra }
  }
  const lim = farmGoals.map(([id, boost, count, tickets]) =>
    row(
      id,
      'Open ' + count + ' Farm Boxes' + (boost > 1 ? ' with a x' + boost + ' boost' : ''),
      tickets,
      count,
      p.counts[id] || 0,
      p.end,
      { go: 'farm', end: p.end },
    ),
  )
  const daily = [row('open', 'Open the app', 1, 1, 1, p.day)]
  const once = [
    row('lim25', 'Complete 25 limited tasks', 100, 25, p.limited, 'once'),
    row('day100', 'Complete 100 daily tasks', 250, 100, p.days, 'once'),
  ]
  let got = 0
  if (claim) {
    const item = [...lim, ...daily, ...once].find((t) => t.id === claim)
    if (item?.st !== 'claim') throw Error('Task unavailable')
    p.claimed[item.id] = item.period
    if (lim.includes(item)) p.limited++
    if (daily.includes(item)) p.days++
    got = item.r
    wallet.tix += got
    save()
  }
  return { lim, daily, once, got, tix: wallet.tix, dep: { owed: 0, rate: 0 } }
}

async function tasks(path) {
  const [, , id, action] = path.split('/')
  if (action === 'claim') {
    const result = online
      ? await api('tasks/claim', { id: id === 'cashback' ? 'deposit' : id })
      : practiceTasks(id)
    wallet.tix = result.tix
    return {
      ok: true,
      ticketBalance: wallet.tix,
      claimed: result.got,
      balance: wallet.bal,
      pending: result.dep.owed,
    }
  }
  const lang = localStorage.getItem('riki_locale') || query.get('lang') || 'en'
  const state = online ? await api('tasks?lang=' + encodeURIComponent(lang)) : practiceTasks()
  const kind = {
    ref3: 'invite',
    open: 'daily_login',
    story: 'share_story',
    lim25: 'complete_limited',
    day100: 'complete_recurring',
    rk3: 'crash_bet',
    rkwin: 'crash_win',
    pl10: 'plinko_bet',
    mn3: 'mines_bet',
    dc5: 'dice_bet',
    sp3: 'spins_bet',
    box1: 'open_box',
    pvp1: 'pvp_bet',
    up1: 'upgrade',
    uptry: 'upgrade',
    chan: 'join_channel',
    invite: 'invite',
  }
  const limited = state.lim || []
  const farm = limited.length ? (await catalog).find((b) => b.type === 'farm') : null
  const tasks = [...limited, ...state.daily, ...state.once].map((t) => ({
    id: t.id,
    title: t.n,
    type: limited.includes(t) ? 'limited' : state.daily.includes(t) ? 'daily' : 'one_time',
    timeLimitUntil: t.end ? new Date(t.end * 1000).toISOString() : undefined,
    category:
      t.go === 'farm'
        ? 'open_box'
        : kind[t.id] || (t.act === 'vip' ? 'vip_level' : t.act === 'dep' ? 'deposit' : 'checkin'),
    rewardType: 'ticket',
    rewardAmount: t.r,
    claimed: t.st === 'done',
    claimable: t.st === 'claim',
    payload: { url: t.url, boxId: t.go === 'farm' ? farm?.id : undefined },
    progressValue: t.prog || 0,
    targetCount: t.need || 1,
    remaining: Math.max(0, (t.need || 1) - (t.prog || 0)),
  }))
  wallet.tix = state.tix
  if (action?.startsWith('verify'))
    return { ok: true, joined: tasks.find((t) => t.id === id)?.claimable || false, ticketBalance: wallet.tix }
  if (id === 'feed-status') {
    const count = tasks.filter((t) => t.claimable).length
    return { newCount: count, newTasksCount: count }
  }
  return {
    tasks,
    ticketBalance: state.tix,
    depositCashback: { pending: state.dep.owed, ticketsPerTon: state.dep.rate },
  }
}

async function giveaways(path, body) {
  const [, , id, action] = path.split('/')
  if (['enter', 'add-tickets', 'join'].includes(action)) {
    const r = await api('giveaways/' + encodeURIComponent(id) + '/join', { n: body.ticketCount || 1 })
    wallet.tix = r.tix
    return { ok: true, ticketEntries: r.my, ticketBalance: r.tix, totalTicketsPool: r.pool }
  }
  const rows = online ? (await api('giveaways')).list : []
  const present = (x) => ({
    id: x.id,
    title: x.title,
    startTime: new Date(x.createdAt || 0).toISOString(),
    endTime: new Date(x.endAt).toISOString(),
    status: x.status === 'active' ? 'active' : 'completed',
    joined: x.my > 0,
    minTicketEntry: 1,
    totalTicketsPool: x.pool,
    requirements: x.vip ? [{ type: 'vip_level', value: 1 }] : [],
    participants: x.parts,
    prizes: x.gifts.map((g, i) => ({
      id: i + 1,
      title: g.n,
      name: g.n,
      collectionName: g.n,
      slug: slug(g.n),
      price: g.p,
      imageUrl: rikiImage({ collectionName: g.n }),
    })),
  })
  if (id === 'active' || id === 'past') {
    const giveaways = rows.filter((x) => (x.status === 'active') === (id === 'active')).map(present)
    return { giveaways, total: giveaways.length, page: 1, limit: giveaways.length, hasMore: false }
  }
  const x = rows.find((x) => String(x.id) === id)
  if (!x) throw new Error('Giveaway unavailable')
  if (action === 'top-entries')
    return {
      entries: x.top.map((p, i) => ({
        rank: i + 1,
        firstName: p.name,
        photoUrl: p.photo,
        ticketEntries: p.n,
        isMe: p.me,
      })),
    }
  if (action === 'winners') return { winners: x.winners || [] }
  return {
    giveaway: present(x),
    participants: x.parts,
    joined: x.my > 0,
    myTicketEntries: x.my,
    totalTicketsPool: x.pool,
    ticketBalance: wallet.tix,
  }
}

async function rankings(path) {
  const self = path.endsWith('/me')
  if (!online) return self ? { rank: null, points: 0 } : { message: 'no_active_leaderboard' }
  const r = await api('leaderboard')
  const pvp = path.includes('/pvp')
  const prizes = (r.prizes || []).map((name) => ({
    type: 'gift',
    name,
    slug: slug(name),
    imageUrl: rikiImage({ collectionName: name }) || './assets/placeholders/nothing.png',
  }))
  const leaderboard = (pvp ? r.pvpList : r.list).map((p, i) => ({
    userId: String(p.id),
    rank: i + 1,
    firstName: p.name || 'Player',
    photoUrl: p.photo,
    points: pvp ? p.pvp : p.bal,
    prize: prizes[i] || null,
  }))
  if (self) {
    const me = leaderboard.find((x) => x.userId === String(account.id))
    if (me) return me
    return !pvp && r.me ? { rank: r.me.rank || null, points: r.me.bal } : { rank: null, points: 0 }
  }
  return { leaderboard, cycle: { id: r.week, endsAt: new Date(r.endsAt).toISOString(), prizes } }
}
async function playBonus() {
  const { pendingTon: delta } = vip().playBonus
  if (!online || !delta) throw new Error('Nothing to claim yet')
  const r = await api('wallet/op', { id: uid(), game: 'pb', why: 'pb', delta })
  wallet.bal = r.bal
  wallet.pb = money((wallet.pb || 0) + delta)
  return { balance: r.bal, claimed: delta }
}

export async function rikiStarsRate() {
  return (await api('deposit/info')).rate
}

// TON text comment. One ordinary cell, no references, no index or CRC.
// Use only the authenticated user's deposit identifier from the RIKI bot.
async function tonTransfer({ amountTon }) {
  const info = await api('deposit/info')
  if (!info.ton || !info.address || info.comment !== 'dep_' + account.id)
    throw new Error('TON deposits are disabled')
  if (!Number.isFinite(amountTon) || amountTon < info.min)
    throw new Error('Minimum deposit: ' + info.min + ' TON')
  const data = [0, 0, 0, 0, ...new TextEncoder().encode(info.comment)]
  const boc = [0xb5, 0xee, 0x9c, 0x72, 1, 1, 1, 1, 0, data.length + 2, 0, 0, data.length * 2, ...data]
  return { receiverWallet: info.address, reference: btoa(String.fromCharCode(...boc)) }
}

function remember(name, entry) {
  if (online) return
  wallet.history ??= {}
  wallet.history[name] = [entry, ...(wallet.history[name] || [])].slice(0, 40)
  save()
}
async function rounds(name) {
  if (!online) return wallet.history?.[name] || []
  const { list } = await api('game/history?game=' + name)
  return list
    .filter((r) => !r.d.buy)
    .map((r) => {
      const d = r.d,
        createdAt = new Date(r.t).toISOString()
      const result = {
        createdAt,
        finishedAt: createdAt,
        betType: 'ton',
        amountTon: r.bet,
        betAmountTon: r.bet,
        payoutTon: r.pay,
        stakeTon: r.bet,
        multiplier: r.mult,
        serverSeedHash: r.hash,
        clientSeed: r.client,
        nonce: r.nonce,
      }
      if (name === 'mines')
        return {
          ...result,
          roundId: r.id,
          minesCount: d.n,
          openedTiles: d.open,
          minePositions: d.mines,
          bustedTile: d.hit,
          gemsOpened: d.open.length - (d.hit != null ? 1 : 0),
          state: d.hit != null ? 'lost' : 'cashed_out',
          finalMultiplier: r.mult,
        }
      if (name === 'dice') {
        const targetBp = Math.round(d.t * 100),
          chanceBp = d.over ? 9999 - targetBp : targetBp
        return {
          ...result,
          rollId: r.id,
          rollBp: Math.round(d.r * 100),
          roll: Math.floor(d.r),
          domainScale: 10000,
          win: r.pay > 0,
          multiplier: 9800 / chanceBp,
          direction: d.over ? 'over' : 'under',
          targetBp,
          chanceBp,
          chance: chanceBp / 100,
        }
      }
      if (name === 'plinko') {
        const difficulty = d.d === 'med' ? 'medium' : d.d
        return {
          ...result,
          dropId: r.id,
          difficulty,
          rows: d.bits.length,
          binIndex: d.slot,
          bits: d.bits,
          multipliers: rikiSocket.plinko.difficulties[difficulty].multipliers,
        }
      }
      return {
        ...result,
        roundId: r.id,
        betTon: r.bet,
        costTon: r.bet,
        configVersion: 1,
        bonusTriggered: d.free,
      }
    })
}

// In a browser without a Telegram identity, share the bot without assigning a referral.
export function inviteURL(ref) {
  const link = new URL('https://t.me/' + rikiBot)
  if (/^ref_[1-9][0-9]*$/.test(ref)) link.searchParams.set('start', ref)
  return link.href
}

export async function copyInvite(text, fallback) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return fallback(text)
  }
}

export async function shareInvite(url, text) {
  const share = 'https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(text)
  if (telegram?.initData && telegram.openTelegramLink) {
    telegram.openTelegramLink(share)
    return true
  }
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Invite', url, text })
      return true
    } catch (err) {
      if (err.name === 'AbortError') return true
    }
  }
  const tab = window.open('about:blank', '_blank')
  if (!tab) return false
  tab.opener = null
  tab.location.replace(share)
  return true
}
