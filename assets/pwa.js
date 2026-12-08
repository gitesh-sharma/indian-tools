(()=>{
const KEY='it_pwa_dismissed',DAY=864e5,WAIT=5000;
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))window.addEventListener('load',()=>{navigator.serviceWorker.register('/sw.js').catch(()=>{})});
const standalone=()=>(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
const dismissed=()=>{try{const t=+localStorage.getItem(KEY);return !!t&&Date.now()-t<3*DAY}catch(e){return false}};
const mark=t=>{try{localStorage.setItem(KEY,String(t||Date.now()))}catch(e){}};
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let ev=null,ready=false,box=null;
const close=()=>{if(box){box.remove();box=null}};
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x)n.textContent=x;return n};
const build=isIos=>{close();box=el('div','pwa');box.setAttribute('role','dialog');box.setAttribute('aria-label','Install Indian Tools');
 const img=el('img');img.src='/assets/images/appstore/android/launchericon-96x96.png';img.alt='';img.width=44;img.height=44;
 const txt=el('div','pwat');txt.appendChild(el('b','','Install Indian Tools'));txt.appendChild(document.createTextNode(isIos?'Tap the Share button, then “Add to Home Screen” for one-tap access to free tools.':'Add it to your home screen for one-tap access to free tools, even on a slow connection.'));
 const bt=el('div','pwab'),no=el('button','ghost',isIos?'Got it':'Not now');no.type='button';no.onclick=()=>{mark();close()};
 if(!isIos){const ok=el('button','','Install');ok.type='button';ok.onclick=async()=>{const e=ev;ev=null;if(!e){close();return}try{e.prompt();const r=await e.userChoice;if(r&&r.outcome==='accepted')close();else{mark();close()}}catch(x){close()}};bt.appendChild(ok)}
 bt.appendChild(no);box.append(img,txt,bt);document.body.appendChild(box);const f=box.querySelector('button');if(f)f.focus({preventScroll:true})};
const show=()=>{if(box||standalone()||dismissed())return;if(ev)build(false);else if(ios)build(true)};
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;if(ready)show()});
window.addEventListener('appinstalled',()=>{ev=null;mark(Date.now()+365*DAY);close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box){mark();close()}});
setTimeout(()=>{ready=true;show()},WAIT);
})();
