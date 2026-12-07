/* Planner: prices and rules are the ones on Rosalinda's own price page (Nov 2026). */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const WA='254703959829',DEPOSIT=0.2;
const fmtN=n=>Math.round(n).toLocaleString('en-US'),ksh=n=>'KSh '+fmtN(n);
const esc=t=>String(t).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]);
const r500=n=>Math.round(n/500)*500,r1k=n=>Math.round(n/1000)*1000;
const TENTS={
 peak:{name:'High Peak',d:'High peak tents of 100 seats, plus a buffet tent',f:g=>{const v=Math.ceil(g/100)*4000+3000;return[v,v*1.5]},note:g=>`${Math.ceil(g/100)} × 100-seat tents plus a buffet tent`},
 bline:{name:'B-Line',d:'B-line tents of 100 seats, plus a buffet tent',f:g=>{const v=Math.ceil(g/100)*30000+25000;return[v,v*1.25]},note:g=>`${Math.ceil(g/100)} × 10 × 10 m tents plus a buffet tent`},
 aframe:{name:'A-Frame',d:'One A-frame tent sized to your guests',f:g=>[Math.max(105000,g*1000),Math.max(126000,g*1200)],note:()=>'Sized to your guests, about KSh 1,000 to 1,200 a guest'},
 none:{name:'No tent',d:'Your venue has a hall or its own cover',f:()=>[0,0],note:()=>''}};
const STYLES={
 classic:{name:'Classic',d:'Banquet chairs with covers, dressed tables, a centrepiece on every table, backdrop, entrance arch, cake table and fairy lights.',chairs:'banquet chairs with covers',table:[1800,2400],centre:[800,1500],items:[['Backdrop and entrance arch',25000,45000],['Cake and gift table',8000,14000],['Fairy lights',5000,15000,2]]},
 signature:{name:'Signature',d:'Gold Chiavari chairs, floral centrepieces, ceiling and wall draping, a floral backdrop, lighting, entrance arch, welcome sign and cake table.',chairs:'gold Chiavari chairs',table:[4700,5500],centre:[1500,2500],items:[['Ceiling and wall draping',80000,110000,1],['Floral backdrop',65000,95000,2],['Lighting',45000,95000,2],['Entrance arch and welcome sign',10000,28000],['Cake and gift table',8000,14000]]},
 luxury:{name:'Luxury',d:'Everything in Signature, plus a stage and backdrop, premium florals, chandeliers, photo signage and bridal chairs.',chairs:'gold Chiavari chairs',table:[4700,6500],centre:[2500,3500],items:[['Ceiling and wall draping',80000,110000,1],['Stage and backdrop',95000,130000,2],['Florals',85000,120000,1],['Lighting',45000,95000,2],['Chandeliers',30000,75000],['Welcome and photo signage',55000,70000],['Entrance arch',10000,28000],['Cake and gift table',8000,14000],['Bridal chairs',6000,8000]]}};
