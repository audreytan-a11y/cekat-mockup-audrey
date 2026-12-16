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
