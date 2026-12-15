import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { createPracticeRace } from '../js/race-practice.js'
import { readFile } from 'node:fs/promises'

test('practice rounds draw distinct bots and split the teams evenly', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url) => new Response(await readFile(url)))
  const { practiceRound, roundBots } = await import('../js/battle-practice.js')
  const all = roundBots(true)
  assert.equal(all.length, 16)
  assert.ok(all.every((b) => b.photo?.startsWith('./assets/')))
  assert.equal(new Set(all.map((b) => b.uid)).size, 16)
  for (const mode of ['pvp', 'tvt']) {
    const round = await practiceRound(mode, { balance: () => 0 })
    const all = mode === 'pvp' ? round.players : [...round.ice, ...round.fire]
    const house = all.filter((b) => b.house)
    assert.deepEqual(house.map((b) => b.name).sort(), mode === 'pvp' ? ['PvP'] : ['Fire', 'Ice'])
    if (mode === 'tvt') assert.deepEqual([round.ice, round.fire].map((side) => side.filter((b) => b.house).length), [1, 1])
    const players = all.filter((b) => !b.house)
    assert.ok(players.length >= 10 && players.length <= 16)
    assert.equal(new Set(players.map((b) => b.uid)).size, players.length)
    assert.equal(new Set(players.map((b) => b.amt)).size, players.length)
    assert.ok(players.every((b) => b.bot && b.uid < 0 && b.amt >= 100000))
    if (mode === 'tvt') assert.ok(Math.abs(round.ice.length - round.fire.length) <= 1)
  }
})

test('Race accepts large bets, replays commands safely, and settles once across reloads', async (t) => {
  let clock = 30001
  t.mock.method(Date, 'now', () => clock)
  const wallet = { bal: 1000000, inv: [] }
  let payoutEvents = 0
  const start = (data) =>
    createPracticeRace(
      data,
      () => {},
      () => payoutEvents++,
    )
  const race = start(wallet)
  const open = await race({}, false)
  assert.equal(open.current.serverSeed, null)
  const command = {
    clientCommandId: crypto.randomUUID(),
    configVersion: 1,
    roundId: open.targetRoundId,
    bets: ['pepe', 'dog', 'cat', 'frog', 'chimp', 'snoop'].map((racerId) => ({ racerId, amount: 100000 })),
  }
  const [placed, duplicate] = await Promise.all([race(command, true), race(command, true)])
  assert.ok(placed.ok && duplicate.replayed)
  assert.equal(wallet.bal, 400000)
  const bad = await race({ ...command, clientCommandId: crypto.randomUUID() }, true)
  assert.equal(bad.ok, false)
  assert.equal(wallet.bal, 400000)
  const state = await race({}, false)
  assert.equal(state.audience.length, 6)
  assert.equal(state.current.summary.pot, 600000)
  assert.equal(state.current.summary.players, 1)
  clock += 15000
  const running = await race({}, false)
  assert.equal(running.current.status, 'RACING')
  assert.equal(new Set(running.current.finishOrder).size, 6)
  assert.equal((await race({ ...command, clientCommandId: crypto.randomUUID() }, true)).error, 'ROUND_CLOSED')
  clock += 10000
  const resumed = start(structuredClone(wallet))
  const [result, tick] = await Promise.all([resumed({}, false), resumed({}, false)])
  assert.equal(result.current.summary.paidOut, 570000)
  assert.equal(result.balance, 970000)
  assert.equal(tick.balance, result.balance)
  assert.equal(payoutEvents, 1)
  const hash = createHash('sha256').update(result.current.serverSeed).digest('hex')
  assert.equal(hash, open.current.serverSeedHash)
  clock += 5000
  const next = await resumed({}, false)
  assert.deepEqual(next.history[0], result.current)
  assert.equal(next.current.summary.bets, 0)
  assert.equal((await resumed({ roundId: command.roundId }, false)).current.id, command.roundId)
})