const CATER=[['none','No catering',0],['pilau','Pilau, soda or water',550],['biriani','Biriani, soda or water',650],['buffet','Buffet',1950],['premium','Premium buffet',2500]];
const CREW=[[50,6000,30000],[100,40000,65000],[150,100000,120000],[300,115000,130000],[600,160000,190000]];
const EXTRAS=[
 ['ceremony','Ceremony décor','Church or garden',()=>[70000,80000]],
 ['stage','Stage and backdrop','For the couple or speakers',()=>[95000,130000],['luxury']],
 ['dance','Dance floor and runway','Monogram on request',()=>[60000,80000]],
 ['sound','Sound system','PA with wireless mics',g=>g<=100?[25000,30000]:[50000,90000]],
 ['lights','Lighting','Uplights and pin spots',()=>[45000,95000],['signature','luxury']],
 ['chand','Chandeliers','A set of six',()=>[30000,75000],['luxury']],
 ['neon','Neon sign with names','Custom wording',()=>[40000,50000]],
 ['signage','Welcome and photo signage','Entrance and photo boards',()=>[55000,70000],['luxury']],
 ['balloon','Balloon garland','In your colours',()=>[35000,45000]],
 ['flower','Flower wall','Photo spot',()=>[15000,20000]],
 ['lounge','Lounge sets','Two sofa sets',()=>[20000,24000]],
 ['thrones','Bridal or VIP chairs','A pair of thrones',()=>[6000,8000],['luxury']],
 ['trad','Traditional décor','Kiondo, gourds, cowhide, sashes',g=>[15000+50*g,25000+80*g]],
 ['gen','Generator','Fuel charged separately',g=>g<=300?[5000,8000]:[15000,20000]],
 ['cake','Celebration cake','Priced on your design',()=>null],
 ['kids',"Kids' corner",'Soft play and games',()=>null]
].map(([id,name,d,f,inc])=>({id,name,d,f,inc:inc||[]}));
const EX=Object.fromEntries(EXTRAS.map(e=>[e.id,e]));
/* c: [cloth, flower 1, flower 2, metal, linen] */
const PAL=[['burgundy','Burgundy and gold','#8d1642','#e0436f','#f2c5d0','#d9a93f','#f9e6dc'],['blush','Blush and gold','#e78ca4','#f6b6c6','#fff0f3','#d4a84b','#fff6f1'],['emerald','Emerald and gold','#0e6b4d','#25a874','#f7e6b0','#d4a84b','#eef6ee'],['royal','Royal blue and silver','#1d3a9f','#4a72e6','#e8eeff','#c8ced8','#eef1f8'],['lilac','Lilac and silver','#8e68c6','#c3a6e8','#f5eeff','#c8ced8','#f5f0fb'],['coral','Coral and turquoise','#ee6a59','#17a49c','#ffd27a','#d4a84b','#fff5ea'],['kitenge','Kitenge brights','#e3641c','#2e8b3e','#f2b705','#8b5a2b','#f7ead2'],['black','Black and gold','#211d1c','#c9a24a','#ffffff','#d4a84b','#f4eee2']].map(([id,name,c,f1,f2,g,l])=>({id,name,t:{c,f1,f2,g,l}}));
const EVENTS=[['wedding','Wedding','Mr & Mrs'],['ruracio','Ruracio or traditional','Karibu'],['corporate','Corporate party','Cheers'],['baby','Baby shower','Oh baby'],['birthday','Birthday','Happy birthday'],['other','Other celebration','Celebrate']];
const LOCS=[['nairobi','Nairobi'],['mombasa','Mombasa'],['other','Elsewhere in Kenya']];
const SUG={wedding:['ceremony','dance','chand','thrones','neon'],ruracio:['trad','sound','lounge'],corporate:['stage','sound','lights'],baby:['balloon','flower','cake'],birthday:['balloon','neon','cake'],other:['balloon','sound','lounge']};

const S={g:150,tent:'aframe',style:'signature',cat:'buffet',ev:'wedding',loc:'nairobi',pal:'burgundy',ex:[],names:'',name:'',date:'',venue:'',own:'',notes:''};
try{const d=JSON.parse(localStorage.getItem('rosa-plan'));if(d)for(const k in S)if(typeof d[k]===typeof S[k])S[k]=d[k]}catch(e){}
const q=new URLSearchParams(location.search);
if(q.get('g'))S.g=+q.get('g');
if(EVENTS.some(e=>e[0]===q.get('ev')))S.ev=q.get('ev');
S.g=Math.min(600,Math.max(30,Math.round((+S.g||150)/10)*10));
if(!TENTS[S.tent])S.tent='aframe';if(!STYLES[S.style])S.style='signature';
S.ex=Array.isArray(S.ex)?S.ex.filter(k=>EX[k]):[];
if(!PAL.some(p=>p.id===S.pal))S.pal='burgundy';

