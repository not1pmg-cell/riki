// Box (case) screen, React-owned.
import { r as React } from '../vendor/react-runtime.js';

const h = React.createElement;

function esc(x) { return (window.esc ? window.esc(x) : String(x)); }
function fmt(x) { return (window.fmt ? window.fmt(x) : String(x)); }

export function Boxp() {
  const bx = window.BX && window.BX.cur;
  const [, setTick] = React.useState(0);
  React.useEffect(() => {
    const on = () => setTick(x => x + 1);
    window.addEventListener('riki:box', on);
    return () => window.removeEventListener('riki:box', on);
  }, []);

  if (!bx) return null;
  const free = !bx.p;
  const canBoost = !free && bx.p <= 0.1;
  const bst = canBoost ? window.BX.boost : 1;
  const outs = free ? window.freeOdds() : window.boxOdds(bx, bst);
  const cost = bx.p * bst;
  const gifts = outs.filter(o => !o.bal && !o.none).sort((a, b) => b.v - a.v);
  const bi = window.BOOSTS.indexOf(window.BX.boost);
  const BOOSTS = window.BOOSTS, BST_TK = window.BST_TK, BST_F = window.BST_F;
  const IC = window.IC, GEM = window.GEM, CUR = window.CUR, GI = window.GI, GIM = window.GIM, bdImg = window.bdImg, bdOuts = window.bdOuts, ocCard = window.ocCard, dShow = window.dShow;
  const NET = window.NET, api = window.api, toast = window.toast, hapN = window.hapN, offSync = window.offSync, go = window.go, save = window.save;

  const minus = () => { window.BX.boost = BOOSTS[Math.max(0, bi - 1)]; setTick(x => x + 1); };
  const plus = () => { window.BX.boost = BOOSTS[Math.min(BOOSTS.length - 1, bi + 1)]; setTick(x => x + 1); };

  const openPaid = () => { if (cost > window.S.bal) { go('topup'); return } window.boxOpen(outs, cost, false); };
  const openFree = async () => {
    const pg = document.getElementById('pcGo');
    if (window.BX.busy || (pg && pg.disabled)) return;
    const code = ((document.getElementById('pcIn').value) || '').trim();
    if (!window.BX.promo) {
      if (!code) { toast('Enter a promo code'); document.getElementById('pcIn').focus(); hapN('error'); return }
      if (!NET.on) { offSync(); return }
      if (pg) { pg.disabled = true; pg.classList.add('ld'); }
      try { await api('/api/promo', { method: 'POST', body: { code } }); window.BX.promo = code; hapN('success') }
      catch (e) { toast(esc(e.message)); hapN('error'); if (pg) { pg.disabled = false; pg.classList.remove('ld'); } return }
    }
    window.boxOpen(outs, cost, true);
  };
  const topup = () => go('topup');

  const reel = h('div', { className: 'reel2 ' + (bx.id === 'black' ? 'bk' : ''), id: 'bxReel' },
    h('div', { className: 'tr', id: 'bxTr', dangerouslySetInnerHTML: { __html: Array.from({ length: 14 }, () => window.reelTile(window.dShow(outs))).join('') } }),
    h('div', { className: 'dim' }),
    h('div', { className: 'ln' })
  );

  let boostBlock = null;
  if (canBoost) {
    boostBlock = h('div', { className: 'boost' },
      h('small', null, 'BOOST'),
      h('div', { className: 'row' },
        h('button', { id: 'bsM', onClick: minus }, '\u2212'),
        h('div', { className: 'bar' },
          BST_TK.map((f, i) => h('i', { key: i, style: { left: f * 100 + '%' } })),
          h('b', { style: { width: BST_F[bi] * 100 + '%' } })
        ),
        h('button', { id: 'bsP', onClick: plus }, '+')
      ),
      h('div', { className: 'lb' }, BOOSTS.map((b, j) => h('span', { key: j, className: b === window.BX.boost ? 'on' : '', style: { left: BST_F[j] * 100 + '%' } }, 'x' + b))),
      h('p', null, 'Higher boost \u2014 better drops')
    );
  }

  let actionBlock = null;
  if (free) {
    actionBlock = h(React.Fragment, null,
      h('div', { className: 'pc3' }, h('label', { className: 'pcin' },
        h('input', { id: 'pcIn', placeholder: 'Enter promo code to open the box', autoComplete: 'off', maxLength: 32, defaultValue: (window.BX.promo && window.BX.promo !== 'server') ? window.BX.promo : '' }),
        h('i', { dangerouslySetInnerHTML: { __html: IC.gift } })
      )),
      h('p', { className: 'pcn3' }, 'Check our community for new codes'),
      h('button', { className: 'pcgo', id: 'pcGo', onClick: openFree, dangerouslySetInnerHTML: { __html: IC.gift + 'Open Free Box' } })
    );
  } else if (cost > window.S.bal) {
    actionBlock = h('button', { className: 'btn-o', id: 'bxTop', onClick: topup, dangerouslySetInnerHTML: { __html: IC.wallet + 'Top Up Balance' } });
  } else {
    actionBlock = h('button', { className: 'bxopen ' + (canBoost ? 'g' : ''), id: 'bxGo', onClick: openPaid }, 'Open for ' + (+cost.toFixed(2)) + ' ' + CUR + ' ' + GEM);
  }

  const outcomeNodes = bdOuts(free ? window.FREEBOX : bx)
    ? bdOuts(free ? window.FREEBOX : bx).map(ocCard)
    : gifts.map(o => h('div', { className: 'ocx', key: o.g.n },
        h('div', { className: 'im' }, (o.g.img ? bdImg(o) : (o.ms ? GIM(o.g, o.ms) : GI(o.g))), h('em', null, fmt(o.v) + GEM)),
        h('b', null, esc(o.g.n)),
        h('span', { className: 'md' }, 'Random')
      ));

  return h('div', null,
    h('div', { className: 'bxh' }, esc(bx.n) + ' Box'),
    reel,
    boostBlock,
    h('div', { style: { marginTop: 12 } }, actionBlock),
    h('div', { className: 'boxsec' }, canBoost ? (IC.box + 'Possible Outcomes') : h('img', { className: 'bsi', src: 'assets/ui/ic_box_sec.png', alt: '' })),
    h('div', { className: 'oc' }, outcomeNodes)
  );
}
