/* EDIT HERE: services, time and price in rupees */
const MENU=[
 {id:'hair',name:'Hair',img:'hair',items:[['Haircut and blow-dry','45 min',499],['Root touch-up','60 min',899],['Global colour','2 hr',2499],['Hair spa','60 min',999],['Keratin treatment','3 hr',3999]]},
 {id:'makeup',name:'Make-up and bridal',img:'makeup',items:[['Party make-up','60 min',1999],['Engagement make-up','90 min',4999],['Bridal make-up','3 hr',14999],['Saree draping','20 min',499]]},
 {id:'skin',name:'Skin',img:'skin',items:[['Clean-up','40 min',599],['Fruit facial','60 min',899],['Hydrating facial','75 min',1799],['De-tan, face and neck','30 min',499]]},
 {id:'nails',name:'Nails',img:'nails',items:[['Classic manicure','40 min',449],['Classic pedicure','50 min',549],['Gel polish','45 min',799],['Nail extensions','2 hr',1799]]},
 {id:'body',name:'Threading, waxing and spa',img:'spa',items:[['Eyebrow threading','10 min',50],['Full arms wax','30 min',349],['Full legs wax','45 min',499],['Head massage','30 min',399]]}];
/* EDIT HERE: gallery photos. File name in images/, category, caption */
const GALLERY=[['bride','Bridal','Bridal look in rani pink'],['nails2','Nails','Lilac and glitter gel'],['saree','Bridal','Silk saree with soft glam'],['colour','Hair','Lavender colour with waves'],['bride2','Bridal','Smoky eyes in maroon'],['wash','Hair','Hair wash and spa'],['festive','Bridal','Mehndi day look'],['nailart','Nails','Hand-painted nail art'],['skin','Skin','Clay mask facial'],['silk','Bridal','Reception saree look'],['styling','Hair','Round-brush blow-dry'],['makeup','Make-up','Winged liner and pink lip'],['polish','Nails','Classic red polish'],['hair','Hair','Long layers and waves'],['nails','Nails','Manicure in progress']];
/* EDIT HERE: paste REAL Google reviews only, like
   {name:'First name', service:'Hair colour', text:'What they wrote', img:'colour'}
   While this list is empty, the pages show where reviews will go. */
const REVIEWS=[];
/* EDIT HERE: products. Put the salon's confirmed brands inside brands:['...','...'] */
const PRODUCTS=[
 {name:'Hair wash and care',img:'wash',use:'Shampoo, mask and serum chosen for your scalp and hair type.',brands:[]},
 {name:'Hair colour',img:'colour',use:'Root touch-ups, global colour and highlights, mixed for your shade.',brands:[]},
 {name:'Facials and clean-ups',img:'skin',use:'Cleanser, scrub, massage cream and mask, matched to your skin.',brands:[]},
 {name:'Make-up',img:'brushes',use:'Base, eyes and lips for parties, functions and weddings.',brands:[]},
 {name:'Nails',img:'polish',use:'Classic polish, gel colour and extension products.',brands:[]},
 {name:'Waxing and massage',img:'oil',use:'Wax, soothing after-care and massage oil.',brands:[]}];
/* LIVE SITE: put the salon's WhatsApp number here, e.g. '919999999999'. Empty = WhatsApp asks who to send to. */
const WHATSAPP='';

