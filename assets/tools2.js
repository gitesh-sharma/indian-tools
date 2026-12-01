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

const TD=new Date().toISOString().slice(0,10);
const DOC=(k,t,d,fl,tpl,c='business')=>add(k,t,d,w=>{
w.innerHTML=fl.map(f=>f[2]==='area'?`<label for="${f[0]}">${f[1]}</label><textarea id="${f[0]}" rows="3"></textarea>`:F(f[0],f[1],f[2]||'text',f[3]||'')).join('')+'<button id="pr">Print / Save as PDF</button><iframe id="pv" style="width:100%;height:560px;border:1px solid #8886;background:#fff;margin-top:12px"></iframe>';
fl.forEach(f=>{if(f[2]==='area')$('#'+f[0]).value=f[3]||''});
const up=()=>{$('#pv').srcdoc='<!doctype html><meta charset="utf-8"><style>body{font:14px/1.5 Arial,sans-serif;margin:28px;color:#111}h1{margin:0 0 6px}table{width:100%;border-collapse:collapse}th,td{border:1px solid #999;padding:6px 8px;text-align:left}.r{text-align:right}.m{color:#555}.c{text-align:center}</style>'+tpl(id=>esc(V(id)),V)};
w.oninput=up;$('#pr').onclick=()=>{up();setTimeout(()=>$('#pv').contentWindow.print(),200)};up()},c);
const br=s=>s.replace(/\n/g,'<br>');
const bill=q=>(g,v)=>{const rows=v('it').split('\n').map(l=>l.split('|').map(x=>x.trim())).filter(r=>r[0]);let sub=0;const tr=rows.map((r,i)=>{const n=+r[1]||1,p=+r[2]||0,a=n*p;sub+=a;return`<tr><td>${i+1}</td><td>${esc(r[0])}</td><td class="r">${n}</td><td class="r">${R(p)}</td><td class="r">${R(a)}</td></tr>`}).join(''),gs=sub*(+v('gt')||0)/100;
return`<h1>${q?'QUOTATION':'INVOICE'}</h1><p class="m">No: ${g('no')} · Date: ${g('dt')}${q?' · Valid until: '+g('vu'):''}</p><table style="border:0"><tr><td style="border:0"><b>From</b><br>${g('bn')}<br>${br(g('ba'))}</td><td style="border:0"><b>To</b><br>${g('cn')}<br>${br(g('ca'))}</td></tr></table><br><table><tr><th>#</th><th>Description</th><th class="r">Qty</th><th class="r">Rate</th><th class="r">Amount</th></tr>${tr}<tr><td colspan="4" class="r">Subtotal</td><td class="r">${R(sub)}</td></tr><tr><td colspan="4" class="r">GST (${+v('gt')||0}%)</td><td class="r">${R(gs)}</td></tr><tr><td colspan="4" class="r"><b>Total</b></td><td class="r"><b>${R(sub+gs)}</b></td></tr></table><p><b>In words:</b> Rupees ${words(Math.round(sub+gs))} Only</p><p class="m">${br(g('nt'))}</p>`};
const BF=q=>[['bn','Your business name','text','My Business'],['ba','Your address','area','Street, City, State'],['cn','Customer name','text','Customer Name'],['ca','Customer address','area',''],['no','Number','text','001'],['dt','Date','date',TD]].concat(q?[['vu','Valid until','date',TD]]:[]).concat([['it','Items — one per line: Description | Qty | Rate','area','Item 1 | 2 | 500\nItem 2 | 1 | 1200'],['gt','GST %','number','18'],['nt','Notes / terms','area','Thank you for your business.']]);
DOC('invoice-maker','Invoice Maker','Create a GST invoice and save it as PDF.',BF(0),bill(0));
DOC('quotation-maker','Quotation Maker','Create a price quotation and save it as PDF.',BF(1),bill(1));
DOC('salary-slip-generator','Salary Slip Generator','Create a printable monthly salary slip.',[['co','Company name','text','Company Pvt Ltd'],['en','Employee name'],['ds','Designation'],['mo','Month','text','November 2026'],['b','Basic (₹)','number','20000'],['h','HRA (₹)','number','8000'],['o','Other allowances (₹)','number','2000'],['pf','PF (₹)','number','2400'],['pt','Professional tax / other deductions (₹)','number','200']],(g,v)=>{const n=x=>+v(x)||0,gr=n('b')+n('h')+n('o'),de=n('pf')+n('pt');return`<h1 class="c">${g('co')}</h1><p class="c m">Salary slip for ${g('mo')}</p><p><b>Employee:</b> ${g('en')} &nbsp; <b>Designation:</b> ${g('ds')}</p><table><tr><th>Earnings</th><th class="r">₹</th><th>Deductions</th><th class="r">₹</th></tr><tr><td>Basic</td><td class="r">${n('b')}</td><td>PF</td><td class="r">${n('pf')}</td></tr><tr><td>HRA</td><td class="r">${n('h')}</td><td>Prof. tax / other</td><td class="r">${n('pt')}</td></tr><tr><td>Other allowances</td><td class="r">${n('o')}</td><td></td><td></td></tr><tr><th>Gross</th><th class="r">${gr}</th><th>Total deductions</th><th class="r">${de}</th></tr></table><h3>Net pay: ${R(gr-de)}</h3><p class="m">Rupees ${words(Math.round(gr-de))} Only</p>`});
DOC('rent-receipt-generator','Rent Receipt Generator','Create monthly rent receipts for HRA claims.',[['tn','Tenant name'],['ld','Landlord name'],['ad','Property address','area'],['am','Monthly rent (₹)','number','10000'],['fm','From month','month'],['tm','To month','month'],['dt','Receipt date','date',TD],['pan','Landlord PAN (needed if yearly rent is above ₹1 lakh)']],(g,v)=>{const a=v('fm'),b=v('tm');if(!a||!b)return'<p>Choose the from and to months.</p>';let[y,m]=a.split('-').map(Number);const[y2,m2]=b.split('-').map(Number);let o='',k=0;while((y<y2||(y===y2&&m<=m2))&&k++<12){const mn=new Date(y,m-1,1).toLocaleString('en-IN',{month:'long',year:'numeric'});o+=`<div style="page-break-inside:avoid;border:1px solid #999;padding:14px;margin-bottom:16px"><h3 class="c">RENT RECEIPT</h3><p>Received ₹${+v('am')||0} (Rupees ${words(+v('am')||0)} Only) from <b>${g('tn')}</b> as rent for <b>${mn}</b> for the property at ${br(g('ad'))}.</p><p>Date: ${g('dt')}<br>Landlord: <b>${g('ld')}</b>${v('pan')?'<br>PAN: '+g('pan'):''}</p><p class="m">Revenue stamp (if applicable) &nbsp; &nbsp; Signature: ____________</p></div>`;if(++m>12){m=1;y++}}return o});
DOC('cash-receipt-maker','Cash Receipt Maker','Create a cash or payment receipt with amount in words.',[['no','Receipt no.','text','001'],['dt','Date','date',TD],['fr','Received from'],['am','Amount (₹)','number'],['fo','Payment for','area'],['md','Mode','text','Cash'],['by','Received by']],(g,v)=>`<h1 class="c">PAYMENT RECEIPT</h1><p>No: ${g('no')} &nbsp; Date: ${g('dt')}</p><p>Received with thanks from <b>${g('fr')}</b> the sum of <b>${R(+v('am')||0)}</b> (Rupees ${words(Math.round(+v('am')||0))} Only) by ${g('md')} towards ${br(g('fo'))}.</p><br><p style="text-align:right">Received by: <b>${g('by')}</b><br><br>Signature</p>`);
DOC('certificate-maker','Certificate Maker','Create a printable certificate of achievement or participation.',[['ti','Title','text','Certificate of Achievement'],['nm','Recipient name','text','Recipient Name'],['rs','Reason','area','for outstanding performance and dedication.'],['dt','Date','date',TD],['sg','Signed by','text','Director']],(g,v)=>`<div style="border:8px double #b8860b;padding:50px 30px;text-align:center;min-height:420px"><h1 style="font:700 34px Georgia,serif;color:#8a6d0b">${g('ti')}</h1><p>This is proudly presented to</p><h2 style="font:italic 30px Georgia,serif;margin:10px 0">${g('nm')}</h2><p>${br(g('rs'))}</p><br><p>Date: ${g('dt')} &nbsp;&nbsp;&nbsp;&nbsp; Signed: ${g('sg')}</p></div>`);
DOC('letterhead-maker','Letterhead Maker','Create a business letterhead with a letter body.',[['on','Organisation name','text','My Company'],['tg','Tagline'],['ad','Address','area'],['ct','Phone · email · website'],['bd','Letter text','area','Date:\n\nTo,\n\nSubject:\n\nDear Sir/Madam,\n']],(g,v)=>`<div class="c" style="border-bottom:3px solid #333;padding-bottom:8px"><h1>${g('on')}</h1><div class="m">${g('tg')}</div><div>${br(g('ad'))}</div><div>${g('ct')}</div></div><div style="margin-top:24px;line-height:1.8">${br(g('bd'))}</div>`);
DOC('resume-maker','Resume Maker','Build a clean one-page resume and save it as PDF.',[['nm','Full name'],['tl','Job title / objective'],['ct','Contact (phone · email · city)'],['sm','Summary','area'],['sk','Skills (comma separated)','area'],['ex','Experience (one point per line)','area'],['ed','Education (one per line)','area'],['pr','Projects / training (one per line)','area']],(g,v)=>{const ul=id=>'<ul>'+v(id).split('\n').filter(x=>x.trim()).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>',h=t=>`<h3 style="border-bottom:1px solid #333;margin:14px 0 4px;text-transform:uppercase">${t}</h3>`;return`<h1>${g('nm')}</h1><div class="m">${g('tl')}<br>${g('ct')}</div>`+(v('sm')?h('Summary')+'<p>'+g('sm')+'</p>':'')+(v('sk')?h('Skills')+'<p>'+g('sk')+'</p>':'')+(v('ex').trim()?h('Experience')+ul('ex'):'')+(v('ed').trim()?h('Education')+ul('ed'):'')+(v('pr').trim()?h('Projects & training')+ul('pr'):'')});
DOC('calendar-maker','Calendar Maker','Printable yearly calendar.',[['y','Year','number',new Date().getFullYear()],['ws','Week starts on (sun or mon)','text','sun']],(g,v)=>{const y=+v('y')||2026,mo=v('ws')==='mon'?1:0,dn=['Su','Mo','Tu','We','Th','Fr','Sa'],hd=dn.slice(mo).concat(dn.slice(0,mo));let o=`<h1 class="c">${y}</h1><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">`;for(let m=0;m<12;m++){const f=(new Date(y,m,1).getDay()-mo+7)%7,n=new Date(y,m+1,0).getDate();let c=hd.map(x=>`<th style="padding:2px">${x}</th>`).join('')+'</tr><tr>';for(let i=0;i<f;i++)c+='<td></td>';for(let d=1;d<=n;d++){c+=`<td class="c" style="padding:2px">${d}</td>`;if((f+d)%7===0&&d<n)c+='</tr><tr>'}o+=`<div><b>${new Date(y,m,1).toLocaleString('en-IN',{month:'long'})}</b><table style="font-size:11px"><tr>${c}</tr></table></div>`}return o+'</div>'},'date');

add('passport-photo-sheet','Passport Photo Sheet','Fit many passport photos on an A4 or photo-paper sheet to print.',w=>{
w.innerHTML=FILE+S('sz','Photo size',[['35x45','35 × 45 mm (India / UK passport)'],['51x51','2 × 2 inch (US visa)'],['25x35','25 × 35 mm'],['20x25','20 × 25 mm (small)']])+S('pg','Sheet',[['210x297','A4'],['102x152','4 × 6 inch'],['127x178','5 × 7 inch']])+F('gp','Gap (mm)','number','2')+B('Create sheet');
go(wrap(async()=>{const i=await ld(file()),[pw,ph]=V('sz').split('x').map(Number),[sw,sh]=V('pg').split('x').map(Number),g=+V('gp')||0,k=300/25.4,[c,x]=cv(Math.round(sw*k),Math.round(sh*k),1),a=pw/ph,ia=i.naturalWidth/i.naturalHeight;let cw=i.naturalWidth,ch=i.naturalHeight,cx=0,cy=0;if(ia>a){cw=ch*a;cx=(i.naturalWidth-cw)/2}else{ch=cw/a;cy=(i.naturalHeight-ch)/2}
const cols=Math.floor((sw-g)/(pw+g)),rows=Math.floor((sh-g)/(ph+g));if(cols<1||rows<1)throw Error('Photo is bigger than the sheet.');const ox=(sw-(cols*(pw+g)-g))/2,oy=(sh-(rows*(ph+g)-g))/2;
for(let r=0;r<rows;r++)for(let q=0;q<cols;q++){const X0=(ox+q*(pw+g))*k,Y0=(oy+r*(ph+g))*k;x.drawImage(i,cx,cy,cw,ch,X0,Y0,pw*k,ph*k);x.strokeStyle='#bbb';x.strokeRect(X0,Y0,pw*k,ph*k)}
dl(await bq(c,'image/png'),'passport-sheet.png');O(cols*rows+' photos on the sheet. Print at 100% / actual size.')}))},'image');

add('qr-code-scanner','QR Code Scanner','Read a QR code from an image.',w=>{
w.innerHTML=FILE+B('Scan QR code');
go(wrap(async()=>{if(!window.jsQR)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jsQR/1.4.0/jsQR.min.js';s.onload=ok;s.onerror=()=>no(Error('Could not load the scanner library.'));document.head.appendChild(s)});const i=await ld(file()),[c,x]=cv(i.naturalWidth,i.naturalHeight),f=file();x.drawImage(i,0,0);const r=window.jsQR(x.getImageData(0,0,c.width,c.height).data,c.width,c.height);O(r?'QR content:\n'+r.data:'No QR code found in '+f.name+'.')}))},'image');


add('typing-speed-test','Typing Speed Test','Advanced typing test: 30 sec to 10 min, English and Hindi, topics, blind mode, chart and certificate.',w=>{
const EASY='the of and to in is you that it he was for on are as with his they at be this from have or by one had not but what all were when we there can an your which their said if do will each about how up out them then she many some so these would other into has more her two like him see time could no make than first been its who now people my made over did down only way find use may water long little very after words called just where most know'.split(' '),
HARD='responsibility extraordinary communication development environment international opportunity organization understanding relationship administration approximately temperature independence experience particularly construction imagination professional performance government information throughout necessary difficult'.split(' '),
HI='भारत देश लोग समय काम घर पानी दिन रात बात जीवन विद्यालय किताब शहर गाँव परिवार दोस्त मेहनत सफलता सपना खुशी सीखना सच्चाई प्यार संसार नदी पहाड़ मौसम त्योहार खाना सुबह शाम आसमान धरती'.split(' '),
TOP={technology:'computer software network keyboard server browser cloud data code system digital screen website internet device mobile battery update security password program memory storage laptop camera signal wireless',nature:'forest river mountain ocean breeze flower garden rain sunrise valley meadow cloud thunder bird tree leaf stone desert island waterfall season harvest wind lake',travel:'journey airport ticket passport station luggage hotel train beach city map road tourist flight island guide market museum adventure border harbor',sport:'cricket football match player team score goal coach stadium trophy league race tennis athlete training referee champion practice medal tournament captain',business:'invoice client market budget revenue meeting manager profit contract customer report policy sales strategy account payment office project deadline investor',medical:'patient doctor hospital medicine surgery symptom diagnosis therapy nurse clinic prescription blood pressure treatment recovery vaccine laboratory health emergency',legal:'court judge lawyer contract clause statute evidence verdict appeal witness agreement liability tribunal petition counsel jurisdiction defendant notice affidavit',coding:'function variable array string loop return class object method compile debug syntax module import export boolean integer database query branch commit'};
Object.keys(TOP).forEach(k=>TOP[k]=TOP[k].split(' '));
const pick=a=>a[Math.floor(Math.random()*a.length)],wh=a=>a.map(x=>`<span class="tw">${esc(x)}</span> `).join('');
const gen=n=>{const lg=V('lg'),df=V('df'),tp=V('tp');let b=lg==='hi'?HI:tp==='mixed'?(df==='hard'?HARD.concat(EASY):EASY):df==='hard'?TOP[tp].concat(HARD):TOP[tp];const o=[];for(let i=0;i<n;i++){let x=pick(b);if(lg!=='hi'){if(df!=='easy'){if(i%9===0)x=x[0].toUpperCase()+x.slice(1);if(i%9===8)x+=pick(['.','.','?','!']);else if(i%5===4&&Math.random()<.5)x+=','}if(df==='hard'&&Math.random()<.12)x=pick(['2026','45%','$250','(note)','#7','e-mail','"quoted"','12:30','A&B'])}o.push(x)}return o};
w.innerHTML='<style>.tw{padding:1px 3px;border-radius:4px}.tw.ok{color:#1a7f37}.tw.bad{color:#d1242f;text-decoration:underline}.tw.cur{background:#ffe9a8}.tc-ok{color:#1a7f37}.tc-bad{color:#d1242f;background:#fdd}</style>'+S('du','Duration',[['30','30 seconds'],['60','1 minute'],['120','2 minutes'],['180','3 minutes'],['300','5 minutes'],['600','10 minutes']])+S('lg','Language',[['en','English'],['hi','Hindi (needs a Hindi keyboard)']])+S('df','Difficulty',[['easy','Easy'],['medium','Medium'],['hard','Hard (long words, numbers, symbols)']])+S('tp','Topic',[['mixed','Mixed'],['technology','Technology'],['nature','Nature'],['travel','Travel'],['sport','Sport'],['business','Business'],['medical','Medical'],['legal','Legal'],['coding','Coding']])+S('md','Mode',[['n','Normal'],['b','Blind typing (your text is hidden)'],['c','Custom text']])+'<textarea id="ct" rows="3" placeholder="Paste your own text here…" style="display:none"></textarea><div style="display:flex;gap:18px;flex-wrap:wrap;margin:14px 0 8px;font-weight:600">Time <span id="tl">60</span>s <span>WPM <span id="lw">0</span></span> <span>Accuracy <span id="la">100</span>%</span></div><div id="box" style="position:relative;height:135px;overflow:hidden;font:22px/1.9 monospace;padding:12px;background:#f0eee7;border-radius:8px;cursor:text"></div><input id="ti" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Start typing — the timer begins with your first key" style="font-size:20px;margin-top:10px"><button id="rs">Restart</button><div id="res"></div>';
$('#du').value='60';$('#df').value='medium';
let W,idx,t0,iv,dur,corr,typed,okw,badw,samples,done,blind,hi,cust;
const mark=()=>{const s=$('#box').children[idx];if(!s)return;s.className='tw cur';const v=$('#ti').value,t=W[idx];if(!blind&&!hi)s.innerHTML=[...t].map((c,i)=>i<v.length?`<span class="${v[i]===c?'tc-ok':'tc-bad'}">${esc(c)}</span>`:esc(c)).join('')+(v.length>t.length?`<span class="tc-bad">${esc(v.slice(t.length))}</span>`:'');$('#box').scrollTop=Math.max(0,s.offsetTop-10)};
const lv=n=>n>=80?'Expert':n>=60?'Fast':n>=40?'Good':n>=20?'Average':'Beginner';
const finish=m=>{if(done)return;done=1;clearInterval(iv);const ti=$('#ti'),v=ti.value,t=W[idx]||'';let c=0;for(let i=0;i<Math.min(v.length,t.length);i++)if(v[i]===t[i])c++;corr+=c;typed+=v.length;ti.disabled=true;m=Math.max(m,1/60);
const net=Math.round(corr/5/m),gr=Math.round(typed/5/m),ac=typed?Math.min(100,Math.round(corr/typed*100)):0,mn=dur/60;
$('#res').innerHTML=`<div class="result" style="font-size:16px"><b style="font-size:26px">${net} WPM</b> (net) · ${ac}% accuracy\nGross speed: ${gr} WPM · ${Math.round(corr/m)} CPM\nCorrect words: ${okw} · Wrong words: ${badw}\nLevel: ${lv(net)}</div><canvas id="ch" width="600" height="150" style="max-width:100%"></canvas>`+F('nm','Your name (for the certificate)','text')+'<button id="ce">Download certificate</button> <button id="ag">Try again</button><div id="hist"></div>';
const g=$('#ch').getContext('2d'),mx=Math.max(10,...samples);g.strokeStyle='#2e7d32';g.lineWidth=2;g.beginPath();samples.forEach((s,i)=>{const x=20+i*(560/Math.max(1,samples.length-1)),y=130-s/mx*110;i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke();g.fillStyle='#666';g.font='12px sans-serif';g.fillText('Net WPM over time (peak '+mx+')',20,14);
const hk='it_typing_hist';let h=[];try{h=JSON.parse(localStorage.getItem(hk)||'[]')}catch(e){}h.unshift({d:new Date().toISOString().slice(0,10),w:net,a:ac,t:dur});h=h.slice(0,10);try{localStorage.setItem(hk,JSON.stringify(h))}catch(e){}
$('#hist').innerHTML='<div class="result">Best: '+Math.max(...h.map(x=>x.w))+' WPM\n\nRecent tests:\n'+h.map(x=>x.d+' · '+x.t/60+' min · '+x.w+' WPM · '+x.a+'%').join('\n')+'</div>';
$('#ag').onclick=start;
$('#ce').onclick=()=>{const[c2,x]=cv(1000,700,1);x.strokeStyle='#b8860b';x.lineWidth=14;x.strokeRect(20,20,960,660);x.lineWidth=3;x.strokeRect(45,45,910,610);x.textAlign='center';x.fillStyle='#8a6d0b';x.font='700 46px Georgia,serif';x.fillText('Typing Speed Certificate',500,150);x.fillStyle='#222';x.font='24px sans-serif';x.fillText('This is to certify that',500,230);x.font='italic 44px Georgia,serif';x.fillText(V('nm').trim()||'Participant',500,300);x.font='24px sans-serif';x.fillText('achieved a typing speed of',500,360);x.font='700 64px sans-serif';x.fillText(net+' WPM',500,440);x.font='24px sans-serif';x.fillText('with '+ac+'% accuracy in a '+mn+'-minute test',500,490);x.fillText(new Date().toLocaleDateString('en-IN'),500,590);x.font='14px sans-serif';x.fillStyle='#777';x.fillText('Self-test certificate · indiantools.pages.dev (not an official certification)',500,650);c2.toBlob(b=>dl(b,'typing-certificate.png'))}};
const commit=v=>{const t=W[idx];let c=0;for(let i=0;i<Math.min(v.length,t.length);i++)if(v[i]===t[i])c++;const ok=v===t;corr+=c+(ok?1:0);typed+=v.length+1;ok?okw++:badw++;const s=$('#box').children[idx];s.className='tw'+(blind?'':ok?' ok':' bad');s.textContent=t;idx++;if(!cust&&idx>W.length-30){const m=gen(100);W=W.concat(m);$('#box').insertAdjacentHTML('beforeend',wh(m))}if(cust&&idx>=W.length)finish((Date.now()-t0)/6e4)};
const tick=()=>{const e=(Date.now()-t0)/1e3,left=Math.max(0,dur-e),n=Math.round(corr/5/Math.max(e,3)*60);$('#tl').textContent=Math.ceil(left);$('#lw').textContent=n;$('#la').textContent=typed?Math.min(100,Math.round(corr/typed*100)):100;while(samples.length<Math.floor(e))samples.push(n);if(left<=0)finish(dur/60)};
function start(){clearInterval(iv);dur=+V('du');blind=V('md')==='b';hi=V('lg')==='hi';idx=0;t0=0;corr=typed=okw=badw=0;samples=[];done=0;const c=V('md')==='c';$('#ct').style.display=c?'block':'none';const ct=V('ct').trim();cust=c&&!!ct;W=cust?ct.split(/\s+/):gen(120);$('#box').innerHTML=wh(W);const ti=$('#ti');ti.value='';ti.disabled=false;ti.style.color=blind?'transparent':'';ti.style.caretColor='#000';$('#res').innerHTML='';$('#tl').textContent=dur;$('#lw').textContent=0;$('#la').textContent=100;mark();ti.focus()}
$('#ti').onpaste=e=>e.preventDefault();
$('#ti').oninput=e=>{if(done)return;let v=e.target.value;if(!t0){t0=Date.now();iv=setInterval(tick,250)}if(/\s$/.test(v)){v=v.trim();e.target.value='';if(v)commit(v)}if(!done)mark()};
$('#box').onclick=()=>$('#ti').focus();$('#rs').onclick=start;w.querySelectorAll('select,#ct').forEach(e=>e.onchange=start);start()},'education');

const imgTool=(k,t,d,o,fn,btn)=>add(k,t,d,w=>{w.innerHTML=`<div class="drop"><label for="f">Choose image(s)</label><input id="f" type="file" accept="${o.accept||'image/*'}" multiple><p class="muted">Files stay in your browser.</p></div>`+(o.html||'')+B(btn||'Convert & download');
go(wrap(async()=>{const fs=[...$('#f').files];if(!fs.length)throw Error('Choose an image first.');const out=[];for(const f of fs)out.push(await fn(f,await ld(f)));O(out.join('\n'))}))},'image');
const conv=(m,e)=>async(f,i)=>{const W=i.naturalWidth||1024,H=i.naturalHeight||1024,[c,x]=cv(W,H,m==='image/jpeg');x.drawImage(i,0,0,W,H);const b=await bq(c,m,.92);if(!b)throw Error('Your browser cannot save '+e.toUpperCase()+'.');dl(b,base(f)+'.'+e);return f.name+' → .'+e+' ('+(b.size/1024).toFixed(1)+' KB)'};
const MM={png:'image/png',jpg:'image/jpeg',webp:'image/webp'};
[['jpg','png'],['png','jpg'],['webp','jpg'],['jpg','webp'],['png','webp'],['webp','png'],['gif','png'],['gif','jpg'],['bmp','jpg'],['bmp','png'],['svg','png'],['svg','jpg'],['avif','jpg'],['avif','png']].forEach(([a,b])=>imgTool(a+'-to-'+b,a.toUpperCase()+' to '+b.toUpperCase()+' Converter','Convert '+a.toUpperCase()+' images to '+b.toUpperCase()+' in your browser.',{accept:a==='jpg'?'.jpg,.jpeg':'.'+a},conv(MM[b],b)));
[10,20,30,50,100,200,500,1024,2048].forEach(n=>{const L=n>=1024?n/1024+' MB':n+' KB';imgTool('compress-image-to-'+L.replace(' ','').toLowerCase(),'Compress Image to '+L,'Reduce a photo to under '+L+' for form uploads.',{},async(f,i)=>{let s=1;for(let t=0;t<14;t++){const[c,x]=cv(Math.max(1,Math.round(i.naturalWidth*s)),Math.max(1,Math.round(i.naturalHeight*s)),1);x.drawImage(i,0,0,c.width,c.height);let b=await bq(c,'image/jpeg',.95),ok=b.size/1024<=n;if(!ok){let lo=.03,hi=.95;const q0=await bq(c,'image/jpeg',lo);if(q0.size/1024<=n){b=q0;for(let k=0;k<8;k++){const q=(lo+hi)/2,r=await bq(c,'image/jpeg',q);if(r.size/1024<=n){lo=q;b=r}else hi=q}ok=true}}if(ok){dl(b,'compressed-'+base(f)+'.jpg');return f.name+' → '+(b.size/1024).toFixed(1)+' KB ('+c.width+'×'+c.height+' px)'}s*=.8}throw Error('Could not reach '+L+' for '+f.name)},'Compress & download')});
[['instagram-post-resizer','Instagram Post Resizer',1080,1080],['instagram-story-resizer','Instagram Story / Reel Resizer',1080,1920],['facebook-cover-resizer','Facebook Cover Photo Resizer',820,312],['facebook-post-resizer','Facebook Post Resizer',1200,630],['youtube-thumbnail-resizer','YouTube Thumbnail Resizer',1280,720],['youtube-banner-resizer','YouTube Banner Resizer',2560,1440],['whatsapp-dp-resizer','WhatsApp DP Resizer',500,500],['telegram-dp-resizer','Telegram DP Resizer',512,512],['linkedin-banner-resizer','LinkedIn Banner Resizer',1584,396],['linkedin-post-resizer','LinkedIn Post Resizer',1200,627],['twitter-header-resizer','X (Twitter) Header Resizer',1500,500],['twitter-post-resizer','X (Twitter) Post Resizer',1600,900],['pinterest-pin-resizer','Pinterest Pin Resizer',1000,1500]].forEach(([k,t,W,H])=>imgTool(k,t,'Resize any photo to '+W+' × '+H+' px.',{html:S('md','Fit mode',[['c','Fill (crop to fit)'],['f','Fit (add white bars)']])},async(f,i)=>{const[c,x]=cv(W,H,1),r=(V('md')==='c'?Math.max:Math.min)(W/i.naturalWidth,H/i.naturalHeight),a=i.naturalWidth*r,b=i.naturalHeight*r;x.drawImage(i,(W-a)/2,(H-b)/2,a,b);dl(await bq(c,'image/jpeg',.92),k+'-'+base(f)+'.jpg');return f.name+' → '+W+'×'+H+' px'},'Resize & download'));
imgTool('circle-crop-image','Circle Crop Image','Crop a photo into a circle (transparent PNG).',{},async(f,i)=>{const s=Math.min(i.naturalWidth,i.naturalHeight),[c,x]=cv(s,s);x.beginPath();x.arc(s/2,s/2,s/2,0,7);x.clip();x.drawImage(i,(s-i.naturalWidth)/2,(s-i.naturalHeight)/2);dl(await bq(c,'image/png'),'circle-'+base(f)+'.png');return f.name+' done'},'Crop & download');
imgTool('pixelate-image','Pixelate Image','Pixelate a photo or hide details.',{html:F('px','Pixel size','number','12')},async(f,i)=>{const p=Math.max(2,+V('px')||12),W=i.naturalWidth,H=i.naturalHeight,[s,sx]=cv(Math.max(1,Math.round(W/p)),Math.max(1,Math.round(H/p)));sx.drawImage(i,0,0,s.width,s.height);const[c,x]=cv(W,H);x.imageSmoothingEnabled=false;x.drawImage(s,0,0,W,H);dl(await bq(c,'image/png'),'pixelated-'+base(f)+'.png');return f.name+' done'},'Pixelate & download');
imgTool('image-watermark','Add Watermark to Image','Stamp repeating text across your photo.',{html:F('wt','Watermark text','text','© My Name')+F('op','Opacity (0.1–1)','number','0.4')},async(f,i)=>{const[c,x]=cv(i.naturalWidth,i.naturalHeight),t=V('wt')||'©',o=Math.min(1,Math.max(.1,+V('op')||.4));x.drawImage(i,0,0);const fs=Math.max(16,c.width/18);x.font='700 '+fs+'px sans-serif';x.fillStyle='rgba(255,255,255,'+o+')';x.strokeStyle='rgba(0,0,0,'+o+')';x.lineWidth=fs/14;x.translate(c.width/2,c.height/2);x.rotate(-Math.PI/6);const tw=x.measureText(t).width+fs*2;for(let dy=-c.width;dy<c.width;dy+=fs*3)for(let dx=-c.width;dx<c.width;dx+=tw){x.strokeText(t,dx,dy);x.fillText(t,dx,dy)}dl(await bq(c,'image/png'),'watermarked-'+base(f)+'.png');return f.name+' done'},'Add watermark & download');
imgTool('image-to-ico','Image to Favicon (.ico)','Convert an image into a favicon .ico file.',{html:S('sz','Size',[['16','16×16'],['32','32×32'],['48','48×48'],['64','64×64']])},async(f,i)=>{const s=+V('sz'),[c,x]=cv(s,s);x.drawImage(i,0,0,s,s);const p=new Uint8Array(await(await bq(c,'image/png')).arrayBuffer()),h=new DataView(new ArrayBuffer(22));h.setUint16(2,1,true);h.setUint16(4,1,true);h.setUint8(6,s);h.setUint8(7,s);h.setUint16(10,1,true);h.setUint16(12,32,true);h.setUint32(14,p.length,true);h.setUint32(18,22,true);dl(new Blob([h.buffer,p],{type:'image/x-icon'}),'favicon.ico');return f.name+' → favicon.ico'},'Create .ico');

const LC={},lib=u=>LC[u]||(LC[u]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{delete LC[u];no(Error('Could not load a required library. Check your internet connection.'))};document.head.appendChild(s)}));
const CJ='https://cdnjs.cloudflare.com/ajax/libs/';
const PJ=async()=>{await lib(CJ+'pdf.js/3.11.174/pdf.min.js');pdfjsLib.GlobalWorkerOptions.workerSrc=CJ+'pdf.js/3.11.174/pdf.worker.min.js'},PL=()=>lib(CJ+'pdf-lib/1.17.1/pdf-lib.min.js');
const PF='<div class="drop"><label for="f">Choose a PDF</label><input id="f" type="file" accept=".pdf,application/pdf"><p class="muted">Your PDF stays in your browser.</p></div>';
const pfile=()=>{const f=$('#f').files[0];if(!f)throw Error('Choose a PDF first.');return f};
const pdfSave=async(d,n)=>dl(new Blob([await d.save()],{type:'application/pdf'}),n);
const ldPdf=async f=>{await PL();return PDFLib.PDFDocument.load(await f.arrayBuffer(),{ignoreEncryption:true})};
const rend=async(f,pw,sc,fn)=>{await PJ();let d;try{d=await pdfjsLib.getDocument({data:await f.arrayBuffer(),password:pw||undefined}).promise}catch(e){throw Error(e.name==='PasswordException'?'This PDF needs the correct password.':'Could not open this PDF.')}for(let n=1;n<=d.numPages;n++){const p=await d.getPage(n),vp=p.getViewport({scale:sc}),[c,x]=cv(Math.round(vp.width),Math.round(vp.height),1);await p.render({canvasContext:x,viewport:vp}).promise;await fn(c,n,d.numPages)}return d.numPages};
const jpgBuf=async(c,q)=>(await bq(c,'image/jpeg',q)).arrayBuffer();
const rng=(s,n)=>{const o=[];for(const p of s.split(',')){const m=p.trim().match(/^(\d+)(?:-(\d+))?$/);if(!m)continue;let a=+m[1],b=+(m[2]||m[1]);if(a>b)[a,b]=[b,a];for(let i=Math.max(1,a);i<=Math.min(n,b);i++)o.push(i)}return[...new Set(o)]};

[['jpg','image/jpeg'],['png','image/png']].forEach(([e,m])=>add('pdf-to-'+e,'PDF to '+e.toUpperCase(),'Convert every PDF page into a '+e.toUpperCase()+' image.',w=>{
w.innerHTML=PF+S('sc','Quality',[['1.5','Standard'],['2','High'],['3','Very high (large files)']])+B('Convert & download pages');
go(wrap(async()=>{const f=pfile(),n=await rend(f,'',+V('sc'),async(c,i,t)=>{dl(await bq(c,m,.92),base(f)+'-page'+i+'.'+e);O('Page '+i+' of '+t+'…');await new Promise(r=>setTimeout(r,300))});O('Done: '+n+' page(s) saved as '+e.toUpperCase()+' images. If your browser asks, allow multiple downloads.')}))},'pdf'));

add('pdf-compressor','PDF Compressor','Shrink scanned or image-heavy PDFs by re-compressing the pages.',w=>{
w.innerHTML=PF+S('sc','Page resolution',[['1','Smallest file (screen)'],['1.5','Balanced'],['2','Sharper']])+F('q','JPEG quality (30–90)','number','60')+B('Compress PDF');
go(wrap(async()=>{const f=pfile();await PL();const out=await PDFLib.PDFDocument.create(),sc=+V('sc'),q=Math.min(.95,Math.max(.3,(+V('q')||60)/100));await rend(f,'',sc,async(c,i,t)=>{const im=await out.embedJpg(await jpgBuf(c,q)),p=out.addPage([c.width/sc,c.height/sc]);p.drawImage(im,{x:0,y:0,width:p.getWidth(),height:p.getHeight()});O('Page '+i+' of '+t+'…')});const b=new Blob([await out.save()],{type:'application/pdf'});if(b.size<f.size)dl(b,'compressed-'+f.name);O('Original: '+(f.size/1024).toFixed(0)+' KB → New: '+(b.size/1024).toFixed(0)+' KB'+(b.size<f.size?'\nSaved. Pages are now images, so text is not selectable.':'\nThis PDF is already small or mostly text, so the original is better. Nothing was downloaded.'))}))},'pdf');

add('pdf-to-text','PDF to Text','Extract selectable text from a PDF.',w=>{
w.innerHTML=PF+B('Extract text')+'<button id="dt">Download .txt</button>';let s='';
go(wrap(async()=>{const f=pfile();await PJ();const d=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise;s='';for(let n=1;n<=d.numPages;n++){const t=await(await d.getPage(n)).getTextContent();s+='--- Page '+n+' ---\n'+t.items.map(i=>i.str+(i.hasEOL?'\n':' ')).join('')+'\n\n'}O(s.trim()||'No selectable text found (this may be a scanned PDF).')}));
$('#dt').onclick=()=>s&&dl(new Blob([s],{type:'text/plain'}),'extracted.txt')},'pdf');

DOC('text-to-pdf','Text to PDF','Turn typed or pasted text into a PDF (Hindi supported).',[['tx','Your text','area','Type or paste your text here…'],['fs','Font size (px)','number','16']],(g,v)=>'<div style="font-size:'+(+v('fs')||16)+'px;white-space:pre-wrap;line-height:1.6">'+g('tx')+'</div>','pdf');

add('delete-pdf-pages','Delete PDF Pages','Remove unwanted pages from a PDF.',w=>{
w.innerHTML=PF+F('r','Pages to delete (e.g. 2, 4-6)','text')+B('Delete & download');
go(wrap(async()=>{const f=pfile(),d=await ldPdf(f),n=d.getPageCount(),r=rng(V('r'),n);if(!r.length)throw Error('Enter valid page numbers.');if(r.length>=n)throw Error('You cannot delete every page.');r.sort((a,b)=>b-a).forEach(i=>d.removePage(i-1));await pdfSave(d,'edited-'+f.name);O('Deleted '+r.length+' page(s). '+d.getPageCount()+' page(s) left.')}))},'pdf');

add('extract-pdf-pages','Extract PDF Pages','Save selected pages of a PDF as a new PDF.',w=>{
w.innerHTML=PF+F('r','Pages to extract (e.g. 1-3, 7)','text')+B('Extract & download');
go(wrap(async()=>{const f=pfile(),s=await ldPdf(f),r=rng(V('r'),s.getPageCount());if(!r.length)throw Error('Enter valid page numbers.');const d=await PDFLib.PDFDocument.create();(await d.copyPages(s,r.map(i=>i-1))).forEach(p=>d.addPage(p));await pdfSave(d,'extracted-'+f.name);O('Extracted '+r.length+' page(s).')}))},'pdf');

add('reverse-pdf-pages','Reverse PDF Pages','Flip the page order of a PDF.',w=>{
w.innerHTML=PF+B('Reverse & download');
go(wrap(async()=>{const f=pfile(),s=await ldPdf(f),d=await PDFLib.PDFDocument.create(),n=s.getPageCount();(await d.copyPages(s,[...Array(n).keys()].reverse())).forEach(p=>d.addPage(p));await pdfSave(d,'reversed-'+f.name);O('Reversed '+n+' page(s).')}))},'pdf');

add('pdf-metadata-editor','PDF Metadata Editor','View and edit a PDF title, author, subject and keywords.',w=>{
w.innerHTML=PF+F('ti','Title','text')+F('au','Author','text')+F('su','Subject','text')+F('kw','Keywords (comma separated)','text')+B('Save & download');
$('#f').onchange=wrap(async()=>{const d=await ldPdf(pfile());$('#ti').value=d.getTitle()||'';$('#au').value=d.getAuthor()||'';$('#su').value=d.getSubject()||'';$('#kw').value=d.getKeywords()||''});
go(wrap(async()=>{const f=pfile(),d=await ldPdf(f);d.setTitle(V('ti'));d.setAuthor(V('au'));d.setSubject(V('su'));d.setKeywords(V('kw').split(',').map(s=>s.trim()).filter(Boolean));await pdfSave(d,'edited-'+f.name);O('Saved.')}))},'pdf');

add('sign-pdf','Sign PDF','Place your signature image on a PDF page.',w=>{
w.innerHTML=PF+'<label for="sg">Signature image (PNG with a transparent background looks best)</label><input id="sg" type="file" accept="image/*">'+F('pg','Page number (0 = last page)','number','1')+S('pos','Position',[['br','Bottom right'],['bl','Bottom left'],['bc','Bottom centre'],['c','Centre']])+F('sw','Signature width (% of page)','number','25')+B('Sign & download');
go(wrap(async()=>{const f=pfile(),s=$('#sg').files[0];if(!s)throw Error('Choose your signature image.');const d=await ldPdf(f),n=d.getPageCount(),pn=(+V('pg')||1)<=0?n:Math.min(n,+V('pg')),p=d.getPage(pn-1),i=await ld(s),[c,x]=cv(i.naturalWidth,i.naturalHeight);x.drawImage(i,0,0);const im=await d.embedPng(await(await bq(c,'image/png')).arrayBuffer()),W=p.getWidth()*Math.min(80,Math.max(5,+V('sw')||25))/100,H=W*i.naturalHeight/i.naturalWidth,m=30,P=V('pos');p.drawImage(im,{x:P==='bl'?m:P==='bc'||P==='c'?(p.getWidth()-W)/2:p.getWidth()-W-m,y:P==='c'?(p.getHeight()-H)/2:m,width:W,height:H});await pdfSave(d,'signed-'+f.name);O('Signed page '+pn+'.')}))},'pdf');

add('pdf-unlock','Unlock PDF (remove password)','Open a password-protected PDF with its password and save an unprotected copy.',w=>{
w.innerHTML=PF+F('pw','PDF password','password')+B('Unlock & download');
go(wrap(async()=>{const f=pfile();await PL();const out=await PDFLib.PDFDocument.create();await rend(f,V('pw'),2,async(c,i,t)=>{const im=await out.embedJpg(await jpgBuf(c,.9)),p=out.addPage([c.width/2,c.height/2]);p.drawImage(im,{x:0,y:0,width:c.width/2,height:c.height/2});O('Page '+i+' of '+t+'…')});await pdfSave(out,'unlocked-'+f.name);O('Done. The unlocked copy has every page as an image (text is not selectable). Use this only for files you are allowed to open.')}))},'pdf');

['jpg','png','webp'].forEach(e=>add(e+'-to-pdf',e.toUpperCase()+' to PDF','Combine '+e.toUpperCase()+' images into one PDF.',w=>{
w.innerHTML=`<div class="drop"><label for="f">Choose ${e.toUpperCase()} image(s)</label><input id="f" type="file" accept="${e==='jpg'?'.jpg,.jpeg':'.'+e}" multiple><p class="muted">Files stay in your browser.</p></div>`+S('pz','Page size',[['a4','A4'],['fit','Same as image']])+B('Create PDF');
go(wrap(async()=>{const fs=[...$('#f').files];if(!fs.length)throw Error('Choose at least one image.');await PL();const d=await PDFLib.PDFDocument.create();for(const f of fs){const i=await ld(f),[c,x]=cv(i.naturalWidth,i.naturalHeight,1);x.drawImage(i,0,0);const im=await d.embedJpg(await jpgBuf(c,.92));let pw=i.naturalWidth*.75,ph=i.naturalHeight*.75,dw=pw,dh=ph,ox=0,oy=0;if(V('pz')==='a4'){pw=595.28;ph=841.89;const r=Math.min((pw-40)/i.naturalWidth,(ph-40)/i.naturalHeight);dw=i.naturalWidth*r;dh=i.naturalHeight*r;ox=(pw-dw)/2;oy=(ph-dh)/2}d.addPage([pw,ph]).drawImage(im,{x:ox,y:oy,width:dw,height:dh})}await pdfSave(d,'images.pdf');O(fs.length+' image(s) → images.pdf')}))},'pdf'));

const h2r=(h,s,l)=>{s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return[0,8,4].map(n=>Math.round(f(n)*255))};
const r2h=(r,g,b)=>{r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));h=mx===r?((g-b)/d+6)%6:mx===g?(b-r)/d+2:(r-g)/d+4}return[Math.round(h*60),Math.round(s*100),Math.round(l*100)]};
const hx=(r,g,b)=>'#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();
const pc=s=>{s=s.trim().toLowerCase();let m;if(m=s.match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/)){let h=m[1];if(h.length===3)h=[...h].map(c=>c+c).join('');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))}if(m=s.match(/^rgb\(?\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/))return[+m[1],+m[2],+m[3]].map(v=>Math.min(255,v));if(m=s.match(/^hsl\(?\s*(\d+)[\s,]+(\d+)%?[\s,]+(\d+)%?/))return h2r(+m[1],+m[2],+m[3]);return null};
const lum=c=>{const[r,g,b]=c.map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};
const live2=up=>{};
add('color-converter','Color Converter','Convert between HEX, RGB and HSL.',w=>{
w.innerHTML=F('c','Colour (e.g. #ff8800, rgb(255,136,0) or hsl(32,100%,50%))','text','#ff8800')+'<div id="pv" style="height:70px;border-radius:8px;margin-top:10px"></div>'+B('Convert');
const up=()=>{const c=pc(V('c'));if(!c)return O('Enter a valid HEX, RGB or HSL colour.');const[h,s,l]=r2h(...c);$('#pv').style.background=hx(...c);O('HEX: '+hx(...c)+'\nRGB: rgb('+c.join(', ')+')\nHSL: hsl('+h+', '+s+'%, '+l+'%)')};go(up);w.oninput=up;up()},'developer');
add('contrast-checker','Colour Contrast Checker','Check WCAG contrast between text and background colours.',w=>{
w.innerHTML=F('a','Text colour','color','#222222')+F('b','Background colour','color','#ffffff')+'<div id="pv" style="padding:16px;border-radius:8px;margin-top:10px;font:600 20px sans-serif">Sample text 123</div><div id="result" class="result"></div>';
const up=()=>{const a=pc(V('a')),b=pc(V('b')),l1=lum(a),l2=lum(b),r=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05),ok=x=>r>=x?'Pass ✅':'Fail ❌';$('#pv').style.color=V('a');$('#pv').style.background=V('b');$('#result').textContent='Contrast ratio: '+r.toFixed(2)+':1\nNormal text AA (4.5): '+ok(4.5)+'\nNormal text AAA (7): '+ok(7)+'\nLarge text AA (3): '+ok(3)};w.oninput=up;up()},'developer');
add('color-palette-generator','Color Palette Generator','Complementary, analogous, triadic colours and shades from one base colour.',w=>{
w.innerHTML=F('c','Base colour','color','#3b82f6')+'<div id="sw" style="display:grid;gap:10px;margin-top:10px"></div><div id="result" class="result" hidden></div>';
const up=()=>{const[h,s,l]=r2h(...pc(V('c'))),row=(n,a)=>'<div><b>'+n+'</b><div style="display:flex;gap:6px;margin-top:4px">'+a.map(x=>{const k=hx(...h2r(((x[0]%360)+360)%360,x[1],x[2]));return`<button data-c="${k}" style="flex:1;height:56px;margin:0;background:${k};color:#fff;text-shadow:0 0 3px #000;font-size:11px;padding:2px">${k}</button>`}).join('')+'</div></div>';$('#sw').innerHTML=row('Complementary',[[h,s,l],[h+180,s,l]])+row('Analogous',[[h-30,s,l],[h,s,l],[h+30,s,l]])+row('Triadic',[[h,s,l],[h+120,s,l],[h+240,s,l]])+row('Shades',[10,25,40,55,70,85].map(x=>[h,s,x]))};
w.oninput=up;w.onclick=e=>{const c=e.target.dataset&&e.target.dataset.c;if(c){navigator.clipboard?.writeText(c);O('Copied '+c)}};up()},'developer');
add('flexbox-generator','CSS Flexbox Generator','Pick flexbox options, see a live preview and copy the CSS.',w=>{
const L=a=>a.map(x=>[x,x]);
w.innerHTML=S('fd','flex-direction',L(['row','row-reverse','column','column-reverse']))+S('jc','justify-content',L(['flex-start','center','flex-end','space-between','space-around','space-evenly']))+S('ai','align-items',L(['stretch','flex-start','center','flex-end','baseline']))+S('fw','flex-wrap',L(['nowrap','wrap']))+F('gp','gap (px)','number','10')+F('n','Items','number','4')+'<div id="pv" style="height:200px;border:1px dashed #8886;margin-top:12px;padding:6px"></div><div id="result" class="result"></div>';
const up=()=>{const css='display: flex;\nflex-direction: '+V('fd')+';\njustify-content: '+V('jc')+';\nalign-items: '+V('ai')+';\nflex-wrap: '+V('fw')+';\ngap: '+(+V('gp')||0)+'px;';$('#pv').style.cssText='height:200px;border:1px dashed #8886;margin-top:12px;padding:6px;'+css.replace(/\n/g,'');$('#pv').innerHTML=Array.from({length:Math.min(12,+V('n')||1)},(_,i)=>`<div style="background:#3b82f6;color:#fff;padding:10px 16px;border-radius:6px">${i+1}</div>`).join('');$('#result').textContent='.container {\n  '+css.replace(/\n/g,'\n  ')+'\n}'};
w.oninput=up;w.onchange=up;up()},'developer');
add('css-grid-generator','CSS Grid Generator','Set columns, rows and gap, see a live grid and copy the CSS.',w=>{
w.innerHTML=F('c','Columns','number','3')+F('r','Rows','number','2')+F('g','Gap (px)','number','10')+'<div id="pv" style="margin-top:12px"></div><div id="result" class="result"></div>';
const up=()=>{const c=Math.min(12,+V('c')||1),r=Math.min(12,+V('r')||1),css='display: grid;\ngrid-template-columns: repeat('+c+', 1fr);\ngrid-template-rows: repeat('+r+', 1fr);\ngap: '+(+V('g')||0)+'px;';$('#pv').style.cssText='height:200px;'+css.replace(/\n/g,'');$('#pv').innerHTML=Array.from({length:c*r},(_,i)=>`<div style="background:#3b82f6;color:#fff;display:flex;align-items:center;justify-content:center;border-radius:6px">${i+1}</div>`).join('');$('#result').textContent='.container {\n  '+css.replace(/\n/g,'\n  ')+'\n}'};
w.oninput=up;up()},'developer');
add('glassmorphism-generator','Glassmorphism CSS Generator','Frosted-glass card effect with live preview and copyable CSS.',w=>{
w.innerHTML=F('bl','Blur (px)','number','12')+F('op','Background opacity (0–1)','number','0.25')+F('bc','Colour','color','#ffffff')+F('rd','Corner radius (px)','number','16')+'<div style="background:linear-gradient(135deg,#ff512f,#dd2476,#4776e6);padding:40px;border-radius:12px;margin-top:10px"><div id="pv" style="height:120px"></div></div><div id="result" class="result"></div>';
const up=()=>{const c=pc(V('bc')),b=(+V('bl')||0)+'px',css='background: rgba('+c.join(', ')+', '+(V('op')||0)+');\nbackdrop-filter: blur('+b+');\n-webkit-backdrop-filter: blur('+b+');\nborder-radius: '+(+V('rd')||0)+'px;\nborder: 1px solid rgba(255, 255, 255, 0.3);';$('#pv').style.cssText=css.replace(/\n/g,'');$('#result').textContent=css};w.oninput=up;up()},'developer');
const KF={bounce:'0%,100%{transform:translateY(0)}50%{transform:translateY(-30px)}',pulse:'0%,100%{transform:scale(1)}50%{transform:scale(1.15)}',spin:'to{transform:rotate(360deg)}',shake:'0%,100%{transform:translateX(0)}25%{transform:translateX(-10px)}75%{transform:translateX(10px)}',fade:'0%,100%{opacity:1}50%{opacity:.2}',swing:'0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg)}'};
add('css-animation-generator','CSS Animation Generator','Ready-made keyframe animations with live preview and CSS.',w=>{
w.innerHTML=S('an','Animation',Object.keys(KF).map(k=>[k,k]))+F('du','Duration (s)','number','1')+S('tf','Timing',['ease','linear','ease-in-out','ease-in','ease-out'].map(x=>[x,x]))+S('it','Repeat',[['infinite','Infinite'],['1','Once'],['3','3 times']])+'<div style="padding:50px;text-align:center"><div id="pv" style="width:70px;height:70px;background:#3b82f6;border-radius:12px;display:inline-block"></div></div><style id="ks"></style><div id="result" class="result"></div>';
const up=()=>{const n='it-'+V('an'),a=n+' '+(+V('du')||1)+'s '+V('tf')+' '+V('it');$('#ks').textContent='@keyframes '+n+'{'+KF[V('an')]+'}';$('#pv').style.animation='none';void $('#pv').offsetWidth;$('#pv').style.animation=a;$('#result').textContent='@keyframes '+n+' {\n  '+KF[V('an')].replace(/\}/g,'}\n  ').trim()+'\n}\n\n.element {\n  animation: '+a+';\n}'};w.oninput=up;w.onchange=up;up()},'developer');
add('border-radius-generator','CSS Border Radius Generator','Set each corner and copy the border-radius CSS.',w=>{
w.innerHTML=['Top-left','Top-right','Bottom-right','Bottom-left'].map((n,i)=>F('r'+i,n+' (px)','number','20')).join('')+'<div id="pv" style="width:200px;height:140px;background:#3b82f6;margin:14px 0"></div><div id="result" class="result"></div>';
const up=()=>{const v=[0,1,2,3].map(i=>(+V('r'+i)||0)+'px').join(' ');$('#pv').style.borderRadius=v;$('#result').textContent='border-radius: '+v+';'};w.oninput=up;up()},'developer');
add('px-to-rem-converter','PX to REM Converter','Convert pixels to rem/em and back.',w=>{
w.innerHTML=F('b','Base font size (px)','number','16')+F('p','Pixels (px)','number','24')+F('r','REM','number','1.5')+B();
go(()=>{const b=N('b')||16,p=N('p'),r=N('r');O((isNaN(p)?'':p+'px = '+(p/b).toFixed(4)+'rem\n')+(isNaN(r)?'':r+'rem = '+ +(r*b).toFixed(4)+'px')+'\n(Base font size: '+b+'px)')})},'developer');
TX('css-minifier','CSS Minifier','Remove comments and extra whitespace from CSS.',s=>s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s+/g,' ').replace(/\s*([{}:;,>])\s*/g,'$1').replace(/;}/g,'}').trim(),[],'developer');
TX('roman-numeral-converter','Roman Numeral Converter','Convert numbers to Roman numerals and back.',s=>{s=s.trim().toUpperCase();const M=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];if(/^\d+$/.test(s)){let n=+s;if(n<1||n>3999)return'Enter a number from 1 to 3999.';return M.reduce((o,[v,r])=>{while(n>=v){o+=r;n-=v}return o},'')}if(/^[MDCLXVI]+$/.test(s)){let i=0,n=0;for(const[v,r]of M)while(s.startsWith(r,i)){n+=v;i+=r.length}return i===s.length?String(n):'Invalid Roman numeral.'}return'Enter a number (1–3999) or a Roman numeral.'},[],'calculators');

