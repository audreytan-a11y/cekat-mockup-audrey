/* MOCKUP ONLY: 4-design switcher (Light / Dark / Light v2 / Dark v2) — swaps stylesheet stacks + body.nx, remembers choice */
(function(){
  var K='e4b-design',H=document.documentElement,btns=[].slice.call(document.querySelectorAll('.dsw button'));
  function apply(d){
    var t=d==='dark'?'dark':'light';
    H.setAttribute('data-design',d);H.setAttribute('data-theme',t);
    document.querySelectorAll('[data-th]').forEach(function(el){el.media=(el.getAttribute('data-th')===t)?'all':'not all';});
    document.body.classList.toggle('nx',d==='v2'||d==='v2d');
    btns.forEach(function(b){var on=b.getAttribute('data-d')===d;b.setAttribute('aria-checked',on?'true':'false');b.tabIndex=on?0:-1;});
    requestAnimationFrame(function(){window.dispatchEvent(new Event('resize'));});
  }
  apply(H.getAttribute('data-design')||'light');
  btns.forEach(function(b,i){
    b.addEventListener('click',function(){
      H.classList.add('th-anim');apply(b.getAttribute('data-d'));
      try{localStorage.setItem(K,b.getAttribute('data-d'));}catch(e){}
      clearTimeout(H._t);H._t=setTimeout(function(){H.classList.remove('th-anim');},600);
    });
    b.addEventListener('keydown',function(e){
      var j=e.key==='ArrowRight'||e.key==='ArrowDown'?i+1:e.key==='ArrowLeft'||e.key==='ArrowUp'?i-1:-1;
      if(j<0&&!(e.key==='ArrowLeft'||e.key==='ArrowUp'))return;
      j=(j+btns.length)%btns.length;e.preventDefault();btns[j].focus();btns[j].click();
    });
  });
})();

/* ---- rev D: subtle "AI thinking" hero motion + scroll reveal (v2 / v2d only; skipped for prefers-reduced-motion) ---- */
(function(){
  var rm=window.matchMedia('(prefers-reduced-motion: reduce)'),sm=window.matchMedia('(max-width:767px)');
  var grid=document.querySelector('.nxsq');if(!grid||rm.matches)return;
  function rnd(a,b){return a+Math.random()*(b-a);}
  var body=document.body,sq=[].slice.call(grid.querySelectorAll('.q:not(.q--nsw)'));
  sq.forEach(function(q,i){q.style.setProperty('--i',i);});
  /* 1) twinkling dots: split each dotted square into 25 real dots, ~55% (phones ~28%) fade out/in at random times */
  sq.filter(function(q){return q.classList.contains('q--d');}).forEach(function(q){
    var h='',p=sm.matches?0.28:0.55;
    for(var i=0;i<25;i++){h+=Math.random()<p?'<b class="t" style="--td:'+rnd(0,7).toFixed(2)+'s;--tt:'+rnd(3.8,7.6).toFixed(2)+'s"></b>':'<b></b>';}
    q.innerHTML=h;q.classList.add('tw');
  });
  /* 2) squares that fade out and reappear at a nearby, pre-approved cell (col,row) */
  var MV=[[8,1,[[9,1],[8,2]]],[10,3,[[10,4],[9,3],[10,1]]],[9,5,[[9,4],[10,5],[9,6]]],[1,3,[[1,2],[2,3]]],[1,4,[[1,5],[2,5]]],[2,9,[[3,9],[2,8],[1,9]]],[1,10,[[2,10],[1,11],[2,11]]]];
  function cell(q){return [parseInt(q.style.gridColumn,10),parseInt(q.style.gridRow,10)];}
  var movers=[];
  MV.forEach(function(m){sq.forEach(function(q){var c=cell(q);if(c[0]===m[0]&&c[1]===m[1]&&!q.classList.contains('q--d'))movers.push({q:q,home:[m[0],m[1]],c:m[2]});});});
  function blockers(){
    var o=[],pad=12;
    ['.nxh h1','.nxh .vsub','.nxh__cta','.nxh__pills','.nxh__tag','.dsw','a.wafab'].forEach(function(s){
      var e=document.querySelector(s);if(!e)return;var r=e.getBoundingClientRect();if(r.width)o.push([r.left-pad,r.top-pad,r.right+pad,r.bottom+pad]);});
    [].slice.call(document.querySelectorAll('.nxh__ph img')).forEach(function(im){
      var r=im.getBoundingClientRect();if(!r.width)return;
      o.push([r.left+r.width*.26,r.top-40,r.left+r.width*.74,r.top+r.height*.42]);  /* Nic's head + face */
    });
    return o;
  }
  function hits(r,bl){for(var i=0;i<bl.length;i++){var b=bl[i];if(r.left<b[2]&&r.right>b[0]&&r.top<b[3]&&r.bottom>b[1])return true;}return false;}
  /* squares that start under the fixed switcher / WhatsApp button (phones) are nudged to a clear cell, or hidden */
  function clear(){
    if(!grid.offsetWidth)return;
    var u=grid.querySelector('.q:not(.q--nsw)').offsetWidth,g=grid.getBoundingClientRect(),bl=blockers();
    movers.forEach(function(m){
      var c=cell(m.q),x=g.left+(c[0]-1)*u,y=g.top+(c[1]-1)*u;
      if(!hits({left:x,top:y,right:x+u,bottom:y+u},bl)){m.q.style.visibility='';return;}
      var ok=m.c.filter(function(n){var X=g.left+(n[0]-1)*u,Y=g.top+(n[1]-1)*u;return !hits({left:X,top:Y,right:X+u,bottom:Y+u},bl);})[0];
      if(ok){m.q.style.gridColumn=ok[0];m.q.style.gridRow=ok[1];m.q.style.visibility='';}else m.q.style.visibility='hidden';
    });
  }
  var busy=false;
  function move(){
    if(busy||document.hidden||!body.classList.contains('nx')||grid.classList.contains('is-off'))return;
    if(!grid.offsetWidth)return;
    var m=movers[Math.floor(Math.random()*movers.length)];if(!m)return;
    var u=m.q.offsetWidth,g=grid.getBoundingClientRect(),bl=blockers();
    var occ={};sq.forEach(function(q){if(q!==m.q&&q.offsetWidth){var c=cell(q);occ[c[0]+','+c[1]]=1;}});
    var cur=cell(m.q),opts=[m.home].concat(m.c).filter(function(c){
      if(c[0]===cur[0]&&c[1]===cur[1])return false;if(occ[c[0]+','+c[1]])return false;
      var x=g.left+(c[0]-1)*u,y=g.top+(c[1]-1)*u;return !hits({left:x,top:y,right:x+u,bottom:y+u},bl);});
    if(!opts.length)return;
    var n=opts[Math.floor(Math.random()*opts.length)];busy=true;
    m.q.classList.add('mv-out');
    setTimeout(function(){m.q.style.gridColumn=n[0];m.q.style.gridRow=n[1];void m.q.offsetWidth;m.q.classList.remove('mv-out');setTimeout(function(){busy=false;},1600);},1700);
  }
  setTimeout(clear,60);window.addEventListener('resize',function(){clearTimeout(clear.t);clear.t=setTimeout(clear,200);});
  var timer=setInterval(move,sm.matches?6500:4200);setTimeout(move,3600);
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){grid.classList.toggle('is-off',!es[0].isIntersecting);},{threshold:0}).observe(document.querySelector('.nxh')||grid);}
  /* 3) gentle fade + slide up on scroll: pain cards, price cards, FAQ items */
  if('IntersectionObserver' in window){
    var els=[].slice.call(document.querySelectorAll('article.wyc,.wpcs article.wpc,.wfaq details'));
    els.forEach(function(e){e.classList.add('rv');});
    var io=new IntersectionObserver(function(es){
      var k=0;es.forEach(function(en){if(!en.isIntersecting)return;var e=en.target;io.unobserve(e);
        e.style.setProperty('--rd',(k++*110)+'ms');e.classList.add('in');
        setTimeout(function(){e.classList.remove('rv','in');e.style.removeProperty('--rd');},1700+k*110);});
    },{threshold:0.12,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(e){io.observe(e);});
  }
})();

