// Mirror race.py and the UI's verification function, including the rejection step.
const racers = ['pepe', 'dog', 'cat', 'frog', 'chimp', 'snoop']
const config = {
  minBet: 0.1,
  maxBet: Number.MAX_SAFE_INTEGER,
  maxUserStake: Number.MAX_SAFE_INTEGER,
  maxUserPayout: Number.MAX_SAFE_INTEGER,
  bettingMs: 15000,
  raceMs: 10000,
  resultMs: 5000,
  coefficients: racers.map(() => 5.7),
}
const configText = JSON.stringify(config)
const finish = config.bettingMs + config.raceMs
const period = finish + config.resultMs
const bytes = (value) => new TextEncoder().encode(value)
const hex = (buffer) => Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, '0')).join('')
const hash = async (text) => hex(await crypto.subtle.digest('SHA-256', bytes(text)))
const money = (n) => Math.round(n * 1e6) / 1e6
const sum = (bets, field) => money(bets.reduce((n, b) => n + (b[field] || 0), 0))

async function newRound(start) {
  const seed = hex(crypto.getRandomValues(new Uint8Array(32)))
  const configHash = await hash(configText)
  const key = await crypto.subtle.importKey('raw', bytes(seed), { name: 'HMAC', hash: 'SHA-256' }, false, [
    'sign',
  ])
  const pending = racers.map((id, i) => ({ id, weight: Math.floor(1e9 / 6) + Number(i < 1e9 % 6) }))
  const order = []
  let counter = 0
  while (pending.length) {
    const total = sum(pending, 'weight')
    let draw
    do {
      const message = 'race:v1:' + start + ':' + configHash + ':' + counter++
      draw = new DataView(await crypto.subtle.sign('HMAC', key, bytes(message))).getUint32(0)
    } while (draw >= Math.floor(2 ** 32 / total) * total)
    draw %= total
    const i = pending.findIndex(({ weight }) => (draw -= weight) < 0)
    order.push(pending.splice(i, 1)[0].id)
  }
  return { start, seed, configHash, serverSeedHash: await hash(seed), order, mine: [], paid: false }
}

function describe(round, t) {
  const { start, mine, order, configHash, serverSeedHash, seed } = round
  const status = t < start + config.bettingMs ? 'OPEN' : t < start + finish ? 'RACING' : 'FINISHED'
  const iso = (ms) => new Date(start + ms).toISOString()
  return {
    id: String(start),
    number: Math.floor(start / period),
    status,
    mine: [...mine],
    config,
    configVersion: 1,
    configText,
    configHash,
    serverSeedHash,
    serverSeed: status === 'FINISHED' ? seed : null,
    finishOrder: status === 'OPEN' ? null : order,
    economy: { probabilities: racers.map(() => 1 / 6) },
    opensAt: iso(0),
    closesAt: iso(config.bettingMs),
    finishesAt: iso(finish),
    endsAt: iso(period),
    summary: {
      pot: sum(mine, 'stake'),
      players: Number(mine.length > 0),
      bets: mine.length,
      winners: Number(mine.some((b) => b.payout > 0)),
      paidOut: sum(mine, 'payout'),
    },
  }
}

function snapshot(current, wallet, t) {
  const { mine, id } = current
  const player = { playerId: '0', firstName: 'You', photoUrl: './icon.png', isBot: false }
  const totals = racers.flatMap((racerId) => {
    const group = mine.filter((b) => b.racerId === racerId)
    return group.length
      ? [{ roundId: id, racerId, stake: sum(group, 'stake'), bets: group.length, players: 1 }]
      : []
  })
  return {
    ok: true,
    serverTime: t,
    enabled: true,
    balance: wallet.bal,
    viewerId: player.playerId,
    current,
    mine,
    totals,
    history: wallet.raceHistory || [],
    audience: mine.map((b) => ({ ...b, isMine: true, firstName: 'You', player, gifts: b.gifts || [] })),
    targetRoundId: current.status === 'OPEN' ? id : null,
  }
}

function place(data, round, wallet, save) {
  const { clientCommandId, bets: lines, roundId } = data
  if (!clientCommandId || !Array.isArray(lines) || lines.length < 1 || lines.length > 10)
    return { ok: false, error: 'INVALID_BET' }
  const replay = round.mine.filter((b) => b.clientCommandId === clientCommandId)
  if (replay.length) return { ok: true, bets: replay, balance: wallet.bal, replayed: true }
  if (roundId !== String(round.start) || Date.now() >= round.start + config.bettingMs)
    return { ok: false, error: 'ROUND_CLOSED' }
  if (data.configVersion !== 1) return { ok: false, error: 'CONFIG_CHANGED' }
  const items = new Set()
  const bets = []
  let debit = 0
  for (const line of lines) {
    const index = racers.indexOf(line?.racerId)
    if (index === -1) return { ok: false, error: 'INVALID_RACER' }
    let amount = Number(line.amount || 0)
    if (line.gift) {
      const item = wallet.inv.find((it) => String(it.id) === String(line.gift.id))
      if (!item || items.has(item) || amount !== 0) return { ok: false, error: 'GIFT_UNAVAILABLE' }
      if (Number(line.gift.expectedPrice) !== item.v) return { ok: false, error: 'PRICE_CHANGED' }
      items.add(item)
      amount = item.v
    } else debit += money(amount)
    if (!Number.isFinite(amount) || amount < config.minBet) return { ok: false, error: 'INVALID_BET' }
    const coefficient = config.coefficients[index]
    bets.push({
      id: crypto.randomUUID(),
      clientCommandId,
      roundId,
      racerId: line.racerId,
      gifts: line.gift ? [line.gift] : [],
      stake: money(amount),
      coefficient,
      potentialPayout: money(amount * coefficient),
      settled: false,
      payout: 0,
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
    })
  }
  if (money(debit) > wallet.bal) return { ok: false, error: 'INSUFFICIENT_BALANCE' }
  wallet.bal = money(wallet.bal - debit)
  wallet.inv = wallet.inv.filter((it) => !items.has(it))
  round.mine.push(...bets)
  save()
  return { ok: true, bets, balance: wallet.bal }
}

// Serialize timer ticks, state requests and bets so a boundary cannot settle the same round twice.
export function createPracticeRace(wallet, save, balanceChanged) {
  let queue = Promise.resolve()
  async function update(data, isBet) {
    const t = Date.now()
    const start = Math.floor(t / period) * period
    let round = wallet.raceRound
    if (round && !round.paid && t >= round.start + finish) {
      round.paid = true
      round.mine = round.mine.map((b) => {
        const payout = b.racerId === round.order[0] ? b.potentialPayout : 0
        return { ...b, settled: true, status: payout ? 'WON' : 'LOST', payout }
      })
      const result = describe(round, t)
      wallet.bal = money(wallet.bal + result.summary.paidOut)
      wallet.raceHistory = [result, ...(wallet.raceHistory || [])].slice(0, 12)
      save()
      if (round.mine.length) balanceChanged(wallet.bal)
    }
    if (!round || round.start !== start) {
      round = wallet.raceRound = await newRound(start)
      save()
    }
    if (isBet) return place(data, round, wallet, save)
    const current =
      data.roundId && data.roundId !== String(start)
        ? wallet.raceHistory?.find((r) => r.id === data.roundId)
        : describe(round, t)
    return current ? snapshot(current, wallet, t) : { ok: false, error: 'ROUND_CLOSED' }
  }
  return (data, isBet) => {
    const task = queue.then(() => update(data, isBet))
    queue = task.catch(() => {})
    return task
  }
}
