/* V6 main-C7ry6fwC home banner geometry; independently composed DOM.
 * Only enabled in the isolated local Points preview. No gameplay or wallet code.
 * The three missing chip images are deliberately not replaced with fake percentages.
 */
(function () {
  'use strict';
  if (!LOCAL_POINTS_PREVIEW) return;
  const button = document.querySelector('#home .epic-ban[data-go="pvphub"]');
  const video = button && button.querySelector('video.bv');
  if (!video) return;
  const prefix = 'assets/imported/capture/epic/pvp/home-pvp-';
  const outer = document.createElement('span');
  outer.className = 'v6-pvp-banner';
  outer.setAttribute('aria-hidden', 'true');
  const stage = document.createElement('span');
  stage.className = 'v6-pvp-stage';
  outer.append(stage);
  button.append(outer);
  const images = [];
  const pos = (el, x, y, w, h) => Object.assign(el.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
  function layer(parent, name, bounds, anim) {
    const img = document.createElement('img');
    img.src = prefix + name + '.webp'; img.alt = ''; img.draggable = false; img.decoding = 'async';
    img.className = 'v6-pvp-layer'; pos(img,...bounds);
    if (anim) img.style.animation = anim;
    parent.append(img); images.push(img);
    return img;
  }
  const bg = layer(stage,'bg',[0,-5,398,110]);
  const bokeh = [[0,0],[-95.62,-22.37],[107.83,-49.84]].map(([dx,dy],i)=>
    layer(stage,'bokeh',[91.33+dx,37+dy,19.67,19],'v6-pvp-bokeh 5.2s linear '+(-i*1.93)+'s infinite'));
  const card = (kind, bounds, motion) => {
    const anchor = document.createElement('span'); anchor.className='v6-pvp-anchor'; stage.append(anchor);
    const group=document.createElement('span'); group.className='v6-pvp-group'; group.style.animation=motion; anchor.append(group);
    return {anchor,group,bounds};
  };
  const team=card('team',[259.33,-1.67,158.33,111],'v6-pvp-team 10.4s linear infinite');
  const solo=card('solo',[146,-.33,140,110],'v6-pvp-solo 10.4s linear infinite');
  function within(card,name,bounds,animation) {
    return layer(card.group,name,[bounds[0]-card.bounds[0],bounds[1]-card.bounds[1],bounds[2],bounds[3]],animation);
  }
  within(team,'team',team.bounds);
  within(team,'bolt',[315,12.33,40.67,85],'v6-pvp-bolt 5.2s linear infinite');
  within(team,'vs',[317.67,41,40,27.33],'v6-pvp-vs 5.2s linear infinite');
  const avatars = {i0:[276.67,4.33,27.33,27.33],i1:[292,34.67,20.67,20.67],i2:[270.33,47,22.33,22.33],i3:[295,58,10.33,10.33],f0:[389,28.67,27.33,27.33],f1:[363.33,46.33,19,18.67],f2:[382,62.33,22.33,22.67],f3:[365,67.67,10.33,10.33]};
  ['i0','f0','i1','f1','i2','f2','i3','f3'].forEach((id,i)=>{
    const img=within(team,'ava-'+id,avatars[id]);
    const p=t=>Math.max(0,Math.min(100,t/5.2*100));
    const start=.1+i*.27, hop=3+i*.1, end=4.3+i*.06;
    const frames=[[0,0,.6,0],[p(start),0,.6,0],[p(start+.33),1,1.06,-3],[p(start+.55),1,1,0],[p(hop),1,1,0],[p(hop+.18),1,1,-16],[p(hop+.36),1,1.1,0],[p(hop+.5),1,1,0],[p(end),1,1,0],[p(end+.45),0,.6,0],[100,0,.6,0]];
    const name='v6-ava-'+id;
    const sheet=document.createElement('style');
    sheet.textContent='@keyframes '+name+'{'+frames.sort((a,b)=>a[0]-b[0]).map(([offset,opacity,scale,y])=>offset.toFixed(3)+'%{opacity:'+opacity+';transform:translateY('+y+'%) scale('+scale+')}').join('')+'}';
    document.head.append(sheet); img.style.animation=name+' 5.2s linear infinite';
  });
  within(solo,'halo',[73.67,-30,227.67,156.67]);
  within(solo,'solo',solo.bounds);
  within(solo,'burst',[146.67,0,139,95],'v6-pvp-burst 5.2s linear infinite');
  within(solo,'champion',[199,-5,45.67,64.67],'v6-pvp-champion 5.2s linear infinite');
  within(solo,'ava-l',[166.67,38,26,26],'v6-pvp-rival-l 5.2s linear infinite');
  within(solo,'ava-r',[242,25,26,26.33],'v6-pvp-rival-r 5.2s linear infinite');
  const title=document.createElement('span');title.className='v6-pvp-title';title.textContent='PVP HUB';stage.append(title);
  button.setAttribute('aria-label','PvP Hub — local Points preview');
  let visible=true,ready=false,failed=false;
  function sync() {
    outer.classList.toggle('v6-pvp-running',ready&&visible&&!document.hidden&&document.querySelector('#home.on')!==null);
    if(ready)video.pause();
  }
  function size() {
    if(!button.clientWidth||!button.clientHeight)return;
    const factor=button.clientHeight/100, w=button.clientWidth/factor;
    stage.style.width=w+'px';stage.style.transform='scale('+factor+')';bg.style.width=w+'px';
    const fit=Math.min(1.02,Math.max(.74,(w-142)/256));
    for(const {anchor,group,bounds:b} of [team,solo]){
      pos(anchor,142+(b[0]-142)*fit,50+(b[1]-55)*fit,b[2]*fit,b[3]*fit);
      group.style.width=b[2]+'px';group.style.height=b[3]+'px';group.style.setProperty('--v6-fit',fit);
    }
  }
  function fallback(){failed=true;ready=false;button.classList.remove('v6-pvp-ready');sync();const p=video.play();if(p&&p.catch)p.catch(()=>{});}
  images.forEach(img=>img.addEventListener('error',fallback,{once:true}));
  Promise.all(images.map(img=>img.decode?img.decode():new Promise((ok,no)=>{
    if(img.complete){img.naturalWidth?ok():no();return;}
    img.addEventListener('load',ok,{once:true});img.addEventListener('error',no,{once:true});
  }))).then(()=>{if(failed)return;size();ready=true;button.classList.add('v6-pvp-ready');sync();}).catch(fallback);
  if(window.ResizeObserver)new ResizeObserver(size).observe(button);else window.addEventListener('resize',size);
  if(window.IntersectionObserver)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(button);
  document.addEventListener('visibilitychange',sync);
  video.addEventListener('play',()=>{if(ready)video.pause()});
  size();
})();
