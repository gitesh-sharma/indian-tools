(()=>{
const $=s=>document.querySelector(s),X=window.ITX={};
const F=(id,l,t='number',v='')=>`<label for="${id}">${l}</label><input id="${id}" type="${t}" value="${String(v).replace(/"/g,'&quot;')}" step="any">`;
const S=(id,l,o)=>`<label for="${id}">${l}</label><select id="${id}">${o.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join('')}</select>`;
const B=(t='Calculate')=>`<button id="go">${t}</button><div id="result" class="result" hidden></div>`;
const O=s=>{const r=$('#result');r.hidden=false;r.textContent=s};
const V=id=>$('#'+id).value,N=id=>parseFloat(V(id));
const R=n=>'₹'+n.toLocaleString('en-IN',{maximumFractionDigits:2});
const add=(k,t,d,run,c)=>X[k]={t,d,run,c};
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

add('what-is-my-ip','What Is My IP','See your public IP address and browser details.',w=>{
w.innerHTML='<div id="result" class="result">Checking…</div>';
fetch('https://api64.ipify.org?format=json').then(r=>r.json()).then(j=>O('Public IP: '+j.ip+'\nBrowser: '+navigator.userAgent+'\nLanguage: '+navigator.language+'\nScreen: '+screen.width+'×'+screen.height)).catch(()=>O('Could not fetch your IP (check connection / ad-blocker).\nBrowser: '+navigator.userAgent))});

add('tic-tac-toe','Tic Tac Toe','Play against the computer or a friend.',w=>{
w.innerHTML=S('md','Mode',[['e','vs Computer (easy)'],['c','vs Computer (hard)'],['f','vs Friend']])+'<div id="bd" style="display:grid;grid-template-columns:repeat(3,90px);gap:6px;margin:14px 0"></div><button id="go">New game</button><div id="result" class="result"></div>';
let b,t,over;const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],win=b=>{for(const[a,c,d]of L)if(b[a]&&b[a]===b[c]&&b[a]===b[d])return b[a];return b.includes('')?null:'T'};
const mm=(b,p)=>{const r=win(b);if(r)return r==='O'?1:r==='X'?-1:0;let best=p==='O'?-2:2;b.forEach((v,i)=>{if(!v){b[i]=p;const s=mm(b,p==='O'?'X':'O');b[i]='';best=p==='O'?Math.max(best,s):Math.min(best,s)}});return best};
const draw=()=>{$('#bd').innerHTML=b.map((v,i)=>`<button data-i="${i}" style="height:90px;font-size:36px;margin:0">${v}</button>`).join('');const r=win(b);if(r){over=1;$('#result').textContent=r==='T'?'Draw!':V('md')==='f'?'Player '+r+' wins!':r==='X'?'You win! 🎉':'Computer wins!'}else $('#result').textContent=t+"'s turn"};
const ai=()=>{const e=[];b.forEach((v,i)=>{if(!v)e.push(i)});let bs=-2,mv=e[Math.floor(Math.random()*e.length)];if(V('md')==='c'||Math.random()>.6){e.forEach(i=>{b[i]='O';const s=mm(b,'X');b[i]='';if(s>bs){bs=s;mv=i}})}b[mv]='O';t='X'};
const nw=()=>{b=Array(9).fill('');t='X';over=0;draw()};
$('#bd').onclick=e=>{const i=e.target.dataset.i;if(over||i===undefined||b[i])return;b[i]=t;t=t==='X'?'O':'X';if(!win(b)&&V('md')!=='f')ai();draw()};
$('#go').onclick=nw;$('#md').onchange=nw;nw()});

const hs=s=>{let h=7;for(const c of s.toLowerCase().replace(/\s/g,''))h=(h*31+c.charCodeAt(0))%100003;return h};
const nm=s=>[...s.toLowerCase().replace(/\s/g,'')];
add('love-calculator','Love Calculator','Fun love percentage and FLAMES result for two names.',w=>{
w.innerHTML=F('a','Your name','text')+F('b','Partner name','text')+B('Calculate love');
go(()=>{const a=V('a').trim(),b=V('b').trim();if(!a||!b)return O('Enter both names.');const p=hs([a,b].map(s=>s.toLowerCase()).sort().join('|'))%51+50,y=nm(b),x=nm(a).filter(c=>{const i=y.indexOf(c);if(i<0)return true;y.splice(i,1);return false}),n=x.length+y.length,fl=['Friends','Lovers','Affection','Marriage','Enemies','Siblings'];let i=0;if(n)while(fl.length>1){i=(i+n-1)%fl.length;fl.splice(i,1)}O(a+' ❤ '+b+'\nLove: '+p+'%\nFLAMES: '+(n?fl[0]:'Marriage')+'\n\n(Just for fun!)')})});

add('friendship-calculator','Friendship Calculator','Fun friendship percentage for two names.',w=>{
w.innerHTML=F('a','Your name','text')+F('b',"Friend's name",'text')+B('Check friendship');
go(()=>{const a=V('a').trim(),b=V('b').trim();if(!a||!b)return O('Enter both names.');const p=hs([a,b].map(s=>s.toLowerCase()).sort().join('&'))%41+60;O(a+' & '+b+'\nFriendship: '+p+'%\n'+(p>90?'Best friends forever 🤝':p>80?'Close friends':p>70?'Good friends':'Friendly acquaintances')+'\n\n(Just for fun!)')})});

add('couple-name-mixer','Couple Name Mixer','Mix two names into cute couple names.',w=>{
w.innerHTML=F('a','First name','text')+F('b','Second name','text')+B('Mix names');
go(()=>{const a=V('a').trim(),b=V('b').trim();if(!a||!b)return O('Enter both names.');const m=(x,y)=>x.slice(0,Math.ceil(x.length/2))+y.slice(Math.floor(y.length/2));O([m(a,b),m(b,a),a.slice(0,3)+b.slice(-3),b.slice(0,3)+a.slice(-3)].map(s=>s[0].toUpperCase()+s.slice(1).toLowerCase()).join('\n'))})});

add('sip-fd-rd-calculator','SIP / FD / RD Calculator','Maturity amount and interest for SIP, RD, FD and lumpsum.',w=>{
w.innerHTML=S('ty','Type',[['sip','SIP (monthly)'],['rd','RD (monthly)'],['fd','FD (one-time)'],['ls','Lumpsum (one-time)']])+F('a','Amount (₹): monthly for SIP/RD, one-time for FD/Lumpsum')+F('r','Return / interest (% per year)')+F('y','Years')+B();
go(()=>{const a=N('a'),r=N('r'),y=N('y'),t=V('ty'),n=Math.round(y*12);if(!(a>0)||!(r>=0)||!(y>0))return O('Enter valid values.');let m,inv=a;if(t==='sip'){const i=r/1200;m=i?a*((Math.pow(1+i,n)-1)/i)*(1+i):a*n;inv=a*n}else if(t==='rd'){const q=r/400;m=0;for(let k=1;k<=n;k++)m+=a*Math.pow(1+q,(n-k+1)/3);inv=a*n}else m=t==='fd'?a*Math.pow(1+r/400,4*y):a*Math.pow(1+r/100,y);O('Invested: '+R(inv)+'\nEstimated returns: '+R(m-inv)+'\nMaturity value: '+R(m)+'\n\nSIP: monthly compounding · Lumpsum: yearly · FD/RD: quarterly. Estimates only.')})});

add('print-cost-calculator','Printing Cost Calculator','Total and per-copy cost for B/W and colour prints.',w=>{
w.innerHTML=F('bw','B/W pages')+F('bwr','B/W rate per page (₹)','number','2')+F('cl','Colour pages')+F('clr','Colour rate per page (₹)','number','10')+F('cp','Copies','number','1')+F('ex','Binding / lamination / other (₹)','number','0')+F('pd','Advance paid (₹)','number','0')+B();
go(()=>{const g=id=>N(id)||0,c=Math.max(1,g('cp')),t=(g('bw')*g('bwr')+g('cl')*g('clr'))*c+g('ex');O('Total: '+R(t)+'\nPer copy: '+R(t/c)+'\nPaid: '+R(g('pd'))+'\nBalance due: '+R(t-g('pd')))})});

add('countdown-timer','Countdown Timer','Live countdown to an exam, wedding, birthday or New Year.',w=>{
w.innerHTML=F('ev','Event name','text','New Year')+F('dt','Date & time','datetime-local')+'<div id="result" class="result">Pick a date and time.</div>';
const iv=setInterval(()=>{if(!$('#dt')){clearInterval(iv);return}const t=new Date(V('dt')).getTime();if(!t)return;const d=t-Date.now(),r=$('#result'),p=n=>String(n).padStart(2,'0');r.textContent=d<=0?V('ev')+' has arrived! 🎉':V('ev')+' in\n'+Math.floor(d/864e5)+' days '+p(Math.floor(d/36e5)%24)+':'+p(Math.floor(d/6e4)%60)+':'+p(Math.floor(d/1e3)%60)},500)});

add('image-black-white','Image to Black & White','Grayscale or high-contrast scan-style black & white.',w=>{
w.innerHTML=FILE+S('md','Mode',[['g','Grayscale'],['s','Document scan (pure black & white)']])+F('ct','Threshold 0–100 (scan mode only)','number','50')+B('Convert & download');
go(wrap(async()=>{const f=file(),i=await ld(f),[c,x]=cv(i.naturalWidth,i.naturalHeight);x.drawImage(i,0,0);const d=x.getImageData(0,0,c.width,c.height),p=d.data,th=255*(1-(N('ct')||50)/100);for(let k=0;k<p.length;k+=4){let g=.299*p[k]+.587*p[k+1]+.114*p[k+2];if(V('md')==='s')g=g>th?255:0;p[k]=p[k+1]=p[k+2]=g}x.putImageData(d,0,0);dl(await bq(c,'image/png'),'bw-'+base(f)+'.png');O('Done.')}))});

add('color-picker-image','Color Picker from Image','Click anywhere on a photo to get HEX, RGB and HSL.',w=>{
w.innerHTML=FILE+'<canvas id="cv" style="max-width:100%;margin-top:12px;cursor:crosshair"></canvas><div id="result" class="result" hidden></div>';
$('#f').onchange=wrap(async()=>{const i=await ld(file()),c=$('#cv');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0)});
$('#cv').onclick=e=>{const c=e.target,q=c.getBoundingClientRect(),x=Math.floor((e.clientX-q.left)*c.width/q.width),y=Math.floor((e.clientY-q.top)*c.height/q.height),[r,g,b]=c.getContext('2d').getImageData(x,y,1,1).data,h='#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase(),mx=Math.max(r,g,b)/255,mn=Math.min(r,g,b)/255,l=(mx+mn)/2,d=mx-mn;let H=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));H=mx===r/255?((g-b)/255/d+6)%6:mx===g/255?(b-r)/255/d+2:(r-g)/255/d+4}navigator.clipboard?.writeText(h);O(h+'  (copied)\nRGB: '+r+', '+g+', '+b+'\nHSL: '+Math.round(H*60)+'°, '+Math.round(s*100)+'%, '+Math.round(l*100)+'%')}});

add('photo-border-maker','Photo Border Maker','Add a solid, dashed or dotted border with rounded corners.',w=>{
w.innerHTML=FILE+F('bc','Border colour','color','#000000')+F('bw','Border width (px)','number','20')+S('st','Style',[['s','Solid'],['d','Dashed'],['o','Dotted']])+F('rd','Corner radius (px)','number','0')+B('Apply & download');
go(wrap(async()=>{const f=file(),i=await ld(f),W=i.naturalWidth,H=i.naturalHeight,t=Math.max(0,N('bw')||0),r=Math.max(0,N('rd')||0),[c,x]=cv(W+2*t,H+2*t),st=V('st'),rr=(X,Y,a,b,q)=>{x.beginPath();x.roundRect(X,Y,a,b,q)};x.fillStyle=V('bc');if(st==='s'){rr(0,0,c.width,c.height,r+t);x.fill()}else{x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);rr(t/2,t/2,c.width-t,c.height-t,r+t/2);x.strokeStyle=V('bc');x.lineWidth=t;x.setLineDash(st==='d'?[t*2,t]:[.1,t*1.6]);x.lineCap=st==='o'?'round':'butt';x.stroke()}x.save();rr(t,t,W,H,r);x.clip();x.drawImage(i,t,t);x.restore();dl(await bq(c,'image/png'),'border-'+base(f)+'.png');O('Done.')}))});

add('salary-calculator','Salary Calculator','Gross, deductions and estimated take-home pay.',w=>{
w.innerHTML=F('b','Basic salary (₹ per month)')+F('h','HRA (₹)','number','0')+F('o','Other allowances (₹)','number','0')+F('pf','Employee PF (% of basic)','number','12')+F('pt','Professional tax / other deductions (₹)','number','0')+B();
go(()=>{const b=N('b'),g=x=>N(x)||0;if(!(b>0))return O('Enter basic salary.');const gr=b+g('h')+g('o'),pf=b*g('pf')/100,tk=gr-pf-g('pt');O('Gross: '+R(gr)+'\nPF: '+R(pf)+'\nOther deductions: '+R(g('pt'))+'\nTake-home (monthly): '+R(tk)+'\nTake-home (yearly): '+R(tk*12)+'\n\nIncome tax (TDS) is not included.')})});

const b64u=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)));
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));

