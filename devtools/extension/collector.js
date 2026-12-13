// Paths are relative to a public HTTP(S) origin. Keep queries out of the ZIP.
const excluded =
  /(^|\/)(api|auth|oauth2?|login|wallet|private|account|session|payments?|users?|me|admin|token)(\/|$)/i
const staticFile =
  /\.(?:[cm]?[jt]sx?|css|less|s[ac]ss|vue|svelte|html?|xml|svg|webmanifest|json|map|woff2?|otf|ttf|eot|wasm|png|apng|webp|jpe?g|avif|gif|ico|bmp|webm|mp4|mp3|m4a|wav|ogg|opus|flac|tgs|lottie|glb|gltf|ktx2?|bin|atlas|glsl|frag|vert|vtt|txt)$/i
const types = new Set([
  'document',
  'script',
  'stylesheet',
  'image',
  'font',
  'media',
  'manifest',
  'wasm',
  'texttrack',
])
const maxBytes = 384 * 1024 * 1024
export function pathOf(url, type) {
  try {
    const u = new URL(url)
    if (!/^https?:$/.test(u.protocol) || u.username || u.password) return
    for (const key of u.searchParams.keys()) {
      if (/access|jwt|sign|auth|key|token|secret|initdata|credential|pass|session|cookie/i.test(key)) return
    }
    const path = decodeURIComponent(u.pathname)
    if (excluded.test(path) || /[\\\x00-\x1f\x7f]/.test(path)) return
    if (
      !types.has(type) &&
      (!staticFile.test(path) || ['xhr', 'fetch', 'websocket', 'eventsource'].includes(type))
    )
      return
    const parts = path.split('/').filter(Boolean)
    if (
      parts.some(
        (s) =>
          s.startsWith('.') ||
          s.length > 190 ||
          /[ .]$/.test(s) ||
          /^(?:con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(s),
      )
    )
      return
    if (type === 'document' && !/\.html?$/i.test(path)) parts.push('index.html')
    if (!parts.length || (path.endsWith('/') && type !== 'document')) return
    const name = [u.host, ...parts].map((s) => s.replace(/[<>:"|?*]/g, '_')).join('/')
    if (name.length <= 1000) return name
  } catch {}
}

export function decodeAsset(name, content, encoding, used, count) {
  if (typeof content !== 'string' || content.length > maxBytes * 1.4 || count >= 30000) throw Error()
  let data
  if (encoding === 'base64') {
    const raw = atob(content)
    data = new Uint8Array(raw.length)
    for (let i = 0; i < raw.length; i++) data[i] = raw.charCodeAt(i)
  } else data = new TextEncoder().encode(content)
  if (used + data.length > maxBytes) throw Error()
  if (!encoding || /\.(?:[cm]?[jt]sx?|css|svg|html?|json|map|xml|webmanifest)$/i.test(name)) {
    const text = encoding ? new TextDecoder().decode(data) : content
    // The supplied JS bundle clears URL credentials with a literal, already masked value.
    // Exempt only this assignment. Other password values in the same file must still be filtered.
    const scanned = /\.[cm]?js$/i.test(name) ? text.replaceAll('.password="%filtered%"', '') : text
    if (
      /tgWebAppData=[A-Za-z0-9_%.-]{18,}|(?:access_token|refresh_token|initData|authToken|sessionId|password|csrf_token|api_key)["']?\s*[:=]\s*["'][^"']+["']|Bearer\s+[a-z0-9_.-]{16,}|<input[^>]+type=["']?(?:hidden|password)/i.test(
        scanned,
      )
    )
      return
    if (!/\.html?$/i.test(name) && /^\s*(?:<!doctype html|<html)/i.test(text)) return
  }
  return data
}
