// Uygulama katmanı: bilgisayara kurulum, mini pencere, bildirim, hızlı ekleme, akşam kapanışı, yedek ve takvim dosyası
let dk=null,dl=null,inst='unavailable',perm={};
const inApp=()=>!!dk?.window;
let AP={};try{AP=JSON.parse(localStorage.getItem('planner27-app')||'{}')||{}}catch{}
const apSave=()=>{try{localStorage.setItem('planner27-app',JSON.stringify(AP))}catch{}};
const isOn=k=>!!AP[k]&&perm[k]==='granted';

// hızlı ekle: her sayfadan N tuşu, menü çubuğu ya da genel kısayol
FX.quick={h:'Hızlı ekle',f:()=>[['t','Görev ya da etkinlik, örneğin: dişçi salı 16:00','text']],
 ck:v=>{const r=parseEv(v.t.trim());return r.err||r.rep&&!r.a&&'Tekrarlanan etkinlik için saat de yaz.'},save:v=>{if(SX.nl({t:{value:v.t}}))render()}};
addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==='k'){e.preventDefault();return $('#dlg').open||openForm('quick')}
  if(e.metaKey||e.ctrlKey||e.altKey||e.repeat||$('#dlg').open||e.target.closest?.('input,textarea,select,[contenteditable]'))return;
  const k=e.key.toLowerCase(),v={1:'ana',2:'takvim',3:'hedefler',4:'notlar',5:'odak','/':'ara'}[k];
  if(k==='n'){e.preventDefault();openForm('quick')}else if(v){e.preventDefault();go(v);if(v==='ara')$('#main input')?.focus()}});

// akşam kapanışı
const openT=()=>all('task').filter(t=>!t.done&&t.date<=today());
function closing(){
  if(!ready||new Date().getHours()<18)return'';
  const n=openT().length,y=addD(today(),1),ev=eventsOn(y),tk=all('task').filter(t=>t.date===y&&!t.done);
  return`<div class="card closing"><div><h3>Günü kapat</h3><p>${n?`Bugünden ${n} görev açık kaldı.`:'Bugünden açık görev kalmadı.'}</p>${n?`<button class="btn" data-a="tomorrow">${n===1?'Yarına taşı':'Hepsini yarına taşı'}</button>`:''}</div><div><h2>Yarın<span>${long(y)}</span></h2>${ev.slice(0,3).map(e=>`<button class="sch" ${edit('ev',e.id)}><time>${esc(e.s)}</time><span>${esc(e.t)}</span></button>`).join('')}${tk.slice(0,5).map(taskRow).join('')}${tk.length>5?`<p class="mut">ve ${tk.length-5} görev daha</p>`:''}${addF('task','q-tom','Yarın için görev',`data-date="${y}"`)}</div></div>`}
AX.tomorrow=()=>{const old=openT().map(t=>({...t})),y=addD(today(),1);if(!old.length)return;old.forEach(t=>put({...t,date:y},1));render();
  toast(`${old.length} görev yarına taşındı`,'Geri al',()=>{old.forEach(t=>get(t.id)&&put({...get(t.id),date:t.date},1));render()})};

// dosyalar
async function save(filename,data,ok){
  try{await dl.save({filename,data});toast(ok)}
  catch(e){toast({declined:'Dosya kaydedilmedi.',rate_limited:'Kayıt penceresi zaten açık. Kapatıp tekrar dene.',host_unavailable:'Bu uygulama dosya kaydedemiyor. Planner\'ı tarayıcıda açıp dene.'}[e?.code]||'Dosya bu görünümde kaydedilemiyor.')}}
