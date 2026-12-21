/* A intro da logo passa só uma vez por visitante. */
(function(){var i=document.getElementById('intro'),seen=false;if(!i)return;
try{seen=localStorage.getItem('sos-intro')==='1'||sessionStorage.getItem('sos-intro')==='1'}catch(e){}
try{var nv=performance.getEntriesByType('navigation')[0];if(nv&&(nv.type==='reload'||nv.type==='back_forward'))seen=true}catch(e){}
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function mark(){try{localStorage.setItem('sos-intro','1')}catch(e){}try{sessionStorage.setItem('sos-intro','1')}catch(e){}}
if(seen||rm){mark();i.parentNode.removeChild(i);return}
mark();document.documentElement.classList.add('has-intro');
function done(){i.classList.add('out');document.documentElement.classList.remove('has-intro');document.dispatchEvent(new Event('intro-done'));setTimeout(function(){if(i.parentNode)i.parentNode.removeChild(i)},800)}
setTimeout(done,3200);i.addEventListener('click',done);document.addEventListener('keydown',done,{once:true});
})();
