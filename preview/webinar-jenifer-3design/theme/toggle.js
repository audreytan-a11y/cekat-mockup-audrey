/* MOCKUP ONLY: light/dark switch — swaps the two stylesheet stacks, remembers the choice */
(function(){
  var K='e4b-theme',H=document.documentElement,B=document.querySelector('.thbtn');
  function apply(t){
    H.setAttribute('data-theme',t);
    document.querySelectorAll('[data-th]').forEach(function(el){el.media=(el.getAttribute('data-th')===t)?'all':'not all';});
    if(B){B.setAttribute('aria-label',t==='light'?'Ganti ke mode gelap':'Ganti ke mode terang');B.setAttribute('aria-pressed',t==='dark'?'true':'false');}
    var m=document.querySelector('meta[name=theme-color]'); if(m) m.content=t==='light'?'#F5F8FE':'#06142E';
  }
  apply(H.getAttribute('data-theme')||'light');
  if(B) B.addEventListener('click',function(){
    var t=H.getAttribute('data-theme')==='dark'?'light':'dark';
    H.classList.add('th-anim'); apply(t);
    try{localStorage.setItem(K,t);}catch(e){}
    clearTimeout(B._t); B._t=setTimeout(function(){H.classList.remove('th-anim');},600);
    window.dispatchEvent(new Event('resize'));
  });
})();
