/* Decorative Play Hub reconstruction from captured images, measured positions and keyframes. */
(function () {
  'use strict';
  const button = document.querySelector('#home .epic-ban[data-go="playhub"]');
  const video = button && button.querySelector('video.bv');
  if (!button || !video) return;
  const base = 'assets/imported/capture/epic/play-hub/';
  const wrapper = document.createElement('span');
  wrapper.className = 'capture-hub';
  wrapper.setAttribute('aria-hidden','true');
  const stage = document.createElement('span');
  stage.className = 'capture-hub-stage';
  wrapper.appendChild(stage);
  const bgArrows = [['-2%','2%',36,.14,-14],['17%','40%',24,.12,10],['33%','-4%',22,.1,-8],['38%','42%',18,.12,14],['54%','2%',18,.1,-6],['93%','52%',34,.1,12]];
  const chevrons = bgArrows.map(([left,top,size,opacity,angle]) =>
    '<svg class="ch-decoration" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="left:'+left+';top:'+top+';width:'+size+'px;height:'+size+'px;opacity:'+opacity+';transform:rotate('+angle+'deg)"><path d="m9 18 6-6-6-6"/></svg>').join('');
  const glows = [['48%',-120,240,.55],['42.7%',-1,90,.7],['46%',43,90,.6],['61.6%',-7,90,.45],['86%',-13,84,.7]];
  const glowHTML = glows.map(([left,top,size,opacity],i) => '<span class="ch-glow" style="left:'+left+';top:'+top+'px;width:'+size+'px;height:'+size+'px;opacity:'+opacity+(i===0?';background:radial-gradient(circle,rgba(255,255,255,.95) 0%,rgba(255,255,255,.25) 40%,rgba(255,255,255,0) 70%)':'')+'"></span>').join('');
  const rise = (left,top,size,delay) => '<svg class="ch-rise" viewBox="0 0 12 12" fill="none" style="left:'+left+'%;top:'+top+'%;width:'+size+'px;height:'+size+'px;animation:ehb-rise 2.6s ease-out '+delay+'s infinite"><path d="M2 8L6 3L10 8" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const card = (name,left,top,width,angle,float,shine,effect) => {
    const url = base+'card-'+name+'.webp';
    return '<span class="ch-card" style="left:'+left+'%;top:'+top+'px;width:'+width+'px;transform:rotate('+angle+'deg)"><span class="ch-float" style="animation:'+float+'"><img src="'+url+'" alt="" draggable="false" decoding="async"><span class="ch-mask" style="mask-image:url('+url+');-webkit-mask-image:url('+url+')"><span class="ch-shine" style="animation:ehb-shine 5.2s ease-in-out '+shine+'s infinite"></span>'+effect+'</span></span></span>';
  };
  const badgeIcon='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4M22 5h-4M4 17v2M5 18H3"/></svg>';
  const gameIcon='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/><path d="M6 11h4M8 9v4M15 12h.01M18 10h.01"/></svg>';
  stage.innerHTML=chevrons+glowHTML+
    card('upgrade',34.2,24.5,114,-30.87,'ehb-float-a 5s ease-in-out infinite',.5,rise(38,52,13,0)+rise(61,40,10,1.3))+
    '<span class="ch-shadow" style="left:56.4%;top:50px;transform:rotate(-75deg)"></span>'+
    card('craft',56.4,-13.9,114,0,'ehb-float-b 5.6s ease-in-out .7s infinite',2.2,'<span class="ch-craft-glow"></span>')+
    '<span class="ch-shadow" style="left:70%;top:42px;transform:rotate(-48deg)"></span>'+
    card('plinko',81.2,-55.4,136,19.94,'ehb-float-a 6.2s ease-in-out 1.4s infinite',3.8,'<span class="ch-ball"></span>')+
    '<img class="ch-swirl" src="'+base+'swirl.webp" alt="" style="left:33.9%;top:-32px;width:73.1%;animation:ehb-swirl 4.2s ease-in-out infinite">'+
    '<img class="ch-swirl" src="'+base+'swirl.webp" alt="" style="left:50.5%;top:-70px;width:60.5%;transform:scale3d(1,-1,1);animation:ehb-swirl-flip 4.2s ease-in-out infinite">'+
    '<span class="ch-badge">'+badgeIcon+'NEW</span><span class="ch-title">'+gameIcon+'PLAY HUB</span>';
  button.appendChild(wrapper);
  let visible=true, failed=false;
  const isolated = typeof LOCAL_POINTS_PREVIEW !== 'undefined' && LOCAL_POINTS_PREVIEW;
  const motion = isolated && typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const update=()=> {
    const ready=button.classList.contains('capture-ready');
    const allowed=!isolated || (!motion?.matches && !document.documentElement.classList.contains('riki-training-reduced') && !!button.closest('.screen.on'));
    wrapper.classList.toggle('capture-running',visible&&!document.hidden&&ready&&allowed);
  };
  if (isolated) {
    const observer=new MutationObserver(update);
    observer.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
    const home=button.closest('.screen');
    if(home) observer.observe(home,{attributes:true,attributeFilter:['class']});
    if(motion?.addEventListener) motion.addEventListener('change',update);
    else if(motion?.addListener) motion.addListener(update);
  }
  const size=()=>{
    const w=button.clientWidth,h=button.clientHeight;
    if(!w||!h)return;
    const scale=h/100;
    stage.style.width=w/scale+'px';
    stage.style.transform='scale('+scale+')';
  };
  const fallback=()=>{failed=true;button.classList.remove('capture-ready');update();if(isolated && window.RIKI_VIRTUAL_VIDEO_REFRESH) window.RIKI_VIRTUAL_VIDEO_REFRESH(); else {const p=video.play();if(p&&p.catch)p.catch(()=>{});}};
  const imgs=Array.from(stage.querySelectorAll('img'));
  for(const img of imgs)img.addEventListener('error',fallback);
  Promise.all(imgs.map(img=>img.decode?img.decode():new Promise((resolve,reject)=>{if(img.complete){img.naturalWidth?resolve():reject(new Error('image unavailable'));}else{img.addEventListener('load',resolve,{once:true});img.addEventListener('error',reject,{once:true});}}))).then(()=>{
    if(failed)return;
    size();button.classList.add('capture-ready');video.pause();update();
  }).catch(fallback);
  if(typeof ResizeObserver==='function')new ResizeObserver(size).observe(button);
  else window.addEventListener('resize',size,{passive:true});
  if(typeof IntersectionObserver==='function')new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;update();}).observe(button);
  document.addEventListener('visibilitychange',update);
  size();
})();