AX.backup=()=>{if(ready)save(`planner-yedek-${today()}.json`,JSON.stringify({planner:2027,date:today(),items:[...items.values()]}),'Yedek hazır')};
AX.restore=()=>$('#bfile').click();
const KIND=new Set(['gcfg','ayar','task','top','ev','goal','year','note','chal','vis','gun','ogun','gym','book','tx','inv','shop','wheel','rev',...NEWK]);
const safeKey=/^(date|m|yr|k|s|e|start|end|week|doneAt|asset|tex|size|tone|st|dir|rep|cat|last|time|bday)$/;
function readBackup(o){
  if(!o||o.planner!==2027||!Array.isArray(o.items))return null;
  return o.items.filter(x=>x&&typeof x==='object'&&KIND.has(x.k)&&typeof x.id==='string'&&/^[\w-]{1,80}$/.test(x.id))
   .map(x=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k,typeof v==='string'&&safeKey.test(k)?v.replace(/[<>"]/g,''):v])))}
$('#bfile').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f||!ready)return;
  let l=null;try{l=readBackup(JSON.parse(await f.text()))}catch{}
  if(!l)return toast('Bu dosya bir planner yedeği değil.');
  const add=l.filter(x=>!items.has(x.id));add.forEach(x=>put(x,1));render();
  toast(add.length?`${add.length} kayıt geri geldi`:'Yedekteki her şey zaten burada',add.length?'Geri al':'',add.length?()=>{add.forEach(x=>{items.delete(x.id);mark(x.id)});render()}:null)});
// takvim dosyası: 15 dakika önce uyarılı, telefonun kendi takvimi haber versin diye
function ics(){
  const t=today(),z=addD(t,180),c=s=>s.replace(/-/g,''),x=s=>String(s||'').replace(/\\/g,'\\\\').replace(/([,;])/g,'\\$1').replace(/\r?\n/g,'\\n'),enc=new TextEncoder(),st=new Date().toISOString().replace(/[-:]|\.\d+/g,'');
  const fold=l=>{let o='',n=0;for(const ch of l){const b=enc.encode(ch).length;if(n+b>73){o+='\r\n ';n=1}o+=ch;n+=b}return o};
  const al=(m,s)=>['BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+x(s),'TRIGGER:'+m,'END:VALARM'],o=[];let n=0;
  const add=(id,s,a)=>{n++;o.push('BEGIN:VEVENT','UID:'+id+'@planner2027','DTSTAMP:'+st,'SUMMARY:'+x(s),...a,'END:VEVENT')};
  const full=(id,s,d,m,r=[])=>add(id,s,['DTSTART;VALUE=DATE:'+c(d),'DTEND;VALUE=DATE:'+c(addD(d,1)),...r,...al(m,s)]);
  all('ev').filter(e=>e.rep||e.date>=t&&e.date<=z).forEach(e=>add(e.id,e.t,[`DTSTART:${c(e.date)}T${e.s.replace(':','')}00`,`DTEND:${c(e.date)}T${e.e.replace(':','')}00`,...(e.rep?['RRULE:FREQ=WEEKLY']:[]),...al('-PT15M',e.t)]));
  all('asg').filter(a=>!a.done&&a.date>=t).forEach(a=>full(a.id,'Teslim: '+a.t,a.date,'-PT15H'));
  all('person').filter(p=>isDate(p.bday)).forEach(p=>{let d=t.slice(0,4)+p.bday.slice(4);if(!isDate(d))d=t.slice(0,4)+'-02-28';if(d<t)d=(+t.slice(0,4)+1)+d.slice(4);full(p.id,p.t+' doğum günü',d,'PT9H',['RRULE:FREQ=YEARLY'])});
  return{n,s:['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//2027 planner//TR','CALSCALE:GREGORIAN',...o,'END:VCALENDAR'].map(fold).join('\r\n')+'\r\n'}}
AX.ics=()=>{if(!ready)return;const r=ics();if(!r.n)return toast('Takvimde gönderilecek etkinlik yok.');save('planner-takvim.ics',r.s,`${r.n} etkinlik hazır. Dosyayı açıp takvimine ekle.`)};

// mini pencere
V.mini=()=>{const t=today(),n=new Date().getHours()*60+new Date().getMinutes(),ev=eventsOn(t).filter(e=>min(e.e)>n),ts=tasksOn(t),w=+day(t).water||0;
  return`<div class="mhead"><h1>${D(t).getDate()} ${MON[D(t).getMonth()]}</h1><button class="btn soft" data-a="mini">${inApp()?'Büyüt':'Ana sayfa'}</button></div>
  <div class="card"><h2>Sıradaki</h2>${ev.slice(0,2).map(e=>`<button class="sch" ${edit('ev',e.id)}><time>${esc(e.s)}</time><span>${esc(e.t)}</span></button>`).join('')||'<p class="empty">Bugün başka etkinlik yok.</p>'}</div>
  <div class="card"><h2>Görevler<span>${ts.filter(x=>!x.done).length} açık</span></h2>${ts.map(taskRow).join('')}${addF('task','q-mini','Görev ekle')}</div>
  <div class="card mwater"><button class="btn soft" data-a="inc" data-k="water" data-v="-1" aria-label="Bir bardak azalt" ${w?'':'disabled'}>−</button><span>Su, <b>${w}</b> / ${goalOf('water')} bardak</span><button class="btn" data-a="inc" data-k="water" data-v="1" aria-label="Bir bardak ekle">${ic('plus')}</button></div>
  ${focusCard()}`};
const place=p=>dk?.window?.place(p).catch(()=>{});
AX.mini=()=>{const on=st.view!=='mini';AP.mini=on;apSave();go(on?'mini':'ana');if(inApp())place(on?{anchor:'top_right',margin:16,width:360,height:640}:{anchor:'center',width:1240,height:820})};

// uygulama ayarları
const PERM=[['notifications','Bildirimler','Etkinlikten 10 dakika önce, takviye saatinde ve odak bitince. Uygulama açıkken çalışır.'],['menu-bar','Menü çubuğu simgesi','Hızlı ekle, su ve odak bir tık uzağında durur. Windows\'ta sistem tepsisinde.'],['shortcuts','Genel kısayol','Başka bir uygulamadayken Alt + Shift + P hızlı ekleme penceresini açar.'],['overlay','Hep üstte','Pencere diğer uygulamaların önünde kalır, mini görünümle iyi gider.']];
const tgl=(k,l,s)=>`<div class="row set"><span class="t">${l}<br><span class="mut">${s}</span></span><button class="btn ${isOn(k)?'':'soft'}" data-a="perm" data-k="${k}" aria-pressed="${isOn(k)}" aria-label="${l}">${isOn(k)?'Açık':'Aç'}</button></div>`;
function appCards(){
  const pc=inApp()?`<p>Uygulama olarak açık. Şunları açıp kapatabilirsin:</p>${PERM.map(x=>tgl(...x)).join('')}<button class="btn" data-a="mini" style="margin-top:12px">Mini pencereye geç</button>`
   :inst==='available'?'<p style="margin-bottom:12px">Kendi penceresi ve simgesiyle açılır; menü çubuğu, bildirim ve mini pencere oradan açılır.</p><button class="btn" data-a="install">Bilgisayarıma kur</button>'
   :inst==='installed'?`<p style="margin-bottom:12px">Bu bilgisayarda kurulu.</p>${dk?.install?.open?'<button class="btn" data-a="openapp">Uygulamayı aç</button>':''}`
   :'<p>Kurmak için bu planner\'ı bilgisayarındaki Claude uygulamasında aç. Menüsündeki “Install as app” onu kendi penceresi ve simgesiyle kurar.</p>';
  return`<div class="card"><h2>Bilgisayar uygulaması</h2>${pc}</div>
  <div class="card"><h2>Telefon takvimi ve yedek</h2>${dl?`<p style="margin-bottom:12px">Takvim dosyası etkinlikleri 15 dakika önce uyarıyla, teslimleri ve doğum günlerini de içerir. Telefonunda açınca kendi takvimine eklersin. Sonraki değişiklikler kendiliğinden gitmez.</p><div class="btns"><button class="btn" data-a="ics">Takvim dosyası al</button></div><p style="margin:16px 0 12px">Yedekten geri yükleme yalnızca eksik kayıtları ekler, var olanlara dokunmaz. Fotoğraf dosyaları yedeğe girmez.</p><div class="btns"><button class="btn soft" data-a="backup">Yedek al</button><button class="btn soft" data-a="restore">Geri yükle</button></div>`:'<p>Dosya kaydetme bu görünümde kullanılamıyor.</p>'}</div>
  <div class="card"><h2>Klavye</h2>${[['N','Hızlı ekle'],['1 – 5','Ana, takvim, hedefler, notlar, odak'],['/','Ara']].map(x=>`<div class="row"><kbd>${x[0]}</kbd><span class="t">${x[1]}</span></div>`).join('')}</div>`}
const sideX=()=>`<button data-a="form" data-f="quick">${ic('plus')}Hızlı ekle</button>`;
const sideApp=()=>inApp()?`<button data-a="mini">${ic('home')}Mini pencere</button>`:inst==='available'?`<button data-a="install">${ic('home')}Bilgisayarıma kur</button>`:'';
AX.install=async()=>{try{const r=await dk.install.request();if(r==='installed'){inst=r;render();toast('Kurulum başladı')}else if(r!=='cancelled')toast('Şu an kurulamadı. Claude uygulamasındaki menüden “Install as app” ile dene.')}catch{toast('Şu an kurulamadı, tekrar dene.')}};
AX.openapp=()=>dk.install.open().catch(()=>toast('Uygulama açılamadı.'));
AX.perm=async d=>{const k=d.k;
  try{if(isOn(k))AP[k]=0;
    else{if(perm[k]==='denied')await dk.permissions.manage();else await dk.permissions.request([k]);perm=await dk.permissions.state();AP[k]=perm[k]==='granted'?1:0;if(!AP[k])toast('İzin verilmediği için kapalı kaldı.')}
    apSave();await wire(k)}
  catch{toast('Bu özellik şu an açılamadı.')}render()};

const winOpt=()=>({titleBarStyle:'default',backgroundColor:'#6b1024',width:1240,height:820,minWidth:320,minHeight:420,...(isOn('overlay')?{alwaysOnTop:true}:{})});
const front=async f=>{await dk.window.show().catch(()=>{});f?.()};
const quickUp=()=>front(()=>{if(!$('#dlg').open)openForm('quick')});
async function wire(k){
  if(k==='overlay')await dk.window.setOptions(winOpt());
  if(k==='shortcuts')isOn(k)?await dk.globalShortcut.register('Alt+Shift+P',quickUp)||toast('Alt + Shift + P başka bir uygulamada kullanılıyor.'):await dk.globalShortcut.unregisterAll();
  if(k==='menu-bar'){traySig='';isOn(k)?await tray():await dk.tray.remove()}
  if(k==='notifications'&&isOn(k))await dk.notification.show({body:'Bildirimler açık. Etkinliklerini buradan hatırlatacağım.'})}
function trayIcon(){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.lineWidth=5;x.lineJoin='round';x.strokeRect(9,13,46,42);x.fillRect(9,13,46,13);x.fillRect(19,5,5,12);x.fillRect(40,5,5,12);x.fillRect(20,36,24,5);return c.toDataURL('image/png')}
let traySig='';
async function tray(){
  if(!isOn('menu-bar')||!ready)return;
  const t=today(),n=new Date().getHours()*60+new Date().getMinutes(),e=eventsOn(t).find(e=>min(e.s)>=n),k=tasksOn(t).filter(x=>!x.done).length,w=+day(t).water||0,f=FT.end?Math.ceil(ftLeft()/6e4):0,sig=[e?.id,e?.s,e?.t,k,w,f,!!FT.end,FT.left>0].join();
  if(sig===traySig)return;traySig=sig;
  await dk.tray.set({icon:trayIcon(),title:f?f+' dk':'',toolTip:`${k} açık görev`,menu:[{label:e?`Sıradaki ${e.s}, ${String(e.t).slice(0,60)}`:'Bugün başka etkinlik yok',enabled:false},{label:`${k} açık görev`,enabled:false},{type:'separator'},{label:'Hızlı ekle',click:quickUp},{label:`Bir bardak su ekle (${w})`,click:()=>{A.inc({k:'water',v:1});tray()}},{label:FT.end?'Odağı duraklat':FT.left?'Odağı sürdür':`${FT.len} dk odak başlat`,click:()=>{A.ftog();tray()}},{type:'separator'},{label:'Planner\'ı göster',click:()=>front()}]}).catch(()=>{traySig=''})}
// hatırlatmalar: aynı şey aynı gün iki kez bildirilmez
let told={};try{told=JSON.parse(localStorage.getItem('planner27-bildirim')||'{}')||{}}catch{}
const tell=body=>isOn('notifications')&&dk.notification.show({body:body.slice(0,300)}).catch(()=>{});
function remind(){
  if(!ready||!isOn('notifications'))return;const t=today(),n=new Date().getHours()*60+new Date().getMinutes();if(told.d!==t)told={d:t,l:[]};
  const once=(id,b)=>{if(told.l.includes(id))return;told.l.push(id);try{localStorage.setItem('planner27-bildirim',JSON.stringify(told))}catch{}tell(b)};
  eventsOn(t).forEach(e=>{const l=min(e.s)-n;if(l>=0&&l<=10)once(e.id+e.s,l?`${e.t}, ${l} dakika sonra (${e.s})`:`${e.t} şimdi başlıyor`)});
  all('supp').forEach(s=>{const l=n-min(s.time);if(l>=0&&l<=10&&!(day(t).supp||[]).includes(s.id))once(s.id+s.time,`Takviye zamanı: ${s.t}`)})}
{const o=ftDone;ftDone=ms=>{const full=FT.end&&ftLeft()<=0;o(ms);if(full)tell(`Odak süren doldu, ${Math.round(ms/6e4)} dakika kaydedildi.`)}}
async function appIcon(){
  await document.fonts.load('500 120px "Bodoni Moda"').catch(()=>{});
  const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),s=document.createElement('canvas');s.width=s.height=256;satin(s,'#6b1024',4.4,.6);
  x.beginPath();x.roundRect(12,12,232,232,54);x.clip();x.drawImage(s,0,0);x.fillStyle='#fbe6ea';x.textAlign='center';x.textBaseline='middle';x.font='500 136px "Bodoni Moda",Didot,Georgia,serif';x.fillText('27',128,136);return c.toDataURL('image/png')}
async function desktopStart(){
  dk=await window.claude?.use?.('desktop')||null;if(!dk)return;
  inst=await dk.install?.state().catch(()=>'unavailable')||'unavailable';
  if(!inApp())return render();
  document.body.classList.add('app');
  appIcon().then(u=>dk.app.dock.setIcon(u)).catch(()=>{});
  perm=await dk.permissions.state().catch(()=>({}));
  await dk.window.setOptions(winOpt()).catch(()=>{});
  dk.Menu.setApplicationMenu([{label:'Planner',submenu:[{label:'Hızlı ekle',accelerator:'CmdOrCtrl+N',click:quickUp},{label:'Yeni etkinlik',accelerator:'CmdOrCtrl+E',click:()=>openForm('ev')},{type:'separator'},{label:'Mini pencere',accelerator:'CmdOrCtrl+Shift+M',click:()=>A.mini()}]},{role:'editMenu'},{label:'Git',submenu:[['ana','Ana sayfa'],['takvim','Takvim'],['hedefler','Aylık hedefler'],['notlar','Notlar'],['odak','Odak'],['para','Para'],['ayar','Tercihler']].map(([v,l],i)=>({label:l,accelerator:'CmdOrCtrl+'+(i+1),click:()=>go(v)}))}]).catch(()=>{});
  if(isOn('shortcuts'))dk.globalShortcut.register('Alt+Shift+P',quickUp).catch(()=>{});
  if(AP.mini)go('mini');else render();
  let badge=null;const beat=()=>{tray();remind();const n=ready?String(tasksOn(today()).filter(x=>!x.done).length||''):'';if(n!==badge){badge=n;dk.app.dock.setBadge(n).catch(()=>{})}};
  beat();setInterval(beat,3000)}
function appStart(){desktopStart().catch(()=>{});window.claude?.use?.('downloads').then(x=>{dl=x;if(st.view==='ayar')render()}).catch(()=>{})}
