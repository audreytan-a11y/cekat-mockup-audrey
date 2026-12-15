(function(){
  var T=new Date("2027-01-16T00:00:00+07:00").getTime(); // 16 Jan 2027, jam mulai TBD (countdown ke awal hari)
  var ids=["d","h","m","s"].map(function(k){return document.getElementById("cd-"+k)});
  function p(n){return n<10?"0"+n:""+n}
  function tick(){
    var s=Math.max(0,Math.floor((T-Date.now())/1000));
    var v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];
    for(var i=0;i<4;i++)ids[i].textContent=p(v[i]);
  }
  tick();setInterval(tick,1000);
  // Registration link TBD: placeholder. Swap REG_URL when ready.
  var REG_URL="#";
  document.querySelectorAll("[data-reg]").forEach(function(a){
    if(REG_URL!=="#")a.href=REG_URL;
    else a.addEventListener("click",function(e){ if(a.getAttribute("href")==="#")e.preventDefault(); if(a.getAttribute("href")==="#daftar"){} });
  });
  // sticky CTA on mobile: show after hero, hide near final CTA
  var st=document.getElementById("sticky"),hero=document.querySelector(".hero"),fin=document.getElementById("daftar");
  if("IntersectionObserver"in window){
    var vis={h:true,f:false};
    function up(){var on=!vis.h&&!vis.f;st.classList.toggle("on",on);st.setAttribute("aria-hidden",on?"false":"true");st.querySelector("a").tabIndex=on?0:-1}
    new IntersectionObserver(function(e){vis.h=e[0].isIntersecting;up()},{threshold:0}).observe(hero);
    new IntersectionObserver(function(e){vis.f=e[0].isIntersecting;up()},{threshold:0}).observe(fin);
  }
})();
(function(){var n=document.querySelector('.nav');if(!n)return;function u(){n.classList.toggle('nav--s',window.scrollY>40)}u();window.addEventListener('scroll',u,{passive:true})})();
