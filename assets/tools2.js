(()=>{
const $=s=>document.querySelector(s),X=window.ITX={};
const F=(id,l,t='number',v='')=>`<label for="${id}">${l}</label><input id="${id}" type="${t}" value="${v}" step="any">`;
const S=(id,l,o)=>`<label for="${id}">${l}</label><select id="${id}">${o.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join('')}</select>`;
const B=(t='Calculate')=>`<button id="go">${t}</button><div id="result" class="result" hidden></div>`;
const O=s=>{const r=$('#result');r.hidden=false;r.textContent=s};
const V=id=>$('#'+id).value,N=id=>parseFloat(V(id));
const R=n=>'₹'+n.toLocaleString('en-IN',{maximumFractionDigits:2});
const add=(k,t,d,run)=>X[k]={t,d,run};
const go=f=>$('#go').onclick=f;
const dl=(b,n)=>{const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)};
const ld=f=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(Error('Could not open this image.'));i.src=URL.createObjectURL(f)});
const bq=(c,t,q)=>new Promise(r=>c.toBlob(r,t,q));
const cv=(w,h,fill)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(fill){x.fillStyle='#fff';x.fillRect(0,0,w,h)}return[c,x]};
const FILE='<div class="drop"><label for="f">Choose an image</label><input id="f" type="file" accept="image/*"><p class="muted">Image stays in your browser.</p></div>';
const file=()=>{const f=$('#f').files[0];if(!f)throw Error('Choose an image first.');return f};
const wrap=fn=>async()=>{try{await fn()}catch(e){O(e.message)}};
const base=f=>f.name.replace(/\.[^.]+$/,'');

add('gst-calculator','GST Calculator','Add or remove GST — CGST, SGST and IGST breakup.',w=>{
w.innerHTML=F('amt','Amount (₹)')+S('rate','GST rate',[0,3,5,12,18,28].map(r=>[r,r+'%']))+S('mode','Calculation',[['add','Add GST (amount is without GST)'],['rem','Remove GST (amount includes GST)']])+B();
go(()=>{const a=N('amt'),r=+V('rate');if(!(a>=0))return O('Enter a valid amount.');const b=V('mode')==='add'?a:a*100/(100+r),g=b*r/100;O('Base amount: '+R(b)+'\nGST ('+r+'%): '+R(g)+'\nCGST '+r/2+'%: '+R(g/2)+'  |  SGST '+r/2+'%: '+R(g/2)+'\nIGST '+r+'%: '+R(g)+'\nTotal: '+R(b+g))})});

add('emi-calculator','EMI Calculator','Monthly loan EMI, total interest and repayment.',w=>{
w.innerHTML=F('p','Loan amount (₹)')+F('r','Interest rate (% per year)')+F('t','Tenure')+S('u','Tenure in',[['m','Months'],['y','Years']])+B();
go(()=>{const p=N('p'),r=N('r')/1200,n=N('t')*(V('u')==='y'?12:1);if(!(p>0)||!(r>=0)||!(n>0))return O('Enter valid amount, rate and tenure.');const e=r?p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):p/n;O('Monthly EMI: '+R(e)+'\nTotal interest: '+R(e*n-p)+'\nTotal payment: '+R(e*n))})});

add('text-case-converter','Text Case Converter','UPPERCASE, lowercase, Title Case and Sentence case.',w=>{
w.innerHTML='<label for="t">Your text</label><textarea id="t" rows="7"></textarea>'+['UPPER','lower','Title','Sentence','Trim spaces'].map(x=>`<button data-m="${x}" style="margin-right:8px">${x}</button>`).join('')+'<button id="cp">Copy</button>';
const t=$('#t'),m={UPPER:s=>s.toUpperCase(),lower:s=>s.toLowerCase(),Title:s=>s.toLowerCase().replace(/(^|\s)(\S)/g,(_,a,b)=>a+b.toUpperCase()),Sentence:s=>s.toLowerCase().replace(/(^\s*|[.!?]\s+)(\S)/g,(_,a,b)=>a+b.toUpperCase()),'Trim spaces':s=>s.replace(/[ \t]+/g,' ').replace(/\n{3,}/g,'\n\n').trim()};
w.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>t.value=m[b.dataset.m](t.value));
$('#cp').onclick=()=>navigator.clipboard?.writeText(t.value)});

