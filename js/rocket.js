import { rocketClient, rikiImage, rikiGiftBot } from './bridge.js'

// The supplied Rocket app uses a separate React build and Tailwind configuration.
// Keep its root and styles local to the game.
let stylesheet
async function rocketCSS() {
  const response = await fetch('./assets/index-BWI4Q31P.css')
  if (!response.ok) throw new Error('Could not load Rocket styles')
  const css = await response.text()
  return (
    css.replace(/^@import"[^"]*";/, '').replaceAll(':root', ':host') +
    `
    :host { display:block;color:white;line-height:1.5;--header-extra-offset:0px; }
    .rk-notice {position:fixed;top:calc(var(--safe-area-top,0px) + 72px);left:50%;transform:translateX(-50%);
        z-index:9999;background:#303035;padding:10px 18px;width:max-content;max-width:90%;border-radius:14px;
        box-shadow:0 8px 30px #0006;font-size:14px;text-align:center;pointer-events:none}
  `
  )
}

export function renderRocket(React, Page, useStore) {
  const ref = React.useRef(null)
  const setBalance = useStore((s) => s.setBalance)
  React.useEffect(() => {
    const host = ref.current
    const shadow = host.shadowRoot || host.attachShadow({ mode: 'open' })
    let detached = false,
      dispose
    stylesheet ||= rocketCSS()
    Promise.all([import('../assets/rocket-view.js'), stylesheet])
      .then(([{ mount }, css]) => {
        if (detached) return
        const style = document.createElement('style')
        style.textContent = css
        const container = document.createElement('div')
        shadow.replaceChildren(style, container)
        dispose = mount(container, {
          host,
          client: rocketClient,
          setBalance,
          rikiImage,
          locale: localStorage.getItem('riki_locale'),
          giftBot: rikiGiftBot,
        })
      })
      .catch((error) => {
        stylesheet = null
        if (detached) return
        console.error(error)
        const button = document.createElement('button')
        button.textContent = 'Reload Rocket'
        button.onclick = () => location.reload()
        shadow.replaceChildren(button)
      })
    return () => {
      detached = true
      if (dispose) queueMicrotask(dispose)
    }
  }, [setBalance])
  return React.createElement(
    Page,
    {},
    React.createElement('div', { ref, className: 'rk', role: 'region', 'aria-label': 'Rocket' }),
  )
}