add('code-editor','Online Code Editor (VS Code style)','VS Code-style editor (Monaco) with syntax highlighting, themes and a JavaScript runner.',w=>{
w.innerHTML=S('lg','Language',[['html','HTML'],['css','CSS'],['javascript','JavaScript'],['typescript','TypeScript'],['json','JSON'],['python','Python'],['sql','SQL'],['markdown','Markdown'],['cpp','C++'],['java','Java'],['php','PHP']])+S('th','Theme',[['vs-dark','Dark'],['vs','Light']])+'<div id="ed" style="height:420px;border:1px solid #8884;margin:10px 0">Loading editor…</div><button id="run">Run JavaScript</button> <button id="dlb">Download file</button><div id="result" class="result" hidden></div>';
const CD='https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/',sc=document.createElement('script'),ext={html:'html',css:'css',javascript:'js',typescript:'ts',json:'json',python:'py',sql:'sql',markdown:'md',cpp:'cpp',java:'java',php:'php'};
sc.src=CD+'vs/loader.min.js';sc.onerror=()=>{$('#ed').textContent='Could not load the editor (check your internet / ad-blocker).'};
sc.onload=()=>{require.config({paths:{vs:CD+'vs'}});window.MonacoEnvironment={getWorkerUrl:()=>URL.createObjectURL(new Blob(["self.MonacoEnvironment={baseUrl:'"+CD+"'};importScripts('"+CD+"vs/base/worker/workerMain.js');"],{type:'text/javascript'}))};
require(['vs/editor/editor.main'],()=>{$('#ed').textContent='';const ed=monaco.editor.create($('#ed'),{value:'<h1>Hello, Indian Tools</h1>\n',language:'html',theme:'vs-dark',automaticLayout:true,fontSize:14,minimap:{enabled:false}});
$('#lg').onchange=()=>monaco.editor.setModelLanguage(ed.getModel(),V('lg'));$('#th').onchange=()=>monaco.editor.setTheme(V('th'));
$('#run').onclick=()=>{const out=[],c={log:(...a)=>out.push(a.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' '))};try{new Function('console',ed.getValue())(c);O(out.join('\n')||'(no output)')}catch(e){O('Error: '+e.message)}};
$('#dlb').onclick=()=>dl(new Blob([ed.getValue()],{type:'text/plain'}),'code.'+ext[V('lg')])})};
document.head.appendChild(sc)});

