// Local-only practice. Keep the same round payloads and seed calculations as RIKI.
const rooms = new Map()
const total = (players) => Math.round(players.reduce((sum, p) => sum + p.amt, 0) * 100) / 100
const profiles = await fetch(new URL('../bots.json', import.meta.url))
  .then((response) => response.json())
  .catch(() => Array.from({ length: 16 }, (_, i) => ({ uid: -101 - i, name: 'Player ' + (i + 1) })))

function shuffle(values) {
  const list = [...values]
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list
}
export function roundBots(rocket = false) {
  const all = shuffle(profiles)
  return rocket ? all : all.slice(0, 10 + Math.floor(Math.random() * (all.length - 9)))
}

const hash = async (text) => {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return Array.from(new Uint8Array(digest), (x) => x.toString(16).padStart(2, '0')).join('')
}
export async function potRoll(players, seed) {
  const digest = await hash(seed + ':' + players.map((p) => p.cs || '').join(','))
  return (parseInt(digest.slice(0, 13), 16) / 16 ** 13) * 100
}
function start(key, previous) {
  const seed = crypto.randomUUID()
  const round = {
    id: (previous?.id || 0) + 1,
    phase: 'wait',
    endAt: Date.now() + 12000,
    seed,
    hash: hash(seed),
    hist: previous?.hist || [],
    players: [],
    ice: [],
    fire: [],
  }
  const steps = shuffle(Array.from({ length: 41 }, (_, i) => i))
  roundBots().forEach((profile, i) => {
    const side = key === 'pvp' ? 'players' : i % 2 ? 'ice' : 'fire'
    const amt = 100000 + steps[i] * 5000
    round[side].push({ ...profile, team: side, amt, ton: amt, bot: true, gifts: [], cs: crypto.randomUUID() })
  })
  // House bots as in Epic and bot.py: "PvP" in PvP, "Ice" and "Fire" in TvT, shown with the BOT pill.
  const house = key === 'pvp'
    ? [['players', -30, 'PvP', 'pvp']]
    : [['ice', -31, 'Ice', 'ice'], ['fire', -32, 'Fire', 'ember']]
  for (const [side, uid, name, art] of house) {
    const amt = Math.round((key === 'pvp' ? 0.1 + Math.random() * 4.9 : 20 + Math.random() * 80) * 100) / 100
    round[side].push({ uid, name, photo: './assets/avatars/bots/' + art + '.webp', house: true, team: side,
      amt, ton: amt, bot: true, gifts: [], cs: crypto.randomUUID() })
  }
  rooms.set(key, round)
  return round
}

async function resolve(key, r) {
  if (key === 'pvp') {
    r.roll = await potRoll(r.players, r.seed)
    let point = (r.roll * total(r.players)) / 100
    const winner = r.players.find((p) => (point -= p.amt) < 0) || r.players.at(-1)
    r.winner = winner.uid
    r.spinAt = r.endAt
    r.phase = 'spin'
  } else {
    const ice = Math.round(total(r.ice) * 1e9),
      fire = Math.round(total(r.fire) * 1e9)
    r.rollHex = (await hash([r.seed, r.id, ice, fire].join(':'))).slice(0, 13)
    r.win = parseInt(r.rollHex, 16) / 16 ** 13 < ice / (ice + fire) ? 'ice' : 'fire'
    r.playAt = r.endAt
    r.phase = 'play'
  }
}
function settle(key, r, wallet) {
  const team = key === 'tvt'
  const pl = team ? [...r.ice, ...r.fire] : r.players
  const winner = pl.find((p) => p.uid === r.winner)
  const record = {
    id: r.id,
    hash: r.publicHash,
    seed: r.seed,
    roll: r.roll,
    rollHex: r.rollHex,
    t: r.doneAt,
    n: winner?.name,
    photo: winner?.photo,
    bot: winner?.bot,
    house: winner?.house,
    wuid: r.winner,
    win: r.win,
    pl,
    tot: total(pl),
    ch: winner ? (100 * winner.amt) / total(pl) : 0,
    uids: pl.map((p) => p.uid),
  }
  for (const p of pl) {
    if (team) {
      if (p.team === r.win) {
        const opponents = r[r.win === 'ice' ? 'fire' : 'ice']
        p.tonPayout = p.ton + (opponents.reduce((v, b) => v + b.ton, 0) * p.amt) / total(r[r.win])
        if (!p.bot) wallet.pay(p.tonPayout, p.gifts)
      }
    } else if (!p.bot && winner === p) {
      wallet.pay(
        pl.reduce((v, b) => v + b.ton, 0),
        pl.flatMap((b) => b.gifts),
      )
    }
  }
  r.hist = [record, ...r.hist].slice(0, 20)
  r.phase = 'done'
}

// Readers and stake commands share the same transition, even across fast route changes.
export async function practiceRound(key, wallet, stake) {
  let r = rooms.get(key) || start(key)
  const team = key === 'tvt'
  const now = Date.now()
  if (r.phase === 'wait' && now >= r.endAt) {
    r.drawing ||= resolve(key, r)
    await r.drawing
  }
  if ((r.phase === 'play' || r.phase === 'spin') && now >= r.endAt + (team ? 8700 : 14100)) {
    r.doneAt = r.endAt + (team ? 8700 : 14100)
    settle(key, r, wallet)
  }
  if (r.phase === 'done' && now >= r.doneAt + (team ? 9000 : 5000)) r = start(key, r)
  if (stake) {
    if (r.phase !== 'wait' || r.drawing || String(stake.roundId) !== String(r.id))
      throw new Error('ROUND_CLOSED')
    const side = team ? stake.team : 'players'
    if (team && r[side === 'ice' ? 'fire' : 'ice'].some((p) => !p.bot)) throw new Error('TEAM_LOCKED')
    let player = r[side].find((p) => !p.bot)
    const ton = Number(stake.ton)
    if (!Number.isFinite(ton) || ton < 0 || (!stake.gifts.length && ton < 0.1))
      throw new Error('INVALID_AMOUNT')
    wallet.take(ton, stake.gifts)
    if (!player) {
      player = {
        uid: wallet.id,
        ...wallet.details,
        team: side,
        cs: crypto.randomUUID(),
        ton: 0,
        gifts: [],
        amt: 0,
        bot: false,
      }
      r[side].push(player)
    }
    player.ton += ton
    player.gifts.push(...stake.gifts)
    player.amt = player.ton + player.gifts.reduce((v, it) => v + it.p, 0)
  }
  r.publicHash = await r.hash
  const { drawing, seed, hash, publicHash, ...state } = r
  return {
    ...state,
    hash: publicHash,
    seed: r.phase === 'wait' ? null : seed,
    now: Date.now(),
    bal: wallet.balance(),
  }
}
