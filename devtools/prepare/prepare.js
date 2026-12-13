import { crc32, packZip } from '../extension/zip.js'

const $ = (id) => document.getElementById(id)
const limit = 30_000_000
const encoder = new TextEncoder()
const decoder = new TextDecoder('utf-8', { fatal: true })
const invalid = 'RIKI Sources kengaytmasi saqlagan asl ZIP faylni tanlang.'
const mb = (size) => (size / 1e6).toFixed(2) + ' MB'
const folders = new Map()
const links = []
const priority = (name) =>
  /\.(css|[cm]?js)$/i.test(name) ? 0 : /\.(json|tgs|woff2?|svg|lottie)$/i.test(name) ? 1 : 2

// Read stored entries from RIKI Sources v2 only. Keep skipped files out of memory.
async function scan(file) {
  const end = new DataView(await file.slice(-22).arrayBuffer())
  if (end.getUint32(0, true) !== 0x06054b50 || end.getUint16(20, true)) throw Error(invalid)
  const count = end.getUint16(10, true),
    base = end.getUint32(16, true)
  if (count > 30000 || file.size > 512 * 1024 ** 2 || base + end.getUint32(12, true) !== file.size - 22)
    throw Error(invalid)
  const dir = new DataView(await file.slice(base, -22).arrayBuffer())
  let pos = 0
  for (let i = 0; i < count; i++) {
    if (
      dir.getUint32(pos, true) !== 0x02014b50 ||
      dir.getUint16(pos + 10, true) ||
      dir.getUint16(pos + 8, true) & ~0x800
    )
      throw Error(invalid)
    const size = dir.getUint32(pos + 20, true),
      n = dir.getUint16(pos + 28, true)
    const offset = dir.getUint32(pos + 42, true) + 30 + n
    const crc = dir.getUint32(pos + 16, true)
    if (offset + size > base || n > 4096 || size !== dir.getUint32(pos + 24, true)) throw Error(invalid)
    const name = decoder.decode(new Uint8Array(dir.buffer, pos + 46, n))
    pos += 46 + n + dir.getUint16(pos + 30, true) + dir.getUint16(pos + 32, true)
    const [host, ...path] = name.split('/')
    if (
      !size ||
      !path.length ||
      !/^[\w.-]+$/.test(host) ||
      /(^|\.)(telegram\.(org|me)|t\.me|telegram-cdn\.org|telesco\.pe)$/i.test(host)
    )
      continue
    if (
      /[\\<>:"|?*\x00-\x1f\x7f]/.test(name) ||
      name.split('/').some((x) => !x || x.startsWith('.') || /[ .]$/.test(x))
    )
      continue
    if (
      /(^|\/)(api|auth|oauth2?|private|session|token|login|account|users?|wallet|admin|payments?)(\/|$)/i.test(
        name,
      )
    )
      continue
    if (
      !/\.(?:[cm]?[jt]sx?|css|less|s[ac]ss|svg|json|woff2?|otf|ttf|eot|wasm|png|apng|webp|jpe?g|avif|gif|ico|bmp|webm|mp4|mp3|m4a|wav|ogg|opus|flac|tgs|lottie|glb|gltf|ktx2?|bin|atlas|glsl|frag|vert)$/i.test(
        name,
      )
    )
      continue
    if (!folders.has(host)) folders.set(host, [])
    folders.get(host).push({ name, crc, data: file.slice(offset, offset + size) })
  }
  if (pos !== dir.byteLength) throw Error(invalid)
}

function clear() {
  for (const url of links.splice(0)) URL.revokeObjectURL(url)
  $('results').replaceChildren()
}

function save(files) {
  const zip = packZip(files)
  if (zip.size > limit) throw Error(invalid)
  const link = document.createElement('a')
  link.href = URL.createObjectURL(zip)
  links.push(link.href)
  link.download = 'Epic-' + String(links.length).padStart(2, '0') + '.zip'
  link.textContent = link.download + ' ni yuklab olish · ' + mb(zip.size)
  $('results').append(link)
}

async function prepare() {
  clear()
  const entries = [...document.querySelectorAll('input:checked')].flatMap((box) => folders.get(box.value))
  if (!entries.length) {
    $('summary').textContent =
      'O‘yin papkasini tanlang. Agar u yo‘q bo‘lsa, o‘yin ochiq turganda ZIPni qayta yig‘ing.'
    return
  }
  entries.sort((a, b) => priority(a.name) - priority(b.name))
  let batch = new Map(),
    total = 22,
    last = 0
  for (const [i, { name, crc, data }] of entries.entries()) {
    if (performance.now() - last > 100 || !i) {
      $('summary').textContent = 'Siqilmoqda · ' + (i + 1) + ' / ' + entries.length
      await new Promise((resolve) => setTimeout(resolve, 5))
      last = performance.now()
    }
    const raw = new Uint8Array(await data.arrayBuffer())
    if (crc32(raw) !== crc) throw Error('Arxiv shikastlangan. Asl ZIPni tanlang.')
    let bytes = raw
    if (priority(name) < 2 || raw.length > limit - 10000 || /\.(ttf|wasm|bin)$/i.test(name)) {
      const stream = data.stream().pipeThrough(new CompressionStream('deflate-raw'))
      const compressed = new Uint8Array(await new Response(stream).arrayBuffer())
      if (compressed.length < raw.length) bytes = compressed
    }
    const cost = bytes.length + 76 + 2 * encoder.encode(name).length
    if (total + cost > limit && batch.size) {
      save(batch)
      batch = new Map()
      total = 22
    }
    if (22 + cost > limit) {
      for (let start = 0, part = 1; start < raw.length; start += 29000000, part++) {
        const slice = raw.subarray(start, start + 29000000)
        save(
          new Map([
            [
              name + '.part' + String(part).padStart(3, '0'),
              { bytes: slice, crc: crc32(slice), size: slice.length, method: 0 },
            ],
          ]),
        )
      }
    } else {
      total += cost
      batch.set(name, { bytes, crc, size: raw.length, method: bytes === raw ? 0 : 8 })
    }
  }
  if (batch.size) save(batch)
  const count = (re) => entries.filter(({ name }) => re.test(name)).length
  const types = document.createElement('p')
  types.textContent =
    count(/\.[cm]?js$/i) +
    ' JS · ' +
    count(/\.css$/i) +
    ' CSS · ' +
    count(/\.png$/i) +
    ' PNG · ' +
    count(/\.webp$/i) +
    ' WebP · ' +
    count(/\.json$/i) +
    ' JSON'
  $('results').prepend(types)
  $('summary').textContent =
    entries.length +
    ' fayl tayyor. ' +
    (links.length === 1 ? 'Quyidagi ZIPni' : 'Quyidagi barcha ZIP fayllarni') +
    ' yuklab olib, chatga yuboring.'
}

async function run(reset) {
  $('choose').disabled = $('again').disabled = true
  try {
    if (reset) {
      clear()
      folders.clear()
      $('folders').replaceChildren()
      document.querySelector('details').hidden = true
      $('summary').textContent = 'Arxiv tekshirilmoqda…'
      await scan($('file').files[0])
      if (!folders.size) throw Error('O‘yin fayllari topilmadi. Epic ochiq turganda ZIPni qayta yig‘ing.')
      for (const [host, items] of folders) {
        const label = document.createElement('label'),
          box = document.createElement('input')
        box.type = 'checkbox'
        box.value = host
        box.checked =
          /(^|\.)(epicgift\.app|13\.140\.222\.50\.sslip\.io)$/i.test(host) ||
          items.some(({ name }) =>
            /\/(rocket-|index-D7PvSJkx|explosion-new\.json|rockets\/original\.json|home-pvp-|av-[a-z]+-\d+\.jpg)/i.test(
              name,
            ),
          )
        label.append(box, ' ' + host + ' · ' + items.length + ' fayl')
        $('folders').append(label)
      }
      const panel = document.querySelector('details')
      panel.hidden = false
      panel.open = !document.querySelector('input:checked')
    }
    await prepare()
  } catch (err) {
    clear()
    $('summary').textContent = err instanceof RangeError ? invalid : err.message
  } finally {
    $('file').value = ''
    $('choose').disabled = $('again').disabled = false
  }
}
$('choose').onclick = () => $('file').click()
$('file').onchange = () => {
  if ($('file').files.length) run(true)
}
$('again').onclick = () => run(false)
