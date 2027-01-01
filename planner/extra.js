// İkinci ve üçüncü videodan gelen bölümler
const R=n=>{let s=n;return()=>(s=(s*16807)%2147483647)/2147483647};
// hayvan desenli dosyalar (SVG, sabit tohumlu)
const PT={
 zebra(r){let s='<path fill="#f4ecdf" d="M0 0h200v150H0z"/>';for(let i=0;i<13;i++){const x=i*17-8,a=r()*16-8,b=r()*18-9,w=5+r()*6;s+=`<path fill="#17110f" d="M${x} -4C${x+a+14} 40 ${x+b-12} 90 ${x+a} 154L${x+a+w*.5} 154C${x+b+w-6} 92 ${x+a+w+18} 44 ${x+w+3} -4z"/>`;if(i%2)s+=`<path fill="#17110f" d="M${x+9} ${40+r()*50}q6 14 1 34q-6 -16 -1 -34z"/>`}return s},
 leo(r,a='#c98d4b',b='#8a4e20',c='#1d100a'){let s=`<path fill="${a}" d="M0 0h200v150H0z"/>`;for(let y=0;y<8;y++)for(let x=0;x<10;x++){const X=x*22+(y%2)*11+r()*6-4,Y=y*21+r()*6,q=6+r()*2.500,t=r()*360;s+=`<g transform="translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${t|0})"><ellipse rx="${q*.7}" ry="${q*.55}" fill="${b}"/><circle r="${q}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${q*1.5} ${q*.75}"/></g>`}return s},
 pembe:r=>PT.leo(r,'#e58aa3','#cf5f80','#6b1a35'),
 kroko(r,a='#4a0c1a',b='#7d1c31',c='#b9536a'){let s=`<path fill="${a}" d="M0 0h200v150H0z"/>`;for(let y=0;y<9;y++){const h=17,n=7+(y%2);for(let x=0;x<n;x++){const w=200/n,k=r()*2;s+=`<rect x="${(x*w+1.5).toFixed(1)}" y="${y*h+1.5}" width="${(w-3-k).toFixed(1)}" height="${h-3}" rx="5" fill="${b}"/><path d="M${(x*w+6).toFixed(1)} ${y*h+4.500}h${(w-13-k).toFixed(1)}" stroke="${c}" stroke-width="1.6" stroke-linecap="round" opacity=".75"/>`}}return s},
 siyah:r=>PT.kroko(r,'#0c0b0d','#26242a','#6f6b76'),yesil:r=>PT.kroko(r,'#1b2b12','#40602a','#93b46a'),kahve:r=>PT.kroko(r,'#2b1308','#6d3a1a','#c98a55'),
 dalma(r){let s='<path fill="#f5efe6" d="M0 0h200v150H0z"/>';for(let i=0;i<60;i++)s+=`<ellipse cx="${(i%10)*21+r()*12}" cy="${(i/10|0)*26+r()*14}" rx="${3+r()*5}" ry="${3+r()*4}" transform="rotate(${r()*20-10})" fill="#1c1516"/>`;return s},
 ceylan(r){let s='<path fill="#8a4a22" d="M0 0h200v150H0z"/>';for(let i=0;i<84;i++)s+=`<circle cx="${(i%12)*17+r()*9}" cy="${(i/12|0)*22+r()*10}" r="${2+r()*2.500}" fill="#f6e5cc"/>`;return s}};