/* ---- rev G: founder video pop-up. Drop a YouTube or .mp4 link into FOUNDER_VIDEO_URL later; empty = "segera hadir" placeholder ---- */
var FOUNDER_VIDEO_URL='';
(function(){
  var ph=document.querySelector('figure.vintro__ph');if(!ph)return;
  var poster=(ph.querySelector('img.ph-v2')||ph.querySelector('img')).getAttribute('src');
  var b=document.createElement('button');b.type='button';b.className='fv';b.setAttribute('aria-haspopup','dialog');
  b.innerHTML='<span class="fv__p" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z"/></svg></span><span class="fv__l">Tonton pesan dari&nbsp;Nic</span>';
  ph.appendChild(b);
  var m=document.createElement('div');m.className='fvm';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Pesan video dari Nicholas');m.setAttribute('aria-hidden','true');
  m.innerHTML='<div class="fvm__bg" data-close></div><div class="fvm__d"><div class="fvm__f"></div><button type="button" class="fvm__x" aria-label="Tutup video" data-close><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>';
  document.body.appendChild(m);
  var f=m.querySelector('.fvm__f'),x=m.querySelector('.fvm__x'),last=null;
  function media(u){
    var y=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/);
    if(y)return '<iframe src="https://www.youtube-nocookie.com/embed/'+y[1]+'?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="Pesan dari Nicholas" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    if(/\.(mp4|webm|mov)(\?|#|$)/i.test(u))return '<video src="'+u+'" poster="'+poster+'" controls autoplay playsinline></video>';
    return '';
  }
  function fill(){
    var u=(window.FOUNDER_VIDEO_URL||FOUNDER_VIDEO_URL||'').trim(),h=u?media(u):'';
    f.innerHTML=h||'<div class="fvm__ph"><img src="'+poster+'" alt="" aria-hidden="true"><div class="fvm__dim"></div><div class="fvm__tx"><p class="fvm__t">Video segera hadir ✨</p><p class="fvm__s">Pesan dari Nic lagi disiapkan</p></div></div>';
  }
  function open(){last=document.activeElement;fill();m.setAttribute('aria-hidden','false');document.documentElement.classList.add('fv-lock');
    requestAnimationFrame(function(){m.classList.add('is-open');x.focus({preventScroll:true});});}
  function close(){if(!m.classList.contains('is-open'))return;m.classList.remove('is-open');m.setAttribute('aria-hidden','true');document.documentElement.classList.remove('fv-lock');
    setTimeout(function(){if(!m.classList.contains('is-open'))f.innerHTML='';},400);  /* stops playback */
    if(last&&last.focus)last.focus({preventScroll:true});}
  b.addEventListener('click',open);
  m.addEventListener('click',function(e){if(e.target.closest('[data-close]'))close();});
  document.addEventListener('keydown',function(e){if(!m.classList.contains('is-open'))return;if(e.key==='Escape'){e.preventDefault();close();}else if(e.key==='Tab'){e.preventDefault();x.focus();}});
  window.addEventListener('pageshow',close);
})();
