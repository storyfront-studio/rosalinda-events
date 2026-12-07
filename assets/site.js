(()=>{
const $=(s,el=document)=>el.querySelector(s),$$=(s,el=document)=>[...el.querySelectorAll(s)];
const WA='254703959829',wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;

const burger=$('.burger'),nav=$('.nav');
burger&&burger.addEventListener('click',()=>burger.setAttribute('aria-expanded',nav.classList.toggle('open')));
$$('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa||"Hello Rosalinda Events, I'd like a quote for my event."));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(el=>io.observe(el));

/* reels: only one plays at a time; tap a playing film for full screen */
const vids=$$('.reel video');
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
const full=v=>{if(v.requestFullscreen)v.requestFullscreen().catch(()=>{});else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();v.play()};
const vio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting&&!fsEl())e.target.pause()}),{threshold:.25});
$$('.reel').forEach(r=>{const v=$('video',r);vio.observe(v);
 $('.cover',r).addEventListener('click',()=>{r.classList.add('on');v.play()});
 $('.pp',r).addEventListener('click',()=>v.paused?v.play():v.pause());
 $('.fs',r).addEventListener('click',()=>full(v));
 v.addEventListener('click',()=>{if(!fsEl())full(v)});
 v.addEventListener('play',()=>{r.classList.remove('paused');vids.forEach(o=>{if(o!==v)o.pause()})});
 v.addEventListener('pause',()=>r.classList.add('paused'));
 v.addEventListener('ended',()=>{r.classList.remove('on');if(fsEl())(document.exitFullscreen||document.webkitExitFullscreen).call(document);v.load()});
 document.addEventListener('fullscreenchange',()=>v.controls=fsEl()===v)});

/* gallery filter + viewer */
const mas=$('.mas');
if(mas){
 $$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{$$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('button',mas).forEach(p=>p.hidden=b.dataset.filter!=='all'&&!p.dataset.cat.includes(b.dataset.filter))}));
 const lb=$('.lbx'),img=$('img',lb);let list=[],cur=0,last;
 const show=i=>{cur=(i+list.length)%list.length;const p=list[cur];img.src=p.dataset.full;img.alt=$('img',p).alt;$('.cap',lb).textContent=$('small',p).textContent;$('.n',lb).textContent=`${cur+1} of ${list.length}`};
 const close=()=>{lb.hidden=true;document.body.style.overflow='';last&&last.focus()};
 mas.addEventListener('click',e=>{const p=e.target.closest('button');if(!p)return;last=p;list=$$('button',mas).filter(x=>!x.hidden);show(list.indexOf(p));lb.hidden=false;document.body.style.overflow='hidden';$('.x',lb).focus()});
 $('.x',lb).onclick=close;$('.prev',lb).onclick=()=>show(cur-1);$('.next',lb).onclick=()=>show(cur+1);
 lb.addEventListener('click',e=>{if(e.target===lb)close()});
 addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
}

/* before and after: sweeps once by itself, then it's theirs to drag */
const ba=$('.ba');
if(ba&&typeof RS!=='undefined'){
 const t={c:'#B5105E',f1:'#FF3D7F',f2:'#ffd1e0',g:'#FFC53D',l:'#FFE1EC'},narrow=innerWidth<700,box=narrow?'300 20 600 680':'0 0 1200 700';
 $('.before',ba).innerHTML=RS.scene({t,bare:true,day:true,box,label:'An empty lawn'});
 $('.after',ba).innerHTML=RS.scene({t,tent:'aframe',style:'luxury',ex:new Set(['neon','balloon','lounge','dance','flower']),names:'Mr & Mrs',guests:240,box,label:'The same lawn set up for a wedding evening'});
 const i=$('input',ba),set=v=>{ba.style.setProperty('--cut',v+'%');i.value=v};
 let touched=false;i.addEventListener('input',()=>{touched=true;set(i.value)});
 set(still?45:92);
 if(!still){const o=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;o.disconnect();const t0=performance.now();
  const step=now=>{if(touched)return;const p=Math.min(1,(now-t0)/2600),k=1-Math.pow(1-p,3);set(92-k*(narrow?72:57));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)},{threshold:.5});o.observe(ba)}
}

/* home guest slider */
const hg=$('#homeg');
if(hg){const up=()=>{$('#homeout').textContent=hg.value;hg.style.setProperty('--f',((hg.value-30)/570*100)+'%');$('#homego').href='plan.html?g='+hg.value;$('#homefood').textContent='KSh '+(hg.value*1950).toLocaleString('en-US')};hg.addEventListener('input',up);up()}

/* hire list builder */
const items=$$('.item[data-price]');
if(items.length){
 const money=n=>'KSh '+n.toLocaleString('en-US');
 const upd=()=>{let tot=0;const lines=[],lis=[];
  items.forEach(it=>{const q=Math.max(0,Math.min(2000,parseInt($('input',it).value,10)||0)),n=it.dataset.name,p=+it.dataset.price;it.classList.toggle('on',q>0);
   if(q){tot+=q*p;lines.push(`• ${q} × ${n} (from ${money(q*p)})`);lis.push(`<li><span>${q} × ${n}</span><span>${money(q*p)}</span></li>`)}});
  $('#hlist').innerHTML=lis.join('')||'<li><span>Add items with the + buttons.</span></li>';
  $('#htotal').textContent=money(tot);
  $('#hsend').href=wa(lines.length?`Hello Rosalinda Events, I'd like to hire:\n\n${lines.join('\n')}\n\n*Starting total on your website:* ${money(tot)}\n\n*Event date:* \n*Venue:* `:'Hello Rosalinda Events, please send me your full hire price list.')};
 items.forEach(it=>{const i=$('input',it),step=+it.dataset.step||1;
  $('.minus',it).onclick=()=>{i.value=Math.max(0,(+i.value||0)-step);upd()};
  $('.plus',it).onclick=()=>{i.value=(+i.value||0)+step;upd()};
  i.addEventListener('input',upd)});
 upd();
}
})();
