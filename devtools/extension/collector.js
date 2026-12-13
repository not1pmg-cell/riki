const kinds =
  /\.(?:[cm]?js|css|woff2?|otf|ttf|wasm|png|apng|webp|jpe?g|avif|gif|svg|ico|webm|mp4|mp3|m4a|wav|ogg|opus|flac|tgs|lottie|json)$/i
const excluded =
  /(^|\/)(api|auth|oauth|oauth2|login|wallet|private|account|session|payments?|users?|me|admin|token|telegram-web-app)(\/|$)/i
const maxBytes = 384 * 1024 * 1024
export function pathOf(url) {
  try {
    const u = new URL(url)
    if (!/^https?:$/.test(u.protocol) || u.username || u.password) return
    for (const key of u.searchParams.keys()) {
      if (/access|jwt|sign|auth|key|token|secret|initdata|credential|pass|session|cookie/i.test(key)) return
    }
    const path = decodeURIComponent(u.pathname)
    if (!kinds.test(path) || excluded.test(path) || /[\\\x00-\x1f\x7f]/.test(path)) return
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
    const name = [u.host, ...parts].map((s) => s.replace(/[<>:"|?*]/g, '_')).join('/')
    if (name.length <= 800) return name
  } catch {}
}
export function decodeAsset(name, content, encoding, used, count) {
  if (typeof content !== 'string' || !content.length) throw Error()
  if (content.length > maxBytes * 1.4) throw Error()
  const data =
    encoding === 'base64'
      ? Uint8Array.from(atob(content), (s) => s.charCodeAt(0))
      : new TextEncoder().encode(content)
  if (used + data.length > maxBytes || count >= 30000) throw Error()
  if (!encoding && !/\.(?:[cm]?js|css|svg|json)$/i.test(name)) throw Error()
  if (/\.(?:json|[cm]?js|css|svg)$/i.test(name)) {
    const text = new TextDecoder().decode(data)
    if (
      /^\s*(?:<!doctype html|<html)/i.test(text) ||
      /tgWebAppData=[A-Za-z0-9_%.-]{18,}|"(?:access_token|refresh_token|initData|authToken|sessionId|password)"\s*:\s*"[^"]+"/i.test(
        text,
      )
    )
      return
    // Limit JSON to Lottie animations. API or account JSON stays out.
    if (/\.json$/i.test(name)) {
      const json = JSON.parse(text)
      if (!Array.isArray(json?.layers) || !json.v || !Number.isFinite(json.fr)) return
    }
  }
  return data
}
