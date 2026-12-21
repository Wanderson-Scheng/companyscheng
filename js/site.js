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
  /* endereços: início em "/", restantes com o nome da página na língua atual */
  var SLUG={inicio:{pt:'',en:''},empresa:{pt:'empresa',en:'company'},estudio:{pt:'estudio',en:'studio'},trabalhos:{pt:'trabalhos',en:'work'},sobre:{pt:'sobre',en:'about'},contacto:{pt:'contacto',en:'contact'}};
  function pathFor(id,l){var s=SLUG[id]?SLUG[id][l]:'';return '/'+s}
  function fromPath(){
    var seg=location.pathname.replace(/^\/+|\/+$/g,'').toLowerCase();
    if(!seg)return {id:'inicio',lang:null};
    for(var id in SLUG){if(SLUG[id].pt===seg)return {id:id,lang:'pt'};if(SLUG[id].en===seg)return {id:id,lang:'en'}}
    return {id:'inicio',lang:null};
  }
  var canon=document.querySelector('link[rel="canonical"]');
  function setIcon(){var i=document.getElementById('tab-icon');if(i)i.href=root.getAttribute('data-theme')==='dark'?'/img/tab-dark.png':'/img/tab-light.png'}
  function syncLinks(){
    document.querySelectorAll('a[data-page]').forEach(function(a){a.setAttribute('href',pathFor(a.getAttribute('data-page'),lang))});
  }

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
    var id=fromPath().id;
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
      if(a.getAttribute('data-page')===id){a.setAttribute('aria-current','page')}else{a.removeAttribute('aria-current')}
    });
    var ar=target.getAttribute('data-art');
    art.style.setProperty('--art',ar?'url('+ar+')':'none');
    art.style.setProperty('--art-pos',target.getAttribute('data-pos'));
    art.style.setProperty('--art-pos-m',target.getAttribute('data-pos-m'));
    paint();
    window.scrollTo(0,0);
    window.dispatchEvent(new Event('resize'));
  }
  function setLang(l,save){
    lang=l;
    texts.forEach(function(n){n.innerHTML=n.getAttribute(l==='en'?'data-en':'data-pt')});
    alts.forEach(function(n){n.setAttribute(n.tagName==='VIDEO'?'aria-label':'alt',n.getAttribute(l==='en'?'data-alt-en':'data-alt-pt'))});
    root.lang=l==='en'?'en':'pt-PT';
    document.getElementById('btn-pt').setAttribute('aria-pressed',l==='pt');
    document.getElementById('btn-en').setAttribute('aria-pressed',l==='en');
    if(save){try{localStorage.setItem('sos-lang',l)}catch(e){}}
    syncLinks();
    if(current){var id=current.id.slice(2),want=pathFor(id,l);if(location.pathname!==want)history.replaceState(null,'',want)}
    if(canon)canon.href='https://www.companyscheng.com'+location.pathname;
    paint();
  }
  function setTheme(t){
    root.setAttribute('data-theme',t);
    try{localStorage.setItem('sos-theme',t)}catch(e){}
    setIcon();
    document.getElementById('btn-theme').setAttribute('aria-pressed',t==='dark');
  }
  document.getElementById('btn-pt').addEventListener('click',function(){setLang('pt',true)});
  document.getElementById('btn-en').addEventListener('click',function(){setLang('en',true)});
  document.getElementById('btn-theme').addEventListener('click',function(){setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark')});
  document.getElementById('btn-theme').setAttribute('aria-pressed',root.getAttribute('data-theme')==='dark');
  /* sem escolha guardada: acompanha a mudança de modo do aparelho enquanto a página está aberta */
  if(window.matchMedia){var mq=matchMedia('(prefers-color-scheme: dark)');var onChange=function(){var saved=null;try{saved=localStorage.getItem('sos-theme')}catch(e){}if(!saved){var h=new Date().getHours();root.setAttribute('data-theme',(mq.matches||h>=20||h<7)?'dark':'light');setIcon();document.getElementById('btn-theme').setAttribute('aria-pressed',root.getAttribute('data-theme')==='dark')}};if(mq.addEventListener)mq.addEventListener('change',onChange)}
  /* cliques nos links internos: muda de página sem recarregar */
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[data-page]');
    if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
    e.preventDefault();
    /* nos botões do início: a pílula desliza primeiro até ao botão tocado, depois muda de página */
    var go=a.closest('.go.ready');
    if(go&&!a.classList.contains('on-pill')&&!reduce){a.dispatchEvent(new Event('mouseenter'));setTimeout(function(){a.click()},380);return}
    /* a linha da aba começa a crescer logo no clique, durante a transição */
    var pg=a.getAttribute('data-page');
    tabs.forEach(function(t){if(t.getAttribute('data-page')===pg){t.setAttribute('aria-current','page')}else{t.removeAttribute('aria-current')}});
    var to=pathFor(a.getAttribute('data-page'),lang);
    if(location.pathname!==to)history.pushState(null,'',to);
    if(canon)canon.href='https://www.companyscheng.com'+to;
    route();
  });
  window.addEventListener('popstate',route);
  /* endereços antigos com # passam para o caminho novo */
  var h=(location.hash||'').slice(1);
  if(SLUG[h]){history.replaceState(null,'',pathFor(h,'pt'))}
  var start=fromPath();
  var saved=null;try{saved=localStorage.getItem('sos-lang')}catch(e){}
  var startLang=start.lang||(saved==='en'?'en':'pt');
  setIcon();
  if(startLang==='en')setLang('en',false);else{syncLinks();if(canon)canon.href='https://www.companyscheng.com'+location.pathname}
  /* vídeos: começam sozinhos quando aparecem no ecrã e param quando saem */
  var clips=document.querySelectorAll('video.clip');
  /* se o aparelho não deixa tocar sozinho (modo de pouca energia, movimento reduzido),
     mostra os controlos para a pessoa tocar no play em vez de ficar uma imagem parada */
  function manual(v){v.controls=true;v.preload='metadata'}
  if(reduce||!('IntersectionObserver' in window))clips.forEach(manual);
  if(!reduce&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      var v=e.target;
      if(v.controls)return;
      if(e.isIntersecting&&e.intersectionRatio>=.45){v.preload='auto';var p=v.play();if(p&&p.catch)p.catch(function(err){if(err&&err.name==='NotAllowedError')manual(v)})}else{v.pause()}
    })},{threshold:[0,.45]});
    clips.forEach(function(v){io.observe(v)});
    document.addEventListener('visibilitychange',function(){if(document.hidden)clips.forEach(function(v){v.pause()})});
  }
  /* pílula: segue o rato ou o foco entre os botões e volta ao principal */
  document.querySelectorAll('.go').forEach(function(go){
    var pill=go.querySelector('.pill');if(!pill)return;
    var items=go.querySelectorAll('a'),home=go.querySelector('.btn');
    function to(el){
      if(!el.offsetWidth)return;
      pill.style.setProperty('--pw',el.offsetWidth+'px');
      pill.style.setProperty('--px',el.offsetLeft+'px');
      pill.style.setProperty('--py',(el.offsetTop+(el.offsetHeight-pill.offsetHeight)/2)+'px');
      items.forEach(function(a){a.classList.toggle('on-pill',a===el)});
    }
    go.classList.add('ready');
    var touched=0;go.addEventListener('touchstart',function(){touched=Date.now()},{passive:true});
    items.forEach(function(a){a.addEventListener('mouseenter',function(e){if(e.isTrusted&&Date.now()-touched<800)return;to(a)});a.addEventListener('focus',function(){to(a)})});
    go.addEventListener('mouseleave',function(){to(home)});
    go.addEventListener('focusout',function(e){if(!go.contains(e.relatedTarget))to(home)});
    var place=function(){var c=go.querySelector('.on-pill')||home;var t=pill.style.transition;pill.style.transition='none';to(c);void pill.offsetWidth;pill.style.transition=t};
    window.addEventListener('resize',place);document.addEventListener('intro-done',place);window.addEventListener('load',place);
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(place);
    place();
  });
  document.addEventListener('intro-done',function(){if(current)play(current)});
  route();
})();
