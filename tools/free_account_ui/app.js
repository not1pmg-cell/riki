'use strict';
(() => {
  const el = id => document.getElementById(id);
  const tg = window.Telegram?.WebApp;
  const initData = tg?.initData || '';
  const claim = el('claim');
  let busy = false, account = null;
  function render(data) {
    if (typeof data.name !== 'string' || !Number.isSafeInteger(data.points) ||
        data.points < 0 || data.points > 100000000 || typeof data.claimed !== 'boolean') {
      throw new Error('Invalid server response');
    }
    account = data;
    el('name').textContent = data.name;
    el('avatar').textContent = Array.from(data.name)[0]?.toUpperCase() || 'R';
    el('points').textContent = data.points.toLocaleString('en-US');
    claim.textContent = data.claimed ? 'Bonus already claimed' : 'Claim free bonus';
    claim.disabled = busy || data.claimed;
  }
  async function request(path) {
    const response = await fetch(path, {method:'POST', headers:{Authorization:'tma '+initData},
      credentials:'omit', cache:'no-store', redirect:'error'});
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Account unavailable');
    return data;
  }
  async function run(path) {
    if (busy) return;
    busy = true; claim.disabled = true;
    try {
      render(await request(path));
      el('status').textContent = account.claimed
        ? 'Your bonus is saved on the server.' : 'Telegram account verified.';
    } catch (error) {
      el('status').textContent = error.message || 'Could not connect. Reopen the Mini App.';
    } finally {
      busy = false;
      claim.disabled = !account || account.claimed;
    }
  }
  if (!initData) {
    el('name').textContent = 'Open in Telegram';
    el('status').textContent = 'Telegram authentication is required. No Guest account is created.';
    return;
  }
  tg.ready();
  claim.addEventListener('click', () => run('/free-api/claim'));
  run('/free-api/account');
})();
