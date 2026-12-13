// The capture sends /crash to a standalone app. Use RIKI's live round instead.
import { rocketClient as client } from './bridge.js'
import { createRocketControls, defaultBet } from './epic-components.js'
let demo
// Keep the displayed multiplier in sync with bot.py rk_mult.
const curve = [[0, 1.0], [0.55, 1.0], [1.07, 1.01], [1.54, 1.04], [2.54, 1.2], [3.06, 1.33], [3.56, 1.44], [4.04, 1.57], [4.56, 1.74], [5.05, 1.91], [5.54, 2.06], [6.07, 2.27], [6.57, 2.5], [7.07, 2.71], [7.57, 2.97], [8.04, 3.23], [8.57, 3.49], [9.05, 3.75]]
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
    if (multiplier(now - demo.t0) >= demo.crash) {
      demo.phase = 'crash'
      demo.crashAt = now
      demo.hist = [demo.crash, ...demo.hist].slice(0, 20)
    }
  }
  return { ...demo, now }
}
export function renderRocket(React, Page, useStore) {
  const h = React.createElement
  const balance = useStore((s) => s.balance)
  const setBalance = useStore((s) => s.setBalance)
  const [round, setRound] = React.useState(null)
  const { TonIcon, PlayerAvatar } = React.useMemo(() => createRocketControls(React), [React])
  const [amount, change] = React.useState(() => defaultBet(balance).toFixed(2))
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
        if (active && version.current === seq) setRound({ ...snapshot, offset: snapshot.now - Date.now() })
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
  const stake = Number(amount.replace(',', '.'))
  const disabled =
    !round || busy || (wait ? seconds <= 0 || (!mine && !(stake >= 0.1)) : !flying || !mine || !!mine.out)
  async function submit() {
    if (disabled || lock.current) return
    lock.current = true
    version.current++
    setBusy(true)
    report('')
    try {
      if (client.online) {
        const result = await client.api(
          'live/' + action,
          action === 'bet' ? { g: 'rocket', ton: stake, auto: 0, roundId: round.id } : { roundId: round.id },
        )
        if (Number.isFinite(result.bal)) client.balance = result.bal
        setBalance(client.balance)
        const snapshot = action === 'bet' ? result : await client.api('live?g=rocket')
        setRound({ ...snapshot, offset: snapshot.now - Date.now() })
      } else {
        const current = practice(Date.now())
        if (current.id !== round.id || current.phase !== round.phase) throw new Error('Round closed')
        if (action === 'bet') {
          client.debit(stake)
          demo.bets = [{ uid: client.id, name: 'You', amt: stake, out: 0 }]
        } else if (action === 'cancel') {
          client.credit(mine.amt)
          demo.bets = []
        } else {
          mine.out = multiplier(current.now - current.t0)
          client.credit(mine.amt * mine.out)
        }
        setBalance(client.balance)
        setRound({ ...demo, offset: 0 })
      }
    } catch (e) {
      report(e.message)
    } finally {
      lock.current = false
      setBusy(false)
    }
  }
  const button = wait
    ? mine
      ? 'Cancel bet'
      : 'Place Bet'
    : mine?.out
      ? 'Cashed out · ' + (mine.amt * mine.out).toFixed(2)
      : flying && mine
        ? 'Cash out · ' + (mine.amt * mult).toFixed(2)
        : 'Next round'
  return h(
    Page,
    {},
    h(
      'div',
      { className: 'rk' },
      h(
        'header',
        {},
        h('a', { href: '#/play-hub', 'aria-label': 'Back to Play Hub' }, '‹'),
        h('strong', {}, 'Rocket'),
        h('span', {}, h(TonIcon, { size: 15 }), ' ', Number(balance || 0).toFixed(2)),
      ),
      h(
        'div',
        { className: 'rk-history' },
        round?.hist.length
          ? round.hist.map((m, i) =>
              h('span', { key: i, style: { color: m > 2 ? '#63e5a4' : '#bca2ff' } }, m.toFixed(2) + '×'),
            )
          : client.online
            ? 'Live round'
            : 'Practice',
      ),
      h(
        'div',
        { className: 'rk-stage ' + (round?.phase || '') },
        h('img', { alt: '', src: './assets/rocket-banner/rocket.png' }),
        h('small', {}, !round ? 'Connecting' : wait ? 'Starting in' : flying ? 'In flight' : 'Crashed'),
        h('b', {}, !round ? '…' : wait ? seconds.toFixed(1) + 's' : mult.toFixed(2) + '×'),
        wait && h('progress', { value: seconds, max: 5 }),
      ),
      h(
        'form',
        {
          onSubmit: (e) => {
            e.preventDefault()
            submit()
          },
        },
        h(
          'div',
          { className: 'rk-field' },
          h('span', {}, 'GRAM'),
          h('input', {
            'aria-label': 'GRAM amount',
            inputMode: 'decimal',
            value: amount,
            disabled: !!mine,
            onChange: (e) => {
              if (/^\d{0,6}([.,]\d{0,2})?$/.test(e.target.value)) change(e.target.value)
            },
          }),
          [0.1, 1, 5].map((value) =>
            h(
              'button',
              { key: value, type: 'button', disabled: !!mine, onClick: () => change(value.toFixed(2)) },
              value,
            ),
          ),
        ),
        h('button', { disabled, className: 'rk-bet' }, busy ? '…' : button),
        error && h('p', { role: 'alert' }, error),
      ),
      h(
        'header',
        {},
        h('strong', {}, 'Players · ' + (round?.bets.length || 0)),
        h('small', {}, round ? '#' + round.id : ''),
      ),
      round?.bets.map((p) =>
        h(
          'div',
          { className: 'rk-row', key: p.uid },
          h(
            'span',
            {},
            h(PlayerAvatar, {
              src: p.photo,
              name: p.name,
              imgClassName: 'rk-avatar',
              fallbackClassName: 'rk-avatar',
            }),
            ' ',
            p.name,
            p.bot ? ' · Bot' : '',
          ),
          h('b', {}, p.amt.toFixed(2)),
          h('span', {}, p.out ? p.out.toFixed(2) + '×' : '—'),
        ),
      ),
    ),
  )
}