const tx=(t,s)=>{let x=0,lo=0;for(const[hi,r]of s){if(t>lo)x+=(Math.min(t,hi)-lo)*r;lo=hi}return x};
const NEWS=[[4e5,0],[8e5,.05],[12e5,.1],[16e5,.15],[2e6,.2],[24e5,.25],[Infinity,.3]],OLD={n:[[2.5e5,0],[5e5,.05],[1e6,.2],[Infinity,.3]],s:[[3e5,0],[5e5,.05],[1e6,.2],[Infinity,.3]],v:[[5e5,0],[1e6,.2],[Infinity,.3]]};
add('income-tax-calculator','Income Tax Calculator (FY 2026-27)','Compare old and new tax regimes for FY 2026-27 (AY 2027-28).',w=>{
w.innerHTML=F('g','Annual gross income (₹)')+S('ag','Age',[['n','Below 60'],['s','60 to 79'],['v','80 and above']])+S('sal','Income type',[['1','Salaried / pensioner (standard deduction)'],['0','Other income']])+F('d','Old regime only: deductions like 80C, 80D, HRA, home loan interest (₹)','number','0')+B('Calculate tax');
go(()=>{const g=N('g'),d=N('d')||0,sal=V('sal')==='1';if(!(g>=0))return O('Enter your annual income.');
const nt=Math.max(0,g-(sal?75000:0));let n=tx(nt,NEWS);n=nt<=12e5?0:Math.min(n,nt-12e5);
const ot=Math.max(0,g-(sal?50000:0)-d);let o=tx(ot,OLD[V('ag')]);if(ot<=5e5)o=0;
const c=x=>Math.round(x*1.04),a=c(n),b=c(o);
O('NEW regime\nTaxable income: '+R(nt)+'\nTax + 4% cess: '+R(a)+'\n\nOLD regime\nTaxable income: '+R(ot)+'\nTax + 4% cess: '+R(b)+'\n\n'+(a<=b?'New regime is cheaper by '+R(b-a):'Old regime is cheaper by '+R(a-b))+'\n\nIndicative only. Surcharge (income above ₹50 lakh), capital gains, employer NPS and other special cases are not included. Confirm on the Income Tax Department website or with a CA.')})},'calculators');
add('bmi-calculator','BMI Calculator','Body Mass Index with healthy weight range.',w=>{
w.innerHTML=F('h','Height (cm)','number','170')+F('w','Weight (kg)','number','65')+B();
go(()=>{const h=N('h')/100,k=N('w');if(!(h>0)||!(k>0))return O('Enter height and weight.');const b=k/h/h;O('BMI: '+b.toFixed(1)+'\nCategory (WHO): '+(b<18.5?'Underweight':b<25?'Normal':b<30?'Overweight':'Obese')+'\nHealthy weight for your height: '+(18.5*h*h).toFixed(1)+' – '+(24.9*h*h).toFixed(1)+' kg\n\nBMI is a general guide, not a diagnosis. Health risk for Indians can begin at a lower BMI, so ask a doctor for advice.')})},'calculators');
const UC=(k,t,u)=>add(k,t,'Convert between '+Object.keys(u).slice(0,4).join(', ')+' and more.',w=>{const o=Object.keys(u).map(x=>[x,x]);w.innerHTML=F('v','Value','number','1')+S('a','From',o)+S('b','To',o)+B('Convert');const up=()=>{const v=N('v');if(isNaN(v))return O('Enter a number.');O(v+' '+V('a')+' = '+ +(v*u[V('a')]/u[V('b')]).toPrecision(10)+' '+V('b'))};go(up);w.oninput=up;w.onchange=up;$('#b').selectedIndex=1;up()},'calculators');
UC('length-converter','Length Converter',{meter:1,kilometer:1e3,centimeter:.01,millimeter:.001,mile:1609.344,yard:.9144,foot:.3048,inch:.0254});
UC('weight-converter','Weight Converter',{kilogram:1,gram:.001,milligram:1e-6,quintal:100,tonne:1000,pound:.45359237,ounce:.028349523});
UC('area-converter','Area Converter',{'square meter':1,'square kilometer':1e6,'square foot':.09290304,'square yard':.83612736,acre:4046.8564224,hectare:1e4,'square inch':6.4516e-4});
UC('volume-converter','Volume Converter',{liter:1,milliliter:.001,'cubic meter':1000,'gallon (US)':3.785411784,'gallon (UK)':4.54609,'fluid ounce (US)':.0295735295625,cup:.2365882365});
UC('speed-converter','Speed Converter',{'m/s':1,'km/h':1/3.6,mph:.44704,knot:.514444,'ft/s':.3048});
UC('data-storage-converter','Data Storage Converter',{byte:1,KB:1024,MB:1048576,GB:1073741824,TB:1099511627776,bit:.125});
UC('time-converter','Time Converter',{second:1,minute:60,hour:3600,day:86400,week:604800,month:2629800,year:31557600});
add('temperature-converter','Temperature Converter','Celsius, Fahrenheit and Kelvin.',w=>{
w.innerHTML=F('v','Value','number','100')+S('a','From',[['C','Celsius'],['F','Fahrenheit'],['K','Kelvin']])+B('Convert');
const up=()=>{const v=N('v'),a=V('a');if(isNaN(v))return O('Enter a number.');const c=a==='C'?v:a==='F'?(v-32)*5/9:v-273.15;O('Celsius: '+ +c.toFixed(4)+' °C\nFahrenheit: '+ +(c*9/5+32).toFixed(4)+' °F\nKelvin: '+ +(c+273.15).toFixed(4)+' K')};go(up);w.oninput=up;w.onchange=up;up()},'calculators');
add('number-base-converter','Binary / Hex / Decimal Converter','Convert between binary, octal, decimal and hexadecimal.',w=>{
w.innerHTML=F('v','Number','text','255')+S('b','Input base',[['10','Decimal'],['2','Binary'],['8','Octal'],['16','Hexadecimal']])+B();
go(()=>{const b=+V('b'),s=V('v').trim();let n;try{if(!(b===10?/^\d+$/:b===2?/^[01]+$/:b===8?/^[0-7]+$/:/^[0-9a-fA-F]+$/).test(s))throw 0;n=BigInt((b===10?'':b===2?'0b':b===8?'0o':'0x')+s)}catch(e){return O('Enter a valid number for the chosen base.')}O('Decimal: '+n.toString(10)+'\nBinary: '+n.toString(2)+'\nOctal: '+n.toString(8)+'\nHexadecimal: '+n.toString(16).toUpperCase())})},'developer');
add('discount-calculator','Discount Calculator','Final price after discount and optional GST.',w=>{
w.innerHTML=F('p','Original price (₹)')+F('d','Discount (%)')+F('g','GST (%) — optional','number','0')+B();
go(()=>{const p=N('p'),d=N('d')||0,g=N('g')||0;if(!(p>=0))return O('Enter a valid price.');const s=p*d/100,a=p-s,t=a*g/100;O('You save: '+R(s)+'\nPrice after discount: '+R(a)+(g?'\nGST: '+R(t)+'\nFinal price: '+R(a+t):''))})},'calculators');
add('compound-interest-calculator','Compound Interest Calculator','Compound and simple interest side by side.',w=>{
w.innerHTML=F('p','Principal (₹)')+F('r','Rate (% per year)')+F('t','Time (years)')+S('n','Compounding',[['1','Yearly'],['2','Half-yearly'],['4','Quarterly'],['12','Monthly']])+B();
go(()=>{const p=N('p'),r=N('r')/100,t=N('t'),n=+V('n');if(!(p>0)||!(r>=0)||!(t>0))return O('Enter valid values.');const a=p*Math.pow(1+r/n,n*t),si=p*r*t;O('Compound amount: '+R(a)+'\nCompound interest: '+R(a-p)+'\n\nSimple interest (same rate): '+R(si)+'\nSimple amount: '+R(p+si))})},'calculators');
add('ohms-law-calculator',"Ohm's Law Calculator",'Find voltage, current, resistance and power from any two values.',w=>{
w.innerHTML='<p class="muted">Fill any two values and leave the others empty.</p>'+F('v','Voltage V (volts)')+F('i','Current I (amps)')+F('r','Resistance R (ohms)')+F('p','Power P (watts)')+B();
go(()=>{let v=parseFloat(V('v')),i=parseFloat(V('i')),r=parseFloat(V('r')),p=parseFloat(V('p'));if([v,i,r,p].filter(x=>!isNaN(x)).length!==2)return O('Enter exactly two values.');if(isNaN(v))v=!isNaN(i)&&!isNaN(r)?i*r:!isNaN(i)?p/i:Math.sqrt(p*r);if(isNaN(i))i=!isNaN(r)?v/r:p/v;if(isNaN(r))r=v/i;if(isNaN(p))p=v*i;O('Voltage: '+ +v.toPrecision(6)+' V\nCurrent: '+ +i.toPrecision(6)+' A\nResistance: '+ +r.toPrecision(6)+' Ω\nPower: '+ +p.toPrecision(6)+' W')})},'calculators');
add('electricity-cost-calculator','Electricity Cost Calculator','Units (kWh) and monthly cost of running an appliance.',w=>{
w.innerHTML=F('w','Appliance power (watts)','number','1000')+F('h','Hours used per day','number','4')+F('d','Days','number','30')+F('r','Rate per unit (₹/kWh)','number','7')+B();
go(()=>{const k=N('w')*N('h')*N('d')/1000;if(!(k>=0))return O('Enter valid values.');O('Energy used: '+k.toFixed(2)+' units (kWh)\nCost: '+R(k*N('r')))})},'calculators');
add('subnet-calculator','IP Subnet Calculator','Network, broadcast and host range from an IPv4 address and CIDR.',w=>{
w.innerHTML=F('ip','IPv4 address','text','192.168.1.10')+F('c','CIDR prefix (0–32)','number','24')+B();
go(()=>{const p=V('ip').trim().split('.').map(Number),c=+V('c');if(p.length!==4||p.some(x=>!Number.isInteger(x)||x<0||x>255)||!(c>=0&&c<=32))return O('Enter a valid IPv4 address and CIDR (0–32).');const ip=((p[0]<<24)|(p[1]<<16)|(p[2]<<8)|p[3])>>>0,m=c?(0xFFFFFFFF<<(32-c))>>>0:0,n=(ip&m)>>>0,b=(n|(~m>>>0))>>>0,s=x=>[x>>>24,(x>>>16)&255,(x>>>8)&255,x&255].join('.');O('Network: '+s(n)+'/'+c+'\nSubnet mask: '+s(m)+'\nBroadcast: '+s(b)+'\nFirst host: '+s(c>=31?n:n+1)+'\nLast host: '+s(c>=31?b:b-1)+'\nUsable hosts: '+(c===32?1:c===31?2:Math.pow(2,32-c)-2))})},'developer');
add('time-zone-converter','Time Zone Converter','Convert a date and time between world time zones.',w=>{
const Z=['Asia/Kolkata','UTC','America/New_York','America/Chicago','America/Los_Angeles','Europe/London','Europe/Paris','Asia/Dubai','Asia/Singapore','Asia/Tokyo','Australia/Sydney','Asia/Karachi','Asia/Dhaka'].map(z=>[z,z]);
w.innerHTML=F('dt','Date & time','datetime-local')+S('a','From time zone',Z)+S('b','To time zone',Z)+B('Convert');$('#b').selectedIndex=2;
const off=(t,z)=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:z,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'}).formatToParts(t).map(x=>[x.type,x.value]));return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second)-t.getTime()};
go(()=>{const v=V('dt');if(!v)return O('Pick a date and time.');const n=new Date(v+':00Z').getTime();let u=n-off(new Date(n),V('a'));u=n-off(new Date(u),V('a'));O(new Intl.DateTimeFormat('en-IN',{timeZone:V('b'),dateStyle:'full',timeStyle:'long'}).format(new Date(u)))})},'date');
add('date-add-subtract','Add or Subtract Days from a Date','Find a date a number of days, months or years away.',w=>{
w.innerHTML=F('d','Start date','date',TD)+S('op','Operation',[['a','Add'],['s','Subtract']])+F('y','Years','number','0')+F('m','Months','number','0')+F('n','Days','number','30')+B();
go(()=>{if(!V('d'))return O('Pick a start date.');const t=new Date(V('d')+'T00:00:00'),g=V('op')==='a'?1:-1;t.setFullYear(t.getFullYear()+g*(+V('y')||0));t.setMonth(t.getMonth()+g*(+V('m')||0));t.setDate(t.getDate()+g*(+V('n')||0));O(t.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))})},'date');
add('random-number-generator','Random Number Generator','Random numbers in any range, with or without repeats.',w=>{
w.innerHTML=F('a','Minimum','number','1')+F('b','Maximum','number','100')+F('c','How many','number','5')+S('u','Repeats',[['y','Allowed'],['n','Unique numbers only']])+B('Generate');
go(()=>{const a=Math.ceil(N('a')),b=Math.floor(N('b')),c=Math.min(1000,Math.floor(N('c'))||1);if(!(a<=b))return O('Maximum must be at least the minimum.');if(V('u')==='n'&&c>b-a+1)return O('Not enough unique numbers in this range.');const r=[],u=new Uint32Array(1);while(r.length<c){crypto.getRandomValues(u);const x=a+u[0]%(b-a+1);if(V('u')==='y'||!r.includes(x))r.push(x)}O(r.join(', '))})},'fun');
add('coin-flip','Coin Flip','Flip a coin and keep count.',w=>{
w.innerHTML='<div id="cf" style="font:700 54px Manrope,sans-serif;margin:14px 0">🪙</div><button id="go">Flip the coin</button><div id="result" class="result"></div>';let h=0,t=0;
go(()=>{const x=crypto.getRandomValues(new Uint8Array(1))[0]&1;x?h++:t++;$('#cf').textContent=x?'HEADS':'TAILS';O('Heads: '+h+'  |  Tails: '+t+'  |  Flips: '+(h+t))})},'fun');
})();
