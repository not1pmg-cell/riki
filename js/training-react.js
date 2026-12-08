// Isolated training UI: only local React runtime; no original app/API imports.
import {r as React, c as Client, d as DOM} from './vendor/react-runtime.js';
const h = React.createElement;
import {Backpack,Invite,Profile} from './training-collection.js';
import {Earn} from './features/earn.js';
import {Daily} from './features/daily.js';
import {Home} from './features/home.js';
import {Playhub} from './features/playhub.js';
import {Pvphub} from './features/pvphub.js';
import {Boxp} from './features/boxp.js';
import {LegacyScreen} from './features/legacy-screen.js';
import {useTelegramBack, halfStep, normaliseBetAmount, BET_STEPS, MIN_BET, MAX_BET, DENOMINATION} from './reference-components.js';
import {queryClient, useMutation} from './query-client.js';
import {useInventory, invalidateInventory} from './features/inventory.js';
import {Leaderboard} from './features/leaderboard.js';
import {LocalGift,giftVariant} from './local-gift-lottie.js';
import {createAppShell} from './app-shell.js';
const tabs = [['backpack','Backpack'],['invite','Invite'],['home','Home'],['leader','Leaderboard'],['earn','Earn']];
const uz = {Backpack:'Inventar',Invite:'Taklif',Home:'Asosiy',Leaderboard:'Reyting',Earn:'Vazifalar'};
function localLanguage(){try{return typeof LANG==='function'&&LANG()==='uz'?'uz':'en'}catch{return 'en'}}
function text(en,uzText){return localLanguage()==='uz'?uzText:en}
function Icon({kind}){
  const nodes={
    shield:[['path',{d:'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z'}],['path',{d:'m9 12 2 2 4-4'}]],
    check:[['path',{d:'M20 6 9 17l-5-5'}]],
    arrow:[['path',{d:'m9 18 6-6-6-6'}]],
    lock:[['rect',{width:18,height:11,x:3,y:11,rx:2,ry:2}],['path',{d:'M7 11V7a5 5 0 0 1 10 0v4'}]]
  };
  return h('svg',{viewBox:'0 0 24 24',width:21,height:21,fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},...(nodes[kind]||[]).map(([tag,p],i)=>h(tag,{...p,key:i})));
}
function Navigation(){
  const [route,setRoute]=React.useState(()=>document.querySelector('.screen.on')?.id||'home');
  React.useEffect(()=>{
    const update=e=>setRoute(e.detail.id);
    window.addEventListener('riki:routechange',update);
    const off=window.RIKI_ROUTER?window.RIKI_ROUTER.subscribe(event=>setRoute(event.id)):null;
    return()=>{window.removeEventListener('riki:routechange',update);off&&off()};
  },[]);
  const selected=tabs.some(([id])=>id===route)?route:'home';
  return h('div',{className:'in'},...tabs.map(([id,label])=>h('button',{key:id,type:'button','data-go':id,className:selected===id?'on':'','aria-current':selected===id?'page':undefined},h('i',{className:'nvi','aria-hidden':true}),localLanguage()==='uz'?uz[label]:label,id==='earn'?h('span',{className:'badge',id:'earnBadge',style:{display:'none'}}):null)));
}
function Settings(){
  useTelegramBack(true,()=>{if(typeof window.go==='function')window.go('profile')});
  const [reduced,setReduced]=React.useState(()=>{try{return localStorage.getItem('riki_training_reduce_motion')==='1'}catch{return false}});
  const [build,setBuild]=React.useState(null);
  React.useEffect(()=>{let active=true;fetch('./build.json',{cache:'no-store',credentials:'omit'}).then(r=>r.ok?r.json():null).then(v=>{if(active&&v&&/^[a-f0-9]{40}$/.test(v.sha||''))setBuild(v.sha)}).catch(()=>{});return()=>{active=false}},[]);
  React.useEffect(()=>{document.documentElement.classList.toggle('riki-training-reduced',reduced);try{localStorage.setItem('riki_training_reduce_motion',reduced?'1':'0')}catch{}},[reduced]);
  return h(React.Fragment,null,
    h('div',{className:'rt-settings-head'},h('button',{type:'button','data-go':'profile',className:'rt-back','aria-label':text('Back to profile','Profilga qaytish')},'‹'),h('h2',null,text('Settings','Sozlamalar'))),
    h('div',{className:'rt-panel'},h('div',{className:'rt-row'},h(Icon,{kind:'shield'}),h('div',null,h('b',null,'RIKI Training'),h('small',null,text('Virtual GRAM only. No cash value.','Faqat virtual GRAM. Pul qiymati yo‘q.')))),h('div',{className:'rt-row'},h(Icon,{kind:'lock'}),h('div',null,h('b',null,text('Offline mode','Oflayn rejim')),h('small',null,text('Payments and external accounts are disabled.','To‘lovlar va tashqi hisoblar o‘chirilgan.'))))),
    h('div',{className:'rt-panel'},h('label',{className:'rt-row rt-toggle'},h('div',null,h('b',null,text('Reduce motion','Animatsiyani kamaytirish')),h('small',null,text('Reduce decorative transitions','Dekorativ o‘tishlarni kamaytirish'))),h('input',{type:'checkbox',checked:reduced,onChange:e=>setReduced(e.target.checked)})),h('div',{className:'rt-row'},h('div',null,h('b',null,text('Language','Til')),h('small',null,localLanguage()==='uz'?'O‘zbekcha':'English')),h('button',{type:'button',className:'rt-language',onClick:()=>window.setLang(localLanguage()==='uz'?'en':'uz')},localLanguage()==='uz'?'EN':'UZ'))),
    h('div',{className:'rt-panel rt-build'},h('b',null,text('Frontend build','Frontend versiyasi')),h('code',{'data-build':build||''},build||text('Build SHA unavailable','Build SHA mavjud emas'))));
}
// Migrated screens read the shared local stores through hooks/props; the shell
// owns their roots and registers them as the route enter handlers.
function BackpackScreen(){
  const {data}=useInventory();
  const remove=useMutation({
    mutationFn:async id=>{if(typeof invDel==='function')invDel([id]);return id},
    onSuccess:()=>invalidateInventory()
  });
  return h(Backpack,{items:data||[],onRemove:id=>{remove.mutate(id).catch(()=>{})}});
}
function ProfileScreen(){
  const [,force]=React.useState(0);
  return h(Profile,{
    key:S.anon?'anon':'named',
    snapshot:{balance:S.bal,items:S.inv.length,anon:!!S.anon},
    onAnonymous:value=>{S.anon=value;try{save()}catch(e){}force(n=>n+1)}
  });
}
// Box wins open the legacy reward overlay; the training host decorates it with
// the won item's own local animation variant instead of one shared animation.
function installRewardAnimation(){
 const overlay=document.getElementById('resOv');
 if(!overlay)return;
 let root=null,node=null;
 window.addEventListener('riki:reward',event=>{
  const detail=event.detail||{};
  if(!detail.win||!detail.gift)return;
  const target=overlay.querySelector('.big');
  if(!target)return;
  if(root){try{root.unmount()}catch(e){}}
  if(node&&node.parentNode)node.parentNode.removeChild(node);
  node=document.createElement('div');node.className='rt-reward-anim';
  target.appendChild(node);
  root=Client.createRoot(node);
  const variant=giftVariant({name:detail.gift.n});
  root.render(h(LocalGift,{variant,className:'rt-reward-lottie',label:(detail.gift.n||'Virtual item')+' animation'}));
  target.dataset.anim=variant;
 });
}
export function mountTrainingReact(){
 if(!LOCAL_POINTS_PREVIEW)return false;
 // The legacy bet panels are classic scripts; expose the ported denomination
 // math so ½/2×/blur snapping uses the same steps as the reference bundle.
 window.RIKI_BET={halfStep,normaliseBetAmount,BET_STEPS,MIN_BET,MAX_BET,DENOMINATION};
 const nav=document.getElementById('riki-reference-nav'),app=document.querySelector('.app');
 if(!nav||!app||nav.dataset.reactMounted==='1')return false;
 const section=document.createElement('section');section.id='settings';section.className='screen';section.dataset.reactMounted='1';app.append(section);
 const navRoot=Client.createRoot(nav),settingsRoot=Client.createRoot(section);
 DOM.flushSync(()=>{navRoot.render(h(Navigation));settingsRoot.render(h(Settings))});
 nav.dataset.reactMounted='1';
 const shell=createAppShell({enter:ENTER,router:window.RIKI_ROUTER});
 // Legacy timers and renderers check these flags so they never repaint a
 // React-owned screen with innerHTML.
 window.__rikiEarnReact=true;
 window.__rikiDailyReact=true;
 window.__rikiFeedReact=true;
 window.__rikiPvphubReact=true;
 window.__rikiBoxReact=true;
 const LEGACY_SCREEN_IDS=['spins','dice','plinko','mines','upgrade','crafts','race','rocket','pvp','tvt'];
 LEGACY_SCREEN_IDS.forEach(id=>{ window['__riki'+id.charAt(0).toUpperCase()+id.slice(1)+'React']=true; });
 // Capture the legacy screen markup and init handlers before React owns the hosts.
 window.RIKI_SHELLS=window.RIKI_SHELLS||{};
 window.RIKI_LEGACY_ENTER=window.RIKI_LEGACY_ENTER||{};
 LEGACY_SCREEN_IDS.forEach(id=>{const el=document.getElementById(id);if(el)window.RIKI_SHELLS[id]=el.innerHTML; if(typeof ENTER!=='undefined' && typeof ENTER[id]==='function') window.RIKI_LEGACY_ENTER[id]=ENTER[id]});
 shell.mountAll([
  {id:'home',Component:Home},
  {id:'playhub',Component:Playhub},
  {id:'pvphub',Component:Pvphub},
  {id:'boxp',Component:Boxp},
  {id:'backpack',Component:BackpackScreen},
  {id:'invite',Component:Invite},
  {id:'profile',Component:ProfileScreen},
  {id:'leader',Component:Leaderboard},
  {id:'earn',Component:Earn},
  {id:'daily',Component:Daily},
  ...LEGACY_SCREEN_IDS.map(id=>({id,Component:LegacyScreen,props:{id}}))
 ]);
 // The backpack query is invalidated on every enter so external inventory
 // changes (box wins, sells) are reflected without a manual refresh.
 const enterBackpack=ENTER.backpack, enterProfile=ENTER.profile;
 ENTER.backpack=()=>{invalidateInventory();enterBackpack&&enterBackpack()};
 ENTER.profile=()=>{enterProfile&&enterProfile()};
 bpRender=()=>{invalidateInventory();shell.refresh('backpack')};
 installRewardAnimation();
 if(typeof renderTasks==='function')renderTasks();
 // The router becomes authoritative once every screen has an enter handler.
 if(window.RIKI_ROUTER)window.RIKI_ROUTER.start();
 window.__rikiShell=shell;
 window.__rikiQueryCache=queryClient;
 window.__rikiMigratedScreens=shell.ids().concat(['settings']);
 window.__rikiTrainingReact=true;return true;
}