const pc={};
function pat(n){if(pc[n])return pc[n];return pc[n]=PT[n](R(n.length*97+n.charCodeAt(0)))}
const patBg=n=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="150" viewBox="0 0 200 150">${pat(n)}</svg>`)}")`;
const fc={};
function folder(n){if(fc[n])return fc[n];return fc[n]=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 156"><defs><clipPath id="a"><path d="M8 22Q8 6 22 6H70Q80 6 85 16L89 24H180Q192 24 192 36V136Q192 148 180 148H20Q8 148 8 136z"/></clipPath><clipPath id="b"><path d="M4 56Q4 44 16 44H184Q196 44 196 56L191 138Q190 150 178 150H22Q10 150 9 138z"/></clipPath><linearGradient id="g" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".34"/><stop offset=".22" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-opacity=".3"/></linearGradient></defs><g clip-path="url(#a)">${pat(n)}<path d="M0 0h200v156H0z" opacity=".38"/></g><path d="M18 34H182V60H18z" fill="#fff"/><g clip-path="url(#b)"><g transform="translate(0 30)">${pat(n)}</g><path d="M0 40h200v116H0z" fill="url(#g)"/></g></svg>`)}")`}

const days2=n=>n===0?'bugün':n===1?'yarın':n>0?`${n} gün sonra`:`${-n} gün geçti`;
const lastD=m=>D(addD(addM(m,1)+'-01',-1)).getDate();
const billDue=(b,m)=>b.rep?(m>=ym(b.date)?`${m}-${p2(Math.min(D(b.date).getDate(),lastD(m)))}`:''):ym(b.date)===m?b.date:'';
const bdNext=p=>{if(!p.bday)return'';const t=today(),y=+t.slice(0,4),md=p.bday.slice(5),f=q=>md==='02-29'&&lastD(q+'-02')<29?q+'-02-28':q+'-'+md;return f(y)>=t?f(y):f(y+1)};
function allDay(d){const o=[],a=(f,x,t,c)=>o.push({f,id:x.id,t,c});
  all('person').forEach(p=>{if(p.bday&&(p.bday.slice(5)===d.slice(5)))a('person',p,p.t+' doğum günü','#cf4d72')});
  all('trip').forEach(x=>{if(d>=x.a&&d<=x.b)a('trip',x,x.t,'#168f98')});
  all('asg').forEach(x=>{if(x.date===d&&!x.done)a('asg',x,x.t,'#34499c')});
  all('proj').forEach(x=>{if(x.date===d)a('proj',x,x.t,'#34499c')});
  all('bill').forEach(x=>{if(billDue(x,ym(d))===d&&!x.paid?.[ym(d)])a('bill',x,x.t,'#1f8a5b')});gAll(d).forEach(x=>a('ev',x,x.t,x.col));return o}
const allDayH=d=>allDay(d).map(x=>`<button class="ad" ${edit(x.f,x.id)} style="--c:${x.c}">${esc(x.t)}</button>`).join('');
const habToday=()=>{const h=all('habit'),t=today();return[h.filter(x=>x.marks.includes(t)).length,h.length]};
const nextTrip=()=>all('trip').filter(x=>x.b>=today()).sort((a,b)=>a.a<b.a?-1:1)[0];
const goalOf=k=>+cfg()[k]||{water:8,focus:60,pages:20,gym:3}[k];

// güne bakış
const ring=(p,s,inner)=>`<span class="ring" style="--p:${Math.max(0,Math.min(100,p||0))};--s:${s}px"><span>${inner}</span></span>`;
const glass=(n,g)=>`<svg class="glass" viewBox="0 0 80 110" aria-hidden="true"><defs><clipPath id="gl"><path d="M10 8H70L62 98Q61 104 55 104H25Q19 104 18 98z"/></clipPath></defs><g clip-path="url(#gl)"><path fill="#ffffff80" d="M0 0h80v110H0z"/><g style="transform:translateY(${100-90*Math.min(1,n/g)}px)" class="wv"><path fill="var(--acc)" opacity=".5" d="M-10 5Q10 -3 30 5T70 5T110 5V120H-10z"/><path fill="var(--acc)" opacity=".8" d="M-10 8Q10 14 30 8T70 8T110 8V120H-10z"/></g><path fill="#fff" opacity=".4" d="M18 14h6l6 82h-5z"/></g><path fill="none" stroke="var(--acc)" stroke-width="2" d="M10 8H70L62 98Q61 104 55 104H25Q19 104 18 98z"/></svg>`;
const waterCard=()=>{const w=day(today()).water||0,g=goalOf('water');return`<div class="card"><h2>Su<span>${w} / ${g} bardak</span></h2><div class="wat">${glass(w,g)}<div><p class="big">${(w*.25).toFixed(2).replace('.',',').replace(/,?0+$/,'')||0} L</p><div class="btns"><button class="btn" data-a="inc" data-k="water" data-v="1">${ic('plus')}Bardak</button><button class="btn soft" data-a="inc" data-k="water" data-v="-1" aria-label="Bir bardak azalt">${ic('sub')}</button></div></div></div></div>`};
function glance(){
  const t=today(),tp=all('top').filter(x=>x.week===monday(t)),tk=tasksOn(t),[h,hn]=habToday(),d=day(t),
  L=[['Öncelik','flag',tp.filter(x=>x.done).length,tp.length,'ana'],['Görev','note',tk.filter(x=>x.done).length,tk.length,'ana'],['Alışkanlık','cycle',h,hn,'aliskanlik'],['Su','drop',d.water||0,goalOf('water'),'saglik'],['Odak','clock',d.focus||0,goalOf('focus'),'odak']];
  const use=L.filter(x=>x[3]),p=use.length?Math.round(use.reduce((a,x)=>a+Math.min(1,x[2]/x[3]),0)/use.length*100):0;
  return`<div class="grid glance gap"><div class="card"><h2>Güne bakış</h2><div class="rings">${ring(p,104,`<b>%${p}</b>`)}<div>${L.map(x=>`<button data-a="go" data-v="${x[4]}">${ring(x[3]?100*x[2]/x[3]:0,52,ic(x[1]))}<span>${x[0]}</span><span class="mut">${x[2]}/${x[3]}</span></button>`).join('')}</div></div></div>${waterCard()}</div>`}
const quick=()=>`<div class="quick">${[['task','Görev','note'],['ev','Etkinlik','cal'],['note','Not','pen'],['tx','Harcama','wallet'],['asg','Teslim','cap'],['goal','Hedef','flag'],['gym','Antrenman','gym']].map(x=>`<button data-a="form" data-f="${x[0]}">${ic(x[2])}${x[1]}</button>`).join('')}</div>`;
function folders(){
  const t=today(),tr=nextTrip(),[h,hn]=habToday(),as=all('asg').filter(x=>!x.done).sort((a,b)=>a.date<b.date?-1:1)[0],pj=all('proj').length,b=+cfg().budget,m=ym(t);
  const L=[['seyahat','Seyahatlerim','zebra',tr?`${tr.t}, ${tr.a<=t?'şimdi':days2(diff(t,tr.a))}`:'Rota seç'],['doktora','Doktora ve projeler','pembe',as?`${as.t}, ${days2(diff(t,as.date))}`:pj?`${pj} proje`:'Bir şeye başla'],['meydan','Meydan okumalar','kroko',`${all('chal').length} aktif`],['takvim','Takvim','dalma',`Bugün ${eventsOn(t).length} etkinlik`],['aliskanlik','Alışkanlıklar','leo',hn?`Bugün ${h}/${hn}`:'İlkini ekle'],['para','Para','siyah',b?`${money(b-spent(m))} kaldı`:'Bütçe belirle'],['notlar','Notlar','ceylan',`${all('note').filter(n=>!n.del).length} not`],['sevdikler','Sevdiklerim','yesil',`${all('person').length} kişi`]];
  return`<div class="card" style="margin-top:14px"><h2>Çalışma alanlarım</h2><div class="folders">${L.map(x=>`<button data-a="go" data-v="${x[0]}"><i style='background-image:${folder(x[2])}'></i><b>${x[1]}</b><span class="mut">${esc(x[3])}</span></button>`).join('')}</div></div>`}

// odak zamanlayıcı: yalnızca bu cihazın anlık durumu
let FT={len:25,end:0,left:0},ac=null;try{FT={...FT,...JSON.parse(localStorage.getItem('planner27-odak')||'{}')}}catch{}
const ftSave=()=>{try{localStorage.setItem('planner27-odak',JSON.stringify(FT))}catch{}};
const ftLeft=()=>FT.end?Math.max(0,FT.end-Date.now()):FT.left||FT.len*6e4;
const mmss=ms=>{const s=Math.ceil(ms/1000);return p2(Math.floor(s/60))+':'+p2(s%60)};
const ftP=()=>100*(1-ftLeft()/(FT.len*6e4));
const focusCard=()=>{const on=FT.end||FT.left;return`<div class="card focus"><h2>Odak zamanlayıcı<span>Bugün ${day(today()).focus||0} / ${goalOf('focus')} dk</span></h2><span id="fring" class="ring" style="--p:${ftP()};--s:150px"><span><b id="ftime">${mmss(ftLeft())}</b></span></span>${on?'':`<div class="chips">${[15,25,45,60].map(x=>`<button data-a="flen" data-v="${x}" aria-pressed="${FT.len===x}">${x} dk</button>`).join('')}</div>`}<div class="btns"><button class="btn" data-a="ftog">${FT.end?'Duraklat':FT.left?'Sürdür':'Başlat'}</button>${on?'<button class="btn soft" data-a="fend">Bitir ve kaydet</button>':''}</div></div>`};
function ftDone(ms){const n=Math.floor(ms/6e4);FT={len:FT.len,end:0,left:0};ftSave();if(n>0)setDay(today(),{focus:(day(today()).focus||0)+n});rerender();toast(n>0?`${n} dakika odak kaydedildi`:'Bir dakikadan kısa sürdü, kaydedilmedi')}
setInterval(()=>{if(!FT.end)return;const l=ftLeft();if(!l&&ready){try{if(ac)[0,.35,.7].forEach(s=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=660;o.connect(g).connect(ac.destination);g.gain.setValueAtTime(.12,ac.currentTime+s);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+s+.3);o.start(ac.currentTime+s);o.stop(ac.currentTime+s+.3)})}catch{}return ftDone(FT.len*6e4)}
  const e=$('#ftime');if(e){e.textContent=mmss(l);$('#fring').style.setProperty('--p',ftP())}},500);

