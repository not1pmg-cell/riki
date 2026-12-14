import { rocketClient } from './bridge.js'
import { createRocketSession } from './rocket-session.js'

// The Svelte page owns its canvas and gestures. Isolate its styles from the React app.
let bundle
async function loadRocket() {
  const css = async (file) => {
    const res = await fetch('./assets/crashgame/assets/' + file)
    if (!res.ok) throw Error('Rocket styles unavailable')
    return (await res.text()).replaceAll(':root', ':host')
  }
  return Promise.all([
    import('../assets/crashgame/chunks/DC3iYT2A.js'),
    import('../assets/crashgame/chunks/S9B0CYbJ.js'),
    import('../assets/crashgame/nodes/2.DgxELhf4.js'),
    css('0.BFxsO5Hm.css'),
    css('2.rSM3lsWY.css'),
  ])
}

export function renderRocket(React, Page, useStore) {
  const ref = React.useRef(null)
  const setBalance = useStore((s) => s.setBalance)
  React.useEffect(() => {
    const host = ref.current
    const shadow = host.shadowRoot || host.attachShadow({ mode: 'open' })
    let detached = false,
      dispose
    bundle ||= loadRocket()
    bundle
      .then(([runtime, stores, view, base, styles]) => {
        if (detached) return
        const style = document.createElement('style')
        style.textContent =
          base +
          styles +
          `
        :host { display:block; line-height:1.5; font-family:system-ui,sans-serif; }
        #rocket { height:calc(100% + 72px + var(--safe-area-bottom,0px)); }
        :host(.rk-open) #rocket { height:100%; }
        .absolute.top-4.left-0.right-0.px-4,
        .fixed.left-0.right-0.px-4:has(> .flex.items-center.justify-between) {
          max-width:480px; margin-inline:auto;
        }
        [role=alert]:not(:empty) { position:absolute; inset:76px 12px auto; margin:auto;
          width:max-content; max-width:90%; background:#302f35; color:white; padding:10px 14px;
          font:14px/1.35 system-ui; border-radius:12px; z-index:1100; pointer-events:none; }
      `
        const target = document.createElement('div')
        target.id = 'rocket'
        const toast = document.createElement('div')
        toast.setAttribute('role', 'alert')
        shadow.replaceChildren(style, target, toast)
        const driver = createRocketSession(rocketClient, setBalance, host, toast)
        const stop = stores.bindRocket(driver, localStorage.getItem('riki_locale') || 'en')
        dispose = stop
        const page = runtime.m(view.component, { target })
        dispose = () => {
          runtime.u(page)
          stop()
        }
      })
      .catch((error) => {
        bundle = null
        if (detached) return
        dispose?.()
        console.error(error)
        const retry = document.createElement('button')
        retry.textContent = 'Reload Rocket'
        retry.onclick = () => location.reload()
        shadow.replaceChildren(retry)
      })
    return () => {
      detached = true
      dispose?.()
    }
  }, [setBalance])
  return React.createElement(
    Page,
    {},
    React.createElement('div', { ref, className: 'rk', role: 'region', 'aria-label': 'Rocket' }),
  )
}
