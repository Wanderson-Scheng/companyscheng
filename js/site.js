(function(){
  var root=document.documentElement;
  var lang='pt';
  var texts=document.querySelectorAll('[data-en]');
  texts.forEach(function(n){n.setAttribute('data-pt',n.innerHTML)});
  var alts=document.querySelectorAll('[data-alt-en]');
  alts.forEach(function(n){n.setAttribute('data-alt-pt',n.getAttribute(n.tagName==='VIDEO'?'aria-label':'alt'))});
  var pages=document.querySelectorAll('.page');
  var tabs=document.querySelectorAll('.tabs a');
  var art=document.getElementById('art');
  var cap=document.getElementById('caption');
  var current=null;

  function paint(){
    if(!current)return;
    document.title=current.getAttribute(lang==='en'?'data-title-en':'data-title');
    cap.textContent=current.getAttribute(lang==='en'?'data-cap-en':'data-cap')||'';
  }
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timer=null;
  function stagger(page){
    page.querySelectorAll('.rows,.works,.gallery').forEach(function(list){
      Array.prototype.forEach.call(list.children,function(el,i){el.style.setProperty('--i',i)});
    });
  }
  pages.forEach(stagger);
  function play(page){page.classList.remove('play');void page.offsetWidth;page.classList.add('play')}
  function route(){
    var id=(location.hash||'#inicio').slice(1);
    var target=document.getElementById('p-'+id);
    if(!target){id='inicio';target=document.getElementById('p-inicio')}
    var prev=current;
    if(prev&&prev!==target&&!reduce){
      clearTimeout(timer);
      prev.classList.add('leaving');art.classList.add('swap');
      timer=setTimeout(function(){prev.classList.remove('leaving','play');show(target,id)},220);
      return;
    }
    show(target,id);
  }
  function show(target,id){
    current=target;
    pages.forEach(function(p){p.classList.toggle('on',p===target);if(p!==target)p.classList.remove('play','leaving')});
    play(target);
    requestAnimationFrame(function(){art.classList.remove('swap')});
    tabs.forEach(function(a){
      if(a.getAttribute('href')==='#'+id){a.setAttribute('aria-current','page')}else{a.removeAttribute('aria-current')}
    });
    var ar=target.getAttribute('data-art');
    art.style.setProperty('--art',ar?'url('+ar+')':'none');
    art.style.setProperty('--art-pos',target.getAttribute('data-pos'));
    art.style.setProperty('--art-pos-m',target.getAttribute('data-pos-m'));
    paint();
    window.scrollTo(0,0);
  }
  function setLang(l,save){
    lang=l;
    texts.forEach(function(n){n.innerHTML=n.getAttribute(l==='en'?'data-en':'data-pt')});
    alts.forEach(function(n){n.setAttribute(n.tagName==='VIDEO'?'aria-label':'alt',n.getAttribute(l==='en'?'data-alt-en':'data-alt-pt'))});
    root.lang=l==='en'?'en':'pt-PT';
    document.getElementById('btn-pt').setAttribute('aria-pressed',l==='pt');
    document.getElementById('btn-en').setAttribute('aria-pressed',l==='en');
    if(save){try{localStorage.setItem('sos-lang',l)}catch(e){}}
    paint();
  }
  function setTheme(t){
    root.setAttribute('data-theme',t);
    try{localStorage.setItem('sos-theme',t)}catch(e){}
    document.getElementById('btn-theme').setAttribute('aria-pressed',t==='dark');
  }
  document.getElementById('btn-pt').addEventListener('click',function(){setLang('pt',true)});
  document.getElementById('btn-en').addEventListener('click',function(){setLang('en',true)});
  document.getElementById('btn-theme').addEventListener('click',function(){setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark')});
  document.getElementById('btn-theme').setAttribute('aria-pressed',root.getAttribute('data-theme')==='dark');
  /* sem escolha guardada: acompanha a mudança de modo do aparelho enquanto a página está aberta */
  if(window.matchMedia){var mq=matchMedia('(prefers-color-scheme: dark)');var onChange=function(){var saved=null;try{saved=localStorage.getItem('sos-theme')}catch(e){}if(!saved){var h=new Date().getHours();root.setAttribute('data-theme',(mq.matches||h>=20||h<7)?'dark':'light');document.getElementById('btn-theme').setAttribute('aria-pressed',root.getAttribute('data-theme')==='dark')}};if(mq.addEventListener)mq.addEventListener('change',onChange)}
  window.addEventListener('hashchange',route);
  var saved=null;try{saved=localStorage.getItem('sos-lang')}catch(e){}
  if(saved==='en')setLang('en',false);
  /* vídeos: começam sozinhos quando aparecem no ecrã e param quando saem */
  var clips=document.querySelectorAll('video.clip');
  if(!reduce&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      var v=e.target;
      if(e.isIntersecting&&e.intersectionRatio>=.45){v.preload='auto';var p=v.play();if(p&&p.catch)p.catch(function(){})}else{v.pause()}
    })},{threshold:[0,.45]});
    clips.forEach(function(v){io.observe(v)});
    document.addEventListener('visibilitychange',function(){if(document.hidden)clips.forEach(function(v){v.pause()})});
  }
  document.addEventListener('intro-done',function(){if(current)play(current)});
  route();
})();
