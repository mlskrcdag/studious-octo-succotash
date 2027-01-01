// Veri, tarih, zemin dokusu ve ortak yardımcılar
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const p2=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
const D=s=>{const[y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d||1)};
const today=()=>iso(new Date());
const addD=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return iso(d)};
const diff=(a,b)=>Math.round((D(b)-D(a))/864e5);
const monday=s=>addD(s,-((D(s).getDay()+6)%7));
const ym=s=>s.slice(0,7);
const addM=(m,n)=>{const d=D(m+'-01');d.setMonth(d.getMonth()+n);return ym(iso(d))};
const MON=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const DAY=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
const DS=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];
const short=s=>`${D(s).getDate()} ${MON[D(s).getMonth()].slice(0,3)}`;
const long=s=>`${D(s).getDate()} ${MON[D(s).getMonth()]} ${DAY[D(s).getDay()]}`;
const min=t=>{const[h,m]=String(t||'0:0').split(':');return h*60+ +m};
const isDate=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&iso(D(s))===s;
const isTime=s=>/^([01]\d|2[0-3]):[0-5]\d$/.test(s);

const IC={home:'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',flag:'M5 21V4h13l-3 4 3 4H5',note:'M5 4h14v10l-5 6H5zM14 20v-6h5M8 9h8',target:'M12 3a9 9 0 100 18 9 9 0 000-18M12 8a4 4 0 100 8 4 4 0 000-8',cup:'M7 4h10v5a5 5 0 01-10 0zM7 6H4c0 3 1 5 3 5M17 6h3c0 3-1 5-3 5M12 14v5M8 20h8',chart:'M5 20V11M10 20V5M15 20v-7M20 20V8',moon:'M19 15A8 8 0 019 5a8 8 0 1010 10',cycle:'M19 8a8 8 0 10.8 6M20 4v5h-5M12 8v4l3 2',heart:'M12 20C5 15 3 12 3 8.500A4.500 4.500 0 0112 7a4.500 4.500 0 019 1.500C21 12 19 15 12 20z',gym:'M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12',bowl:'M3 11h18a9 7 0 01-18 0M8 4v3M12 3v4M16 4v3',jar:'M7 4h10M6 8h12v12H6zM9 13c0-2 3-2 3 0 0-2 3-2 3 0 0 2-3 3.500-3 3.500S9 15 9 13',book:'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14',wallet:'M4 7h15v12H4zM4 7l11-3v3M15 13h4',gear:'M4 8h10M18 8h2M4 16h2M10 16h10M16 6a2 2 0 100 4 2 2 0 000-4M8 14a2 2 0 100 4 2 2 0 000-4',pics:'M4 4h7v9H4zM14 4h6v6h-6zM4 16h7v4H4zM14 13h6v7h-6z',plus:'M12 5v14M5 12h14',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',x:'M6 6l12 12M18 6L6 18',pin:'M9 3h6l-1 6 4 4H6l4-4zM12 13v8',chat:'M4 5h16v11H10l-5 4v-4H4z',send:'M4 12h15M13 6l6 6-6 6',menu:'M4 7h16M4 12h16M4 17h16',work:'M4 8h16v11H4zM9 8V5h6v3M4 13h16',cap:'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0M22 9v6',lamp:'M9 18h6M10 21h4M8 14a6 6 0 118 0c-1 1-1 2-1 4H9c0-2 0-3-1-4',pulse:'M3 12h4l3-7 4 14 3-7h4',cash:'M12 3v18M16 7c-1-2-8-2-8 1.500S16 11 16 15s-8 3-8 1',sub:'M5 12h14',drop:'M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11',clock:'M12 3a9 9 0 100 18 9 9 0 000-18M12 7v5l3 2',pen:'M4 20l1-5L16 4l4 4L9 19z',plane:'M3 13l18-8-6 16-3-7zM12 14l9-9',find:'M10.500 4a6.500 6.500 0 100 13 6.500 6.500 0 000-13M15.500 15.500L21 21',people:'M9 5a3.500 3.500 0 100 7 3.500 3.500 0 000-7M3 20c0-8 12-8 12 0M16 5a3.500 3.500 0 010 7M18 14c2 1 3 3 3 6',pie:'M12 3a9 9 0 100 18 9 9 0 000-18M12 3v18M3 12h18',check:'M4 5h16v14H4zM8 12l3 3 5-6'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;

const GC={beden:['Beden','#d1385c','pulse'],para:['Para','#1f8a5b','cash'],is:['İş','#3a74c9','work'],doktora:['Doktora','#34499c','cap'],okuma:['Okuma','#c08a12','book'],ogrenme:['Öğrenme','#168f98','lamp'],ev:['Ev','#d4672c','home'],kisisel:['Kişisel','#8c4bb5','heart']};
const EC={kisisel:['Kişisel','#c99a2e'],randevu:['Randevu','#4f9a72'],ev:['Ev','#8a6bc4'],is:['İş','#4c82c9'],doktora:['Doktora','#34499c'],spor:['Spor','#cf4d72'],google:['Google','#2f8f9a']};
const ecol=e=>e.col||EC[e.cat]?.[1];
const NC=['#f9e4e8','#f8eebf','#dcefe1','#d9e8f7','#e6dff6','#f6f0ea'];
const PAL=[['#6b1024','#f9e8ea'],['#8f2c4c','#fbe6ec'],['#55602a','#f0f2e0'],['#73504e','#f5eae7'],['#2f6148','#e6f2ea'],['#96482f','#fbebe3'],['#17566a','#e2f0f4'],['#8a4a5c','#f9e8ec'],['#6f5214','#f7efda'],['#74300f','#faeadd'],['#4a1d5c','#f1e6f6'],['#0e4c38','#e2f0ea']];

// saten doku
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function satin(cv,hex,seed=1,z=1){
  const w=cv.width,h=cv.height,c=cv.getContext('2d'),im=c.createImageData(w,h),b=rgb(hex);let k=0;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    let x=i/w*3.2*z+seed*1.7,y=j/w*3.2*z+seed;
    for(let n=1;n<5;n++){x+=.75/n*Math.sin(n*1.25*y+seed+n);y+=.6/n*Math.cos(n*1.15*x+seed*1.3)}
    const t=.5+.5*Math.sin(x*1.5+y*1.1),s=t**22*.34,m=.5+.62*t;
    for(let q=0;q<3;q++)im.data[k++]=Math.min(255,b[q]*m+(255-b[q])*s);
    im.data[k++]=255}
  c.putImageData(im,0,0)}