// uyku kadranı 3–11 saat
const SA=h=>Math.PI*(1-(Math.max(3,Math.min(11,h))-3)/8);
const slab=h=>h<6?'Az':h<7?'İdare eder':h<=9?'İyi':'Uzun';
const hm=h=>`${Math.floor(h)}:${p2(Math.round(h%1*60))}`;
function dial(h){const P=(r,a)=>`${(110+r*Math.cos(a)).toFixed(1)} ${(112-r*Math.sin(a)).toFixed(1)}`,a=SA(h||3);
  return`<svg id="dial" viewBox="0 0 220 126" role="img" aria-label="Uyku ${h?hm(h)+' saat':'girilmedi'}"><path d="M110 112L${P(88,Math.PI)}A88 88 0 0 1 ${P(88,a)}z" fill="var(--acc)" opacity=".2"/>${Array.from({length:49},(_,i)=>{const x=Math.PI*(1-i/48),v=3+i/6;return`<path d="M${P(80,x)}L${P(i%6?92:97,x)}" stroke="var(--acc)" stroke-width="2" opacity="${h&&v<=h+.01?1:.28}"/>`}).join('')}${[3,5,7,9,11].map(v=>`<text x="${P(106,SA(v)).split(' ')[0]}" y="${+P(106,SA(v)).split(' ')[1]+3}" text-anchor="middle">${v}</text>`).join('')}<circle cx="${P(86,a).split(' ')[0]}" cy="${P(86,a).split(' ')[1]}" r="10" fill="var(--acc)" stroke="#fff" stroke-width="3"/><text class="dv" x="110" y="98" text-anchor="middle">${h?hm(h):'–'}</text></svg>`}
let dg=null;
const dialAt=e=>{const r=$('#dial').getBoundingClientRect(),x=(e.clientX-r.left)/r.width*220-110,y=112-(e.clientY-r.top)/r.height*126;return Math.round((3+8*(1-Math.atan2(Math.max(0,y),x)/Math.PI))*4)/4};
const suppCard=()=>{const s=all('supp').sort((a,b)=>min(a.time)-min(b.time)),k=day(today()).supp||[],C=['#d9825b','#7d6bc4','#4c8fc9','#c08a12','#4f9a72','#cf4d72'];return`<div class="card"><h2>Takviyeler<span><button class="link" data-a="form" data-f="supp">Ekle</button></span></h2>${s.length?`<div class="pills">${s.map((x,i)=>`<div class="pill ${k.includes(x.id)?'on':''}" style="--c:${C[i%6]}"><button data-a="supp" data-id="${esc(x.id)}" role="checkbox" aria-checked="${k.includes(x.id)}" aria-label="${esc(x.t)} alındı"><svg viewBox="0 0 70 40" aria-hidden="true"><g transform="rotate(-24 35 20)"><rect x="7" y="9" width="56" height="22" rx="11" fill="#fff"/><path d="M35 9h17a11 11 0 010 22H35z" fill="var(--c)"/><path d="M16 14h36" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/></g></svg><span>${k.includes(x.id)?'Alındı':esc(x.time)}</span></button><button class="link" ${edit('supp',x.id)}>${esc(x.t)}</button></div>`).join('')}</div>`:'<p class="empty">Aldığın vitamin ve takviyeleri saatleriyle ekle.</p>'}</div>`};

