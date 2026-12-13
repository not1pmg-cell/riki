import { pathOf, decodeAsset } from './extension/collector.js'
import { saveZip } from './extension/zip.js'

const el = (id) => document.getElementById(id)
const input = el('har'),
  choose = el('choose'),
  save = el('assets'),
  summary = el('summary')
const assets = new Map()
choose.onclick = () => input.click()
save.onclick = () => saveZip(assets, 'RIKI-assets.zip')
input.onchange = async () => {
  if (!input.files.length) return
  choose.disabled = true
  save.disabled = true
  assets.clear()
  el('list').hidden = true
  el('files').replaceChildren()
  let used = 0,
    missing = 0,
    invalid = 0
  for (const file of input.files) {
    summary.textContent = 'Fayllar ajratilmoqda…'
    try {
      const entries = JSON.parse(await file.text()).log.entries
      if (!Array.isArray(entries)) throw Error()
      for (const entry of entries) {
        const { request, response } = entry || {}
        if (request?.method !== 'GET' || response?.status !== 200) continue
        const name = pathOf(request.url)
        if (!name || assets.has(name)) continue
        try {
          const { text, encoding } = response.content
          const data = decodeAsset(name, text, encoding, used, assets.size)
          if (!data) continue
          assets.set(name, data)
          used += data.length
          const row = document.createElement('li')
          row.textContent = name
          el('files').append(row)
        } catch {
          missing++
        }
      }
    } catch {
      invalid++
    }
  }
  const counts = ['.js', '.css', '.json'].map(
    (ext) => Array.from(assets.keys()).filter((f) => f.toLowerCase().endsWith(ext)).length,
  )
  const note = [
    assets.size + ' fayl · ' + (used / 1048576).toFixed(1) + ' MB',
    counts[0] + ' JS · ' + counts[1] + ' CSS · ' + counts[2] + ' Lottie',
  ]
  if (missing) note.push(missing + ' faylning mazmuni olinmadi.')
  if (invalid) note.push(invalid + ' ta HAR o‘qilmadi.')
  if (!assets.size)
    note.push('Network ochiq turganda sahifani yangilang va fayllar mazmuni bilan qayta saqlang.')
  summary.textContent = note.join('  •  ')
  el('list').hidden = !assets.size
  save.disabled = !assets.size
  choose.disabled = false
  input.value = ''
}