const ones=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'],tens=['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
const two=n=>n<20?ones[n]:tens[n/10|0]+(n%10?' '+ones[n%10]:'');
const three=n=>(n>99?ones[n/100|0]+' Hundred'+(n%100?' ':''):'')+(n%100?two(n%100):'');
const words=n=>{if(n===0)return'Zero';const p=[],c=Math.floor(n/1e7);n%=1e7;const l=Math.floor(n/1e5);n%=1e5;const t=Math.floor(n/1e3);n%=1e3;if(c)p.push(words(c)+' Crore');if(l)p.push(two(l)+' Lakh');if(t)p.push(two(t)+' Thousand');if(n)p.push(three(n));return p.join(' ')};
add('number-to-words','Number to Words','Amount in words (Indian system) for cheques and bills.',w=>{
w.innerHTML=F('n','Number / amount')+B('Convert');
go(()=>{const v=Math.round(N('n')*100);if(!(v>=0)||v>1e15)return O('Enter a valid positive number.');const r=Math.floor(v/100),p=v%100;O('Rupees '+words(r)+(p?' and '+words(p)+' Paise':'')+' Only')})});

add('json-formatter','JSON Formatter','Format, minify and validate JSON.',w=>{
w.innerHTML='<label for="j">JSON</label><textarea id="j" rows="10"></textarea><button id="fm">Format</button> <button id="mn">Minify</button><div id="result" class="result" hidden></div>';
const run=sp=>{try{$('#j').value=JSON.stringify(JSON.parse(V('j')),null,sp);O('✅ Valid JSON')}catch(e){O('❌ '+e.message)}};$('#fm').onclick=()=>run(2);$('#mn').onclick=()=>run(0)});

add('stopwatch','Online Stopwatch','Start, pause and record laps.',w=>{
w.innerHTML='<div id="tm" style="font:700 44px Manrope,sans-serif">00:00:00.00</div><button id="st">Start</button> <button id="lp">Lap</button> <button id="rs">Reset</button><div id="result" class="result" hidden></div>';
let acc=0,t0=0,iv=0,laps=[];const p=n=>String(n).padStart(2,'0'),f=ms=>p(Math.floor(ms/36e5))+':'+p(Math.floor(ms/6e4)%60)+':'+p(Math.floor(ms/1e3)%60)+'.'+p(Math.floor(ms/10)%100),cur=()=>acc+(iv?performance.now()-t0:0),draw=()=>$('#tm').textContent=f(cur());
$('#st').onclick=()=>{if(iv){acc+=performance.now()-t0;clearInterval(iv);iv=0;$('#st').textContent='Start'}else{t0=performance.now();iv=setInterval(draw,30);$('#st').textContent='Pause'}draw()};
$('#lp').onclick=()=>{if(!iv&&!acc)return;laps.push(f(cur()));O(laps.map((l,i)=>'Lap '+(i+1)+': '+l).join('\n'))};
$('#rs').onclick=()=>{clearInterval(iv);iv=0;acc=0;laps=[];$('#st').textContent='Start';$('#result').hidden=true;draw()}});

add('cgpa-percentage','CGPA to Percentage','Convert CGPA to percentage and back.',w=>{
w.innerHTML=S('m','Convert',[['c','CGPA → Percentage'],['p','Percentage → CGPA']])+F('v','Value')+B();
go(()=>{const v=N('v'),c=V('m')==='c';if(!(v>0))return O('Enter a valid value.');if(c&&v>10)return O('CGPA cannot exceed 10.');if(!c&&v>100)return O('Percentage cannot exceed 100.');O((c?'Percentage: '+(v*9.5).toFixed(2)+'%':'CGPA: '+(v/9.5).toFixed(2))+'\n\nFormula used: % = CGPA × 9.5 (CBSE). Your university may use a different formula.')})});

