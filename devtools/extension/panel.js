import { saveZip } from './zip.js'
import { pathOf, decodeAsset } from './collector.js'

// Only read resources the inspected tab already loaded. There are no new page
// requests, host permissions, content scripts, uploads, or persistent storage.
const { inspectedWindow } = chrome.devtools
const element = (id) => document.getElementById(id)
const output = element('count'),
  start = element('start'),
  save = element('save')
const urls = new Map(),
  names = new Set()
const files = new Map(),
  active = new Set()
let running = false,
  version = 0,
  bytes = 0,
  skipped = 0,
  failed = 0,
  refresh = 0,
  scans = 0

function gameFile(path) {
  return /^(?:[\w-]+\.)*(?:epicgift\.app|13\.140\.222\.50\.sslip\.io)\//i.test(path)
}

function paint() {
  refresh = 0
  output.textContent = files.size + ' fayl · ' + (bytes / 1048576).toFixed(1) + ' MB'
  const gameFiles = [...files.keys()].filter(gameFile)
  const count = (re) => gameFiles.filter((x) => re.test(x)).length
  const gameBytes = gameFiles.reduce((sum, path) => sum + files.get(path).length, 0)
  element('game-summary').textContent =
    'Epic · ' +
    gameFiles.length +
    ' fayl · ' +
    (gameBytes / 1048576).toFixed(1) +
    ' MB · ' +
    count(/\.[cm]?js$/i) +
    ' JS · ' +
    count(/\.html?$/i) +
    ' HTML · ' +
    count(/\.css$/i) +
    ' CSS · ' +
    count(/\.(?:png|webp|jpe?g|svg|avif|gif)$/i) +
    ' rasm'
  const pending = active.size + scans
  element('game').disabled = !gameFiles.length || pending > 0
  element('note').textContent =
    gameBytes > 29 * 1000000
      ? 'Katta fayl uchun «ZIPni saqlash»ni bosing va arxivni ZIP tayyorlash sahifasida siqing.'
      : gameFiles.length && !count(/\.[cm]?js$/i)
        ? 'JS topilmadi. Yig‘ishni to‘xtatmay, o‘yinni qayta oching.'
        : ''
  element('state').textContent = running ? 'Yig‘ilmoqda' : 'To‘xtatilgan'
  start.textContent = running ? 'To‘xtatish' : files.size ? 'Davom etish' : 'Yig‘ishni boshlash'
  save.disabled = !files.size || pending > 0
  const info = []
  if (pending) info.push('O‘qilmoqda — ' + pending)
  if (skipped) info.push('Filtrlangan — ' + skipped)
  if (failed)
    info.push('Olinmagan fayllar — ' + failed + '. Sahifani yangilang yoki ZIPni alohida qismlarda saqlang.')
  element('info').textContent = info.join(' · ')
}
function schedule() {
  if (!refresh) refresh = setTimeout(paint, 120)
}
function read(resource, name) {
  if (!running || !name || files.has(name) || active.has(name)) return
  const session = version
  active.add(name)
  save.disabled = element('game').disabled = true
  schedule()
  let finished = false
  const timeout = setTimeout(() => done(null), 15000)
  function done(content, encoding) {
    if (finished || session !== version) return
    finished = true
    clearTimeout(timeout)
    try {
      const data = decodeAsset(name, content, encoding, bytes, files.size)
      if (!data) {
        skipped++
        return
      }
      files.set(name, data)
      bytes += data.length
      const row = document.createElement('li')
      row.textContent = name
      element('files').append(row)
    } catch {
      failed++
    } finally {
      active.delete(name)
      schedule()
    }
  }
  try {
    resource.getContent(done)
  } catch {
    done(null)
  }
}
function resource(r) {
  if (!running || !r?.url) return
  const path = pathOf(r.url, r.type)
  if (!path) {
    skipped++
    schedule()
    return
  }
  let name = urls.get(r.url)
  if (!name) {
    name = path
    let i = 1
    while (names.has(name.toLowerCase())) {
      const dot = path.lastIndexOf('.')
      const cut = dot > path.lastIndexOf('/') ? dot : path.length
      name = path.slice(0, cut) + '~' + ++i + path.slice(cut)
    }
    urls.set(r.url, name)
    names.add(name.toLowerCase())
  }
  read(r, name)
}
function collect() {
  const session = version
  scans++
  inspectedWindow.getResources((items) => {
    if (session !== version) return
    for (const r of items || []) resource(r)
    scans--
    schedule()
  })
}
start.onclick = () => {
  running = !running
  if (running) collect()
  paint()
}
element('clear').onclick = () => {
  running = false
  version++
  active.clear()
  files.clear()
  urls.clear()
  names.clear()
  skipped = 0
  bytes = failed = scans = 0
  element('files').replaceChildren()
  paint()
}
save.onclick = () => saveZip(files, 'RIKI-Sources.zip')
element('game').onclick = () => {
  const selected = new Map([...files].filter(([path]) => gameFile(path)))
  if (selected.size) saveZip(selected, 'RIKI-Epic.zip')
}
inspectedWindow.onResourceAdded.addListener((r) => {
  if (running) resource(r)
})
paint()
