// Google Takvim eşlemesi. Google etkinlikleri yalnızca bellekte durur; planner'a kopyalanmaz.
const GS_N='Google Calendar',GTAG='planner kaydı ';
const G={mcp:null,cals:null,ev:[],lo:'',hi:'',at:0,load:false,push:false,err:null,fail:[],gone:new Set()};
const gc=()=>get('google');
const setG=p=>put({...(gc()||{k:'gcfg',id:'google',cals:[],to:'',push:0}),...p},1);
const GCOL=['#2f8f9a','#c0527a','#6b8e23','#b5533c','#7a5cc0','#4c82c9','#b07a1f','#3f8f6b'];
const gname=id=>G.cals?.find(c=>c.id===id)?.summary||'Google';
const ghash=e=>JSON.stringify([e.t,e.date,e.s,e.e,e.rep||'']);
const gpend=()=>gc()?.push?all('ev').filter(e=>!e.ex&&!e.g?.off&&(e.rep||e.date>=today())&&e.g?.h!==ghash(e)):[];
const GERR={needs_reauth:'Google Takvim bağlantısının süresi dolmuş. Claude ayarlarındaki Bağlayıcılar bölümünden yeniden bağla.',server_not_connected:'Google Takvim bu hesapta bağlı görünmüyor. Claude ayarlarındaki Bağlayıcılar bölümüne bak.',selection_required:'Birden fazla Google Takvim bağlantın var. Claude sorduğunda birini seç.',not_in_manifest:'Google Takvim\'e bu sayfa için izin verilmedi.',blocked_by_policy:'Bu işlem hesabında kullanılamıyor.',approval_required:'Google Takvim için onayın gerekiyor.',consent_required:'Google Takvim\'e bu sayfa için izin verilmedi.',rate_limited:'Çok sık istek gitti. Birkaç dakika sonra yeniden dene.',server_unavailable:'Google Takvim şu an yanıt vermiyor.'};
const GDENY=['needs_reauth','server_not_connected','blocked_by_policy','approval_required','consent_required','not_in_manifest'];
const gerr=e=>GERR[e?.code]||'Google Takvim ile bağlantı kurulamadı.';
const gval=r=>{let p=r?.payload;if(typeof p==='string')try{p=JSON.parse(p)}catch{}return p};
const gcall=async(tool,input,read)=>gval(await G.mcp.callTool(GS_N,tool,input,read?{cache:{staleTime:20000}}:undefined));
const gtz=()=>Intl.DateTimeFormat().resolvedOptions().timeZone;

