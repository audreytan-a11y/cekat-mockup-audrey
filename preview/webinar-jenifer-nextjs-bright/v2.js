(function(){
  var T=new Date(document.body.getAttribute("data-cd")||"2027-01-16T00:00:00+07:00").getTime();
  function p(n){return n<10?"0"+n:""+n}
  function set(c,v){document.querySelectorAll("."+c).forEach(function(e){e.textContent=v})}
  function tick(){var s=Math.max(0,Math.floor((T-Date.now())/1000));
    set("cdd",p(Math.floor(s/86400)));set("cdh",p(Math.floor(s%86400/3600)));set("cdm",p(Math.floor(s%3600/60)));set("cds",p(s%60))}
  tick();setInterval(tick,1000);
  document.querySelectorAll("[data-reg]").forEach(function(a){a.addEventListener("click",function(e){if(a.getAttribute("href")==="#")e.preventDefault()})});
  var n=document.querySelector(".nav");
  function u(){if(n)n.classList.toggle("nav--s",window.scrollY>40)}u();window.addEventListener("scroll",u,{passive:true});
  var st=document.getElementById("sticky"),hero=document.querySelector(".vh"),fin=document.getElementById("daftar");
  if(st&&hero&&"IntersectionObserver"in window){
    var vis={h:true,f:false};
    function up(){var on=!vis.h&&!vis.f;st.classList.toggle("on",on);st.setAttribute("aria-hidden",on?"false":"true");st.querySelector("a").tabIndex=on?0:-1}
    new IntersectionObserver(function(e){vis.h=e[0].isIntersecting;up()},{threshold:0}).observe(hero);
    if(fin)new IntersectionObserver(function(e){vis.f=e[0].isIntersecting;up()},{threshold:0}).observe(fin);
  }
})();
