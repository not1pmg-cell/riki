import { roundBots } from './battle-practice.js'
import { playerPhoto } from './bridge.js'
let demo
// Keep the displayed multiplier in sync with bot.py rk_mult.
const curve = [
  [0, 1.0],
  [0.55, 1.0],
  [1.07, 1.01],
  [1.54, 1.04],
  [2.54, 1.2],
  [3.06, 1.33],
  [3.56, 1.44],
  [4.04, 1.57],
  [4.56, 1.74],
  [5.05, 1.91],
  [5.54, 2.06],
  [6.07, 2.27],
  [6.57, 2.5],
  [7.07, 2.71],
  [7.57, 2.97],
  [8.04, 3.23],
  [8.57, 3.49],
  [9.05, 3.75],
]
function multiplier(elapsed) {
  const t = Math.max(0, Math.min(400, elapsed / 1000))
  const i = curve.findIndex(([time]) => time > t)
  const [t0, m0] = curve[i < 0 ? curve.length - 1 : i - 1]
  const slope = i < 0 ? 0.164 : (Math.log(curve[i][1]) - Math.log(m0)) / (curve[i][0] - t0)
  const m = Math.exp(Math.log(m0) + slope * (t - t0))
  return Math.floor(Math.min(1e9, m) * 100 + 1e-9) / 100
}

// Practice rounds do not contact the bot. Only a local player's bet can affect the practice wallet.
function practice(client) {
  const now = Date.now()
  if (!demo || (demo.phase === 'crash' && now >= demo.crashAt + 3800)) {
    demo = {
      phase: 'wait',
      id: (demo?.id || 0) + 1,
      startAt: now + 5000,
      t0: now + 5000,
      crash: Math.max(1, Math.floor(97 / Math.max(0.01, Math.random())) / 100),
      hist: demo?.hist || [],
      bets: roundBots(true).map((profile) => ({
        ...profile,
        bot: true,
        amt: Math.round((0.1 + 999.9 * Math.random() ** 4) * 100) / 100,
        auto: Math.round((1.15 + Math.random() * 3.85) * 100) / 100,
        out: 0,
      })),
    }
  }
  const value = multiplier(now - demo.t0)
  if (now >= demo.t0 && demo.phase !== 'crash') {
    demo.phase = 'fly'
    for (const bet of demo.bets) {
      if (bet.auto && !bet.out && bet.auto <= demo.crash && value >= bet.auto) {
        bet.out = bet.auto
        if (!bet.bot) client.credit(bet.amt * bet.out)
      }
    }
    if (value >= demo.crash) {
      demo.phase = 'crash'
      demo.crashAt = now
      demo.hist = [demo.crash, ...demo.hist].slice(0, 20)
    }
  }
  return { ...demo, now, value, bets: demo.bets.map((b) => ({ ...b })) }
}