const live=three=>w=>{
const ta=(id,l)=>`<div><label for="${id}">${l}</label><textarea id="${id}" rows="${three?10:16}" spellcheck="false" style="font-family:monospace;width:100%"></textarea></div>`;
w.innerHTML='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:10px">'+ta('h',three?'HTML':'HTML code')+(three?ta('c','CSS')+ta('j','JavaScript'):'')+'</div><iframe id="pv" sandbox="allow-scripts allow-modals" style="width:100%;height:340px;border:1px solid #8886;background:#fff;margin-top:12px"></iframe><button id="dl">Download .html</button>';
$('#h').value=three?'<h1>Hello CodePen</h1>\n<button id="b">Click me</button>':'<!DOCTYPE html>\n<html>\n<body>\n<h1>Hello, world!</h1>\n</body>\n</html>';
if(three){$('#c').value='h1{color:tomato}';$('#j').value='document.getElementById("b").onclick=()=>alert("Hi!")'}
const doc=()=>three?'<!DOCTYPE html><html><head><meta charset="utf-8"><style>'+V('c')+'</style></head><body>'+V('h')+'<script>'+V('j')+'<\/script></body></html>':V('h');
let tm;const up=()=>{$('#pv').srcdoc=doc()};w.oninput=()=>{clearTimeout(tm);tm=setTimeout(up,300)};
$('#dl').onclick=()=>dl(new Blob([doc()],{type:'text/html'}),'page.html');up()};
add('live-html-editor','Live HTML Editor','Write HTML and see the result live as you type.',live(false));
add('codepen-playground','CodePen-style Playground','HTML, CSS and JavaScript panes with a live preview.',live(true));

