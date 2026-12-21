/* Tema: claro por defeito; escuro só se o visitante escolheu. Corre no <head> para não piscar. */
(function(){try{var t=localStorage.getItem('sos-theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t)}catch(e){}})();