const isInc=(id,style)=>EX[id].inc.includes(style);
const interp=(P,g,i)=>{if(g<=P[0][0])return P[0][i];let k=1;while(k<P.length-1&&g>P[k][0])k++;const a=P[k-1],b=P[k];return a[i]+(g-a[0])*(b[i]-a[i])/(b[0]-a[0])};
function calc(o={}){
 const s={...S,...o},g=s.g,t=TENTS[s.tent],st=STYLES[s.style],tables=Math.ceil(g/8),sc=Math.min(2.5,Math.max(.5,g/200)),sc2=Math.min(1.3,Math.max(.5,g/150)),rows=[],req=[];
 const add=(label,lo,hi,note)=>rows.push({label,lo:r500(lo),hi:r500(hi),note});
 if(s.tent!=='none'){const v=t.f(g);add(`${t.name} tent`,v[0],v[1],t.note(g))}
 add('Tables and chairs',tables*st.table[0],tables*st.table[1],`${tables} tables of 8 with ${st.chairs}`);
 add('Centrepieces',tables*st.centre[0],tables*st.centre[1],`One on each of the ${tables} tables`);
 let dl=0,dh=0;for(const[,lo,hi,k]of st.items){const m=k===1?sc:k===2?sc2:1;dl+=lo*m;dh+=hi*m}
 add(`${st.name} décor and styling`,dl,dh,st.items.map(i=>i[0]).join(', '));
 let xl=0,xh=0;const xn=[];for(const e of EXTRAS){if(!s.ex.includes(e.id)||isInc(e.id,s.style))continue;const v=e.f(g);if(!v){req.push(e.name);continue}xl+=v[0];xh+=v[1];xn.push(e.name)}
 if(xn.length)add('Extras',xl,xh,xn.join(', '));
 const cr=CATER.find(c=>c[0]===s.cat)||CATER[3];if(cr[2])add(cr[1],g*cr[2],g*cr[2],`${g} guests × KSh ${fmtN(cr[2])}`);
 add('Transport, setup crew and takedown',interp(CREW,g,1),interp(CREW,g,2),s.loc==='other'?'Plus travel and crew accommodation':'Local crew, no out-of-town charges');
 const lo=r1k(rows.reduce((a,x)=>a+x.lo,0)),hi=r1k(rows.reduce((a,x)=>a+x.hi,0));
 return{rows,req,lo,hi,dlo:Math.round(lo*DEPOSIT/100)*100,dhi:Math.round(hi*DEPOSIT/100)*100}}