add('cash-denomination-calculator','Cash Denomination Calculator','Count notes and coins and get the grand total.',w=>{
const D=[500,200,100,50,20,10,5,2,1];
w.innerHTML=D.map(d=>`<div style="display:flex;gap:10px;align-items:center;margin-top:8px"><b style="width:60px">₹${d}</b><input type="number" min="0" data-d="${d}" placeholder="0"><span style="width:120px;text-align:right" id="s${d}">₹0</span></div>`).join('')+'<div id="result" class="result"></div>';
const up=()=>{let T=0,C=0;w.querySelectorAll('[data-d]').forEach(i=>{const d=+i.dataset.d,c=Math.max(0,Math.floor(+i.value||0));T+=c*d;C+=c;$('#s'+d).textContent=R(c*d)});$('#result').textContent='Total notes/coins: '+C+'\nGrand total: '+R(T)};
w.oninput=up;up()});

add('random-color-generator','Random Color Generator','Generate random colours and palettes. Click to copy.',w=>{
w.innerHTML='<div id="sw" style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:10px"></div><button id="go">Generate new palette</button><div id="result" class="result" hidden></div>';
const g=()=>{$('#sw').innerHTML=Array.from({length:5},()=>'#'+Math.floor(Math.random()*16777216).toString(16).padStart(6,'0').toUpperCase()).map(c=>`<button data-c="${c}" style="height:90px;background:${c};color:#fff;text-shadow:0 0 3px #000;margin:0;padding:4px;font-size:11px">${c}</button>`).join('')};
g();$('#go').onclick=g;w.onclick=e=>{const c=e.target.dataset&&e.target.dataset.c;if(c){navigator.clipboard?.writeText(c);O('Copied '+c)}}});

add('spin-wheel','Spin Wheel & Random Picker','Pick a random winner from your list.',w=>{
w.innerHTML='<label for="l">One name per line</label><textarea id="l" rows="6"></textarea>'+B('Pick a winner');
go(()=>{const a=V('l').split('\n').map(s=>s.trim()).filter(Boolean);if(a.length<2)return O('Enter at least two names.');let i=0;const iv=setInterval(()=>{O(a[Math.floor(Math.random()*a.length)]);if(++i>20){clearInterval(iv);O('🎉 Winner: '+a[crypto.getRandomValues(new Uint32Array(1))[0]%a.length])}},70)})});

add('exam-age-calculator','Exam Age Calculator','Age on a given date with min/max eligibility check.',w=>{
w.innerHTML=F('dob','Date of birth','date')+F('on','Age as on date','date')+F('mn','Minimum age (optional)')+F('mx','Maximum age (optional)')+B('Check age');
go(()=>{const a=new Date(V('dob')+'T00:00:00'),b=new Date(V('on')+'T00:00:00');if(!V('dob')||!V('on')||b<a)return O('Enter valid dates.');let y=b.getFullYear()-a.getFullYear(),m=b.getMonth()-a.getMonth(),d=b.getDate()-a.getDate();if(d<0){m--;d+=new Date(b.getFullYear(),b.getMonth(),0).getDate()}if(m<0){y--;m+=12}let s='Age: '+y+' years, '+m+' months, '+d+' days';const mn=V('mn'),mx=V('mx');if(mn||mx)s+='\n'+((!mn||y>=+mn)&&(!mx||y<=+mx)?'✅ Within the age limit.':'❌ Outside the age limit.')+'\n(Rules and relaxations differ by exam — confirm with the official notification.)';O(s)})});

add('meta-title-description','Meta Title & Description','Check SEO title and description length with a search preview.',w=>{
w.innerHTML=F('mt','SEO title','text')+F('md','Meta description','text')+'<div id="result" class="result"></div>';
const up=()=>{const t=V('mt'),d=V('md');$('#result').textContent='Title: '+t.length+'/60'+(t.length>60?' (too long)':'')+'\nDescription: '+d.length+'/160'+(d.length>160?' (too long)':'')+'\n\nSearch preview:\n'+(t.slice(0,60)||'Your page title')+'\n'+(d.slice(0,160)||'Your meta description appears here.')};
w.oninput=up;up()});

