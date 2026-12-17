'use strict';
const $ = q => document.querySelector(q);
const page = document.body.dataset.page;
const base = page === 'home' ? '' : '../';
const main = $('main');
const url = key => base + (key === 'home' ? '' : key + '/') + 'index.html';
const esc = v => String(v ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const image = (p, lazy=false) => '<img '+(lazy?'loading="lazy" ':'')+'src="'+esc(base+(lazy && p.thumb || p.src))+'" alt="'+esc(p.alt)+'">';
const add = html => main.insertAdjacentHTML('beforeend',html);
const num = n => String(n).padStart(2,'0');
const pick = list => list.find(p=>p.featured) || list[0];
const label = {film:'A slower way of seeing.', digital:'Moments in focus.'};

// 样片仅演示排版与交互，分类不代表样片实际拍摄设备。真实照片和演示图永不混排。
const demo = photos.length === 0;
const samples = [4,11,2,1,7,6,3,8,12,9,10,5].map((n,i)=>({
  src:'placeholders/demo-'+n+'.jpg',alt:'Unsplash sample '+n,
  category:[4,11,7,3,8,10].includes(n)?'film':'digital',
  collection:[11,2,6].includes(n)?'streets':'horizons', featured:[4,2,7,11,6,9].includes(n)
}));
const items = demo ? samples : photos.filter(p=>p.src && Object.hasOwn(label,p.category));
const groups = (demo ? [
  {id:'horizons',title:'Open horizons',location:'Various locations',date:'Undated',description:'A sample sequence of landscapes, from the mountains to the coast.'},
  {id:'streets',title:'After hours',location:'Various locations',date:'Undated',description:'A sample study of fading daylight and illuminated streets.'}
] : stories).map(s=>({...s,list:items.filter(p=>p.collection===s.id)})).filter(s=>s.list.length);

$('.wordmark').insertAdjacentHTML('beforebegin','<a class="personal" href="'+base+'../index.html">← Personal home · 个人主页</a>');
$('#menu').innerHTML=['home','film','digital','stories','archive'].map(k=>
  '<a href="'+url(k)+'" '+(page===k?'aria-current="page"':'')+'>'+k+'</a>').join('');
function menu(open){
  $('#toggle').setAttribute('aria-expanded',open);
  $('#toggle').textContent=open?'Close':'Menu';
  $('#menu').classList.toggle('open',open);
}
$('#toggle').onclick=()=>menu(!$('#menu').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
if(demo)add('<aside>Layout preview · Unsplash samples only · <a href="'+base+'placeholders/sources.txt">Sources</a></aside>');

// 每个可打开的区域都有自己的浏览顺序。筛选后重新绑定，避免翻到其他分类。
const viewer = $('dialog');
let sequence=[], position=0, originY=0, opener;
const frame=$('#frame');
function metadata(open){
  $('#info').setAttribute('aria-expanded',open);
  $('#details').hidden=!open;
}
function display(index){
  position=(index+sequence.length)%sequence.length;
  const p=sequence[position];
  metadata(false);
  frame.alt=p.alt||'Photograph '+(position+1);
  frame.onload=()=>{
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      frame.animate([{opacity:.2},{opacity:1}],{duration:340,easing:'ease-out'});
  };
  frame.src=base+p.src;
  $('.counter').textContent=(demo?'Unsplash sample · ':'')+num(position+1)+' / '+num(sequence.length);
  $('#prev').hidden=$('#next').hidden=sequence.length===1;
  $('#details').textContent=demo?'Unsplash · layout sample':[p.title,p.location,p.date,p.category.toUpperCase(),p.camera,p.filmStock,p.iso?'ISO '+p.iso:''].filter(Boolean).join('  ·  ');
}
function launch(button,list,i){
  menu(false);
  sequence=list; opener=button; originY=scrollY;
  display(i);viewer.showModal();
}
$('#exit').onclick=()=>viewer.close();
$('#prev').onclick=()=>display(position-1);
$('#next').onclick=()=>display(position+1);
$('#info').onclick=()=>metadata($('#details').hidden);
viewer.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();display(position+(e.key==='ArrowRight'?1:-1))}
};
viewer.onclose=()=>{
  opener.focus({preventScroll:true});
  window.scrollTo({top:originY,behavior:'instant'});
  frame.removeAttribute('src');
};
let start;
viewer.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
viewer.addEventListener('touchend',e=>{
  if(!start || sequence.length<2)return;
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.4)display(position+(dx<0?1:-1));
  start=null;
},{passive:true});

