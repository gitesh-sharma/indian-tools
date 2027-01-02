(()=>{
const d=document,R=d.documentElement,app=R.classList.contains('pwa-app'),inst=R.classList.contains('pwa-installed');
const $=(s,r=d)=>r.querySelector(s),E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const el=(t,c,h)=>{const n=d.createElement(t);if(c)n.className=c;if(h!==undefined)n.innerHTML=h;return n};
const KS='it_saved',saved=()=>{try{return JSON.parse(localStorage.getItem(KS)||'[]')}catch(e){return[]}},put=a=>{try{localStorage.setItem(KS,JSON.stringify(a))}catch(e){}};
const flip=s=>{const a=saved(),i=a.indexOf(s);i<0?a.push(s):a.splice(i,1);put(a);d.dispatchEvent(new CustomEvent('it-saved'));return i<0};
if(!app)return;
const S='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
const IC={home:S+'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',explore:S+'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',saved:S+'<path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>'};
const path=location.pathname,isHome=path==='/'||path==='/index.html';
const bar=el('nav','appbar',[['home','Home'],['explore','Explore'],['saved','Saved']].map(t=>`<a href="/#${t[0]}" data-tab="${t[0]}"><i class="appic">${IC[t[0]]}${t[0]==='saved'?'<b class="appbadge" hidden></b>':''}</i><span>${t[1]}</span></a>`).join(''));bar.setAttribute('aria-label','App navigation');d.body.appendChild(bar);
const badge=()=>{const n=saved().length,a=bar.querySelector('[data-tab="saved"]'),b=a&&a.querySelector('.appbadge');if(!b)return;b.hidden=n<1;b.textContent=n<1?'':(n>9?'9+':String(n));a.setAttribute('aria-label',n?'Saved, '+n+' tool'+(n===1?'':'s'):'Saved')};d.addEventListener('it-saved',badge);window.addEventListener('storage',badge);badge();
const tab=v=>bar.querySelectorAll('a').forEach(a=>{const on=a.dataset.tab===v;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
/* tool pages: a Save button next to the title */
if(!isHome){const m=path.match(/^\/tools\/[^/]+\/([^/]+)\/?$/),intro=$('.toolintro');if(m&&intro){const s=m[1],b=el('button','appsave','');b.type='button';const paint=()=>{const on=saved().includes(s);b.setAttribute('aria-pressed',String(on));b.textContent=on?'♥ Saved':'♡ Save'};paint();b.onclick=()=>{flip(s);paint()};intro.appendChild(b)}return}
if(typeof tools==='undefined'||typeof categories==='undefined')return;
const WORK=tools.filter(t=>t[4]==='working'),bySlug=Object.fromEntries(WORK.map(t=>[t[3],t]));
const icon=c=>{const k=categories.find(x=>x[3]===c);return k?k[2]:'+'};
const card=(t,heart)=>{const a=`<a class="acard" href="${turl(t)}"><span class="aci">${E(icon(t[1]))}</span><span class="aca">↗</span><strong>${E(t[0])}</strong><p>${E(t[2])}</p></a>`;if(!heart)return a;const on=saved().includes(t[3]);return`<div class="acardw">${a}<button type="button" class="aheart" data-save="${t[3]}" aria-pressed="${on}" aria-label="${on?'Remove from saved':'Save'}: ${E(t[0])}">${on?'♥':'♡'}</button></div>`};
const POP=['age-calculator','image-to-pdf','percentage-calculator','image-compressor','qr-code-generator','gst-calculator','word-counter','pdf-merge'];
const st={cat:'all',q:'',focus:false};
const mainEl=$('main'),root=el('div','appshell');root.id='appRoot';mainEl.parentNode.insertBefore(root,mainEl);
const SEARCH='<label class="asearch"><span>⌕</span><input id="aq" type="search" placeholder="Search tools — PDF, age, image..." autocomplete="off" aria-label="Search tools" VALUE><kbd>/</kbd></label>';
const views={
 home:()=>`<section class="ahero"><div class="eyebrow">YOUR EVERYDAY TOOLKIT</div><h1>Good tools. <em>Right in your pocket.</em></h1><p class="lead">Simple, useful utilities for everyday tasks. Find what you need and get it done.</p><span class="achip2"><b>✦</b> Free to use <i>·</i> No account required</span></section>${SEARCH.replace(' VALUE','')}<div class="ahead"><div><div class="eyebrow">PICK A CATEGORY</div><h2>Explore by purpose</h2></div><a href="/#explore">See all</a></div><div class="acats">${categories.map(c=>`<button type="button" class="acat" data-cat="${c[3]}"><i>${E(c[2])}</i><b>${E(c[0])}</b><span>${WORK.filter(t=>t[1]===c[3]).length} tools</span></button>`).join('')}</div><div class="ahead"><div><div class="eyebrow">A GOOD PLACE TO START</div><h2>Popular tools</h2></div><a href="/#explore">View all ↗</a></div><div class="agrid">${POP.map(s=>bySlug[s]).filter(Boolean).map(t=>card(t)).join('')}</div><div class="abanner"><img src="/assets/images/appstore/android/launchericon-96x96.png" width="40" height="40" alt=""><div><strong>Useful Tools. Less Effort.</strong><small>Independent, free online utilities by Indian Tools.</small></div></div>`,
 explore:()=>`<div class="eyebrow">ALL TOOLS</div><h2 class="atitle">Explore tools</h2>${SEARCH.replace('VALUE','value="'+E(st.q)+'"')}<div class="achips" id="achips"></div><p class="acount" id="acount" role="status"></p><div class="agrid" id="agrid"></div>`,
 saved:()=>{const s=saved().map(x=>bySlug[x]).filter(Boolean);return`<div class="eyebrow">YOUR LIST</div><h2 class="atitle">Saved tools</h2>`+(s.length?`<div class="agrid" id="sgrid">${s.map(t=>card(t,true)).join('')}</div>`:`<div class="aempty"><p>No saved tools yet.</p><small>Tap ♡ on any tool to keep it here for quick access.</small><a class="alink" href="/#explore">Browse tools →</a></div>`)}};
const drawList=()=>{const q=st.q.trim().toLowerCase(),list=WORK.filter(t=>(st.cat==='all'||t[1]===st.cat)&&(!q||t.join(' ').toLowerCase().includes(q)));$('#achips',root).innerHTML=`<button type="button" class="achip${st.cat==='all'?' on':''}" data-cat="all">All</button>`+categories.map(c=>`<button type="button" class="achip${st.cat===c[3]?' on':''}" data-cat="${c[3]}">${E(c[0])}</button>`).join('');$('#acount',root).textContent=list.length+' tool'+(list.length===1?'':'s');$('#agrid',root).innerHTML=list.map(t=>card(t,true)).join('')||'<div class="aempty"><p>No matching tools found.</p></div>'};
const show=()=>{const h=location.hash.replace('#','').split(':')[0],v=['explore','saved'].includes(h)?h:'home';root.innerHTML=views[v]();root.dataset.view=v;tab(v);
 if(v==='explore'){drawList();$('#aq',root).addEventListener('input',e=>{st.q=e.target.value;drawList()});if(st.focus){const i=$('#aq',root);i.focus();i.setSelectionRange(i.value.length,i.value.length);st.focus=false}}
 else if(v==='home')$('#aq',root).addEventListener('input',e=>{st.q=e.target.value;if(st.q.trim()){st.cat='all';st.focus=true;location.hash='#explore'}});
 try{window.scrollTo(0,0)}catch(e){}};
root.addEventListener('click',e=>{
 const sv=e.target.closest('[data-save]');if(sv){const on=flip(sv.dataset.save);sv.setAttribute('aria-pressed',String(on));sv.textContent=on?'♥':'♡';if(root.dataset.view==='saved'&&!on){sv.closest('.acardw').remove();if(!$('#sgrid .acardw',root))show()}return}
 const c=e.target.closest('[data-cat]');if(c){st.cat=c.dataset.cat;if(root.dataset.view==='explore')drawList();else location.hash='#explore';return}
});
d.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA/.test((d.activeElement||{}).tagName||'')){const i=$('#aq',root);if(i){e.preventDefault();e.stopImmediatePropagation();i.focus()}}},true);
window.addEventListener('hashchange',show);show();
})();