add('image-format-converter','Image Format Converter','Convert images between JPG, PNG and WebP.',w=>{
w.innerHTML=FILE+S('fmt','Convert to',[['image/jpeg','JPG'],['image/png','PNG'],['image/webp','WebP']])+F('q','Quality (10–100, for JPG / WebP)','number','85')+B('Convert & download');
go(wrap(async()=>{const f=file(),i=await ld(f),t=V('fmt'),[c,x]=cv(i.naturalWidth,i.naturalHeight,t==='image/jpeg');x.drawImage(i,0,0);const b=await bq(c,t,Math.min(100,Math.max(10,N('q')||85))/100);if(!b)throw Error('Your browser cannot save this format.');const e=t.split('/')[1];dl(b,base(f)+'.'+(e==='jpeg'?'jpg':e));O('Done: '+(f.size/1024).toFixed(1)+' KB → '+(b.size/1024).toFixed(1)+' KB')}))});

add('image-crop-rotate','Image Crop & Rotate','Crop, rotate and flip a photo.',w=>{
w.innerHTML=FILE+S('rot','Rotate',[[0,'None'],[90,'90° right'],[180,'180°'],[270,'90° left']])+'<label><input id="fh" type="checkbox" style="width:auto"> Flip horizontally</label><label><input id="fv" type="checkbox" style="width:auto"> Flip vertically</label>'+['Top','Right','Bottom','Left'].map(s=>F('c'+s[0],'Crop '+s+' (%)','number','0')).join('')+B('Apply & download');
go(wrap(async()=>{const f=file(),i=await ld(f),W=i.naturalWidth,H=i.naturalHeight,p=k=>Math.min(90,Math.max(0,N('c'+k)||0))/100,l=p('L')*W,t=p('T')*H,cw=W-l-p('R')*W,ch=H-t-p('B')*H;if(cw<2||ch<2)throw Error('Crop is too large.');const r=+V('rot'),sw=r%180?ch:cw,sh=r%180?cw:ch,[c,x]=cv(sw,sh);x.translate(sw/2,sh/2);x.rotate(r*Math.PI/180);x.scale($('#fh').checked?-1:1,$('#fv').checked?-1:1);x.drawImage(i,l,t,cw,ch,-cw/2,-ch/2,cw,ch);dl(await bq(c,'image/png'),'edited-'+base(f)+'.png');O('Done. '+Math.round(sw)+' × '+Math.round(sh)+' px')}))});

add('photo-signature-resizer','Photo & Signature Resizer','Resize to exact pixels and a maximum KB for form uploads.',w=>{
w.innerHTML=FILE+F('pw','Width (px)','number','200')+F('ph','Height (px)','number','230')+F('kb','Maximum file size in KB (optional)')+B('Resize & download');
go(wrap(async()=>{const f=file(),i=await ld(f),W=Math.round(N('pw')),H=Math.round(N('ph'));if(!(W>0&&H>0&&W<=10000&&H<=10000))throw Error('Enter a valid width and height.');const[c,x]=cv(W,H,1);x.drawImage(i,0,0,W,H);const kb=N('kb');let b=await bq(c,'image/jpeg',.92);if(kb>0){let lo=.05,hi=.95;b=await bq(c,'image/jpeg',lo);if(b.size/1024>kb)throw Error('Cannot reach '+kb+' KB at this pixel size. Use a smaller size or a higher KB limit.');for(let k=0;k<8;k++){const q=(lo+hi)/2,t=await bq(c,'image/jpeg',q);if(t.size/1024<=kb){lo=q;b=t}else hi=q}}dl(b,'resized-'+base(f)+'.jpg');O(W+' × '+H+' px · '+(b.size/1024).toFixed(1)+' KB')}))});
})();
