import { r as React } from '../assets/vendor-react-CveKqH3L.js'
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
function practice(client, flight) {
  const now = Date.now()
  if (!demo || (demo.phase === 'crash' && now >= demo.crashAt + 3800)) {
    demo = {
      phase: 'wait',
      id: (demo?.id || 0) + 1,
      startAt: now + 5000,
      t0: now + 5000,
      crash: Math.max(1, Math.floor(97 / Math.max(0.01, Math.random())) / 100),
      hist: demo?.hist || [],
      bets: ['Astro', 'Comet', 'Nova'].map((name, i) => ({
        uid: -10 - i,
        bot: true,
        name,
        amt: [5, 2, 1][i],
        auto: [2.1, 1.6, 1.3][i],
        out: 0,
      })),
    }
  }
  const value = Math.floor(flight((now - demo.t0) / 1000) * 100) / 100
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

const empty = { phase: 'wait', bets: [], hist: [], offset: 0 }
const noop = () => {}
let shownReward
export function useRocket(client, setBalance, rikiImage, flight) {
  const [round, setRound] = React.useState(empty)
  const [connected, connect] = React.useState(false)
  const [notice, message] = React.useState('')
  const [busy, working] = React.useState(false)
  const [betResponse, respond] = React.useState(null)
  const [wonCash, showCash] = React.useState(null)
  const [wonRocketGift, showGift] = React.useState(null)
  const [revision, update] = React.useReducer((x) => x + 1, 0)
  const currentMultiplierRef = React.useRef(1),
    currentMultiplierTimeRef = React.useRef(0)
  const liveCrashAtRef = React.useRef(null),
    lastCrashPointRef = React.useRef(1)
  const confirmedCashedOutRef = React.useRef(new Set())
  const lock = React.useRef(false),
    generation = React.useRef(0),
    timer = React.useRef(null)
  const notify = React.useCallback(({ title, description }) => {
    message([title, description].filter(Boolean).join(' · '))
    clearTimeout(timer.current)
    timer.current = setTimeout(() => message(''), 3200)
  }, [])
  const report = (err) => notify({ title: err.message })
  const refresh = React.useCallback(async () => {
    try {
      if (lock.current) return
      if (client.online) await client.refresh()
      setBalance(client.balance)
      update()
    } catch (err) {
      notify({ title: err.message })
    }
  }, [client, setBalance, notify])
  const gifts = React.useMemo(
    () =>
      client.gifts.map((g) => ({
        ...g,
        priceTON: String(g.price),
        imageData: rikiImage(g),
        modelName: g.attributes?.model || g.name,
        giftName: g.name,
      })),
    [client, rikiImage, revision],
  )
  const own = (b) => String(b.uid) === String(client.id)
  const mine = round.bets.find(own)
  const snapshot = () => (client.online ? client.api('live?g=rocket') : practice(client, flight))
  function accept(s) {
    const offset = s.now - Date.now()
    currentMultiplierRef.current =
      s.phase === 'fly' ? (s.value ?? multiplier(s.now - s.t0)) : s.phase === 'crash' ? s.crash : 1
    currentMultiplierTimeRef.current = performance.now()
    liveCrashAtRef.current = s.phase === 'crash' ? s.crashAt - offset : null
    if (s.phase === 'crash') lastCrashPointRef.current = s.crash
    confirmedCashedOutRef.current = new Set(s.bets.filter((b) => b.out).map((b) => String(b.uid)))
    setRound({ ...s, offset })
    connect(true)
  }
  async function settle(s, prize = s.myPrize) {
    const bet = s.bets.find(own)
    if (!bet?.out || shownReward === s.id) return
    const before = new Set(client.gifts.map((g) => g.id))
    if (client.online) await client.refresh()
    if (shownReward === s.id) return
    shownReward = s.id
    update()
    setBalance(client.balance)
    const item = client.gifts.find((g) =>
      prize?.id
        ? g.id === prize.id
        : !before.has(g.id) && (!prize?.sh || g.slug === prize.sh.replaceAll('_', '')),
    )
    if (item || prize?.sh) {
      const name = item?.name || prize.sh.replaceAll('_', ' ')
      showGift({
        giftName: name,
        userGiftId: item?.id,
        giftPriceTon: item?.price || prize.v,
        giftImageUrl: rikiImage(item || { collectionName: name }),
        winAmountTon: bet.amt * bet.out,
      })
    } else showCash({ amountTON: String(bet.amt * bet.out), wonAtMultiplier: bet.out })
  }
  React.useEffect(() => {
    let active = true,
      polling = false
    async function poll() {
      if (document.hidden || polling || lock.current) return
      polling = true
      const version = generation.current
      try {
        const s = await snapshot()
        if (active && version === generation.current) {
          accept(s)
          await settle(s)
        }
      } catch (err) {
        if (active && version === generation.current) connect(false)
      } finally {
        polling = false
      }
    }
    poll()
    const interval = setInterval(poll, client.online ? 650 : 125)
    document.addEventListener('visibilitychange', poll)
    return () => {
      active = false
      clearInterval(interval)
      clearTimeout(timer.current)
      document.removeEventListener('visibilitychange', poll)
    }
  }, [client])
  async function run(action, options = {}) {
    if (lock.current) return
    lock.current = true
    generation.current++
    working(action)
    let success = false
    try {
      const { auto, stake, selection } = options
      if (action === 'sell') {
        await client.sellGift(wonRocketGift.userGiftId)
        showGift(null)
        setBalance(client.balance)
        update()
        return
      }
      const s = client.online ? round : practice(client, flight)
      const bet = s.bets.find(own)
      if (
        !s.id ||
        s.id !== round.id ||
        (action === 'cashout'
          ? s.phase !== 'fly'
          : s.phase !== 'wait' || s.startAt <= Date.now() + (s.offset || 0))
      )
        throw new Error('Wait for the next countdown')
      if (action === 'bet') {
        if (bet) throw new Error('Bet already placed')
        if (!Number.isFinite(stake) || stake < 0.1) throw new Error('Minimum bet 0.10')
        if (auto !== undefined && !(auto >= 1.01 && auto <= 1000000)) throw new Error('Invalid auto cash out')
      } else if (!bet || bet.out || (action === 'cancel' && bet.gift)) throw new Error('Bet unavailable')
      let result
      if (action === 'bet') {
        result = await client.join(s.id, selection.length ? 0 : stake, auto || 0, selection)
        if (!client.online)
          demo.bets.push({
            uid: client.id,
            ...client.playerDetails(),
            name: client.playerDetails().name || 'You',
            amt: stake,
            out: 0,
            auto,
            gift: !!selection.length,
          })
      } else if (client.online) {
        result = await client.api('live/' + action, { roundId: s.id })
      } else if (action === 'cancel') {
        client.credit(bet.amt)
        demo.bets = demo.bets.filter((b) => !own(b))
      } else {
        demo.bets.find(own).out = s.value
        client.credit(bet.amt * s.value)
      }
      success = true
      if (Number.isFinite(result?.bal)) client.balance = result.bal
      setBalance(client.balance)
      update()
      const next = result?.bets ? result : await snapshot()
      accept(next)
      await settle(next, result?.prize)
    } catch (err) {
      report(err)
    } finally {
      if (action === 'bet') respond({ success })
      working(false)
      lock.current = false
    }
  }
  const activePlayers = React.useMemo(
    () =>
      round.bets.map((b) => ({
        chatId: String(b.uid),
        name: b.bot ? b.name + ' · BOT' : b.name,
        photoUrl: playerPhoto(b, 'rocket'),
        betType: 'ton',
        betAmount: Math.round(b.amt * 1e9),
        cashedOut: !!b.out,
        cashOutMultiplier: b.out,
        winAmount: b.out ? b.amt * b.out : undefined,
        autoCashOut: b.auto,
        isPending: false,
        isWaiting: false,
      })),
    [round],
  )
  return {
    gameState: {
      phase: { wait: 'countdown', fly: 'flying', crash: 'crashed' }[round.phase],
      countdown: Math.max(0, ((round.startAt || 0) - (round.now || 0)) / 1000),
      liftoffAtMs: round.startAt,
      startTime: round.phase === 'wait' ? null : round.t0,
      crashPoint: round.phase === 'crash' ? round.crash : null,
      crashHistory: round.hist,
      activePlayers,
      playersTotal: activePlayers.length,
      botsCount: round.bets.filter((b) => b.bot).length,
      multiplier: currentMultiplierRef.current,
    },
    serverClockOffset: round.offset,
    connected,
    onlineCount: activePlayers.length,
    balance: client.balance,
    liveValue(start, offset, confirmed, last, now) {
      return start && now - last <= 900 ? multiplier(Date.now() + offset - start) : confirmed
    },
    notice,
    notify,
    refresh,
    gifts,
    busy,
    selling: busy === 'sell',
    sellReward: () => run('sell'),
    placeBet: (_id, _name, nano, _type, giftId, auto) => {
      const item = giftId != null ? gifts.find((g) => g.id === giftId) : null
      if (giftId != null && !item) {
        notify({ title: 'Gift unavailable' })
        respond({ success: false })
        return
      }
      run('bet', { auto, stake: item?.price ?? Number(nano) / 1e9, selection: item ? [item] : [] })
    },
    cashOut: () => run('cashout'),
    cancelBet: () => run('cancel'),
    canCancel: round.phase === 'wait' && !!mine && !mine.gift,
    clearPendingBet: noop,
    clearBlackGiftMilestones: noop,
    betResponse,
    clearBetResponse: React.useCallback(() => respond(null), []),
    wonCash,
    wonRocketGift,
    clearWonCash: React.useCallback(() => showCash(null), []),
    clearWonRocketGift: React.useCallback(() => showGift(null), []),
    currentMultiplierRef,
    currentMultiplierTimeRef,
    liveCrashAtRef,
    lastCrashPointRef,
    confirmedCashedOutRef,
  }
}