const range=(lo,hi)=>lo===hi?ksh(lo):`${ksh(lo)} – ${fmtN(hi)}`;
const ev=()=>EVENTS.find(e=>e[0]===S.ev)||EVENTS[0];
const loc=()=>(LOCS.find(l=>l[0]===S.loc)||LOCS[0])[1];
const pal=()=>PAL.find(p=>p.id===S.pal);
const cat=()=>(CATER.find(c=>c[0]===S.cat)||CATER[3])[1];
const signText=()=>S.names.trim()||ev()[2];
const dateObj=()=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(S.date);return m?new Date(+m[1],+m[2]-1,+m[3]):null};
const niceDate=()=>{const d=dateObj();return d?d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'}):''};
const daysLeft=()=>{const d=dateObj();if(!d)return null;const n=new Date();n.setHours(0,0,0,0);return Math.round((d-n)/864e5)};
const extrasList=()=>S.ex.filter(k=>!isInc(k,S.style)).map(k=>EX[k].name);
function countText(r){const n=daysLeft();if(n===null||n<0)return'';
 const lead=n===0?'<b>Today</b>':`<b>${n}</b>${n===1?'day':'days'} to go.`;
 return`${lead} Your 20% deposit, about ${range(r.dlo,r.dhi)}, holds the date.${n<=21?' That is close, so send your plan today.':''}`}
function message(r){const L=['Hello Rosalinda Events, I planned my event on your website.',''];
 L.push(`*Name:* ${S.name}`,`*Event:* ${ev()[1]}`,`*Date:* ${niceDate()}`,`*Guests:* ${S.g}`,`*Venue:* ${S.venue?`${S.venue} (${loc()})`:loc()}`,'',
  `*Tent:* ${TENTS[S.tent].name}`,`*Style:* ${STYLES[S.style].name}`,`*Catering:* ${cat()}`,`*Colours:* ${pal().name}${S.own?` (${S.own})`:''}`,`*Names on the sign:* ${signText()}`);
 const xs=extrasList();if(xs.length)L.push(`*Extras:* ${xs.join(', ')}`);
 L.push('','*Estimate, itemised*');r.rows.forEach(x=>L.push(`• ${x.label}: ${range(x.lo,x.hi)}`));if(r.req.length)L.push(`• ${r.req.join(', ')}: on request`);
 L.push('',`*Total estimate:* ${range(r.lo,r.hi)}`,`*20% deposit:* ${range(r.dlo,r.dhi)}`);
 if(S.notes)L.push('',`*Notes:* ${S.notes}`);
 L.push('','Please send me a quotation.');return L.join('\n')}

const tentIcon=t=>{const a='fill="#fff" stroke="#B5105E" stroke-width="2" stroke-linejoin="round"',w='stroke="#B5105E" stroke-width="2" fill="none"';
 const p={peak:`<path d="M2 36C8 33 12 22 13 8C14 22 18 33 24 36ZM22 36C28 33 31 22 32 8C33 22 36 33 42 36ZM40 36C46 33 50 22 51 8C52 22 56 33 62 36Z" ${a}/>`,bline:`<path d="M2 30L32 12L62 30Z" ${a}/><path d="M6 30V41M58 30V41" ${w}/>`,aframe:`<path d="M2 34L32 4L62 34Z" ${a}/><path d="M8 34V42M56 34V42M32 9V34" ${w}/>`,none:`<path d="M6 42V14L32 4L58 14V42Z" ${a}/><path d="M26 42V30a6 6 0 0 1 12 0V42" ${w}/>`}[t];
 return`<svg viewBox="0 0 64 44" aria-hidden="true">${p}</svg>`};

$('#tents').innerHTML=Object.entries(TENTS).map(([k,t])=>`<button type="button" class="tent" data-t="${k}">${tentIcon(k)}<b>${t.name}</b><small>${t.d}</small><span class="pr"></span><small data-pg></small></button>`).join('');
$('#styles').innerHTML=Object.entries(STYLES).map(([k,s])=>`<button type="button" data-s="${k}">${s.name}</button>`).join('');
$('#cats').innerHTML=CATER.map(([k,n,p])=>`<button type="button" class="chip" data-c="${k}">${n}${p?` <small>KSh ${fmtN(p)}</small>`:''}</button>`).join('');
$('#evs').innerHTML=EVENTS.map(([k,n])=>`<button type="button" class="chip" data-ev="${k}">${n}</button>`).join('');
$('#locs').innerHTML=LOCS.map(([k,n])=>`<button type="button" class="chip" data-loc="${k}">${n}</button>`).join('');
$('#sw').innerHTML=PAL.map(p=>`<button type="button" class="swb" data-pal="${p.id}"><i style="background:conic-gradient(${p.t.c} 0 50%,${p.t.f1} 0 75%,${p.t.g} 0)"></i>${p.name}</button>`).join('');
$('#ex').innerHTML=EXTRAS.map(e=>`<button type="button" class="exb" data-x="${e.id}"><b>${esc(e.name)}</b><small></small></button>`).join('');

const sceneNow=()=>RS.scene({t:pal().t,tent:S.tent,style:S.style,ex:new Set(S.ex),names:signText(),guests:S.g,box:'180 60 840 640',label:`Your ${TENTS[S.tent].name} ${STYLES[S.style].name} setup in ${pal().name}`});
let raf=0;const draw=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;$$('[data-live]').forEach(el=>el.innerHTML=sceneNow())})};
const save=()=>{try{localStorage.setItem('rosa-plan',JSON.stringify(S))}catch(e){}};
const rowsHtml=r=>r.rows.map(x=>`<li><span>${esc(x.label)}${x.note?`<small>${esc(x.note)}</small>`:''}</span><span>${range(x.lo,x.hi)}</span></li>`).join('')+(r.req.length?`<li><span>${esc(r.req.join(', '))}</span><span>On request</span></li>`:'');
function refreshDate(r){const t=countText(r),c=$('#count');c.hidden=!t;c.innerHTML=t}
function update(){
 const g=S.g,r=calc(),sug=SUG[S.ev]||[],press=(sel,fn)=>$$(sel).forEach(b=>b.setAttribute('aria-pressed',fn(b.dataset)));
 $('#gout').textContent=g;const gi=$('#g');gi.value=g;gi.style.setProperty('--f',((g-30)/570*100).toFixed(1)+'%');
 press('[data-q]',d=>+d.q===g);
 $$('[data-t]').forEach(b=>{const k=b.dataset.t,x=calc({tent:k});b.setAttribute('aria-pressed',k===S.tent);b.querySelector('.pr').textContent=range(x.lo,x.hi);b.querySelector('[data-pg]').textContent=`about ${ksh(Math.round(x.lo/g/10)*10)} a guest and up`});
 press('[data-s]',d=>d.s===S.style);$('#sdesc').textContent=STYLES[S.style].d;
 press('[data-c]',d=>d.c===S.cat);press('[data-ev]',d=>d.ev===S.ev);press('[data-loc]',d=>d.loc===S.loc);press('[data-pal]',d=>d.pal===S.pal);
 $$('.exb').forEach(b=>{const e=EX[b.dataset.x],inc=isInc(e.id,S.style),v=e.f(g);b.setAttribute('aria-pressed',inc||S.ex.includes(e.id));b.disabled=inc;b.querySelector('small').innerHTML=esc(e.d)+' · '+(inc?`included in ${STYLES[S.style].name}`:v?'from '+ksh(v[0]):'on request')+(sug.includes(e.id)&&!inc?'<span class="sg"> · popular here</span>':'')});
 $('#ebig').textContent=range(r.lo,r.hi);
 $('#epg').textContent=`About ${ksh(Math.round(r.lo/g/10)*10)} to ${ksh(Math.round(r.hi/g/10)*10)} a guest`;
 $('#erows').innerHTML=rowsHtml(r);$('#edep').textContent=range(r.dlo,r.dhi);
 $('#bt').textContent=range(r.lo,r.hi);$('#bs').textContent=`${g} guests · ${TENTS[S.tent].name} · ${STYLES[S.style].name} · deposit ${ksh(r.dlo)}`;
 $('#names').placeholder=`For example Amina & Brian (shows "${ev()[2]}" if empty)`;
 refreshDate(r);draw();save()}