const MED=[1,3,7,14,30,60,90,180,365];
function wheel(s,p){const K=Object.keys(GC),n=K.length,seg=(r,i)=>{const a=2*Math.PI*i/n-Math.PI/2,b=2*Math.PI*(i+1)/n-Math.PI/2,q=x=>`${(150+r*Math.cos(x)).toFixed(1)} ${(150+r*Math.sin(x)).toFixed(1)}`;return`M150 150L${q(a)}A${r} ${r} 0 0 1 ${q(b)}z`};
  const v=K.map(k=>+s[k]||0),u=v.filter(Boolean),av=u.length?Math.round(u.reduce((a,b)=>a+b)/u.length*10):0;
  return`<svg class="lw" viewBox="0 0 300 300" role="img" aria-label="Yaşam çarkı, ortalama ${av}">${K.map((k,i)=>`<path d="${seg(130,i)}" fill="${GC[k][1]}" opacity=".13"/><path d="${seg(42+88*v[i]/10,i)}" fill="${GC[k][1]}" opacity="${v[i]?.88:0}"/>${p[k]?`<path d="${seg(42+88*p[k]/10,i)}" fill="none" stroke="var(--ink)" stroke-dasharray="3 4" opacity=".5"/>`:''}<path d="${seg(130,i)}" fill="none" stroke="var(--card)" stroke-width="3"/>`).join('')}<circle cx="150" cy="150" r="40" fill="var(--card)"/><text x="150" y="160" text-anchor="middle" class="dv">${av||'–'}</text>${K.map((k,i)=>{const a=2*Math.PI*(i+.5)/n-Math.PI/2;return`<g transform="translate(${(138+112*Math.cos(a)).toFixed(1)} ${(138+112*Math.sin(a)).toFixed(1)})" color="${v[i]>7?'#fff':'var(--ink)'}"><path d="${IC[GC[k][2]]}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></g>`}).join('')}</svg>`}
const steps=(o)=>(o.list||[]).map((x,i)=>`<div class="row ${x.d?'done':''}">${box(o.id,x.d,x.t,i)}<span class="t">${esc(x.t)}</span></div>`).join('')+addF('li','li-'+o.id,'Madde ekle',`data-id="${esc(o.id)}"`);
const trBg=x=>x.asset&&/^[\w-]+$/.test(x.asset)?`url(/_blob/${x.asset})`:tex(x.tex||'gunbatimi');

Object.assign(V,{
odak(){const ds=Array.from({length:7},(_,i)=>addD(today(),i-6)),v=ds.map(d=>+day(d).focus||0),mx=Math.max(1,...v);
  return head('Odak')+`<div class="grid g2">${focusCard()}<div class="card"><h2>Son 7 gün<span>${v.reduce((a,b)=>a+b)} dakika</span></h2><div class="cols" style="height:230px">${ds.map((d,i)=>`<div>${v[i]||''}<i style="height:${78*v[i]/mx}%"></i>${DS[D(d).getDay()]}</div>`).join('')}</div></div></div><div class="card" style="margin-top:14px"><h2>Bu oturumda ne üzerinde çalışacaksın?</h2>${tasksOn(today()).filter(x=>!x.done).map(taskRow).join('')||'<p class="empty">Bugün açık görev yok.</p>'}${addF('task','q-ftask','Görev ekle')}</div>`},

aliskanlik(){const w=monday(today()),ds=Array.from({length:7},(_,i)=>addD(w,i)),h=all('habit'),q=all('quit'),gd=ds.map(day),
  M=[['Su hedefi 5 gün','drop',gd.filter(x=>x.water>=goalOf('water')).length>=5],['Haftalık spor','gym',all('gym').filter(x=>x.date>=w&&x.date<=ds[6]).length>=goalOf('gym')],['Üç öncelik','flag',(l=>l.length>2&&l.every(x=>x.done))(all('top').filter(x=>x.week===w))],['2 saat odak','clock',gd.reduce((a,x)=>a+(+x.focus||0),0)>=120],['3 gün şükran','jar',gd.filter(x=>(x.grat||[]).some(Boolean)).length>=3],['Alışkanlık haftası','cycle',h.length>0&&h.every(x=>ds.filter(d=>x.marks.includes(d)).length>=x.per)]];
  return head('Alışkanlıklar',`<button class="btn soft" data-a="form" data-f="habit">${ic('plus')}Alışkanlık</button><button class="btn soft" data-a="form" data-f="quit">${ic('plus')}Bıraktığım şey</button>`)+`<div class="card"><h2>Bu hafta<span>${short(w)} – ${short(ds[6])}</span></h2>${h.map(x=>{const c=ds.filter(d=>x.marks.includes(d)).length;return`<div class="hab"><button ${edit('habit',x.id)}><b>${esc(x.t)}</b><span class="mut">${c}/${x.per} · ${streak(x)} günlük seri</span></button><div>${ds.map(d=>`<button data-a="mark" data-id="${esc(x.id)}" data-v="${d}" aria-pressed="${x.marks.includes(d)}" ${d>today()?'disabled':''} class="${d===today()?'today':''}" aria-label="${esc(x.t)}, ${long(d)}">${DS[D(d).getDay()][0]}</button>`).join('')}</div></div>`}).join('')||'<p class="empty">Her gün ya da haftada birkaç kez yapmak istediğin küçük bir şey ekle.</p>'}</div>
  <div class="grid g3 gap">${q.map(x=>{const n=Math.max(0,diff(x.start,today())),nx=MED.find(m=>m>n)||n+365,pv=MED.filter(m=>m<=n).at(-1)||0;return`<div class="card"><h2>${esc(x.t)}<span><button class="link" ${edit('quit',x.id)}>Düzenle</button></span></h2><p class="huge">${n}</p><p>gündür uzağım</p>${bar(100*(n-pv)/(nx-pv))}<p class="mut">Sıradaki madalya ${nx}. gün${x.best>n?` · en iyi ${+x.best} gün`:''}</p><button class="link" data-a="reset" data-id="${esc(x.id)}">Baştan başlat</button></div>`}).join('')}</div>
  <div class="card"><h2>Bu haftanın madalyaları<span>${M.filter(x=>x[2]).length}/${M.length}</span></h2><div class="medals">${M.map(x=>`<div class="${x[2]?'on':''}"><i>${ic(x[1])}</i><span>${x[0]}</span></div>`).join('')}</div></div>${beadCard()}`},

tekerlek(){const m=ym(today()),s=get('cark-'+m)?.s||{},p=get('cark-'+addM(m,-1))?.s||{},r=Object.keys(GC).filter(k=>s[k]).sort((a,b)=>s[a]-s[b]);
  return head('Yaşam çarkı',`<span>${MON[+m.slice(5)-1]} ${m.slice(0,4)}</span>`)+`<div class="grid g2"><div class="card">${wheel(s,p)}${Object.keys(p).length?'<p class="mut" style="text-align:center">Kesikli çizgi geçen ay</p>':''}</div><div class="stack"><div class="card"><h2>Bu ay her alan 10 üzerinden kaç?</h2>${Object.entries(GC).map(([k,v])=>`<div class="wr"><label for="w-${k}">${v[0]}</label><input type="range" id="w-${k}" data-ch="wheel" data-k="${k}" min="0" max="10" value="${+s[k]||0}" style="--c:${v[1]};--v:${10*(+s[k]||0)}%"><output>${s[k]||'–'}</output></div>`).join('')}</div>${r.length?`<div class="card"><h2>En çok ilgi isteyen alan</h2><h3>${GC[r[0]][0]}, ${s[r[0]]}/10</h3><button class="btn" style="margin-top:12px" data-a="form" data-f="goal" data-cat="${r[0]}" data-m="${m}">${ic('plus')}Küçük bir hedef koy</button></div>`:''}</div></div>${radarCard()}`},

doktora(){const t=today(),l=all('asg').sort((a,b)=>a.done-b.done||(a.date<b.date?-1:1));
  return head('Doktora ve projeler',`<button class="btn soft" data-a="form" data-f="asg">${ic('plus')}Teslim</button><button class="btn soft" data-a="form" data-f="proj">${ic('plus')}Proje</button>`)+`<div class="card"><h2>Teslimler ve son tarihler<span>${l.filter(x=>!x.done).length} açık</span></h2>${l.map(x=>{const n=diff(t,x.date);return`<div class="row ${x.done?'done':''}">${box(x.id,x.done,x.t)}<button class="t" ${edit('asg',x.id)}>${esc(x.t)}${x.course?`<br><span class="mut">${esc(x.course)}</span>`:''}</button><span class="${!x.done&&n<4?'late':'tag'}">${short(x.date)}${x.done?'':', '+days2(n)}</span></div>`}).join('')||'<p class="empty">Tez bölümü, makale, ders ödevi ya da başvuru tarihlerini buraya yaz.</p>'}</div>
  <div class="grid g2">${all('proj').map(x=>{const a=x.list||[],d=a.filter(y=>y.d).length;return`<div class="card"><h2><button ${edit('proj',x.id)}><h3>${esc(x.t)}</h3></button><span>${x.date?short(x.date):''}</span></h2>${bar(a.length?100*d/a.length:0)}<p class="mut">${d}/${a.length} adım</p>${steps(x)}</div>`}).join('')}</div>`},

seyahat(){const t=today(),l=all('trip').sort((a,b)=>a.a<b.a?-1:1),n=nextTrip(),o=l.filter(x=>x!==n),w=all('wish');
  return head('Seyahatlerim',`<button class="btn soft" data-a="form" data-f="trip">${ic('plus')}Seyahat</button>`)+(n?`<div class="hero" style='background-image:linear-gradient(#0000 25%,#000a),${trBg(n)}'><div><p>Sıradaki durak</p><h2>${esc(n.t)}</h2><p>${short(n.a)} – ${short(n.b)}, ${diff(n.a,n.b)+1} gün</p></div><div class="cd"><b>${Math.max(0,diff(t,n.a))}</b>${n.a<=t?'gün kaldı, yoldasın':'gün kaldı'}</div><div class="btns"><button class="btn" ${edit('trip',n.id)}>Düzenle</button>${canUp?`<button class="btn soft" data-a="upload" data-id="${esc(n.id)}">${ic('pics')}Fotoğraf</button>`:''}</div></div>`:'<div class="card"><h3>Sıradaki rotanı ekle</h3><p>Tarihleri girince geri sayım başlar, seyahat takvimine de yerleşir.</p></div>')+`<div class="grid g2">${n?`<div class="card"><h2>Valiz ve hazırlık<span>${(n.list||[]).filter(x=>x.d).length}/${(n.list||[]).length}</span></h2>${n.note?`<p class="mut" style="white-space:pre-wrap">${esc(n.note)}</p>`:''}${steps(n)}</div>`:''}<div class="card"><h2>Gitmek istediğim yerler</h2>${w.map(x=>`<div class="row ${x.done?'done':''}">${box(x.id,x.done,x.t)}<button class="t" ${edit('wish',x.id)}>${esc(x.t)}</button></div>`).join('')}${addF('wish','q-wish','Bir yer ekle')}</div></div>${o.length?`<div class="grid g3" style="margin-top:14px">${o.map(x=>`<button class="trip" ${edit('trip',x.id)} style='background-image:linear-gradient(#0000 30%,#000a),${trBg(x)}'><b>${esc(x.t)}</b>${short(x.a)} – ${short(x.b)}<br>${x.b<t?'Tamamlandı':days2(diff(t,x.a))}</button>`).join('')}</div>`:''}`},

sevdikler(){const t=today(),l=all('person').map(x=>({...x,due:x.last?addD(x.last,+x.every||14):t})).sort((a,b)=>a.due<b.due?-1:1);
  return head('Sevdiklerim',`<button class="btn soft" data-a="form" data-f="person">${ic('plus')}Kişi</button>`)+`<div class="grid g3">${l.map(x=>{const b=bdNext(x),n=diff(t,x.due);return`<div class="card"><h2><button ${edit('person',x.id)}><h3>${esc(x.t)}</h3></button></h2><p class="${n<=0?'down':'mut'}">${n<=0?'Arama zamanı':`Sıradaki temas ${days2(n)}`}</p><p class="mut">${x.last?`Son görüşme ${short(x.last)}`:'Henüz işaretlenmedi'}</p>${b?`<p>Doğum günü ${short(b)}, ${days2(diff(t,b))}</p>`:''}${x.note?`<p class="mut">${esc(x.note)}</p>`:''}<button class="btn ${n<=0?'':'soft'}" style="margin-top:12px" data-a="seen" data-id="${esc(x.id)}">Bugün konuştuk</button></div>`}).join('')||'<div class="card"><h3>Aklında tutmak istediklerin</h3><p>Kişiyi, doğum gününü ve ne sıklıkta aramak istediğini ekle. Zamanı gelince burada en üste çıkar.</p></div>'}</div>`},

ara(){const q=(st.gq||'').trim().toLocaleLowerCase('tr'),N={task:'Görev',ev:'Etkinlik',goal:'Aylık hedef',year:'Yıllık hedef',note:'Not',book:'Kitap',tx:'Para',asg:'Teslim',proj:'Proje',trip:'Seyahat',person:'Kişi',habit:'Alışkanlık',chal:'Meydan okuma',bill:'Fatura',save:'Birikim',gym:'Antrenman',wish:'Gidilecek yer',vis:'Pano'};
  const l=q?[...items.values()].filter(x=>N[x.k]&&!x.del&&[x.t,x.title,x.body,x.note,x.by,x.course,...(x.list||[]).map(y=>y.t)].join(' ').toLocaleLowerCase('tr').includes(q)):[];
  return head('Ara')+`<input id="gq" type="search" data-in="gq" value="${esc(st.gq)}" placeholder="Görev, not, kitap, kişi…" aria-label="Planner'da ara" style="background:#fffd;margin-bottom:14px">${q?`<div class="card">${l.slice(0,60).map(x=>`<button class="row" ${edit(x.k,x.id)}><span class="t">${esc(x.t||x.title||'Başlıksız')}</span><span class="tag">${N[x.k]}${x.date?', '+short(x.date):''}</span></button>`).join('')||'<p class="empty">Eşleşen kayıt yok.</p>'}</div>`:''}`}
});

// para sayfasına ekler
function moneyExtra(){const m=st.mm,b=all('bill').map(x=>({x,d:billDue(x,m)})).filter(y=>y.d).sort((a,b)=>a.d<b.d?-1:1),s=all('save');
  return`<div class="grid g2" style="margin-top:14px"><div class="card"><h2>${MON[+m.slice(5)-1]} faturaları ve abonelikler<span><button class="link" data-a="form" data-f="bill">Ekle</button></span></h2>${b.map(({x,d})=>{const p=x.paid?.[m];return`<div class="row ${p?'done':''}"><button class="box" role="checkbox" aria-checked="${!!p}" aria-label="${esc(x.t)} ödendi" data-a="pay" data-id="${esc(x.id)}" data-v="${m}"></button><button class="t" ${edit('bill',x.id)}>${esc(x.t)}<br><span class="mut">${short(d)}</span></button><span>${money(x.amt)}</span></div>`}).join('')||'<p class="empty">Bu ay için fatura yok.</p>'}<p class="mut">Ödendi işaretlediğin fatura giderlerine eklenir.</p></div><div class="card"><h2>Birikim hedefleri<span><button class="link" data-a="form" data-f="save">Ekle</button></span></h2>${s.map(x=>`<div class="row"><button class="t" ${edit('save',x.id)}>${esc(x.t)}${bar(100*(x.cur||0)/x.target,'var(--ok)')}<span class="mut">${money(x.cur||0)} / ${money(x.target)}</span></button></div>`).join('')||'<p class="empty">Bir hedef ve tutar belirle.</p>'}</div></div>`}
function pagesCard(){const n=day(today()).pages||0,g=goalOf('pages');return`<div class="card"><h2>Bugün okuduğum sayfa<span>Hedef ${g}</span></h2><div class="step"><button class="ic" data-a="inc" data-k="pages" data-v="-1" aria-label="Azalt">${ic('sub')}</button><span class="big">${n}</span><button class="ic" data-a="inc" data-k="pages" data-v="1" aria-label="Bir sayfa ekle">${ic('plus')}</button><button class="chip" data-a="inc" data-k="pages" data-v="10">+10</button></div>${bar(100*n/g)}</div>`}
function reviewCard(){const w=monday(today()),r=get('hafta-'+w)||{};return`<div class="card" style="margin-top:14px"><h2>Haftan nasıldı?<span>${short(w)} – ${short(addD(w,6))}</span></h2><div class="grid g3">${[['good','İyi giden'],['hard','Zorlayan'],['next','Gelecek haftaya']].map(([k,l])=>`<div><label class="mut" for="rv-${k}">${l}</label><textarea id="rv-${k}" data-ch="rev" data-k="${k}" rows="3">${esc(r[k])}</textarea></div>`).join('')}</div></div>`}

// defter görünümü
function bookWeek(){const w=monday(st.cd),ds=Array.from({length:7},(_,i)=>addD(w,i)),tp=all('top').filter(x=>x.week===w),
  dd=d=>`<section class="${d===today()?'today':''}"><h3>${D(d).getDate()} <span>${DAY[D(d).getDay()]}</span></h3>${allDayH(d)}${eventsOn(d).filter(e=>!st.hide.includes(e.cat)).map(e=>`<button class="be" ${edit('ev',e.id)} style="--c:${ecol(e)}"><span>${esc(e.s)}</span>${esc(e.t)}</button>`).join('')}${all('task').filter(t=>t.date===d).map(taskRow).join('')}<form data-s="task" data-date="${d}"><input id="bk-${d}" name="t" placeholder="Görev" aria-label="${long(d)} için görev" autocomplete="off" maxlength="200"></form></section>`;
  return`<div class="book" style='background-image:${patBg('leo')}'><div class="pg"><section class="wk"><h3 class="script">${MON[D(w).getMonth()]}</h3><p>Haftanın öncelikleri</p>${tp.map(x=>`<div class="row ${x.done?'done':''}">${box(x.id,x.done,x.t)}<button class="t" ${edit('top',x.id)}>${esc(x.t)}</button></div>`).join('')||'<p class="mut">Henüz öncelik yok</p>'}</section>${ds.slice(0,3).map(dd).join('')}</div><div class="pg">${ds.slice(3).map(dd).join('')}</div><div class="mt">${MON.map((x,i)=>`<button data-a="bkm" data-v="${i}" aria-pressed="${D(w).getMonth()===i}" aria-label="${x}">${x.slice(0,3)}</button>`).join('')}</div></div>`}

// "dişçi salı 16:00", "pilates her pazartesi çarşamba 08:00", "20 ocak kahve"
function parseEv(s){
  const D7={pazar:0,pazartesi:1,'salı':2,sali:2,'çarşamba':3,carsamba:3,'perşembe':4,persembe:4,cuma:5,cumartesi:6},t=today();let days=[],date='',rep=false,a='',b='',out=[];
  s=s.replace(/(\d{1,2})[:.](\d\d)\s*[-–]\s*(\d{1,2})[:.](\d\d)/,(_,h,m,H,M)=>{a=p2(h)+':'+m;b=p2(H)+':'+M;return' '});
  if(!a)s=s.replace(/(?:saat\s+)?(\d{1,2})[:.](\d\d)/i,(_,h,m)=>{a=p2(h)+':'+m;return' '});
  if(!a)s=s.replace(/saat\s+(\d{1,2})/i,(_,h)=>{a=p2(h)+':00';return' '});
  const w=s.split(/\s+/).filter(Boolean);
  for(let i=0;i<w.length;i++){const x=w[i].toLocaleLowerCase('tr').replace(/['’,].*$/,''),mi=MON.findIndex(m=>m.toLocaleLowerCase('tr')===(w[i+1]||'').toLocaleLowerCase('tr').replace(/['’,].*$/,''));
    if(x==='her'&&(w[i+1]||'').toLocaleLowerCase('tr')in D7){rep=true;continue}
    if(x in D7&&(rep||!days.length)&&!date){days.push(D7[x]);continue}
    if(x==='bugün'){date=t;continue}if(x==='yarın'){date=addD(t,1);continue}
    if(/^\d{1,2}$/.test(x)&&mi>=0){let q=`${t.slice(0,4)}-${p2(mi+1)}-${p2(x)}`;if(!isDate(q))return{err:'Bu tarih takvimde yok.'};if(q<t)q=`${+t.slice(0,4)+1}${q.slice(4)}`;date=q;i++;continue}
    if(rep&&days.length&&x==='ve')continue;out.push(w[i])}
  if(a&&!isTime(a)||b&&(!isTime(b)||min(b)<=min(a)))return{err:'Saati 16:00 ya da 16:00-17:30 biçiminde yaz.'};
  const title=out.join(' ').trim();if(!title)return{err:'Etkinliğin adını da yaz.'};
  const nx=d=>addD(t,(d-D(t).getDay()+7)%7),dates=days.length?days.map(nx):[date||t];if(a&&!b){const z=Math.min(1439,min(a)+60);b=p2(Math.floor(z/60))+':'+p2(z%60);if(min(b)<=min(a))return{err:'Bitiş saatini de yaz.'}}
  const l=title.toLocaleLowerCase('tr'),cat=/diş|doktor|kuaför|randevu|tırnak/.test(l)&&!/doktora/.test(l)?'randevu':/pilates|yoga|spor|antrenman|koşu|yürüyüş/.test(l)?'spor':/tez|doktora|danışman|makale|seminer/.test(l)?'doktora':/toplantı|sunum|ekip|proje/.test(l)?'is':/market|temizlik|çamaşır|alışveriş/.test(l)?'ev':'kisisel';
  return{title:title[0].toLocaleUpperCase('tr')+title.slice(1),dates,rep,a,b,cat}}