let bgNow='';
function paint(i){
  const[b,cd]=PAL[i],r=document.documentElement.style;if(bgNow===b)return;bgNow=b;
  satin($('#satin'),b,4.4,1.55);r.setProperty('--base',b);r.setProperty('--acc',b);
  r.setProperty('--deep','#'+rgb(b).map(v=>p2(Math.round(v*.5).toString(16))).join(''));
  r.setProperty('--card',cd);r.setProperty('--card2',`color-mix(in srgb,${cd} 88%,${b})`)}
const TEX={bordo:['Bordo saten','#6b1024'],gul:['Gül saten','#d59aa6'],inci:['İnci saten','#c9bdb0'],deniz:['Zümrüt su','#1d6a62'],bronz:['Bronz ipek','#6b4a34'],gece:['Siyah ipek','#1b1719'],gunbatimi:['Gün batımı'],kemer:['Kemer'],boncuk:['İnciler']};
const svgU=s=>`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice">'+s+'</svg>')}")`;
const texC={};
function tex(n){
  if(texC[n])return texC[n];
  if(n==='gunbatimi')return texC[n]=svgU('<defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#7d5872"/><stop offset=".6" stop-color="#e58e72"/><stop offset="1" stop-color="#f7c391"/></linearGradient><linearGradient id="b" x2="0" y2="1"><stop stop-color="#c77a68"/><stop offset="1" stop-color="#33283c"/></linearGradient></defs><path fill="url(#a)" d="M0 0h200v170H0z"/><circle cx="100" cy="135" r="26" fill="#ffe9c4"/><path fill="url(#b)" d="M0 170h200v130H0z"/><g fill="#ffdcae"><rect x="78" y="176" width="44" height="3" rx="1"/><rect x="86" y="188" width="30" height="3" rx="1"/><rect x="74" y="202" width="48" height="3" rx="1"/><rect x="90" y="220" width="22" height="3" rx="1"/><rect x="82" y="242" width="36" height="3" rx="1"/></g>');
  if(n==='kemer')return texC[n]=svgU('<path fill="#efd2c6" d="M0 0h200v300H0z"/><path fill="#dcae9f" d="M0 225h200v75H0z"/><path fill="#c98f83" d="M55 225V120a45 45 0 0190 0v105z"/><path fill="#a9c7d6" d="M67 225V122a39 39 0 0178 0v103z"/><path fill="#f7e6dc" d="M67 225v-12h78v12z"/><ellipse cx="60" cy="257" rx="28" ry="5" fill="#b98577"/><circle cx="52" cy="237" r="20" fill="#a3243f"/><path fill="#c8506a" d="M40 227a15 15 0 0118-6 18 18 0 00-18 6z"/>');
  if(n==='boncuk'){let s='<defs><radialGradient id="p" cx=".35" cy=".3"><stop stop-color="#fff"/><stop offset=".6" stop-color="#f1e4df"/><stop offset="1" stop-color="#bfa09c"/></radialGradient></defs><path fill="#e3b3bb" d="M0 0h200v300H0z"/><path fill="#d79fa9" d="M0 210C60 170 130 240 200 190v110H0z"/>';for(let i=0;i<30;i++){const a=i*.29;s+=`<circle cx="${(100+(58+i*.9)*Math.cos(a)).toFixed(1)}" cy="${(135+(72+i*1.5)*Math.sin(a)).toFixed(1)}" r="10" fill="url(#p)"/>`}return texC[n]=svgU(s)}
  const t=TEX[n]||TEX.bordo,c=document.createElement('canvas');c.width=260;c.height=260;satin(c,t[1],n.length+n.charCodeAt(0)%7,n==='deniz'?3:1.2);
  return texC[n]=`url(${c.toDataURL('image/jpeg',.85)})`}

