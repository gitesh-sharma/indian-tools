/* Typing Speed Test certificate: draws live results on top of the certificate design */
(()=>{
const NAVY='#0b2a6e',SANS='"DM Sans",Arial,sans-serif',TIMES='"Times New Roman",Georgia,serif',GEO='Georgia,"Times New Roman",serif';
const tier=w=>w>=100?0:w>=80?1:w>=60?2:w>=40?3:w>=20?4:5;
const BANNER=['Outstanding Typing Skills!','Excellent Typing Skills!','Very Good Typing Skills!','Good Typing Skills!','Decent Typing Skills!','A Great Start!'];
const PERF=['an outstanding performance','an outstanding performance','a strong performance','a good performance','a steady performance',''];
const MSG=[['Your dedication, practice and hard work have been truly impressive.','Keep typing, keep achieving!'],['Your dedication, practice and hard work have been truly impressive.','Keep typing, keep achieving!'],['Great progress! Regular practice will take your speed even higher.','Keep typing, keep achieving!'],['Good work! A little practice every day will boost your speed and accuracy.','Keep typing, keep improving!'],['Nice effort! Regular practice will help you type faster and more accurately.','Keep practising, keep improving!'],['Every expert started somewhere. Practise a little every day and watch your speed grow.','Keep practising, keep improving!']];
async function draw(o,src){
 const img=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('Could not load the certificate design. Check your connection and try again.'));i.src=src||'/assets/images/typing-certificate-template.jpg'});
 const c=document.createElement('canvas');c.width=img.naturalWidth||img.width;c.height=img.naturalHeight||img.height;const x=c.getContext('2d');x.drawImage(img,0,0);
 try{await Promise.race([document.fonts.load('700 60px "DM Sans"'),new Promise(r=>setTimeout(r,1500))])}catch(e){}
 const wpm=Math.round(+o.wpm||0),t=tier(wpm),cx=768;
 const T=(s,f,col,px,py,al)=>{x.font=f;x.fillStyle=col;x.textAlign=al||'center';x.textBaseline='alphabetic';x.fillText(s,px,py)};
 const fit=(s,mk,size,maxW,min)=>{let z=size;x.font=mk(z);while(x.measureText(s).width>maxW&&z>(min||18)){z-=2;x.font=mk(z)}return z};
 const wrap=(s,mk,size,maxW,maxLines)=>{let z=size;for(;;){x.font=mk(z);const w=s.split(' '),L=[];let cur='';for(const q of w){const n=cur?cur+' '+q:q;if(x.measureText(n).width>maxW&&cur){L.push(cur);cur=q}else cur=n}L.push(cur);if(L.length<=maxLines||z<=20)return{L,z};z-=2}};
 const nm=String(o.name||'').trim().slice(0,42)||'Participant',ns=fit(nm,z=>`700 ${z}px ${SANS}`,64,770,26);T(nm,`700 ${ns}px ${SANS}`,NAVY,cx,399+ns*.36);
 const sentence='has successfully completed the Typing Speed Test and achieved '+(PERF[t]?PERF[t]+' with ':'')+'the following results:';
 const sw=wrap(sentence,z=>`400 ${z}px ${TIMES}`,38,1080,2);sw.L.forEach((l,i)=>T(l,`400 ${sw.z}px ${TIMES}`,'#111',cx,487+i*46));
 const acc=String(o.acc==null?'0.0':o.acc);x.font=`700 76px ${SANS}`;const w1=x.measureText(acc).width;x.font=`700 44px ${SANS}`;const w2=x.measureText('%').width,ax=555-(w1+w2)/2;
 T(acc,`700 76px ${SANS}`,NAVY,ax,692,'left');T('%',`700 44px ${SANS}`,NAVY,ax+w1+2,692,'left');
 const sp=wpm+' WPM',ss=fit(sp,z=>`700 ${z}px ${SANS}`,64,320,34);T(sp,`700 ${ss}px ${SANS}`,NAVY,981,677);
 const bs=fit(BANNER[t],z=>`italic 700 ${z}px ${GEO}`,60,640,30);T(BANNER[t],`italic 700 ${bs}px ${GEO}`,NAVY,770,802);
 MSG[t].forEach((l,i)=>{const z=fit(l,k=>`italic 400 ${k}px ${GEO}`,35,1000,22);T(l,`italic 400 ${z}px ${GEO}`,NAVY,cx,872+i*45)});
 T('Issued by Sharmaji Technology Media',`700 22px ${SANS}`,NAVY,43,966,'left');
 const dt=String(o.date||''),dx=1488;x.font=`700 26px ${SANS}`;const dw=x.measureText(dt).width;T(dt,`700 26px ${SANS}`,'#fff',dx,968,'right');T('Issued Date: ',`500 26px ${SANS}`,'#fff',dx-dw,968,'right');
 return c}
window.ITCert={draw,tier,BANNER};
})();