const CATF=['cat','Alan','chips',[['','Kendiliğinden'],...Object.entries(GC).map(([k,v])=>[k,v[0]])]];
const FX={
 habit:{h:'Alışkanlık',f:()=>[['t','Alışkanlık','text'],['per','Haftada kaç gün?','chips',[1,2,3,4,5,6,7].map(x=>[String(x),String(x)])],CATF],d:()=>({per:7,marks:[],cat:''}),fix:v=>({...v,per:+v.per})},
 quit:{h:'Uzak durduğum şey',f:()=>[['t','Şeker, sigara, gece kaydırması…','text'],['start','Başlangıç','date']],d:()=>({start:today(),best:0}),ck:v=>v.start>today()&&'Başlangıç bugün ya da daha önce olmalı.'},
 asg:{h:'Teslim',f:()=>[['t','Ne teslim edilecek?','text'],['date','Son tarih','date'],['course','Ders, dergi ya da konu','text?']],d:()=>({date:addD(today(),7),done:false})},
 proj:{h:'Proje',f:()=>[['t','Proje','text'],['date','Hedef tarih','date?']],d:()=>({list:[]})},
 trip:{h:'Seyahat',f:o=>[['t','Nereye?','text'],['a','Gidiş','date'],['b','Dönüş','date'],...(o.asset?[]:[['tex','Kapak','chips',ent(TEX)]]),['note','Uçuş, otel, notlar','area?']],d:()=>({a:addD(today(),30),b:addD(today(),34),tex:'gunbatimi',list:[]}),ck:v=>v.b<v.a&&'Dönüş gidişten önce olamaz.',del:o=>F.vis.del(o)},
 wish:{h:'Gitmek istediğim yer',f:()=>[['t','Yer','text']]},
 person:{h:'Sevdiğim kişi',f:()=>[['t','Ad','text'],['bday','Doğum günü','date?'],['every','Ne sıklıkta görüşelim?','chips',[['7','Haftada bir'],['14','İki haftada bir'],['30','Ayda bir'],['90','Üç ayda bir']]],['note','Hediye fikri, not','area?']],d:()=>({every:14,last:''})},
 supp:{h:'Takviye',f:()=>[['t','Ad','text'],['time','Saat','time']],d:()=>({time:'09:00'})},
 bill:{h:'Fatura ya da abonelik',f:()=>[['t','Ad','text'],['amt','Tutar','num'],['date','İlk ödeme günü','date'],['rep','Tekrar','chips',[['m','Her ay'],['','Bir kez']]]],d:()=>({date:today(),rep:'m',paid:{}})},
 save:{h:'Birikim hedefi',f:()=>[['t','Ne için?','text'],['target','Hedef tutar','num'],['cur','Şu an biriken','num?']],d:()=>({cur:0}),ck:v=>!(+v.target>0)&&'Hedef tutar sıfırdan büyük olmalı.'}
};
const AX={
 flen(d){FT.len=+d.v;ftSave();render()},
 ftog(){try{ac=ac||new AudioContext();ac.resume()}catch{}if(FT.end){FT.left=ftLeft();FT.end=0}else{FT.end=Date.now()+ftLeft();FT.left=0}ftSave();render()},
 fend(){ftDone(FT.len*6e4-ftLeft())},
 supp(d){const k=day(today()).supp||[];setDay(today(),{supp:k.includes(d.id)?k.filter(x=>x!==d.id):[...k,d.id]})},
 reset(d){const x=get(d.id);const old={...x};patch(d.id,{best:Math.max(+x.best||0,diff(x.start,today())),start:today()});toast('Sayaç yeniden başladı','Geri al',()=>put(old))},
 seen(d){const o=get(d.id);patch(d.id,{last:today()});toast('Not edildi','Geri al',()=>put(o))},
 pay(d){const x=get(d.id);if(!x||!ready)return;const p={...x.paid};if(p[d.v]){if(get(p[d.v])){items.delete(p[d.v]);mark(p[d.v])}delete p[d.v]}else p[d.v]=put({k:'tx',t:x.t,amt:x.amt,date:ym(today())===d.v?today():billDue(x,d.v),dir:'out',cat:'Faturalar',ex:x.ex},1).id;patch(d.id,{paid:p})},
 bkm(d){st.cd=`${st.cd.slice(0,4)}-${p2(+d.v+1)}-01`;render()},
 pal(d){put({...(get('ayarlar')||{k:'ayar',id:'ayarlar'}),pal:+d.v})},
 seed2
};
const SX={
 wish:f=>put({k:'wish',t:f.t.value.trim(),done:false}),
 li(f,d){const o=get(d.id);return o&&patch(o.id,{list:[...(o.list||[]),{t:f.t.value.trim(),d:false}]})},
 nl(f){if(!ready){toast('Kayıtların henüz yüklenmedi, birazdan tekrar dene.');return null}const r=parseEv(f.t.value.trim());if(r.err){toast(r.err);return null}
  if(r.rep&&!r.a){toast('Tekrarlanan etkinlik için saat de yaz.');return null}
  r.dates.forEach(d=>put(r.a?{k:'ev',t:r.title,date:d,s:r.a,e:r.b,cat:r.cat,rep:r.rep?'w':''}:{k:'task',t:r.title,date:d,done:false,ord:Date.now()},1));st.cd=r.dates[0];
  toast(r.a?`${r.title}, ${r.rep?'her '+r.dates.map(d=>DAY[D(d).getDay()]).join(', '):long(r.dates[0])} ${r.a}`:`Saat yazmadığın için ${short(r.dates[0])} görevlerine eklendi`);return 1}
};
const CX={
 wheel(t,d){const m=ym(today()),o=get('cark-'+m)||{k:'wheel',id:'cark-'+m,s:{}};put({...o,s:{...o.s,[d.k]:+t.value},ex:0})},
 rev(t,d){const i='hafta-'+monday(today());put({...(get(i)||{k:'rev',id:i}),[d.k]:t.value.trim()})}
};
// sürükleme: uyku kadranı ve takvim etkinlikleri (fare/kalem)
let ev=null,noClick=false;
addEventListener('pointerdown',e=>{if(e.target.closest('#dial')&&ready){dg=dialAt(e);$('#dial').outerHTML=dial(dg);e.preventDefault()}
  const b=e.target.closest('.day .ev');if(b&&e.pointerType!=='touch'&&e.button===0&&ready)ev={b,x:e.clientX,y:e.clientY,d:b.parentNode.dataset.d,on:false}});
