/* Tema: se o visitante escolheu, vale a escolha. Senão segue o aparelho:
   escuro quando o sistema está em modo escuro ou quando é noite no relógio local (20h às 7h). */
(function(){
  var d=document.documentElement,t=null;
  try{t=localStorage.getItem('sos-theme')}catch(e){}
  if(t!=='dark'&&t!=='light'){
    var h=new Date().getHours();
    var sysDark=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches;
    t=(sysDark||h>=20||h<7)?'dark':'light';
  }
  d.setAttribute('data-theme',t);
  if(t==='dark'){var i=document.getElementById('tab-icon');if(i)i.href='/img/tab-dark.png'}
})();
