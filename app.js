const $ = (s) => document.querySelector(s);
const dialog = $('#server-dialog');
const serverInput = $('#server-url');
const savedMessage = $('#saved-message');
const toast = $('#toast');
let deferredInstall = null;
function showToast(message){toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2600)}
function openServerDialog(){savedMessage.textContent='';try{serverInput.value=localStorage.getItem('mattaflix-server')||'http://192.168.0.33:8787'}catch{}dialog.showModal()}
$('#connection-button').addEventListener('click',openServerDialog);
$('#configure-button').addEventListener('click',openServerDialog);
$('#server-form').addEventListener('submit',(event)=>{if(event.submitter?.id!=='save-server')return;event.preventDefault();const value=serverInput.value.trim();if(!value){savedMessage.textContent='Please enter a server address.';return}try{localStorage.setItem('mattaflix-server',value)}catch{}savedMessage.textContent='Address saved on this device. Server connection will be enabled in a later release.';showToast('Server address saved')});
$('#explore-button').addEventListener('click',()=>$('#library-section').scrollIntoView({behavior:'smooth'}));
function setView(view){document.querySelectorAll('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.view===view));const labels={films:'Films',tv:'TV Shows',misc:'Misc'};if(view==='home'){window.scrollTo({top:0,behavior:'smooth'});$('#results-section').hidden=true;$('#library-section').hidden=false;$('#recent-section').hidden=false;return}$('#library-section').hidden=true;$('#recent-section').hidden=true;$('#results-section').hidden=false;$('#results-title').textContent=labels[view]||'Your library';$('#results-kicker').textContent='THE COLLECTION';$('#results-count').textContent='';$('#media-grid').innerHTML='';$('#results-empty').hidden=false;$('#results-section').scrollIntoView({behavior:'smooth',block:'start'})}
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.view)));
$('#search-toggle').addEventListener('click',()=>showToast('Library search arrives when the server catalogue is connected.'));
window.addEventListener('beforeinstallprompt',(event)=>{event.preventDefault();deferredInstall=event;$('#install-button').hidden=false});
$('#install-button').addEventListener('click',async()=>{if(!deferredInstall){showToast('Use Chrome menu → Install app or Add to Home screen.');return}deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;$('#install-button').hidden=true});
window.addEventListener('appinstalled',()=>showToast('Mattflix installed. Enjoy movie night!'));
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(err=>console.warn('Service worker registration failed',err)))}
try{const saved=localStorage.getItem('mattaflix-server');if(saved)serverInput.value=saved}catch{}