addEventListener('pointermove',e=>{if(dg!=null){const v=dialAt(e);if(v!==dg){dg=v;$('#dial').outerHTML=dial(v)}}
  if(ev){const x=e.clientX-ev.x,y=e.clientY-ev.y;if(ev.on||Math.hypot(x,y)>6){ev.on=true;ev.b.style.transform=`translate(${x}px,${Math.round(y/12)*12}px)`;ev.b.style.zIndex=3}}});
const endP=e=>{if(dg!=null){const v=dg;dg=null;setDay(today(),{sleep:v})}
  if(ev){const q=ev;ev=null;if(!q.on)return;noClick=true;setTimeout(()=>noClick=false,50);q.b.style.transform='';if(e.type==='pointercancel')return;const o=get(q.b.dataset.id),c=[...document.querySelectorAll('.week .day')].find(x=>{const r=x.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<r.right});if(!o||!c)return;
    const l=min(o.e)-min(o.s),s=Math.max(0,Math.min(1439-l,min(o.s)+Math.round((e.clientY-q.y)/12)*15)),f=x=>p2(Math.floor(x/60))+':'+p2(x%60),n={...o,date:addD(o.date,diff(q.d,c.dataset.d)),s:f(s),e:f(s+l)};
    if(n.date===o.date&&n.s===o.s)return;put(n);toast(o.rep?'Haftalık etkinlik bütün haftalarda taşındı':`${o.t}, ${long(n.date)} ${n.s}`,'Geri al',()=>put(o))}};
