(function(){
  var html=document.documentElement, btn=document.getElementById('lang');
  function setLang(l){
    html.lang=l;
    document.querySelectorAll('.t').forEach(function(e){e.textContent=e.getAttribute('data-'+l)});
    btn.textContent=l==='es'?'EN':'ES';
    try{localStorage.setItem('dantana-lang',l)}catch(e){}
  }
  btn.addEventListener('click',function(){setLang(html.lang==='es'?'en':'es')});
  var saved=null;try{saved=localStorage.getItem('dantana-lang')}catch(e){}
  if(saved==='en')setLang('en');
  var b=document.getElementById('burger'),m=document.getElementById('menu');
  b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  m.addEventListener('click',function(e){if(e.target.tagName==='A')m.classList.remove('open')});
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});
    els.forEach(function(e){io.observe(e)});
  }else{els.forEach(function(e){e.classList.add('in')})}
})();