// depo: kişi başına özel, öğe başına bir belge
const items=new Map();let col=null,ready=false,mode='load',dirty=new Set(),working=false,rerender=()=>{};
const all=k=>[...items.values()].filter(x=>x.k===k);
const get=id=>items.get(id);
const cfg=()=>get('ayarlar')||{};
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
let tt;
function toast(m,label,fn){clearTimeout(tt);const b=document.createElement('div');b.textContent=m;if(fn){const x=document.createElement('button');x.textContent=label;x.onclick=()=>{fn();$('#toast').replaceChildren()};b.append(x)}$('#toast').replaceChildren(b);tt=setTimeout(()=>$('#toast').replaceChildren(),fn?7000:3500)}
function put(o,quiet){
  if(!ready){toast('Kayıtların henüz yüklenmedi, birazdan tekrar dene.');return null}
  o={...o,id:o.id||nid()};items.set(o.id,o);mark(o.id);touched(o);if(!quiet)rerender();return o}
const patch=(id,p,q)=>get(id)&&put({...get(id),...p},q);
function drop(id,msg='Silindi'){const o=get(id);if(!o||!ready)return;items.delete(id);mark(id);touched(o,1);rerender();toast(msg,'Geri al',()=>put(o))}
function mark(id){if(mode==='local'){try{localStorage.setItem('planner27',JSON.stringify([...items.values()]))}catch{}return}dirty.add(id);work()}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function work(){
  if(working)return;working=true;let fails=0;
  while(dirty.size){const id=dirty.values().next().value;dirty.delete(id);current=id;
    try{const o=items.get(id);if(o){const{id:_,...d}=o;await col.doc(id).set(JSON.parse(JSON.stringify(d)))}else await col.doc(id).delete();fails=0}
    catch(e){const c=e?.code;if((c==='unavailable'||c==='resource_exhausted')&&fails++<5){dirty.add(id);await wait(900*fails+Math.random()*500)}
      else{toast(c==='quota_exceeded'?'Kayıt alanı doldu; yeni kayıt eklenemiyor.':'Son değişiklik kaydedilemedi. Sayfayı yenileyip tekrar dene.');fails=0}}}
  current=null;working=false}
