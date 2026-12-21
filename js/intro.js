/* A intro da logo passa sempre que o site abre ou recarrega. Um clique ou tecla salta-a. */
(function(){var i=document.getElementById('intro');if(!i)return;
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(rm){i.parentNode.removeChild(i);return}
document.documentElement.classList.add('has-intro');
var gone=false;
function done(){if(gone)return;gone=true;i.classList.add('out');document.documentElement.classList.remove('has-intro');document.dispatchEvent(new Event('intro-done'));setTimeout(function(){if(i.parentNode)i.parentNode.removeChild(i)},800)}
setTimeout(done,3200);i.addEventListener('click',done);document.addEventListener('keydown',done,{once:true});
})();
