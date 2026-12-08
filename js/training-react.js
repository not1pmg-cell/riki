// Isolated training UI: only local React runtime; no original app/API imports.
import {r as React, c as Client, d as DOM} from './vendor/react-runtime.js';
const h = React.createElement;
import {Backpack,Invite,Profile} from './training-collection.js';
import {LeaguePill,useTelegramBack} from './reference-components.js';
import {queryClient} from './query-client.js';
import {useInventory,invalidateInventory} from './features/inventory.js';
import {Leaderboard} from './features/leaderboard.js';
import {LocalGift,giftVariant} from './local-gift-lottie.js';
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
// Backpack reads through the query cache, so any inventory mutation on any
// screen invalidates one shared snapshot instead of re-reading the store.
function BackpackScreen(){
  const {data}=useInventory();
  return h(Backpack,{items:data||[],onRemove:id=>{
    try{if(typeof invDel==='function')invDel([id])}catch(e){}
    invalidateInventory();
  }});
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
function installCollectionScreens(){
 const hosts=['backpack','invite','profile'].map(id=>document.getElementById(id));
 if(hosts.some(el=>!el))throw Error('Training screen host missing');
 const roots=Object.fromEntries(hosts.map(el=>{el.dataset.reactMounted='1';el.onclick=null;return [el.id,Client.createRoot(el)]}));
 const drawBackpack=()=>{invalidateInventory();roots.backpack.render(h(BackpackScreen))};
 const drawProfile=()=>roots.profile.render(h(Profile,{snapshot:{balance:S.bal,items:S.inv.length,anon:!!S.anon},onAnonymous:value=>{S.anon=value;save();drawProfile()}}));
 const drawInvite=()=>roots.invite.render(h(Invite));
 // The leaderboard is now a React screen: it owns #leader, reads the local
 // board through the query client and re-renders itself when the cache changes.
 const leader=document.getElementById('leader');
 let drawLeader=null;
 if(leader){
  leader.dataset.reactMounted='1';
  const leaderRoot=Client.createRoot(leader);
  drawLeader=()=>leaderRoot.render(h(Leaderboard));
  ENTER.leader=drawLeader;
 }
 bpRender=drawBackpack;ENTER.backpack=drawBackpack;ENTER.invite=drawInvite;ENTER.profile=drawProfile;
 DOM.flushSync(()=>{drawBackpack();drawInvite();drawProfile();if(drawLeader)drawLeader()});
 window.__rikiMigratedScreens=['backpack','invite','profile','settings','leader'];
}
export function mountTrainingReact(){
 if(!LOCAL_POINTS_PREVIEW)return false;
 const nav=document.getElementById('riki-reference-nav'),app=document.querySelector('.app');
 if(!nav||!app||nav.dataset.reactMounted==='1')return false;
 const section=document.createElement('section');section.id='settings';section.className='screen';section.dataset.reactMounted='1';app.append(section);
 const navRoot=Client.createRoot(nav),settingsRoot=Client.createRoot(section);
 DOM.flushSync(()=>{navRoot.render(h(Navigation));settingsRoot.render(h(Settings))});
 nav.dataset.reactMounted='1';installCollectionScreens();installRewardAnimation();
 if(typeof renderTasks==='function')renderTasks();
 // The router becomes authoritative once every screen has an enter handler.
 if(window.RIKI_ROUTER)window.RIKI_ROUTER.start();
 window.__rikiQueryCache=queryClient;
 window.__rikiTrainingReact=true;return true;
}