addEventListener('pointerup',endP);addEventListener('pointercancel',endP);
addEventListener('click',e=>{if(noClick){noClick=false;e.stopPropagation();e.preventDefault()}},true);

const NEWK=['habit','quit','asg','proj','trip','wish','person','supp','bill','save'];
function seed2(){
  if(!ready)return;const t=today(),n=Date.now(),E=o=>put({...o,ex:1},1),L=a=>a.map(([t,d])=>({t,d:!!d})),B=a=>a.map(i=>addD(t,-i));
  E({k:'habit',t:'Yatmadan telefonsuz 30 dakika',per:7,marks:B([0,1,2,4,5,6,8])});E({k:'habit',t:'10 dakika esneme',per:5,marks:B([1,2,3,5])});E({k:'habit',t:'Günlük yaz',per:4,marks:B([0,2,4])});
  E({k:'quit',t:'Şekersiz',start:addD(t,-4),best:9});E({k:'quit',t:'Gece kaydırması yok',start:addD(t,-12),best:12});
  E({k:'asg',t:'Literatür bölümü',date:addD(t,6),course:'Tez',done:false});E({k:'asg',t:'Makale revizyonu',date:addD(t,17),course:'Dergi',done:false});E({k:'asg',t:'Konferans özeti',date:addD(t,29),course:'Başvuru',done:false});
  E({k:'proj',t:'Tez izleme sunumu',date:addD(t,24),list:L([['Bulguları özetle',1],['Slaytları hazırla',0],['Danışmanla prova',0]])});E({k:'proj',t:'İçerik takvimi',date:'',list:L([['Ocak temalarını seç',1],['Dört post çek',0]])});
  E({k:'trip',t:'Roma',a:addD(t,37),b:addD(t,41),tex:'gunbatimi',note:'',list:L([['Pasaport',1],['Şarj aleti',0],['Rahat ayakkabı',0]])});E({k:'trip',t:'Kapadokya',a:addD(t,110),b:addD(t,112),tex:'kemer',note:'',list:[]});
  ['Lizbon','Kyoto','Amalfi'].forEach(x=>E({k:'wish',t:x,done:false}));
  E({k:'person',t:'Annem',bday:'1970-'+addD(t,40).slice(5),every:7,last:addD(t,-6),note:'İpek fular'});E({k:'person',t:'En yakın arkadaşım',bday:'2000-'+addD(t,12).slice(5),every:14,last:addD(t,-15),note:''});
  [['D vitamini','09:00'],['Omega 3','13:00'],['Magnezyum','22:00']].forEach(([x,s])=>E({k:'supp',t:x,time:s}));
  E({k:'bill',t:'Telefon faturası',amt:450,date:addD(t,3),rep:'m',paid:{}});E({k:'bill',t:'Müzik aboneliği',amt:60,date:addD(t,1),rep:'m',paid:{}});E({k:'save',t:'Roma seyahati',target:40000,cur:14500});
  if(!get('cark-'+ym(t)))put({k:'wheel',id:'cark-'+ym(t),ex:1,s:{beden:6,para:5,is:7,doktora:4,okuma:8,ogrenme:6,ev:7,kisisel:9}},1);
  render();toast('Yeni bölümlere örnek eklendi')}
