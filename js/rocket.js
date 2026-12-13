// The capture sends /crash to a standalone app. Use RIKI's live round instead.
import { rocketClient as client } from './bridge.js'
import { createRocketControls, defaultBet } from './epic-components.js'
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
function practice(now) {
  if (!demo || (demo.phase === 'crash' && now >= demo.crashAt + 3800)) {
    demo = {
      phase: 'wait',
      id: (demo?.id || 0) + 1,
      startAt: now + 5000,
      t0: now + 5000,
      crash: Math.max(1, Math.floor(97 / Math.max(0.01, Math.random())) / 100),
      hist: demo?.hist || [],
      bets: [],
    }
  }
  if (now >= demo.t0 && demo.phase !== 'crash') {
    demo.phase = 'fly'
    const bet = demo.bets[0]
    if (bet?.auto && !bet.out && bet.auto <= demo.crash && multiplier(now - demo.t0) >= bet.auto) {
      bet.out = bet.auto
      client.credit(bet.amt * bet.out)
    }
    if (multiplier(now - demo.t0) >= demo.crash) {
      demo.phase = 'crash'
      demo.crashAt = now
      demo.hist = [demo.crash, ...demo.hist].slice(0, 20)
    }
  }
  return { ...demo, now }
}
export function renderRocket(
  React,
  Page,
  useStore,
  { GameBetPanel, GameGiftModal, GiftStrip, Users, History, Plus },
) {
  const h = React.createElement
  const balance = useStore((s) => s.balance)
  const setBalance = useStore((s) => s.setBalance)
  const [round, setRound] = React.useState(null)
  const { TonIcon, PlayerAvatar } = React.useMemo(() => createRocketControls(React), [React])
  const [amount, change] = React.useState(() => defaultBet(balance))
  const [showGifts, openGifts] = React.useState(false)
  const [loading, setLoading] = React.useState(false)
  const [chosen, select] = React.useState([])
  // The shared modal tracks selection by object identity, independently of countdown ticks.
  const inventory = React.useMemo(() => client.gifts, [loading, showGifts])
  const asGift = React.useCallback((item, id) => ({ ...item, id }), [])
  const confirmGift = (items) => {
    select(items)
    openGifts(false)
  }
  const [automatic, auto] = React.useState(false)
  const [target, setTarget] = React.useState('2.00')
  const [history, toggleHistory] = React.useState(false)
  const lastPaid = React.useRef(null)
  async function refreshGifts() {
    setLoading(true)
    try {
      setBalance(await client.refresh())
    } catch (e) {
      report(e.message)
    } finally {
      setLoading(false)
    }
  }
  const [now, tick] = React.useState(Date.now)
  const [error, report] = React.useState('')
  const [busy, setBusy] = React.useState(false)
  const lock = React.useRef(false)
  const version = React.useRef(0)
  React.useEffect(() => {
    let active = true,
      polling = false
    async function load() {
      if (polling || lock.current || document.hidden) return
      polling = true
      const seq = version.current
      try {
        const snapshot = client.online ? await client.api('live?g=rocket') : practice(Date.now())
        if (active && version.current === seq) {
          setRound({ ...snapshot, offset: snapshot.now - Date.now() })
          const paid = snapshot.bets.find((b) => String(b.uid) === String(client.id))?.out
          if (paid && lastPaid.current !== snapshot.id) {
            const updated = await client.refresh()
            if (active && version.current === seq) {
              lastPaid.current = snapshot.id
              setBalance(updated)
            }
          }
        }
      } catch (e) {
        if (active) report(e.message)
      } finally {
        polling = false
      }
    }
    load()
    const poll = setInterval(load, client.online ? 800 : 90)
    const timer = setInterval(() => tick(Date.now()), 70)
    return () => {
      active = false
      clearInterval(timer)
      clearInterval(poll)
    }
  }, [])
  const mine = round?.bets.find((p) => String(p.uid) === String(client.id))
  const wait = round?.phase === 'wait'
  const flying = round?.phase === 'fly'
  const t = now + (round?.offset || 0)
  const seconds = wait ? Math.max(0, (round.startAt - t) / 1000) : 0
  const mult = flying ? multiplier(t - round.t0) : round?.crash || 1
  const action = wait ? (mine ? 'cancel' : 'bet') : 'cashout'
  const giftValue = chosen.reduce((n, item) => n + item.price, 0)
  const stake = chosen.length ? giftValue : Number(amount)
  const autoAt = automatic ? Number(target.replace(',', '.')) : 0
  const invalid = !mine && (!(stake >= 0.1) || (automatic && !(autoAt >= 1.01 && autoAt <= 1000000)))
  const disabled =
    !round || busy || (wait ? seconds <= 0 || invalid || !!mine?.gift : !flying || !mine || !!mine.out)
  async function submit() {
    if (disabled || lock.current) return
    lock.current = true
    version.current++
    setBusy(true)
    report('')
    try {
      if (client.online) {
        const result =
          action === 'bet'
            ? await client.join(round.id, chosen.length ? 0 : stake, autoAt, chosen)
            : await client.api('live/' + action, { roundId: round.id })
        if (Number.isFinite(result.bal)) client.balance = result.bal
        setBalance(client.balance)
        const snapshot = action === 'bet' ? result : await client.api('live?g=rocket')
        setRound({ ...snapshot, offset: snapshot.now - Date.now() })
      } else {
        const current = practice(Date.now())
        if (current.id !== round.id || current.phase !== round.phase) throw new Error('Round closed')
        if (action === 'bet') {
          await client.join(round.id, chosen.length ? 0 : stake, autoAt, chosen)
          demo.bets = [{ uid: client.id, name: 'You', amt: stake, out: 0, auto: autoAt, gift: !!chosen.length }]
        } else if (action === 'cancel') {
          client.credit(mine.amt)
          demo.bets = []
        } else {
          if (mine.out) throw new Error('Already cashed out')
          mine.out = multiplier(current.now - current.t0)
          client.credit(mine.amt * mine.out)
        }
        setBalance(client.balance)
        setRound({ ...demo, offset: 0 })
      }
      if (action === 'bet') select([])
    } catch (e) {
      report(e.message)
    } finally {
      lock.current = false
      setBusy(false)
    }
  }
  const button = wait
    ? mine
      ? mine.gift
        ? 'Gift placed'
        : 'Cancel bet'
      : 'Place Bet'
    : mine?.out
      ? 'Cashed out · ' + (mine.amt * mine.out).toFixed(2)
      : flying && mine
        ? 'Cash out · ' + (mine.amt * mult).toFixed(2)
        : 'Next round'
  const choose = () => {
    openGifts(true)
  }
  const countdown = Math.max(1, Math.ceil(seconds))
  const row = (p) =>
    h(
      'div',
      { className: 'rk-row', key: p.uid },
      h(PlayerAvatar, { src: p.photo, name: p.name, imgClassName: 'rk-avatar', fallbackClassName: 'rk-avatar' }),
      h(
        'div',
        { className: 'rk-name' },
        h('b', {}, p.name, p.bot ? ' · Bot' : ''),
        h('small', {}, h(TonIcon, { size: 13 }), ' ', p.amt.toFixed(2)),
      ),
      h('b', {}, p.out ? p.out.toFixed(2) + '×' : '—'),
      h('span', {}, p.out ? (p.amt * p.out).toFixed(2) : p.amt.toFixed(2)),
    )
  return h(
    Page,
    { className: 'rk' },
    h(
      'header',
      {},
      h(
        'button',
        { type: 'button', onClick: () => toggleHistory(!history), 'aria-expanded': history },
        h('i', { className: round ? 'rk-dot' : '' }),
        h(History, { size: 17 }),
        'Rocket',
      ),
      h('small', {}, client.online ? '' : 'Demo'),
      h(
        'a',
        { href: '#/topup', 'aria-label': 'Top up' },
        h(TonIcon, { size: 18 }),
        Number(balance || 0).toFixed(3),
        h(Plus, { size: 19 }),
      ),
    ),
    h(
      'div',
      { className: 'rk-stage ' + (round?.phase || '') },
      wait &&
        h(
          'svg',
          { viewBox: '0 0 160 160', 'aria-hidden': true },
          h('circle', { cx: 80, cy: 80, r: 66, stroke: '#ffffff1c', strokeWidth: 6, fill: 'none' }),
          h('circle', {
            cx: 80,
            cy: 80,
            r: 66,
            stroke: '#47c7bf',
            strokeWidth: 6,
            fill: 'none',
            strokeLinecap: 'round',
            pathLength: 100,
            strokeDasharray: Math.min(100, seconds * 20) + ' 100',
          }),
        ),
      flying && h('img', { alt: '', src: './assets/rocket-banner/rocket.png' }),
      h('b', {}, !round ? '…' : wait ? countdown : mult.toFixed(2) + '×'),
      round?.phase === 'crash' && h('small', {}, 'Crashed'),
    ),
    h(
      'div',
      { className: 'rk-history' + (history ? ' expanded' : '') },
      round?.hist.length
        ? round.hist.map((m, i) =>
            h('span', { key: i, className: m >= 10 ? 'high' : m < 1.2 ? 'low' : '' }, m.toFixed(2) + '×'),
          )
        : h('span', {}, 'BET'),
    ),
    !mine &&
      h(
        'div',
        { className: 'rk-auto' },
        h(
          'label',
          {},
          h('input', { type: 'checkbox', checked: automatic, onChange: (e) => auto(e.target.checked) }),
          ' Auto cashout',
        ),
        automatic &&
          h('input', {
            type: 'text',
            inputMode: 'decimal',
            'aria-label': 'Auto cashout multiplier',
            value: target,
            onChange: (e) => {
              if (/^\d{0,7}([.,]\d{0,2})?$/.test(e.target.value)) setTarget(e.target.value)
            },
          }),
      ),
    !mine
      ? h(GameBetPanel, {
          roomy: true,
          ns: 'pvp',
          amount,
          onAmountChange: change,
          minBet: 0.1,
          maxBet: 1e6,
          onClamp: () => report('Minimum bet 0.1'),
          amountPlaceholder: 'GRAM amount',
          allowEmptyAmount: true,
          amountDisabled: !!chosen.length,
          giftsActive: showGifts,
          onOpenGifts: choose,
          canBet: !disabled,
          ctaLabel: busy ? '…' : button,
          onBet: submit,
          middleSlot: chosen.length
            ? h(GiftStrip, {
                gifts: chosen,
                valueTon: giftValue,
                editLabel: 'Gifts',
                clearLabel: 'Clear gifts',
                onEdit: choose,
                onClear: () => select([]),
              })
            : undefined,
        })
      : h('button', { type: 'button', className: 'rk-bet', disabled, onClick: submit }, busy ? '…' : button),
    error && h('p', { role: 'alert' }, error),
    h(
      'section',
      { className: 'rk-players' },
      round?.bets.length
        ? round.bets.map(row)
        : h(
            'div',
            { className: 'rk-empty' },
            h(Users, { size: 46 }),
            h('strong', {}, 'No players yet'),
            h('small', {}, 'Wait for next round'),
          ),
    ),
    h(GameGiftModal, {
      isOpen: showGifts,
      onClose: () => openGifts(false),
      gifts: inventory,
      loading,
      ns: 'pvp',
      single: true,
      initialSelection: chosen,
      getKey: (g) => g.id,
      toGift: asGift,
      onRefresh: refreshGifts,
      onConfirm: confirmGift,
      ctaSlot: ({ selected, canConfirm }) =>
        h(
          'button',
          {
            type: 'button',
            className: 'rk-bet',
            disabled: !canConfirm,
            onClick: () => confirmGift(selected),
          },
          'Use gift',
        ),
    }),
  )
}
