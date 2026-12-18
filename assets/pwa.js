(()=>{
const KEY='it_pwa_dismissed',DAY=864e5,WAIT=5000;
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))window.addEventListener('load',()=>{navigator.serviceWorker.register('/sw.js').catch(()=>{})});
const ua=navigator.userAgent||'',force=/[?&]pwa=1\b/.test(location.search);
const ios=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),android=/android/i.test(ua),inApp=/FBAN|FBAV|Instagram|Snapchat|Line\/|MicroMessenger|LinkedInApp|Twitter/i.test(ua);
const standalone=()=>(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
const dismissed=()=>{try{return Date.now()<+localStorage.getItem(KEY)}catch(e){return false}};
const hide=ms=>{try{localStorage.setItem(KEY,String(Date.now()+ms))}catch(e){}};
let ev=null,ready=false,box=null;
const close=()=>{if(box){box.remove();box=null}};
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x)n.textContent=x;return n};
const TEXT={prompt:'Add it to your home screen for one-tap access to free tools, even on a slow connection.',ios:'Tap the Share button, then “Add to Home Screen” for one-tap access to free tools.',android:'Tap the browser menu (⋮), then choose “Install app” or “Add to Home screen” for one-tap access to free tools.',desktop:'Use the install icon in the address bar (Chrome or Edge), or open the browser menu and choose “Install Indian Tools”.'};
const build=k=>{close();box=el('div','pwa');box.dataset.k=k;box.setAttribute('role','dialog');box.setAttribute('aria-label','Install Indian Tools');
 const img=el('img');img.src='/assets/images/appstore/android/launchericon-96x96.png';img.alt='';img.width=44;img.height=44;
 const txt=el('div','pwat');txt.appendChild(el('b','','Install Indian Tools'));txt.appendChild(document.createTextNode(TEXT[k]));
 const bt=el('div','pwab'),no=el('button','ghost','Not now');no.type='button';no.onclick=()=>{hide(DAY);close()};
 if(k==='prompt'){const ok=el('button','','Install');ok.type='button';ok.onclick=async()=>{const e=ev;ev=null;if(!e){close();return}try{e.prompt();const r=await e.userChoice;if(r&&r.outcome==='accepted')close();else{hide(DAY);close()}}catch(x){close()}};bt.appendChild(ok);bt.appendChild(no)}
 else{const have=el('button','','Already installed');have.type='button';have.onclick=()=>{hide(365*DAY);close()};bt.appendChild(have);bt.appendChild(no)}
 box.append(img,txt,bt);document.body.appendChild(box);const f=box.querySelector('button');if(f)f.focus({preventScroll:true})};
const kind=()=>ev?'prompt':ios?'ios':android?'android':force?'desktop':null;
const show=()=>{if(box||standalone()||(!force&&(dismissed()||inApp)))return;const k=kind();if(k)build(k)};
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;if(ready){if(box&&box.dataset.k!=='prompt')close();show()}});
window.addEventListener('appinstalled',()=>{ev=null;hide(365*DAY);close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box){hide(DAY);close()}});
setTimeout(()=>{ready=true;show()},WAIT);
})();
