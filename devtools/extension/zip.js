// The extension saves stored entries. The local preparation page can also supply deflated bytes.
const encoder = new TextEncoder()
const table = Uint32Array.from({ length: 256 }, (_, i) => {
  for (let bit = 0; bit < 8; bit++) i = (i >>> 1) ^ (i & 1 ? 0xedb88320 : 0)
  return i
})
export function crc32(data) {
  let n = 0xffffffff
  for (const x of data) n = (n >>> 8) ^ table[(n ^ x) & 255]
  return (n ^ 0xffffffff) >>> 0
}
function pack(...fields) {
  const length = fields.reduce((sum, [bytes]) => sum + bytes, 0)
  const view = new DataView(new ArrayBuffer(length))
  let offset = 0
  for (const [bytes, value] of fields) {
    if (bytes === 4) view.setUint32(offset, value, true)
    else view.setUint16(offset, value, true)
    offset += bytes
  }
  return view.buffer
}
export function makeZip(files) {
  return packZip(
    new Map(
      Array.from(files, ([path, bytes]) => [
        path,
        { bytes, size: bytes.length, crc: crc32(bytes), method: 0 },
      ]),
    ),
  )
}

export function packZip(files) {
  const local = [],
    central = []
  let offset = 0,
    directorySize = 0
  if (files.size >= 65535) throw Error('ZIP uchun fayllar juda ko‘p')
  for (const [path, { bytes, size, crc, method }] of files) {
    const name = encoder.encode(path)
    if (name.length > 4096 || bytes.length + offset > 0xf0000000) throw Error('ZIP hajmi juda katta')
    const meta = [
      [2, 20],
      [2, 0x800],
      [2, method],
      [2, 0],
      [2, 33],
      [4, crc],
      [4, bytes.length],
      [4, size],
      [2, name.length],
      [2, 0],
    ]
    local.push(pack([4, 0x04034b50], ...meta), name, bytes)
    central.push(pack([4, 0x02014b50], [2, 20], ...meta, [2, 0], [2, 0], [2, 0], [4, 0], [4, offset]), name)
    offset += 30 + name.length + bytes.length
    directorySize += 46 + name.length
  }
  const end = pack(
    [4, 0x06054b50],
    [2, 0],
    [2, 0],
    [2, files.size],
    [2, files.size],
    [4, directorySize],
    [4, offset],
    [2, 0],
  )
  return new Blob([...local, ...central, end], { type: 'application/zip' })
}
export function saveZip(files, filename) {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(makeZip(files))
  link.download = filename
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(link.href), 60000)
}