add('ui-ux-designer','UI/UX Designer','Drag-and-drop mockups: shapes, text and buttons. Export as PNG.',w=>{
w.innerHTML=S('fs','Frame size',[['360x640','Mobile 360×640'],['768x1024','Tablet 768×1024'],['1280x720','Desktop 1280×720']])+['Rectangle','Circle','Text','Button'].map(x=>`<button data-a="${x}" style="margin-right:6px">+ ${x}</button>`).join('')+'<div style="overflow:auto;margin-top:10px"><div id="fr" style="position:relative;background:#fff;border:1px solid #8886;touch-action:none"></div></div><div id="pn"></div><button id="ex">Export PNG</button> <button id="dx">Delete selected</button>';
let it=[],sel=-1,dg=null;const fr=$('#fr'),sz=()=>V('fs').split('x').map(Number);
const draw=()=>{const[W,H]=sz();fr.style.width=W+'px';fr.style.height=H+'px';fr.innerHTML=it.map((o,i)=>`<div data-i="${i}" style="position:absolute;left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px;background:${o.k==='Text'?'transparent':o.c};color:${o.k==='Text'?o.c:'#fff'};border-radius:${o.k==='Circle'?'50%':o.k==='Button'?'8px':'0'};display:flex;align-items:center;justify-content:center;font:16px sans-serif;cursor:move;outline:${i===sel?'2px dashed #06f':'none'};user-select:none">${o.k==='Text'||o.k==='Button'?esc(o.t):''}</div>`).join('')};
const pan=()=>{$('#pn').innerHTML=sel>=0?[['t','Text','text'],['c','Colour','color'],['w','Width','number'],['h','Height','number']].map(f=>F('p'+f[0],f[1],f[2],it[sel][f[0]])).join(''):'';if(sel>=0)['t','c','w','h'].forEach(k=>$('#p'+k).oninput=e=>{it[sel][k]=k==='t'||k==='c'?e.target.value:+e.target.value||10;draw()})};
w.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const k=b.dataset.a;it.push({k,x:20,y:20,w:k==='Text'||k==='Button'?140:120,h:k==='Text'?30:k==='Button'?44:k==='Circle'?100:80,c:k==='Text'?'#222222':'#3b82f6',t:k==='Button'?'Button':'Text'});sel=it.length-1;draw();pan()});
fr.onpointerdown=e=>{const d=e.target.closest('[data-i]');if(!d){sel=-1;draw();pan();return}sel=+d.dataset.i;dg={x:e.clientX-it[sel].x,y:e.clientY-it[sel].y};draw();pan()};
document.onpointermove=e=>{if(dg&&sel>=0){it[sel].x=Math.round(e.clientX-dg.x);it[sel].y=Math.round(e.clientY-dg.y);draw()}};document.onpointerup=()=>dg=null;
$('#fs').onchange=draw;$('#dx').onclick=()=>{if(sel>=0){it.splice(sel,1);sel=-1;draw();pan()}};
$('#ex').onclick=()=>{const[W,H]=sz(),[c,x]=cv(W,H,1);it.forEach(o=>{if(o.k!=='Text'){x.fillStyle=o.c;x.beginPath();x.roundRect(o.x,o.y,o.w,o.h,o.k==='Circle'?Math.min(o.w,o.h)/2:o.k==='Button'?8:0);x.fill()}if(o.k==='Text'||o.k==='Button'){x.fillStyle=o.k==='Text'?o.c:'#fff';x.font='16px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(o.t,o.x+o.w/2,o.y+o.h/2)}});c.toBlob(b=>dl(b,'design.png'))};
draw()});

add('base64-encode-decode','Base64 Encode / Decode','Encode or decode Base64 text (UTF-8 safe).',w=>{
w.innerHTML='<label for="i">Text</label><textarea id="i" rows="6"></textarea><button id="e">Encode</button> <button id="d">Decode</button><div id="result" class="result" hidden></div>';
$('#e').onclick=()=>O(btoa(Array.from(new TextEncoder().encode(V('i')),b=>String.fromCharCode(b)).join('')));
$('#d').onclick=()=>{try{O(new TextDecoder().decode(Uint8Array.from(atob(V('i').trim()),c=>c.charCodeAt(0))))}catch(e){O('Invalid Base64.')}}});

add('url-encode-decode','URL Encode / Decode','Encode or decode URL strings.',w=>{
w.innerHTML='<label for="i">Text or URL</label><textarea id="i" rows="5"></textarea><button id="e">Encode</button> <button id="d">Decode</button><div id="result" class="result" hidden></div>';
$('#e').onclick=()=>O(encodeURIComponent(V('i')));$('#d').onclick=()=>{try{O(decodeURIComponent(V('i')))}catch(e){O('Invalid encoded text.')}}});

add('jwt-decoder','JWT Decoder','Decode a JWT header and payload (signature not verified).',w=>{
w.innerHTML='<label for="i">JWT</label><textarea id="i" rows="5"></textarea>'+B('Decode');
go(()=>{try{const[p,q]=V('i').trim().split('.'),pay=JSON.parse(b64u(q));let s='Header:\n'+JSON.stringify(JSON.parse(b64u(p)),null,2)+'\n\nPayload:\n'+JSON.stringify(pay,null,2);if(pay.exp)s+='\n\nExpires: '+new Date(pay.exp*1000).toLocaleString()+(pay.exp*1000<Date.now()?' (expired)':'');O(s+'\n\nThe signature is not verified.')}catch(e){O('Invalid JWT.')}})});

add('uuid-generator','UUID Generator','Generate random UUID v4 values.',w=>{
w.innerHTML=F('n','How many (1–50)','number','5')+B('Generate');
go(()=>O(Array.from({length:Math.min(50,Math.max(1,N('n')||1))},()=>crypto.randomUUID()).join('\n')))});

add('hash-generator','Hash Generator (SHA)','Generate SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text.',w=>{
w.innerHTML='<label for="i">Text</label><textarea id="i" rows="5"></textarea>'+B('Generate hashes');
go(async()=>{const d=new TextEncoder().encode(V('i')),r=[];for(const a of['SHA-1','SHA-256','SHA-384','SHA-512'])r.push(a+':\n'+Array.from(new Uint8Array(await crypto.subtle.digest(a,d)),b=>b.toString(16).padStart(2,'0')).join(''));O(r.join('\n\n'))})});

add('regex-tester','RegEx Tester','Test regular expressions and see every match.',w=>{
w.innerHTML=F('p','Pattern','text','\\b\\w+@\\w+\\.\\w+')+F('fl','Flags','text','g')+'<label for="t">Test text</label><textarea id="t" rows="6"></textarea>'+B('Test');
go(()=>{try{const f=V('fl'),r=new RegExp(V('p'),f.includes('g')?f:f+'g'),m=[...V('t').matchAll(r)];O(m.length+' match(es)\n'+m.slice(0,100).map((x,i)=>(i+1)+'. "'+x[0]+'" at '+x.index+(x.length>1?'   groups: '+x.slice(1).join(' | '):'')).join('\n'))}catch(e){O('Invalid pattern: '+e.message)}})});

add('css-gradient-generator','CSS Gradient Generator','Build linear and radial gradients and copy the CSS.',w=>{
w.innerHTML=S('ty','Type',[['linear','Linear'],['radial','Radial']])+F('a','Angle (deg, linear only)','number','90')+F('c1','Colour 1','color','#ff512f')+F('c2','Colour 2','color','#dd2476')+'<div id="pv" style="height:140px;border-radius:10px;margin-top:12px"></div><div id="result" class="result"></div>';
const up=()=>{const g=V('ty')==='linear'?`linear-gradient(${V('a')||0}deg, ${V('c1')}, ${V('c2')})`:`radial-gradient(circle, ${V('c1')}, ${V('c2')})`;$('#pv').style.background=g;$('#result').textContent='background: '+g+';'};
w.oninput=up;w.onchange=up;up()});

add('box-shadow-generator','Box Shadow Generator','Create CSS box shadows with a live preview.',w=>{
w.innerHTML=F('x','Horizontal offset (px)','number','10')+F('y','Vertical offset (px)','number','10')+F('b','Blur (px)','number','20')+F('s','Spread (px)','number','0')+F('c','Colour','color','#000000')+F('o','Opacity (0–1)','number','0.3')+'<div style="padding:30px"><div id="pv" style="width:140px;height:100px;background:#fff;border-radius:10px;margin:auto"></div></div><div id="result" class="result"></div>';
const up=()=>{const h=V('c'),s=`${V('x')||0}px ${V('y')||0}px ${V('b')||0}px ${V('s')||0}px rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${V('o')||0})`;$('#pv').style.boxShadow=s;$('#result').textContent='box-shadow: '+s+';'};
w.oninput=up;up()});

const L=s=>s.split('\n'),J=a=>a.join('\n'),U=x=>x.replace(/\\n/g,'\n').replace(/\\t/g,'\t');
const TX=(k,t,d,fn,o,c='text')=>add(k,t,d,w=>{w.innerHTML='<label for="i">Input text</label><textarea id="i" rows="8"></textarea>'+(o||[]).map(x=>F(x[0],x[1],'text',x[2]||'')).join('')+B('Run');go(()=>{try{O(fn(V('i'),V))}catch(e){O('Error: '+e.message)}})},c);
const cnt=s=>{const c={};L(s).forEach(x=>c[x]=(c[x]||0)+1);return Object.entries(c)};
TX('sort-lines','Sort Lines','Sort lines A–Z, Z–A, numerically or by length.',(s,g)=>{const m=g('m')||'asc',a=L(s);return J(m==='num'?a.sort((x,y)=>x-y):m==='len'?a.sort((x,y)=>x.length-y.length):m==='desc'?a.sort((x,y)=>y.localeCompare(x)):a.sort((x,y)=>x.localeCompare(y)))},[['m','Order: asc, desc, num or len','asc']]);
TX('remove-duplicate-lines','Remove Duplicate Lines','Remove repeated lines and keep the first of each.',s=>J([...new Set(L(s))]));
TX('find-duplicate-lines','Find Duplicate Lines','List lines that appear more than once, with counts.',s=>J(cnt(s).filter(e=>e[1]>1).map(e=>e[1]+' × '+e[0]))||'No duplicates found.');
TX('shuffle-lines','Shuffle Lines','Put a list of lines into a random order.',s=>{const a=L(s);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return J(a)});
TX('reverse-line-order','Reverse Line Order','Flip a list so the last line becomes first.',s=>J(L(s).reverse()));
TX('join-lines','Join Lines','Combine many lines into one with a separator.',(s,g)=>L(s).join(U(g('sp'))),[['sp','Separator',', ']]);
TX('split-text','Split Text','Break one line of text into many lines on a separator.',(s,g)=>s.split(U(g('sp'))).join('\n'),[['sp','Separator',',']]);
TX('wrap-each-line','Wrap Each Line','Add a prefix and suffix to every line.',(s,g)=>J(L(s).map(x=>g('pf')+x+g('sf'))),[['pf','Prefix','"'],['sf','Suffix','",']]);
TX('unwrap-lines','Unwrap Lines','Strip a prefix and suffix from every line.',(s,g)=>J(L(s).map(x=>{const p=g('pf'),f=g('sf');if(p&&x.startsWith(p))x=x.slice(p.length);if(f&&x.endsWith(f))x=x.slice(0,-f.length);return x})),[['pf','Prefix to remove',''],['sf','Suffix to remove','']]);
TX('most-common-lines','Find Most Common Lines','Rank lines by how often each appears.',s=>J(cnt(s).sort((a,b)=>b[1]-a[1]).map(e=>e[1]+' × '+e[0])));
TX('truncate-list','Truncate a List','Keep only the first N lines (negative N keeps the last lines).',(s,g)=>{const n=+g('n')||0,a=L(s);return J(n<0?a.slice(n):a.slice(0,n))},[['n','Lines to keep','10']]);
TX('rotate-lines','Rotate Lines','Shift a list up or down by N lines, wrapping around.',(s,g)=>{const a=L(s),n=((+g('n')||0)%a.length+a.length)%a.length;return J(a.slice(n).concat(a.slice(0,n)))},[['n','Shift by','1']]);
TX('remove-blank-lines','Remove Blank Lines','Delete empty and whitespace-only lines.',s=>J(L(s).filter(x=>x.trim())));
TX('remove-extra-spaces','Remove Extra Spaces','Collapse runs of spaces and trim every line.',s=>J(L(s).map(x=>x.replace(/[ \t]+/g,' ').trim())));
TX('tabs-to-spaces','Tabs to Spaces','Convert tab indentation to spaces.',(s,g)=>s.replace(/\t/g,' '.repeat(+g('n')||4)),[['n','Spaces per tab','4']]);
TX('reverse-text','Reverse Text','Reverse the characters of the text.',s=>[...s].reverse().join(''));
TX('find-and-replace','Find and Replace','Find and replace text, with regex support.',(s,g)=>s.replace(new RegExp(g('f'),g('fl')),U(g('r'))),[['f','Find (regex)',''],['r','Replace with',''],['fl','Flags','g']]);
TX('censor-words','Censor Words','Replace chosen words with asterisks.',(s,g)=>g('w').split(',').map(x=>x.trim()).filter(Boolean).reduce((a,x)=>a.replace(new RegExp('\\b'+x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','gi'),m=>'*'.repeat(m.length)),s),[['w','Words (comma separated)','']]);
TX('extract-email-addresses','Extract Email Addresses','Pull every email address out of text.',s=>J([...new Set(s.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g)||[])])||'No emails found.');
TX('extract-substring','Extract a Substring','Take part of the text by start position and length.',(s,g)=>s.substr(+g('s')||0,g('n')?+g('n'):undefined),[['s','Start (0 = first character)','0'],['n','Length (blank = to the end)','']]);
TX('add-quotes-to-text','Add Quotes to Text','Wrap every line in quotes with a trailing comma.',s=>J(L(s).map(x=>'"'+x.replace(/"/g,'\\"')+'",')));
TX('repeat-text','Repeat Text','Repeat the text a number of times.',(s,g)=>Array(Math.min(1000,+g('n')||1)).fill(s).join(U(g('sp'))),[['n','Times','3'],['sp','Separator (\\n for new line)','\\n']]);
TX('truncate-text','Truncate Text','Cut text to a maximum length with an ellipsis.',(s,g)=>{const n=+g('n')||100;return s.length>n?s.slice(0,n)+'…':s},[['n','Maximum length','100']]);
TX('randomize-case','Randomize Case','Flip letters to upper or lower case at random.',s=>[...s].map(c=>Math.random()<.5?c.toUpperCase():c.toLowerCase()).join(''));
TX('text-to-unicode','Text to Unicode','Convert text to Unicode code points.',s=>[...s].map(c=>'U+'+c.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')).join(' '));
TX('palindrome-checker','Palindrome Checker','Check whether text reads the same backwards.',s=>{const t=s.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');return t&&t===[...t].reverse().join('')?'✅ Yes, it is a palindrome.':'❌ Not a palindrome.'});
TX('character-counter','Character Counter','Count characters with social media limits.',s=>{const n=[...s].length;return'Characters: '+n+'\nWithout spaces: '+s.replace(/\s/g,'').length+'\nX / Twitter (280): '+(280-n)+' left\nInstagram caption (2200): '+(2200-n)+' left\nSMS (160): '+(160-n)+' left'});
TX('text-to-binary','Text to Binary','Convert text to binary, or binary back to text.',s=>/^[01\s]+$/.test(s)&&s.trim()?s.trim().split(/\s+/).map(b=>String.fromCharCode(parseInt(b,2))).join(''):Array.from(new TextEncoder().encode(s),b=>b.toString(2).padStart(8,'0')).join(' '));
const MC={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..',0:'-----',1:'.----',2:'..---',3:'...--',4:'....-',5:'.....',6:'-....',7:'--...',8:'---..',9:'----.'};
TX('morse-code-translator','Morse Code Translator','Translate text to Morse code and back (use / between words).',s=>/^[.\-\s/]+$/.test(s)&&s.trim()?s.trim().split(/\s*\/\s*/).map(w=>w.split(/\s+/).map(c=>Object.keys(MC).find(k=>MC[k]===c)||'?').join('')).join(' '):s.toUpperCase().split(/\s+/).map(w=>[...w].map(c=>MC[c]||'').join(' ')).join(' / '));
const NA='Alfa Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey X-ray Yankee Zulu'.split(' ');
TX('nato-phonetic-alphabet','NATO Phonetic Alphabet','Spell text with the NATO phonetic alphabet.',s=>[...s.toUpperCase()].map(c=>/[A-Z]/.test(c)?NA[c.charCodeAt(0)-65]:c===' '?'/':c).join(' '));
TX('rot13-cipher','ROT13 Cipher','Apply the ROT13 cipher to text (run again to decode).',s=>s.replace(/[a-z]/gi,c=>{const b=c<='Z'?65:97;return String.fromCharCode((c.charCodeAt(0)-b+13)%26+b)}),[],'developer');
TX('slug-generator','Slug Generator','Convert text to URL-friendly slugs, one per line.',s=>J(L(s).map(x=>x.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,''))),[],'developer');
TX('html-entities','HTML Entities Encode / Decode','Encode or decode HTML entities.',(s,g)=>g('m')==='decode'?new DOMParser().parseFromString(s,'text/html').documentElement.textContent:s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),[['m','Mode: encode or decode','encode']],'developer');
TX('escape-unescape','Escape / Unescape Text','Escape text as a JSON string, or unescape it.',(s,g)=>g('m')==='unescape'?JSON.parse('"'+s.replace(/"/g,'\\"')+'"'):JSON.stringify(s).slice(1,-1),[['m','Mode: escape or unescape','escape']],'developer');
add('lorem-ipsum-generator','Lorem Ipsum Generator','Generate placeholder text.',w=>{
w.innerHTML=F('n','Paragraphs (1–20)','number','3')+B('Generate');const W='lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat'.split(' ');
go(()=>O(Array.from({length:Math.min(20,Math.max(1,N('n')||1))},()=>{const s=Array.from({length:40+Math.floor(Math.random()*30)},()=>W[Math.floor(Math.random()*W.length)]).join(' ');return s[0].toUpperCase()+s.slice(1)+'.'}).join('\n\n')))},'developer');
add('whois-domain-lookup','Who Is — Website Details Finder','Find registration, name servers, IP and DNS records of any website.',w=>{
w.innerHTML=F('d','Domain or website (example.com)','text')+B('Find details');
go(async()=>{const d=V('d').trim().toLowerCase().replace(/^https?:\/\//,'').split(/[/?#]/)[0].replace(/^www\./,'');if(!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(d))return O('Enter a valid domain, e.g. example.com');O('Looking up '+d+'…');
const dq=async t=>{try{return((await(await fetch('https://dns.google/resolve?name='+d+'&type='+t)).json()).Answer||[]).map(a=>a.data)}catch(e){return[]}};
let rd=null;try{const r=await fetch('https://rdap.org/domain/'+d);if(r.ok)rd=await r.json()}catch(e){}
const[A,AA,MX,NS,TXT]=await Promise.all(['A','AAAA','MX','NS','TXT'].map(dq)),ev=n=>{const e=((rd&&rd.events)||[]).find(x=>x.eventAction===n);return e?e.eventDate.slice(0,10):'n/a'};let s='Domain: '+d+'\n';
if(rd){const reg=(rd.entities||[]).find(e=>(e.roles||[]).includes('registrar')),nm=reg&&reg.vcardArray&&reg.vcardArray[1].find(x=>x[0]==='fn');s+='Registrar: '+(nm?nm[3]:'n/a')+'\nRegistered: '+ev('registration')+'\nExpires: '+ev('expiration')+'\nLast changed: '+ev('last changed')+'\nStatus: '+((rd.status||[]).join(', ')||'n/a')+'\n'}else s+='Registration (RDAP) data is not available for this domain.\n';
O(s+'\nIPv4 (A): '+(A.join(', ')||'none')+'\nIPv6 (AAAA): '+(AA.join(', ')||'none')+'\nName servers: '+(NS.join(', ')||'none')+'\nMail (MX): '+(MX.join(', ')||'none')+'\nTXT: '+(TXT.join(' | ')||'none'))})},'developer');
add('isbn-book-finder','ISBN Book Finder','Find a book title, author, publisher and cover from its ISBN.',w=>{
w.innerHTML=F('i','ISBN-10 or ISBN-13','text')+B('Find book')+'<img id="cv" alt="Book cover" style="max-height:220px;margin-top:10px;display:none">';
go(async()=>{const i=V('i').replace(/[^0-9Xx]/g,'').toUpperCase(),im=$('#cv');im.style.display='none';if(i.length!==10&&i.length!==13)return O('Enter a valid 10 or 13 digit ISBN.');O('Searching…');
try{const b=(await(await fetch('https://openlibrary.org/api/books?bibkeys=ISBN:'+i+'&format=json&jscmd=data')).json())['ISBN:'+i];if(b){O('Title: '+b.title+(b.subtitle?' — '+b.subtitle:'')+'\nAuthor(s): '+(b.authors||[]).map(a=>a.name).join(', ')+'\nPublisher: '+(b.publishers||[]).map(p=>p.name).join(', ')+'\nPublished: '+(b.publish_date||'n/a')+'\nPages: '+(b.number_of_pages||'n/a')+'\nISBN: '+i);if(b.cover){im.src=b.cover.medium||b.cover.small;im.style.display='block'}return}}catch(e){}
try{const r=await(await fetch('https://www.googleapis.com/books/v1/volumes?q=isbn:'+i)).json(),v=r.items&&r.items[0]&&r.items[0].volumeInfo;if(v){O('Title: '+v.title+(v.subtitle?' — '+v.subtitle:'')+'\nAuthor(s): '+(v.authors||[]).join(', ')+'\nPublisher: '+(v.publisher||'n/a')+'\nPublished: '+(v.publishedDate||'n/a')+'\nPages: '+(v.pageCount||'n/a')+'\nISBN: '+i);const t=v.imageLinks&&v.imageLinks.thumbnail;if(t){im.src=t.replace('http://','https://');im.style.display='block'}return}}catch(e){}
O('No book found for ISBN '+i+'.')})},'education');
})();