let shownReward
export function createRocketSession(client, setBalance, host, toast) {
  let round, queue, staked, onReward, interval, tick, timeout, displayedBalance
  let active = false,
    busy = false,
    polling = false,
    version = 0
  const own = (bet) => String(bet.uid) === String(client.id)
  const snapshot = () => (client.online ? client.api('live?g=rocket') : practice(client))
  const details = client.playerDetails()
  const identity = { firstName: details.name || 'You', photoUrl: details.photo || './icon.png' }
  function notify(message) {
    if (!active) return
    toast.textContent = message
    clearTimeout(timeout)
    timeout = setTimeout(() => (toast.textContent = ''), 3600)
  }
  function balance() {
    if (!active || displayedBalance === client.balance) return
    displayedBalance = client.balance
    driver.publish({ balance: client.balance, loaded: true })
    setBalance(client.balance)
  }
  function current() {
    return round.phase === 'fly'
      ? multiplier(Date.now() + round.offset - round.t0)
      : round.phase === 'crash'
        ? round.crash
        : 1
  }
  function player(b) {
    const won = !!b.out
    const mine = own(b)
    const prize = won && mine ? round.myPrize : undefined
    const item = prize?.id != null ? client.gifts.find((g) => String(g.id) === String(prize.id)) : undefined
    const id = round.id + '-' + b.uid
    return {
      id,
      betId: id,
      firstName: b.bot ? 'BOT · ' + b.name : b.name || (mine ? identity.firstName : 'Player'),
      photoUrl: playerPhoto(b, 'rocket') || (mine ? identity.photoUrl : ''),
      status: won ? 'cashed_out' : round.phase === 'crash' ? 'crashed' : mine ? 'active' : 'betting',
      type: b.gift ? 'gift' : 'ton',
      betType: b.gift ? 'gift_portals' : 'ton_balance',
      betAmountTon: b.amt,
      stakedGift: mine && b.gift ? staked : undefined,
      rewardGift: item ? { ...item, priceTon: item.price } : undefined,
      isBalanceOnlyPayout: won && (!client.online || prize?.kind === 'ton'),
      cashoutMultiplier: b.out || undefined,
      autoCashoutMultiplier: b.auto || undefined,
      payoutAmountTon: won ? b.amt * b.out : undefined,
    }
  }
  function accept(data) {
    if (!active) return
    if (round?.id !== data.id) staked = undefined
    round = { ...data, offset: data.now - Date.now() }
    const mine = round.bets.find(own)
    const crashed = round.phase === 'crash'
    const history = round.hist.map((point, i) => ({
      roundId: String(round.id - i - (crashed ? 0 : 1)),
      crashPoint: Number(point),
    }))
    driver.publish({
      quality: 'good',
      round: String(round.id),
      open: round.startAt - round.offset - 5000,
      live: (round.t0 || round.startAt) - round.offset,
      point: crashed ? round.crash : undefined,
      multiplier: current(),
      history,
      players: round.bets.filter((b) => !own(b)).map(player),
      bet: mine ? player(mine) : undefined,
      phase: { wait: 'OPEN', fly: 'LIVE', crash: 'CRASH' }[round.phase],
    })
    balance()
    if (mine?.out && shownReward !== round.id) return reward(mine, round)
  }
  async function reward(b, state) {
    const key = state.id
    if (client.online) await client.refresh()
    if (!active || shownReward === key || round?.id !== key) return
    shownReward = key
    balance()
    const prize = state.myPrize
    const item = prize && client.gifts.find((g) => String(g.id) === String(prize.id))
    const amount =
      client.online && prize
        ? Math.round((prize.v + (prize.rest || 0)) * 100) / 100
        : Math.round(b.amt * b.out * 1e6) / 1e6
    onReward?.({
      hasGiftReward: !!item,
      winAmount: amount,
      payoutAmountTon: amount,
      reward: item ? { ...item, priceTon: item.price } : undefined,
    })
  }
  async function poll() {
    if (!active || busy || polling || document.hidden) return
    const token = version
    polling = true
    try {
      const data = await snapshot()
      if (!active || token !== version) return
      await accept(data)
      if (active && token === version && queue && round.id !== queue.previous) {
        if (round.id !== queue.previous + 1 || round.phase !== 'wait') {
          queue = null
          driver.publish({ queued: undefined })
          notify('Round closed')
          return
        }
        const pending = queue
        queue = null
        driver.publish({ queued: undefined })
        if (!round.bets.some(own)) await place(pending).catch(() => {})
      }
    } catch (err) {
      if (active && token === version) driver.publish({ quality: 'connecting' })
    } finally {
      polling = false
    }
  }
  async function transact(action) {
    if (!active || busy || !round) throw Error('Round not ready')
    busy = true
    version++
    try {
      const result = await action()
      if (Number.isFinite(result?.bal)) client.balance = result.bal
      balance()
      if (active) {
        // A successful write must not turn into a second order when the next read fails.
        try {
          await accept(result?.bets ? result : await snapshot())
        } catch {
          if (active) driver.publish({ quality: 'connecting' })
        }
      }
      return result
    } catch (err) {
      notify(err.message)
      throw err
    } finally {
      busy = false
    }
  }
  function place(order) {
    return transact(async () => {
      const { stake, auto, gift } = order
      if (!Number.isFinite(stake) || stake <= 0 || (!gift && stake < 0.1)) throw Error('Minimum bet 0.10')
      if (auto !== undefined && !(auto >= 1.01 && auto <= 1000000)) throw Error('Invalid auto cash out')
      if (gift && !client.gifts.some((item) => item.id === gift.id)) throw Error('Gift unavailable')
      if (!gift && stake > client.balance) throw Error('Insufficient balance')
      if (round.phase !== 'wait') {
        if (queue) throw Error('Bet already queued')
        queue = { ...order, previous: round.id }
        driver.publish({
          queued: { status: 'queued', betAmountTon: stake, autoCashoutMultiplier: auto, stakedGift: gift },
        })
        return
      }
      if (round.bets.some(own)) throw Error('Bet already placed')
      const id = round.id
      if (!client.online && (demo.id !== id || Date.now() >= demo.startAt)) throw Error('Round closed')
      const result = await client.join(id, gift ? 0 : stake, auto || 0, gift ? [gift] : [])
      staked = gift
      if (!client.online)
        demo.bets.push({
          uid: client.id,
          ...details,
          name: identity.firstName,
          amt: stake,
          out: 0,
          auto,
          gift: !!gift,
        })
      return result
    })
  }
  // API expected by the supplied Svelte stores. A queued order belongs only to this mounted page.
  const driver = {
    identity,
    overlay: (open) => host.classList.toggle('rk-open', open),
    start() {
      if (active) return
      active = true
      poll()
      client
        .giftTiers()
        .then((items) => {
          if (active)
            driver.publish({
              catalog: items.map((g, index) => ({
                ...g,
                id: index + 1,
                type: 'collection',
                price: g.priceTon,
                collectionName: g.name,
              })),
            })
        })
        .catch((err) => notify(err.message))
      interval = setInterval(poll, client.online ? 600 : 130)
      tick = setInterval(() => {
        if (round?.phase === 'fly' && !document.hidden) driver.publish({ multiplier: current() })
      }, 50)
      document.addEventListener('visibilitychange', poll)
    },
    stop() {
      active = false
      version++
      clearInterval(interval)
      clearInterval(tick)
      clearTimeout(timeout)
      document.removeEventListener('visibilitychange', poll)
    },
    subscribeToCashout(callback) {
      onReward = callback
      return () => {
        onReward = null
      }
    },
    async getUserGifts() {
      if (client.online && !busy) await client.refresh()
      balance()
      return client.gifts
    },
    async sellGift(id) {
      const res = await client.sellGift(id)
      balance()
      return res
    },
    placeTonBet(amount, enabled, auto) {
      return place({ stake: Number(amount), auto: enabled ? Number(auto) : undefined })
    },
    placeBet(id, _price, _source, enabled, auto) {
      const gift = client.gifts.find((g) => String(g.id) === String(id))
      if (!gift) {
        notify('Gift unavailable')
        return Promise.reject(Error('Gift unavailable'))
      }
      return place({ gift, stake: gift.price, auto: enabled ? Number(auto) : undefined })
    },
    async cancelBet() {
      if (queue && !busy) {
        queue = null
        driver.publish({ queued: undefined })
        return
      }
      return transact(async () => {
        const b = round.bets.find(own)
        if (round.phase !== 'wait' || !b || b.gift) throw Error('Bet unavailable')
        if (client.online) return client.api('live/cancel', { roundId: round.id })
        if (demo.id !== round.id || Date.now() >= demo.startAt) throw Error('Round closed')
        client.credit(b.amt)
        demo.bets = demo.bets.filter((b) => !own(b))
      })
    },
    cashOut(id) {
      return transact(async () => {
        const b = round.bets.find(own)
        if (!b || player(b).betId !== id || b.out || round.phase !== 'fly') throw Error('Bet unavailable')
        if (client.online) return client.api('live/cashout', { roundId: round.id })
        const latest = practice(client)
        const live = demo.bets.find(own)
        if (latest.id !== round.id || latest.phase !== 'fly' || !live || live.out) throw Error('Round closed')
        live.out = latest.value
        client.credit(live.amt * live.out)
      })
    },
  }
  return driver
}