const $=id=>document.getElementById(id),rs=n=>'₹'+n.toLocaleString('en-IN');
const price={};MENU.forEach(c=>c.items.forEach(i=>price[i[0]]=i[2]));
/* Picks travel in the link between pages, so they work anywhere */
const picks=new Set((new URLSearchParams(location.search).get('s')||'').split('|').filter(x=>x in price));
const link=()=>picks.size?'?s='+encodeURIComponent([...picks].join('|')):'';
const total=()=>[...picks].reduce((t,x)=>t+price[x],0);
function sync(){
  document.querySelectorAll('a[data-page]').forEach(a=>a.href=a.dataset.page+link()+(a.dataset.hash||''));
  history.replaceState(null,'',location.pathname+link()+location.hash);
}
const head=document.querySelector('header'),fit=()=>document.documentElement.style.setProperty('--head',head.offsetHeight+'px');fit();addEventListener('resize',fit);document.fonts?.ready.then(fit);
if($('menu')){
  $('cats').innerHTML=MENU.map(c=>`<a href="#${c.id}">${c.name}</a>`).join('');
  $('menu').innerHTML=MENU.map(c=>`<section class="cat" id="${c.id}"><figure><img src="images/${c.img}.jpg" alt=""></figure><div><h2>${c.name}</h2><ul>${c.items.map(i=>`<li><span>${i[0]}<small>${i[1]}</small></span><b>${rs(i[2])}</b><button class="add" data-s="${i[0]}"></button></li>`).join('')}</ul></div></section>`).join('');
  const draw=()=>{
    document.querySelectorAll('.add').forEach(b=>{const on=picks.has(b.dataset.s);b.textContent=on?'Added':'Add';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',(on?'Remove ':'Add ')+b.dataset.s)});
    $('tray').hidden=!picks.size;$('sum').textContent=`${picks.size} selected, ${rs(total())}`;sync()};
  $('menu').onclick=e=>{const b=e.target.closest('.add');if(!b)return;const s=b.dataset.s;picks.has(s)?picks.delete(s):picks.add(s);draw()};
  draw();if(location.hash)document.querySelector(location.hash)?.scrollIntoView();
}
if($('form')){
  const pad=x=>String(x).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`,n=new Date();
  $('svc').innerHTML='<option value="">Add a service</option>'+MENU.map(c=>`<optgroup label="${c.name}">${c.items.map(i=>`<option>${i[0]}</option>`).join('')}</optgroup>`).join('');
  const want=new URLSearchParams(location.search).get('d')||'';
  $('date').min=iso(n);$('date').value=/^\d{4}-\d\d-\d\d$/.test(want)&&want>=iso(n)?want:iso(new Date(n.getFullYear(),n.getMonth(),n.getDate()+1));
  let o='';for(let m=600;m<=1260;m+=30)o+=`<option>${(Math.floor(m/60)+11)%12+1}:${pad(m%60)} ${m<720?'am':'pm'}</option>`;$('time').innerHTML=o;
  let text='';
  const draw=()=>{
    const nm=$('name').value.trim(),d=$('date').value;
    $('picked').innerHTML=[...picks].map(x=>`<button type="button" data-s="${x}" aria-label="Remove ${x}">${x} ×</button>`).join('');
    text=`Hi Beauty Garage,${nm?` this is ${nm}.`:''} I'd like to book:\n\n`+(picks.size?[...picks].map(x=>`• ${x} ${rs(price[x])}`).join('\n'):'• (choose a service)')+`\n\n${d?new Date(d+'T00:00').toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'}):'(choose a date)'}, ${$('time').value}`+(picks.size?`\nEstimated total: ${rs(total())}`:'')+`\n\nIs this slot free?`;
    $('bubble').textContent=text;$('msg').textContent='';sync()};
  const ok=()=>{const m=!picks.size?'Please add a service first.':!$('date').value||$('date').value<iso(new Date())?'Please choose a date from today onwards.':'';$('msg').textContent=m;return!m};
  $('svc').onchange=e=>{if(e.target.value)picks.add(e.target.value);e.target.value='';draw()};
  $('picked').onclick=e=>{const b=e.target.closest('button');if(b){picks.delete(b.dataset.s);draw()}};
  $('form').oninput=e=>{if(e.target.id!=='svc')draw()};$('form').onsubmit=e=>e.preventDefault();
  $('send').onclick=()=>{if(ok())window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,'_blank','noopener')};
  $('copy').onclick=async()=>{if(!ok())return;try{await navigator.clipboard.writeText(text);$('msg').textContent='Copied.'}catch{$('msg').textContent='Please select the message and copy it.'}};
  draw();
}
const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SLOTS=[['bride','Bridal make-up'],['colour','Hair colour'],['nails2','Nails'],['skin','Facial'],['festive','Party make-up'],['hair','Haircut']];
if($('homerevs'))$('homerevs').innerHTML=(REVIEWS.length?REVIEWS.slice(0,3).map(r=>[r.img||'bride',r.name,r.text]):SLOTS.slice(0,3).map(s=>[s[0],s[1]+' client','A real Google review goes here.'])).map(r=>`<li><img src="images/${r[0]}.jpg" alt=""><div><h3>${esc(r[1])}</h3><p>${esc(r[2])}</p></div></li>`).join('');
if($('revs')){
  $('revnote').textContent=REVIEWS.length?'Reviews copied from Google Maps.':"Demo: each card is ready for one of the salon's real Google reviews.";
  $('revs').innerHTML=(REVIEWS.length?REVIEWS.map(r=>[r.img||'bride',r.text,r.name,r.service]):SLOTS.map(s=>[s[0],'A real Google review goes here.','Client name',s[1]])).map(r=>`<article><img src="images/${r[0]}.jpg" alt=""><p>${esc(r[1])}</p><footer><b>${esc(r[2])}</b><span>${esc(r[3]||'')}</span></footer></article>`).join('');
}
if($('prods'))$('prods').innerHTML=PRODUCTS.map(p=>`<article><figure><img src="images/${p.img}.jpg" alt=""></figure><h2>${p.name}</h2><p>${p.use}</p><p class="brand"><b>Brands</b> ${p.brands.length?p.brands.map(esc).join(', '):'To be confirmed by the salon'}</p></article>`).join('');
{ // mobile menu
  const h=document.querySelector('body>header'),n=$('mainnav'),b=h.querySelector('.burger');
  const set=o=>{
    if(o)n.style.paddingTop=h.getBoundingClientRect().bottom+12+'px';else n.style.paddingTop='';
    h.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu');
    document.querySelectorAll('body>main,body>footer').forEach(x=>x.inert=o);
  };
  b.onclick=()=>set(!h.classList.contains('open'));
  h.addEventListener('click',e=>{if(e.target===h||e.target.closest('nav a'))set(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&h.classList.contains('open')){set(false);b.focus()}});
  matchMedia('(min-width:1181px)').addEventListener('change',e=>{if(e.matches)set(false)});
}
if($('quick')){
  const p=x=>String(x).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`,n=new Date();
  $('qs').innerHTML=MENU.map(c=>`<optgroup label="${c.name}">${c.items.map(i=>`<option>${i[0]}</option>`).join('')}</optgroup>`).join('');
  $('qd').min=iso(n);$('qd').value=iso(new Date(n.getFullYear(),n.getMonth(),n.getDate()+1));$('qd').required=true;
  $('quick').onsubmit=e=>{e.preventDefault();picks.add($('qs').value);location.href='book.html'+link()+'&d='+$('qd').value};
}
if($('grid')){
  const cats=['All',...new Set(GALLERY.map(x=>x[1]))];let cat='All',shown=GALLERY,at=0;
  $('filters').innerHTML=cats.map(c=>`<button data-c="${c}">${c}</button>`).join('');
  const draw=()=>{shown=GALLERY.filter(x=>cat==='All'||x[1]===cat);
    [...$('filters').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===cat));
    $('grid').innerHTML=shown.map((x,i)=>`<button data-i="${i}"><img src="images/${x[0]}.jpg" alt=""><span>${x[2]}</span></button>`).join('')};
  const show=i=>{at=(i+shown.length)%shown.length;$('big').src=`images/${shown[at][0]}.jpg`;$('big').alt=$('cap').textContent=shown[at][2]};
  $('filters').onclick=e=>{const b=e.target.closest('button');if(b){cat=b.dataset.c;draw()}};
  $('grid').onclick=e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i);$('box').showModal()}};
  $('prev').onclick=()=>show(at-1);$('next').onclick=()=>show(at+1);$('close').onclick=()=>$('box').close();
  $('box').onclick=e=>{if(e.target===$('box'))$('box').close()};
  $('box').onkeydown=e=>{if(e.key==='ArrowLeft')show(at-1);if(e.key==='ArrowRight')show(at+1)};
  draw();
}
sync();