let current=null;
const canon=()=>JSON.stringify([...items.values()].sort((a,b)=>a.id<b.id?-1:1).map(o=>Object.keys(o).sort().map(k=>[k,o[k]])));
async function connect(done){
  const local=()=>{mode='local';try{JSON.parse(localStorage.getItem('planner27')||'[]').forEach(o=>items.set(o.id,o))}catch{}ready=true;done()};
  if(!window.claude?.use)return local();
  let timer=setTimeout(()=>{if(!ready){mode='slow';done()}},10000);
  try{
    const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);const id=db&&await user?.id();
    if(!id){clearTimeout(timer);return local()}
    col=db.collection('data/users/'+id);
    col.onSnapshot(s=>{
      const was=canon(),first=!ready;
      const keep=new Map([...dirty,current].filter(Boolean).map(i=>[i,items.get(i)]));
      items.clear();s.docs.forEach(d=>items.set(d.id,{...d.data(),id:d.id}));
      keep.forEach((o,i)=>o?items.set(i,o):items.delete(i));
      if(!s.metadata.fromCache){clearTimeout(timer);ready=true;mode='db'}
      if(first||was!==canon())done()
    },()=>{clearTimeout(timer);ready=false;mode='dead';done()})
  }catch{clearTimeout(timer);mode='dead';done()}}

// ortak hesaplar
const eventsOn=d=>[...all('ev').filter(e=>e.date===d||e.rep&&e.date<d&&D(e.date).getDay()===D(d).getDay()),...gOn(d)].sort((a,b)=>min(a.s)-min(b.s));
const tasksOn=d=>all('task').filter(t=>t.date===d||d===today()&&t.date<d&&(!t.done||t.doneAt===d)).sort((a,b)=>(a.ord||0)-(b.ord||0));
const cur=()=>cfg().cur||'₺';
const money=n=>cur()+Math.round(n).toLocaleString('tr-TR');
const spent=m=>all('tx').filter(t=>t.dir!=='in'&&ym(t.date)===m).reduce((a,t)=>a+ +t.amt,0);
const day=d=>get('gun-'+d)||{k:'gun',id:'gun-'+d,date:d};
const setDay=(d,p)=>put({...day(d),...p,ex:0});
function cycle(){
  const f=all('gun').filter(x=>x.flow).map(x=>x.date).sort(),st=f.filter((d,i)=>!i||diff(f[i-1],d)>3);
  const gaps=st.slice(1).map((d,i)=>diff(st[i],d)).filter(g=>g>17&&g<46);
  const len=gaps.length?Math.round(gaps.reduce((a,b)=>a+b)/gaps.length):+cfg().clen||28,last=st.at(-1);
  if(!last)return{len};const dn=diff(last,today())+1,next=addD(last,len);
  return{len,last,dn,next,plen:+cfg().plen||5}}
// Ay evreleri (Meeus, ana terimler)
function moonAt(k,full){const r=Math.PI/180,K=k+(full?.5:0),T=K/1236.85,M=(2.5534+29.1053567*K)*r,P=(201.5643+385.81693528*K)*r,F=(160.7108+390.67050284*K)*r,s=Math.sin;
  const c=full?[-.40614,.17302,.01614,.01043,.00734,-.00515]:[-.4072,.17241,.01608,.01039,.00739,-.00514];
  const j=2451550.09766+29.530588861*K+.00015437*T*T+c[0]*s(P)+c[1]*s(M)+c[2]*s(2*P)+c[3]*s(2*F)+c[4]*s(P-M)+c[5]*s(P+M);return new Date((j-2440587.5)*864e5)}
function moon(now=new Date()){let k=Math.floor((now-new Date(Date.UTC(2000,0,6,18)))/864e5/29.530588)-1;while(moonAt(k+1)<=now)k++;
  const a=moonAt(k),b=moonAt(k+1),f=moonAt(k,1),p=now<f?(now-a)/(f-a)/2:.5+(now-f)/(b-f)/2;
  const names=['Yeni ay','Büyüyen hilal','İlk dördün','Büyüyen şişkin ay','Dolunay','Küçülen şişkin ay','Son dördün','Küçülen hilal'];
  return{p,name:names[Math.round(p*8)%8],next:b,full:f>now?f:moonAt(k+1,1)}}
const SG=[['Oğlak',120],['Kova',219],['Balık',321],['Koç',420],['Boğa',521],['İkizler',621],['Yengeç',723],['Aslan',823],['Başak',923],['Terazi',1023],['Akrep',1122],['Yay',1222]];
const sunSign=d=>{const x=(D(d).getMonth()+1)*100+D(d).getDate();return(SG.find(s=>x<s[1])||SG[0])[0]};