const modal=$('#preview');
function openPreview(){
 let first=null;
 for(const k of['name','date']){const el=$('#'+k),bad=!S[k].trim()||(k==='date'&&!(daysLeft()>=0));el.closest('.f').classList.toggle('bad',bad);if(bad&&!first)first=el}
 if(first){first.scrollIntoView({behavior:'smooth',block:'center'});first.focus({preventScroll:true});$('#need').hidden=false;return}
 $('#need').hidden=true;
 const r=calc(),xs=extrasList();
 $('#pscene').innerHTML=sceneNow();
 $('#ptitle').innerHTML=`${esc(S.name.trim())}, here is your <em>${esc(ev()[1].toLowerCase())}.</em>`;
 $('#pcount').innerHTML=countText(r);
 $('#pdl').innerHTML=[['Date',niceDate()],['Guests',S.g],['Venue',S.venue?`${S.venue}, ${loc()}`:loc()],['Tent',TENTS[S.tent].name],['Style',STYLES[S.style].name],['Catering',cat()],['Colours',pal().name+(S.own?` (${S.own})`:'')],['On the sign',signText()],['Extras',xs.join(', ')||'None added'],...(S.notes?[['Notes',S.notes]]:[])].map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('');
 $('#pbig').textContent=range(r.lo,r.hi);$('#prows').innerHTML=rowsHtml(r);$('#pdep2').textContent=range(r.dlo,r.dhi);
 $('#psend').href=`https://wa.me/${WA}?text=${encodeURIComponent(message(r))}`;
 modal.hidden=false;document.body.style.overflow='hidden';modal.scrollTop=0;$('#pclose').focus()}
const closePreview=()=>{modal.hidden=true;document.body.style.overflow=''};

document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.t)S.tent=d.t;else if(d.s)S.style=d.s;else if(d.c)S.cat=d.c;else if(d.q)S.g=+d.q;else if(d.ev)S.ev=d.ev;else if(d.loc)S.loc=d.loc;else if(d.pal)S.pal=d.pal;
 else if(d.x){if(isInc(d.x,S.style))return;S.ex=S.ex.includes(d.x)?S.ex.filter(k=>k!==d.x):[...S.ex,d.x]}
 else return;
 update()});
$('#g').addEventListener('input',e=>{S.g=+e.target.value;update()});
for(const k of['names','name','date','venue','own','notes']){const el=$('#'+k);el.value=S[k];el.addEventListener('input',()=>{S[k]=el.value.slice(0,k==='names'?22:300);el.closest('.f').classList.remove('bad');if(k==='names')draw();refreshDate(calc());save()})}
const td=new Date(),pad=n=>String(n).padStart(2,'0');$('#date').min=`${td.getFullYear()}-${pad(td.getMonth()+1)}-${pad(td.getDate())}`;
$$('[data-ready]').forEach(b=>b.addEventListener('click',openPreview));
$('#pclose').addEventListener('click',closePreview);$('#pedit').addEventListener('click',closePreview);
modal.addEventListener('click',e=>{if(e.target===modal)closePreview()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)closePreview()});
$('#pcopy').addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(message(calc()));b.textContent='Copied'}catch(err){b.textContent='Copy not available'}setTimeout(()=>b.textContent='Copy my plan',1800)});
update();
})();
