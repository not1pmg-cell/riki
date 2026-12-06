// Run: node tools/test_practice_guard.js
// No browser, server, payment service or external dependencies required.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');

const js = ['js/app.js','js/screens.js','js/pvptvt2.js','js/epic-rocket.js','js/practice-guard.js'];
for (const name of js) new vm.Script(read(name), {filename:name});

function preview(enabled) {
  const calls = [], listeners = {};
  const sandbox = {
    CFG:{PRACTICE_ONLY:enabled},
    document:{
      documentElement:{classList:{add:v=>calls.push(['class',v])}},
      addEventListener:(type,fn,capture)=>{listeners[type]={fn,capture};}
    },
    go:(id,noPush)=>calls.push(['go',id,noPush]),
    openM:id=>calls.push(['modal',id]),
    openDeposit:()=>calls.push(['deposit']),
    info:(title,body)=>calls.push(['info',title,body])
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  new vm.Script(read('js/practice-guard.js')).runInContext(sandbox);
  return {sandbox,calls,listeners};
}

const {sandbox:s,calls,listeners} = preview(true);
s.go('home',true); s.go('topup'); s.go('withdraw'); s.go('transfer');
s.openDeposit(); s.openM('depM'); s.openM('dtM'); s.openM('trM'); s.openM('infoM');
let prevented=0, stopped=0;
const click = control=>listeners.click.fn({
  target:{closest:()=>control},
  preventDefault:()=>prevented++,
  stopImmediatePropagation:()=>stopped++
});
click({}); click(null);
assert.equal(calls.filter(c=>c[0]==='go').length,1);
assert.equal(calls.filter(c=>c[0]==='modal').length,1);
assert.equal(calls.filter(c=>c[0]==='info').length,8);
assert.equal(prevented,1); assert.equal(stopped,1);
assert.equal(listeners.click.capture,true);
const disabled = preview(false);
disabled.sandbox.go('home',true);
assert.equal(disabled.calls.length,1);
assert.equal(disabled.listeners.click,undefined);

assert.ok(read('js/app.js').includes("STORAGE_KEY: 'riki_points_preview_v1'"));
assert.ok(read('js/screens.js').includes("if (CFG.PRACTICE_ONLY) return '';"));
assert.ok(fs.existsSync(path.join(root,'assets/imported/original/team-atmosphere.svg')));
const html=read('index.html');
const refs=new Set([...html.matchAll(/\b(?:src|href|poster)="((?:assets|css|js)\/[^"?#]+)(?:[?#][^"]*)?"/g)].map(m=>m[1]));
for(const ref of refs) assert.ok(fs.existsSync(path.join(root,ref)), 'Missing asset: '+ref);
console.log('Practice guard: PASS; JS syntax:',js.length,'files; static paths:',refs.size);
