/* MOCKUP ONLY: hero backdrop disc — top edge at Nic's eyebrow line (≈18% down the cut-out), rings concentric */
(function(){
  var EB=0.18;
  function place(){
    var v=document.querySelector('.vepic'); if(!v) return;
    var i=v.querySelector('img'); if(!i) return;
    var rv=v.getBoundingClientRect(), ri=i.getBoundingClientRect();
    if(!ri.height) return;
    var ds=Math.min(rv.width*0.88,560);
    v.style.setProperty('--dt',Math.round(ri.top-rv.top+ri.height*EB)+'px');
    v.style.setProperty('--ds',Math.round(ds)+'px');
    v.classList.add('has-disc');
  }
  var i=document.querySelector('.vepic img');
  if(i && !i.complete) i.addEventListener('load',place);
  window.addEventListener('resize',place);
  if('ResizeObserver' in window && i) new ResizeObserver(place).observe(i);
  if(document.readyState!=='loading') place(); else document.addEventListener('DOMContentLoaded',place);
})();
