import { saveZip } from './extension/zip.js'

const names = [
  'manifest.json',
  'devtools.html',
  'devtools.js',
  'panel.html',
  'panel.js',
  'theme.css',
  'zip.js',
  'collector.js',
]
const button = document.getElementById('save')
button.onclick = async () => {
  const status = document.getElementById('status')
  button.disabled = true
  try {
    const files = await Promise.all(
      names.map(async (name) => {
        const response = await fetch('./extension/' + name, { cache: 'no-store' })
        if (!response.ok) throw Error(name)
        return [name, new Uint8Array(await response.arrayBuffer())]
      }),
    )
    saveZip(new Map(files), 'RIKI-DevTools.zip')
    status.textContent = 'Kengaytma tayyor. Endi ZIPni ochib, quyidagi qadamlarni bajaring.'
  } catch {
    status.textContent = 'Kengaytma yuklanmadi. Sahifani yangilab, qayta urinib ko‘ring.'
  } finally {
    button.disabled = false
  }
}
