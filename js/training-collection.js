// Local React-owned screens. No external accounts or monetary operations.
import {r as React} from './vendor/react-runtime.js';
import {PlayerAvatar,GiftChip,GramIcon,Icon,LeaguePill,useAnonymousMode,giftLottieUrl} from './reference-components.js';
import {LocalGift,giftVariant} from './local-gift-lottie.js';
const h=React.createElement;
const t=(en,uz)=>typeof LANG==='function'&&LANG()==='uz'?uz:en;
const points=n=>(Number(n)||0).toLocaleString('en-US',{maximumFractionDigits:2})+' GRAM';
// Real local item art: hash from the box catalog, then gift slug, then gift name.
let ART=null;
function artFor(item){
 if(!ART){
  ART={hash:new Set(),slug:new Map(),name:new Map()};
  Object.values((typeof window!=='undefined'&&window.BOXDATA)||{}).forEach(rows=>Array.isArray(rows)&&rows.forEach(r=>{
   if(!Array.isArray(r)||r[0]==='bal'||r[0]==='none'||!r[3])return;
   ART.hash.add(r[3]);
   if(r[4])ART.slug.set(r[4],r[3]);
   ART.name.set(r[0],r[3]);
  }));
 }
 const direct=typeof item.img==='string'&&/^[\w-]+$/.test(item.img)?item.img:null;
 if(direct&&ART.hash.has(direct))return direct;
 return ART.slug.get(item.g)||ART.name.get(item.name)||direct;
}
function Art({item}){
 const key=artFor(item);
 const source=key?'assets/box/i/'+key+'.webp':null;
 return h(PlayerAvatar,{className:'rt-item-art',src:source,name:item.name,size:140,
  fallback:h(Icon,{kind:'gift',size:56,className:'rt-item-placeholder',title:t('Virtual gift','Virtual sovg‘a')})});
}
function Sheet({title,children,onClose}){
 React.useEffect(()=>{const fn=e=>{if(e.key==='Escape')onClose()};document.addEventListener('keydown',fn);return()=>document.removeEventListener('keydown',fn)},[onClose]);
 return h('div',{className:'modal sheet2 on',role:'dialog','aria-modal':'true','aria-label':title,onClick:e=>{if(e.target===e.currentTarget)onClose()}},h('div',{className:'mbox'},h('div',{className:'mhead'},title,h('button',{className:'mx',type:'button','aria-label':'Close',onClick:onClose},'×')),h('div',{className:'mbody'},children)));
}
export function Backpack({items,onRemove}){
 const [selected,setSelected]=React.useState(null);
 const item=items.find(x=>x.id===selected);
 return h(React.Fragment,null,h('div',{className:'bph'},t('Backpack','Inventar')),
 items.length?h(React.Fragment,null,h('div',{className:'sendc'},h('div',null,h('b',null,t('Virtual collection','Virtual kolleksiya')),h('small',null,t('Stored on this device only','Faqat shu qurilmada saqlanadi')))),
 h('div',{className:'bpg'},...items.map(it=>h('div',{className:'bpc',key:it.id},h('button',{className:'rt-item-open',type:'button',onClick:()=>setSelected(it.id),'aria-label':'View '+it.name},h('div',{className:'im','data-anim':giftVariant(it)},h('em',null,points(it.v)),h(Art,{item:it})),h('span',{className:'bd'},it.m||'Virtual item'),h('b',null,it.name)),h('button',{className:'sl',type:'button',onClick:()=>setSelected(it.id)},t('View details','Batafsil'))))))
 :h('div',{className:'bpe'},h('div',{className:'bpe-ic'},h('img',{src:'assets/epic2/gram.png',alt:''})),h('h3',null,t('Your backpack is empty','Inventaringiz bo‘sh')),h('p',null,t('Virtual items you win in practice appear here.','Mashqda yutgan virtual buyumlaringiz shu yerda ko‘rinadi.')),h('button',{className:'btn-p',type:'button','data-go':'home'},t('Browse boxes','Qutilarni ko‘rish')),h('small',{className:'bpe-hint'},t('Stored on this device only','Faqat shu qurilmada saqlanadi')),h('div',{className:'bpe-or'},t('OR','YOKI')),h('p',null,t('Open a box and try a practice round.','Qutini ochib sinov raundini sinab ko‘ring.')),h('button',{className:'btn-d',type:'button','data-go':'settings'},t('Simulation details','Simulyatsiya ma’lumoti'))),
 item?h(Sheet,{title:item.name,onClose:()=>setSelected(null)},h('div',{className:'rt-item-anim','data-lottie':giftLottieUrl(item.name,item.m)||'','data-anim':giftVariant(item)},h(Art,{item}),h(LocalGift,{variant:giftVariant(item),label:(item.name||'Virtual item')+' animation'})),item.m?h(GiftChip,{name:item.m,size:'sm'}):null,h('p',null,points(item.v),' · No cash value'),h('button',{className:'btn-d',type:'button',onClick:()=>{onRemove(item.id);setSelected(null)}},t('Remove virtual item','Virtual buyumni olib tashlash'))):null);
}
export function Invite(){
 const [show,setShow]=React.useState(false);
 return h(React.Fragment,null,h('div',{className:'ivc'},h('img',{className:'ivt',src:'assets/inv/tile_users.png',alt:''}),h('div',null,h('h3',null,'RIKI Training'),h('small',null,t('Local preview · no referral payments','Lokal rejim · referal to‘lovi yo‘q'))),h('button',{className:'q',type:'button',onClick:()=>setShow(true),'aria-label':'Information'},h('img',{src:'assets/inv/btn_help.png',alt:''}))),
 h('div',{className:'ivb'},h('button',{className:'btn-p',type:'button',onClick:()=>setShow(true)},t('About training','Training haqida')),h('button',{className:'btn-d',type:'button','data-go':'settings'},t('Settings','Sozlamalar'))),
 h('div',{className:'ivs'},h('div',null,t('Referral earnings','Referal daromadi'),h('b',null,'0 GRAM'))),h('div',{className:'ivm'},h('b',null,t('My invites','Takliflarim')),h('div',{className:'ne'},t('External referrals are disabled.','Tashqi referallar o‘chirilgan.'))),
 show?h(Sheet,{title:'RIKI Training',onClose:()=>setShow(false)},h('p',null,t('Private local practice. No external referral tracking or payments.','Lokal mashq. Referal kuzatuvi va to‘lov yo‘q.')),h('button',{className:'ivok',type:'button',onClick:()=>setShow(false)},t('Got it','Tushunarli'))):null);
}
export function Profile({snapshot,onAnonymous}){
 const [open,setOpen]=React.useState(false);
 const [anon,setAnon]=useAnonymousMode(snapshot.anon);
 const toggleAnon=()=>{const next=!anon;setAnon(next);onAnonymous(next)};
 React.useEffect(()=>{const fn=e=>{if(e.key==='Escape')setOpen(false)};document.addEventListener('keydown',fn);return()=>document.removeEventListener('keydown',fn)},[]);
 return h(React.Fragment,null,h('div',{className:'pfhero'},h('button',{className:'pfc l',type:'button','aria-pressed':anon,onClick:toggleAnon},anon?'ON':'OFF'),h('button',{className:'pfc r',type:'button','aria-expanded':open,onClick:()=>setOpen(v=>!v)},typeof LANG==='function'&&LANG()==='uz'?'UZ':'EN'),
 open?h('div',{className:'lgdd on'},h('small',null,'Language'),...['en','uz'].map(l=>h('button',{key:l,type:'button',onClick:()=>{setOpen(false);if(LANG()!==l)window.setLang(l)}},l==='en'?'English':'O‘zbekcha'))):null,
 h('div',{className:'av-wrap'},h(PlayerAvatar,{className:'rt-avatar',name:anon?'?':'RIKI Training',size:72})),h('b',null,anon?t('Anonymous','Anonim'):'RIKI Training'),h(LeaguePill,{league:'bronze',label:t('Practice league','Mashq ligasi')})),
 h('div',{className:'pbc'},h('div',{className:'hd'},h('span',null,t('Virtual balance','Virtual balans'))),h('div',{className:'v'},h(GramIcon,{size:30}),points(snapshot.balance)),h('p',null,t('GRAM is a virtual unit with no monetary value.','GRAM — pul qiymatiga ega bo‘lmagan virtual birlik.'))),
 h('div',{className:'rt-profile-stats'},h('div',{className:'rt-row'},h(Icon,{kind:'gift',size:20}),h('div',null,h('b',null,t('Collection items','Kolleksiya buyumlari')),h('small',null,String(snapshot.items)))),h('div',{className:'rt-row'},h('b',null,t('Local profile','Lokal profil')),h('small',null,t('No Telegram account connected.','Telegram hisobi ulanmagan.')))),
 h('button',{className:'rt-settings-link',type:'button','data-go':'settings'},t('Settings','Sozlamalar')+'  ›'));
}
