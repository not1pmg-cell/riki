import { saveZip } from './zip.js'
import { pathOf, decodeAsset } from './collector.js'

// Only read resources the inspected tab already loaded. There are no new page
// requests, host permissions, content scripts, uploads, or persistent storage.
const { network, inspectedWindow } = chrome.devtools
const element = (id) => document.getElementById(id)
const output = element('count'),
  start = element('start'),
  save = element('save')
const files = new Map(),
  active = new Set()
let running = false,
  version = 0,
  bytes = 0,
  failed = 0,
  refresh = 0,
  scans = 0

function paint() {
  refresh = 0
  output.textContent = files.size + ' fayl · ' + (bytes / 1048576).toFixed(1) + ' MB'
  const pending = active.size + scans
  element('state').textContent = running ? 'Yig‘ilmoqda' : 'To‘xtatilgan'
  start.textContent = running ? 'To‘xtatish' : files.size ? 'Davom etish' : 'Yig‘ishni boshlash'
  save.disabled = !files.size || pending > 0
  const info = []
  if (pending) info.push('O‘qilmoqda — ' + pending)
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
  save.disabled = true
  schedule()
  let finished = false
  const timeout = setTimeout(() => done(null), 15000)
  function done(content, encoding) {
    if (finished || session !== version) return
    finished = true
    clearTimeout(timeout)
    try {
      const data = decodeAsset(name, content, encoding, bytes, files.size)
      if (!data) return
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
function response(entry) {
  if (
    entry.request.method !== 'GET' ||
    !(entry.response.status === 304 || (entry.response.status >= 200 && entry.response.status < 300))
  )
    return
  if (entry.response.status === 206) return
  read(entry, pathOf(entry.request.url))
}
function resource(r) {
  if (['script', 'stylesheet', 'image', 'font', 'media', 'other'].includes(r.type)) read(r, pathOf(r.url))
}
function collect() {
  const session = version
  scans += 2
  inspectedWindow.getResources((items) => {
    if (session !== version) return
    for (const r of items) resource(r)
    scans--
    schedule()
  })
  network.getHAR((log) => {
    if (session !== version) return
    for (const r of log.entries) response(r)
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
  bytes = failed = scans = 0
  element('files').replaceChildren()
  paint()
}
save.onclick = () => saveZip(files, 'RIKI-assets.zip')
network.onRequestFinished.addListener((entry) => {
  if (running) response(entry)
})
inspectedWindow.onResourceAdded.addListener((r) => {
  if (running) resource(r)
})
paint()