function hero(title,subtitle,list){
  const p=pick(list);
  add('<section class="hero">'+(p?'<button class="openHero" aria-label="View cover image">'+image(p)+'</button>':'')+
    '<div><h1>'+esc(title)+'</h1><p>'+esc(subtitle)+'</p></div></section>');
  if(p)$('.openHero').onclick=e=>launch(e.currentTarget,list,list.indexOf(p));
}
function wall(list){
  const grid=$('.wall');
  grid.innerHTML=list.length?list.map((p,i)=>'<button aria-label="View image '+(i+1)+'">'+image(p,true)+'</button>').join(''):'<p class="empty">No photographs yet.</p>';
  grid.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>launch(b,list,i));
}
function storyList(selected){
  if(!selected.length)return;
  add('<section class="stories">'+selected.map(s=>{
    const p=s.list.find(p=>p.src===s.cover)||pick(s.list);
    return '<a href="'+url('stories')+'?id='+encodeURIComponent(s.id)+'">'+image(p,true)+'<small>'+esc([s.location,s.date].filter(Boolean).join(' · '))+'</small><h3>'+esc(s.title)+'</h3><p>'+esc(s.description)+'</p></a>';
  }).join('')+'</section>');
}
function heading(text){add('<h2>'+esc(text)+'</h2>')}
function gallery(list){add('<section class="wall" aria-label="Photo gallery"></section>');wall(list)}
function selected(category){
  const subset=groups.filter(g=>g.list.some(p=>p.category===category));
  if(subset.length){heading('Selected Stories');storyList(subset)}
}
if(page==='home'){
  hero('VISUAL DIARY.','A collection of places, light and moments.',items);
  add('<section class="media">'+Object.keys(label).map(k=>{
    const choices=items.filter(x=>x.category===k);
    const p=demo ? samples[k==='film'?4:2] : (pick(choices.filter(x=>x!==pick(items)))||pick(choices));
    return '<a href="'+url(k)+'">'+(p?image(p):'')+'<h2>'+k.toUpperCase()+'</h2><p>'+label[k]+'</p></a>';
  }).join('')+'</section>');
  const picks=demo ? [3,1,6,5,9,11].map(i=>samples[i]) : items.filter(p=>p.featured && p!==pick(items));
  heading('Selected photographs');
  gallery(picks.length?picks:items);
  add('<a class="more" href="'+url('archive')+'">View archive →</a>');
}else if(page==='film'||page==='digital'){
  const list=items.filter(p=>p.category===page);
  if(demo)list.unshift(...list.splice(list.indexOf(samples[page==='film'?4:5]),1));
  hero(page.toUpperCase()+'.',label[page],list);
  selected(page);
  heading(page==='film'?'Film Archive':'Digital Archive');
  gallery(list);
}else if(page==='archive'){
  add('<div class="bar"><h1>ARCHIVE.</h1><div class="filters">'+['all','film','digital'].map(k=>'<button data-key="'+k+'">'+k+'</button>').join('')+'</div></div>');
  gallery(items);
  const filters=[...document.querySelectorAll('.filters button')];
  filters.forEach(b=>b.onclick=()=>{
    filters.forEach(x=>x.setAttribute('aria-pressed',x===b));
    const key=b.dataset.key;
    wall(items.filter(p=>key==='all'||p.category===key));
  });
  filters[0].setAttribute('aria-pressed','true');
}else{
  const story=groups.find(g=>g.id===new URLSearchParams(location.search).get('id'));
  if(story){
    document.title=story.title+' · Visual Diary';
    const cover=story.list.find(p=>p.src===story.cover)||pick(story.list);
    hero(story.title,[story.location,story.date].filter(Boolean).join(' · '),[cover,...story.list.filter(p=>p!==cover)]);
    add('<p class="note">'+esc(story.description)+'</p>');
    gallery(story.list);
    add('<a class="more" href="'+url('stories')+'">← All stories</a>');
  }else{
    add('<div class="bar"><h1>STORIES.</h1></div>');
    if(groups.length)storyList(groups);
    else add('<p class="empty">No stories yet.</p>');
  }
}
