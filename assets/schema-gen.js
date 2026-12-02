(()=>{
const $=(s,r=document)=>r.querySelector(s),E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LN=v=>String(v).split('\n').map(x=>x.trim()).filter(Boolean),PS=l=>l.split('|').map(x=>x.trim());
const NEST={author:'Person',creator:'Person',performer:'Person',publisher:'Organization',organizer:'Organization',provider:'Organization',brand:'Brand',offers:'Offer',aggregateRating:'AggregateRating',review:'Review',reviewRating:'Rating',address:'PostalAddress',geo:'GeoCoordinates',location:'Place',hiringOrganization:'Organization',contactPoint:'ContactPoint',nutrition:'NutritionInformation',itemReviewed:'Thing'};
const BU={
breadcrumb:v=>LN(v).map((l,i)=>{const[a,b]=PS(l),o={'@type':'ListItem',position:i+1,name:a};if(b)o.item=b;return o}),
urls:v=>LN(v).map((l,i)=>({'@type':'ListItem',position:i+1,url:l})),
faq:v=>LN(v).map(l=>{const[q,...a]=PS(l);return{'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a.join(' | ')}}}),
steps:v=>LN(v).map(l=>{const[a,b]=PS(l);return b?{'@type':'HowToStep',name:a,text:b}:{'@type':'HowToStep',text:a}}),
eduqa:v=>LN(v).map(l=>{const[q,...a]=PS(l);return{'@type':'Question',eduQuestionType:'Flashcard',text:q,acceptedAnswer:{'@type':'Answer',text:a.join(' | ')}}}),
clips:v=>LN(v).map(l=>{const[n,s,u]=PS(l);return{'@type':'Clip',name:n,startOffset:+s||0,url:u}}),
courses:v=>LN(v).map((l,i)=>{const[n,d,p,u]=PS(l);return{'@type':'ListItem',position:i+1,item:{'@type':'Course',name:n,description:d,url:u,provider:{'@type':'Organization',name:p}}}}),
tiers:v=>LN(v).map(l=>{const[n,b]=PS(l),o={'@type':'MemberProgramTier',name:n};if(b)o.hasTierBenefit='https://schema.org/'+b;return o}),
variants:v=>LN(v).map(l=>{const[s,n,c,z,p,cur]=PS(l),o={'@type':'Product',sku:s,name:n};if(c)o.color=c;if(z)o.size=z;if(p)o.offers={'@type':'Offer',price:p,priceCurrency:cur||'INR'};return o})};
const SP={FAQPage:['mainEntity','Questions and answers (Question | Answer, one per line)','faq'],BreadcrumbList:['itemListElement','Trail (Name | URL, one per line)','breadcrumb'],ItemList:['itemListElement','Item URLs (one per line)','urls'],HowTo:['step','Steps (Name | Text, one per line)','steps'],Quiz:['hasPart','Flashcards (Question | Answer, one per line)','eduqa']};
const PRI=['name','headline','description','url','image','logo','sameAs','identifier','alternateName','datePublished','dateModified','author','publisher','telephone','email','address','offers','price','priceCurrency'];
const LONG=new Set(['description','text','articleBody','abstract','reviewBody','disambiguatingDescription']);
const setp=(o,path,val,nest)=>{const p=path.split('.');let c=o,pre='';for(let i=0;i<p.length-1;i++){const k=p[i];pre=pre?pre+'.'+k:k;if(!c[k]||typeof c[k]!=='object'){const t=(nest&&nest[pre])||NEST[k];c[k]=t?{'@type':t}:{}}c=c[k]}c[p[p.length-1]]=val};
const conv=(f,v)=>{v=String(v).trim();if(!v)return;switch(f.k){case'n':return isNaN(+v)?v:+v;case'b':return v==='true';case'l':{const a=LN(v);return a.length>1?a:a[0]}case'e':return/^https?:/.test(v)?v:'https://schema.org/'+v;case'o':return/^https?:\/\//.test(v)?{'@type':f.o,url:v}:{'@type':f.o,name:v};default:return v}};
const kindOf=(rs,en)=>{const h=x=>rs.includes(x);if(h('Boolean'))return{k:'b'};if(h('DateTime'))return{k:'dt'};if(h('Date'))return{k:'d'};if(h('Time'))return{k:'tm'};if(h('Integer')||h('Number')||h('Float'))return{k:'n'};if(h('URL'))return{k:'u'};if(h('Text'))return{k:'t'};const e=rs.find(r=>en[r]);if(e)return{k:'e',o:en[e]};return{k:'o',o:rs[0]||'Thing'}};
const cache={},load=async u=>cache[u]||(cache[u]=fetch(u).then(r=>{if(!r.ok)throw Error('Could not load '+u);return r.json()}));
const typeFields=(D,T)=>{const out=[],seen=new Set(),q=[T];while(q.length){const t=q.shift();if(seen.has(t)||!D.t[t])continue;seen.add(t);for(const p of D.t[t][3]){if(!D.p[p]||out.some(x=>x.p===p))continue;const[c,rs]=D.p[p],k=kindOf(rs,D.e);if(LONG.has(p)&&k.k==='t')k.k='a';out.push({p,l:p,c,...k})}(D.t[t][2]||[]).forEach(x=>q.push(x))}
out.sort((a,b)=>{const i=PRI.indexOf(a.p),j=PRI.indexOf(b.p);return(i<0?99:i)-(j<0?99:j)});const s=SP[T];if(s){const k=out.findIndex(x=>x.p===s[0]);if(k>=0)out.splice(k,1);out.unshift({p:s[0],l:s[1],k:'x',b:s[2],r:'R',h:'Example: '+(s[2]==='faq'?'What is X? | X is …':s[2]==='breadcrumb'?'Home | https://example.com/':s[2]==='urls'?'https://example.com/item-1':'Step name | What to do')})}return out};
const fieldHtml=(f,i,hide)=>{const id='sgf'+i,lab=`<label for="${id}">${E(f.l)}${f.r==='R'?' *':''}</label>`,h=f.h||f.c?`<small class="muted">${E(f.h||f.c)}</small>`:'';let c;if(['a','l','x'].includes(f.k))c=`<textarea id="${id}" rows="${f.k==='x'?4:3}" data-i="${i}"></textarea>`;else if(['s','e','b'].includes(f.k)){const o=f.k==='b'?['true','false']:f.o||[];c=`<select id="${id}" data-i="${i}"><option value=""></option>${o.map(x=>`<option>${E(x)}</option>`).join('')}</select>`}else c=`<input id="${id}" data-i="${i}" type="${{u:'url',n:'number',d:'date',dt:'datetime-local',tm:'time'}[f.k]||'text'}" step="any">`;return`<div class="sgf${hide?' sg-more':''}" data-name="${E(f.p.toLowerCase())}" ${hide?'hidden':''}>${lab}${c}${h}</div>`};
async function mount(el,cfg){
 el.innerHTML='<p class="muted">Loading generator…</p>';let fields,type,types,nest={},info='';
 try{if(cfg.spec){const s=cfg.spec;fields=s.fields;type=s.type;types=s.types;nest=s.nest||{};info=s.note||''}
 else{const D=await load('/assets/schema-data.json');type=cfg.key;if(!D.t[type])throw Error('Unknown type '+type);fields=typeFields(D,type)}}
 catch(e){el.innerHTML='<p class="result">'+E(e.message)+'. Check your connection and reload.</p>';return}
 const LIM=cfg.spec?99:14;
 el.innerHTML='<style>.sgg{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:2px 18px}.sgf{margin-top:6px}.sgf small{display:block;margin-top:2px}#sg-out{white-space:pre-wrap;word-break:break-word;font:13px/1.5 monospace}</style>'
 +(types?`<label for="sgt">@type</label><select id="sgt">${types.map(t=>`<option>${E(t)}</option>`).join('')}</select>`:'')
 +(!cfg.spec&&fields.length>LIM?'<label for="sgq">Find a property</label><input id="sgq" type="search" placeholder="Type to filter all '+fields.length+' properties">':'')
 +'<div class="sgg">'+fields.map((f,i)=>fieldHtml(f,i,i>=LIM)).join('')+'</div>'
 +(fields.length>LIM?`<button id="sgm" type="button">Show all ${fields.length} properties</button> `:'')
 +'<div id="sg-warn" class="muted" style="margin-top:10px"></div><div class="result" style="margin-top:10px"><pre id="sg-out"></pre></div><button id="sgc" type="button">Copy JSON-LD</button> <button id="sgd" type="button">Download .json</button> <button id="sgr" type="button">Reset</button> <p class="muted" style="margin-top:10px">Test it: <a href="https://search.google.com/test/rich-results" target="_blank" rel="noopener">Google Rich Results Test</a> · <a href="https://validator.schema.org/" target="_blank" rel="noopener">Schema Markup Validator</a></p>';
 const build=()=>{const o={'@context':'https://schema.org','@type':types?$('#sgt',el).value:type};const miss=[];fields.forEach((f,i)=>{const v=$('[data-i="'+i+'"]',el).value;if(!String(v).trim()){if(f.r==='R')miss.push(f.l);return}const x=f.k==='x'?BU[f.b](v):conv(f,v);if(x!==undefined)setp(o,f.p,x,nest)});return{o,miss}};
 const render=()=>{const{o,miss}=build();$('#sg-out',el).textContent='<script type="application/ld+json">\n'+JSON.stringify(o,null,2)+'\n<\/script>';$('#sg-warn',el).textContent=miss.length?'Required by Google but empty: '+miss.join(', '):(cfg.spec?'All required fields are filled.':'')};
 el.oninput=render;el.onchange=render;
 const mb=$('#sgm',el);if(mb)mb.onclick=()=>{el.querySelectorAll('.sg-more').forEach(x=>x.hidden=false);mb.remove()};
 const q=$('#sgq',el);if(q)q.oninput=()=>{const v=q.value.toLowerCase().trim();if(v)el.querySelectorAll('.sgf').forEach(x=>x.hidden=!x.dataset.name.includes(v));else el.querySelectorAll('.sgf').forEach(x=>x.hidden=x.classList.contains('sg-more')&&!!$('#sgm',el))};
 $('#sgc',el).onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText($('#sg-out',el).textContent)};
 $('#sgd',el).onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(build().o,null,2)],{type:'application/ld+json'}));a.download=(types?$('#sgt',el).value:type).toLowerCase()+'.jsonld';a.click()};
 $('#sgr',el).onclick=()=>{el.querySelectorAll('[data-i]').forEach(x=>x.value='');render()};
 render()}
async function picker(el){
 el.innerHTML='<p class="muted">Loading…</p>';let D,G;try{[D,G]=await Promise.all([load('/assets/schema-data.json'),load('/assets/schema-google.json')])}catch(e){el.innerHTML='<p class="result">'+E(e.message)+'</p>';return}
 const ts=Object.keys(D.t).filter(n=>D.t[n][4][0]==='c'&&!D.t[n][4].includes('s')).sort();
 el.innerHTML='<label for="sgp">Choose what to generate</label><select id="sgp"><optgroup label="Google rich results ('+G.length+')">'+G.map(g=>`<option value="g:${E(g.key)}">${E(g.name)}</option>`).join('')+'</optgroup><optgroup label="Schema.org types ('+ts.length+')">'+ts.map(t=>`<option value="t:${E(t)}"${t==='Product'?' selected':''}>${E(t)}</option>`).join('')+'</optgroup></select><div id="sgbox" style="margin-top:14px"></div>';
 const go=()=>{const[k,v]=$('#sgp',el).value.split(':');mount($('#sgbox',el),k==='g'?{spec:G.find(g=>g.key===v)}:{key:v})};$('#sgp',el).onchange=go;go()}
window.SG={mount,picker,build:(cfg)=>cfg};
document.addEventListener('DOMContentLoaded',()=>{const a=$('#sg');if(a){const s=$('#sg-spec');a.dataset.mode==='google'&&s?mount(a,{spec:JSON.parse(s.textContent)}):mount(a,{key:a.dataset.key})}const p=$('#sg-picker');if(p)picker(p)});
})();