// bir Google kaydını gün parçalarına böl
function gsplit(x,cal,ci){
  if(x.status==='cancelled'||(x.attendees||[]).some(a=>a.self&&a.responseStatus==='declined'))return[];
  const b={t:String(x.summary||'Başlıksız'),gid:String(x.id||''),cal,cat:'google',col:GCOL[ci%GCOL.length],loc:String(x.location||''),link:/^https:\/\/(www|calendar)\.google\.com\//.test(x.htmlLink||'')?x.htmlLink:'',mine:String(x.description||'').includes(GTAG)},o=[];
  const mk=(d,p)=>o.push({...b,...p,date:d,id:'g:'+cal+':'+b.gid+':'+d});
  if(x.start?.date){for(let d=x.start.date,i=0;i<60&&(d<(x.end?.date||'')||!i);i++,d=addD(d,1))mk(d,{all:1})}
  else{const s=new Date(x.start?.dateTime),e=new Date(x.end?.dateTime);if(isNaN(s)||isNaN(e))return[];const h=d=>p2(d.getHours())+':'+p2(d.getMinutes()),z=iso(e);
    for(let d=iso(s),i=0;i<31&&d<=z;i++,d=addD(d,1)){const a=i?'00:00':h(s),c=d===z?h(e):'23:59';if(i&&c==='00:00')break;mk(d,{s:a,e:c===a?a:c,one:iso(s)===z})}}
  return o}
const gOn=d=>G.ev.filter(e=>e.date===d&&!e.all&&!e.mine);
const gAll=d=>G.ev.filter(e=>e.date===d&&e.all&&!e.mine);

async function glist(cal,lo,hi){let tok,out=[],n=0;do{const r=await gcall('list_events',{calendarId:cal,startTime:lo+'T00:00:00',endTime:hi+'T00:00:00',timeZone:gtz(),pageSize:250,orderBy:'startTime',...(tok?{pageToken:tok}:{})},1);
  if(!r||typeof r!=='object')throw{code:'upstream_error'};out.push(...(Array.isArray(r.events)?r.events:[]));tok=r.nextPageToken}while(tok&&++n<6);return{out,full:!tok}}
async function gload(force){
  const c=gc();if(!G.mcp||!c||!ready||G.load)return;
  const t=today(),lo=[addD(t,-45),addD(ym(st.cd)+'-01',-7)].sort()[0],hi=[addD(t,120),addD(addM(ym(st.cd),1)+'-01',8)].sort()[1];
  if(!force&&G.at&&lo>=G.lo&&hi<=G.hi&&Date.now()-G.at<3e5)return;
  G.load=true;G.err=null;G.fail=[];const t0=Date.now(),old=G.ev;let next=[];
  try{
    if(!G.cals){const r=await gcall('list_calendars',{pageSize:250},1);G.cals=(r?.calendars||[]).filter(x=>x?.id).map(x=>({id:String(x.id),summary:String(x.summary||'Takvim')}))}
    const use=[...new Set([...c.cals,...(c.push&&c.to?[c.to]:[])])],q=[...use];
    await Promise.all([0,1,2].map(async()=>{while(q.length){const cal=q.shift();
      try{const r=await glist(cal,lo,hi);if(cal===c.to&&c.push)greconcile(cal,r,lo,hi,t0);if(c.cals.includes(cal))r.out.forEach(x=>next.push(...gsplit(x,cal,c.cals.indexOf(cal))))}
      catch(e){if(GDENY.includes(e?.code))throw e;G.fail.push(cal);next.push(...old.filter(x=>x.cal===cal))}}}));
    G.ev=next;G.lo=lo;G.hi=hi;G.at=Date.now();
  }catch(e){G.err=gerr(e);if(GDENY.includes(e?.code))G.ev=[];G.at=Date.now();G.lo=lo;G.hi=hi}
  G.load=false;render()}
// Google'da yapılan değişikliği, planner tarafında bekleyen değişiklik yoksa geri al
function greconcile(cal,r,lo,hi,t0){
  all('ev').filter(e=>e.g?.i&&!e.g.off&&e.g.c===cal&&!e.rep&&e.g.h===ghash(e)&&e.g.at<t0-5000).forEach(e=>{
    const x=r.out.find(y=>y.id===e.g.i);
    if(!x){if(r.full&&e.date>=lo&&e.date<addD(hi,-1))put({...e,g:{...e.g,off:1}},1);return}
    const p=gsplit(x,cal,0);if(p.length!==1||p[0].all||p[0].e<=p[0].s)return;const n={...e,t:p[0].t,date:p[0].date,s:p[0].s,e:p[0].e};if(ghash(n)!==e.g.h)put({...n,g:{...e.g,h:ghash(n)}},1)})}

// planner'dan Google'a
let gt=0;
function touched(o,gone){if(o?.k!=='ev'||!gc()?.push)return;if(gone&&o.g?.i&&!o.g.off)put({k:'gdel',id:'gdel-'+o.id,c:o.g.c,i:o.g.i,t:o.t},1);
  if(!gone){const g='gdel-'+o.id;if(items.delete(g))mark(g);if(G.gone.delete(o.id)){items.set(o.id,{...o,g:null});mark(o.id)}}
  clearTimeout(gt);gt=setTimeout(gpush,8500)}
const gmiss=e=>e?.code==='tool_error'&&/not.?found|deleted|404|410/i.test(e.message||'');
async function gdelete(c,i){try{await gcall('delete_event',{calendarId:c,eventId:i,notificationLevel:'NONE'})}catch(e){if(!gmiss(e))throw e}}
async function gfind(c,e){const r=await G.mcp.callTool(GS_N,'list_events',{calendarId:c,startTime:addD(e.date,-1)+'T00:00:00',endTime:addD(e.date,8)+'T00:00:00',timeZone:gtz(),fullText:e.id,pageSize:10},{cache:false}).then(gval);
  const x=(r?.events||[]).find(y=>String(y.description||'').includes(GTAG+e.id));return x&&String(x.recurringEventId||(e.rep?String(x.id).replace(/_\d{8}T\d{6}Z?$/,''):x.id))}
async function gpush(){
  const c=gc();if(!G.mcp||!c?.push||!c.to||!ready)return;if(G.push||G.load){clearTimeout(gt);gt=setTimeout(gpush,3000);return}
  const dels=all('gdel'),pend=gpend();if(!dels.length&&!pend.length)return;
  G.push=true;G.err=null;render();let n=0;
  const save=(id,e,i)=>{if(get(id))put({...get(id),g:{c:c.to,i,h:ghash(e),r:e.rep||'',at:Date.now()}},1)};
  try{
    for(const d of dels){if(!items.has(d.id.slice(5))){G.gone.add(d.id.slice(5));await gdelete(d.c,d.i)}items.delete(d.id);mark(d.id)}
    for(const p of pend){const e=get(p.id);if(!e)continue;
      const body={summary:e.t,startTime:e.date+'T'+e.s+':00',endTime:e.date+'T'+e.e+':00',timeZone:gtz()};let i=e.g?.i;
      if(i&&(e.g.c!==c.to||(e.g.r||'')!==(e.rep||''))){await gdelete(e.g.c,i);i=''}
      if(i){try{await gcall('update_event',{calendarId:c.to,eventId:i,...body})}catch(x){if(!gmiss(x))throw x;i=''}}
      if(!i){i=await gfind(c.to,e);
        if(i)await gcall('update_event',{calendarId:c.to,eventId:i,...body});
        else{const r=await gcall('create_event',{calendarId:c.to,...body,description:GTAG+e.id,...(e.rep?{recurrenceData:['RRULE:FREQ=WEEKLY']}:{})});i=String(r?.id||r?.event?.id||'')||await gfind(c.to,e);if(!i)throw{code:'upstream_error'}}}
      save(p.id,e,i);n++}
    if(n)toast(`${n} etkinlik Google Takvim'e işlendi`)
  }catch(e){G.err=gerr(e)+' Bazı etkinlikler gönderilmemiş olabilir.'}
  G.push=false;render()}

Object.assign(AX,{
 async gconnect(){if(!G.mcp)return toast('Google Takvim bu görünümde kullanılamıyor. Planner\'ı Claude içinde aç.');
  toast('Takvimlerin okunuyor…');try{const r=await gcall('list_calendars',{pageSize:250});G.cals=(r?.calendars||[]).filter(x=>x?.id).map(x=>({id:String(x.id),summary:String(x.summary||'Takvim')}));if(!gc())setG({cals:G.cals.filter(x=>/@gmail\.com$|@googlemail\.com$/.test(x.id)).map(x=>x.id)});render();await gload(1)}catch(e){toast(gerr(e))}},
 gcal(d){const c=gc();if(!c)return;setG({cals:c.cals.includes(d.v)?c.cals.filter(x=>x!==d.v):[...c.cals,d.v]});G.ev=G.ev.filter(e=>gc().cals.includes(e.cal));render();gload(1)},
 gpushon(){const c=gc();if(!c.push&&!c.to)return toast('Önce etkinliklerin hangi takvime gideceğini seç.');setG({push:c.push?0:1});render();if(gc().push)gpush()},
 gnow(){G.at=0;gload(1).then(gpush)},
 goff(){G.ev=[];drop('google','Google Takvim bağlantısı kaldırıldı');render()}
});
CX.gto=t=>{setG({to:t.value});render()};
const GRO=/#holiday@|#contacts@|@import\.calendar/;
function gCard(){
  const c=gc();if(!c)return`<div class="card"><h2>Google Takvim</h2><p style="margin-bottom:12px">Google'daki planların burada görünsün, buraya yazdıkların Google'a da gitsin.</p><button class="btn" data-a="gconnect">Google Takvim'i bağla</button></div>`;
  const p=gpend().length,cs=[...(G.cals||[])].sort((a,b)=>c.cals.includes(b.id)-c.cals.includes(a.id)),at=G.at&&new Date(G.at);
  return`<div class="card"><h2>Google Takvim<span>${G.push?'Gönderiliyor…':G.load?'Okunuyor…':at?`Son okuma ${p2(at.getHours())}:${p2(at.getMinutes())}`:''}</span></h2>${G.err?`<p class="down" role="alert">${esc(G.err)}</p>`:''}${G.fail.length?`<p class="down">${esc(G.fail.map(gname).join(', '))} okunamadı.</p>`:''}
  <p class="mut" style="margin-bottom:8px">Planner'da görünecek takvimler</p><div class="chips gcs">${cs.map(x=>`<button data-a="gcal" data-v="${esc(x.id)}" aria-pressed="${c.cals.includes(x.id)}">${esc(x.summary)}</button>`).join('')||'<span class="mut">Takvim listesi henüz okunmadı.</span>'}</div>
  <label class="mut" for="gto" style="display:block;margin:16px 0 6px">Planner etkinlikleri şu takvime yazılsın</label><select id="gto" data-ch="gto"><option value="">Seç</option>${(G.cals||[]).filter(x=>!GRO.test(x.id)).map(x=>`<option value="${esc(x.id)}" ${x.id===c.to?'selected':''}>${esc(x.summary)}</option>`).join('')}</select>
  <div class="row set"><span class="t">Google'a gönder<br><span class="mut">${c.push?(p?`${p} değişiklik bekliyor.`:'Ekleme, değişiklik ve silme Google\'a işlenir.'):`Açınca bugünden sonraki ${all('ev').filter(e=>!e.ex&&!e.g&&(e.rep||e.date>=today())).length} etkinlik gider. Örnekler gitmez.`}</span></span><button class="btn ${c.push?'':'soft'}" data-a="gpushon" aria-pressed="${!!c.push}">${c.push?'Açık':'Aç'}</button></div>
  <div class="btns" style="margin-top:12px"><button class="btn soft" data-a="gnow" ${G.load||G.push?'disabled':''}>Şimdi eşle</button><button class="link" data-a="goff">Bağlantıyı kaldır</button></div></div>`}
function openG(id){const e=G.ev.find(x=>x.id===id);if(!e)return;const d=$('#dlg');
  d.innerHTML=`<h2>${esc(e.t)}</h2><p>${long(e.date)}${e.all?', bütün gün':`, ${e.s}–${e.e}`}</p><p class="mut">${esc(gname(e.cal))}${e.loc?' · '+esc(e.loc):''}</p><p class="mut" style="margin:10px 0 16px">Bu etkinlik Google Takvim'den geliyor, oradan değiştirilir.</p><div class="btns">${e.link?`<a class="btn" href="${esc(e.link)}" target="_blank" rel="noopener">Google Takvim'de aç</a>`:''}<button type="button" class="link" data-m="x">Kapat</button></div>`;if(!d.open)d.showModal()}
function gStart(){window.claude?.use?.('mcp').then(x=>{G.mcp=x;gload()}).catch(()=>{});
  setInterval(()=>{if(!document.hidden)gload()},20000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)gload()})}
