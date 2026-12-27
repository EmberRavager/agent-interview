const $ = id=>document.getElementById(id);
const {rows,cats,sources,tracks,quick}=bank;
const {references,layers,levels}=bank;
const difficultyNames=['全部难度',...levels];
const levelIds=['','easy','medium','hard'];
let difficulty=Math.max(0,levelIds.indexOf(new URLSearchParams(location.search).get('level')));
const levelButtons=difficultyNames.map((name,i)=>{
 const btn=document.createElement('button');
 btn.dataset.level=i;
 btn.append(name,document.createElement('span'));
 $('levels').append(btn);
 return btn;
});
const orderHint=document.createElement('small');
$('levels').append(orderHint);
function setDifficulty(i){
 difficulty=i;
 const url=new URL(location.href);
 if(i)url.searchParams.set('level',levelIds[i]);else url.searchParams.delete('level');
 try{history.replaceState(null,'',url)}catch{}
}
const badge=r=>'<span class="difficulty d'+r.difficulty+'">'+levels[r.difficulty-1]+'</span>';

const review=$('review');
let examplesOnly=new URLSearchParams(location.search).get('examples')==='1';
const hasExample=r=>r.evidence.some(k=>references[k].scope==='本地运行');
const examples=rows.filter(hasExample);
function reviewMode(on){
 examplesOnly=on;
 const url=new URL(location.href);
 if(on)url.searchParams.set('examples','1');else url.searchParams.delete('examples');
 try{history.replaceState(null,'',url)}catch{}
}
review.onclick=()=>{reviewMode(!examplesOnly);render()};
function citations(r){
 return '<details class="citations"><summary>查看四层依据 · '+r.reviewed+'</summary>'+r.evidence.map(k=>{
  const x=references[k];
  return '<a target="_blank" rel="noopener" href="'+x.url+'"><span>'+layers[x.layer]+'</span><span>'+x.name+(x.scope?'（'+x.scope+'）':'')+' ↗</span></a>'+(x.finding?'<div class="finding">'+x.finding+'</div>':'');
 }).join('')+'<small>各层资料用于核对机制或对照案例。测试选读仅指阅读测试代码，工程建议需按场景验证。</small></details>';
}
const picks=tracks.flatMap(t=>t[2]);
const byId=new Map(rows.map(r=>[r.id,r]));
const track=$('track');
tracks.forEach(([name],i)=>track.add(new Option((i+1)+' · '+name,i)));
const {groups}=bank;
const newest=rows.filter(r=>r.id>500);
const full=rows;
let route='',limit=50,previous='';
const chosen=()=>cat<=-2?groups[-2-cat]:null;
const fits=r=>chosen()?chosen()[1].includes(r.c):cat===-1||cat===r.c;
function setRoute(value){
 reviewMode(false);route=value;track.value='';scope.value='';company.value='';topic.value=-1;
 cat=-1;view=0;post='';query.value='';opened.clear();page(false);render();
}
function routeRows(){
 document.querySelectorAll('[data-route]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.route===route)));
 $('trackbar').hidden=!route||route==='new';
 track.hidden=route!=='pick';
 scope.hidden=route==='pick'||route==='quick';
 if(route==='new')return newest;
 $('hint').textContent=route==='quick'?'覆盖 10 组的关键问题。每题先口述，再展开核对。':'来自 20 篇社区帖子，按考点串联追问。';
 const active=track.value===''?picks:tracks[+track.value][2];
 return route?(route==='quick'?quick:active).map(n=>byId.get(n)):full;
}
track.onchange=()=>{opened.clear();company.value=query.value='';topic.value=cat=-1;render()};

const paths=[
'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
'M6 3h12v18l-6-4-6 4z',
'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v6l3 2',
'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M8 12l3 3 5-6',
'M4 9h16v11H4zM12 9V4h3M9 14v1M15 14v1M2 13v3M22 13v3',
'M4 4c2-1 6-1 8 1 2-2 6-2 8-1v15c-2-1-6-1-8 1-2-2-6-2-8-1zM12 5v15',
'M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
'M8 3v5m8-5v5M5 8h14v3a7 7 0 0 1-14 0zM12 18v4',
'M4 4h16v6H4zM4 14h16v6H4zM7 7h2M7 17h2',
'M4 3v17h17M8 15v-4m5 4V5m5 10V8',
'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
'M12 2l8 4v6q0 6-8 10-8-4-8-10V6zM9 11l2 2 4-4',
'M3 7h18v13H3zM8 7V4h8v3M3 12h18M12 11v3',
'M12 3l10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
'M6 9l6 6 6-6','M6 15l6-6 6 6'];
const icon=n=>'<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>';
$('glass').innerHTML=icon(14);
const views=['全部题目','我的收藏','待复习','已掌握'],key='atlas:cn:1';
let data={},view=0,cat=-1,post='',opened=new Set(),filtered=[],queue=[],at=0;
try{data=JSON.parse(localStorage.getItem(key))||{}}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{$('local').textContent='存储不可用，进度仅本页有效'}}
const label=s=>sources[s].kind==='面经整理'?'面灵面经 · 整理页':s==='00'?'LINUX DO · 帖子':'牛客 · 帖子';
const match=(r,v)=>!v||(v===1?data[r.id]?.star:data[r.id]?.state===v);
const count=v=>rows.filter(r=>match(r,v)).length;
const scope=$('scope'),company=$('company'),topic=$('topic'),query=$('query');
company.add(new Option('全部公司',''));
for(const name of new Set(rows.map(r=>sources[r.s].name)))company.add(new Option(name,name));
topic.add(new Option('全部专题',-1));
groups.forEach(([name,ids],j)=>{
 const menu=document.createElement('optgroup');
 menu.label=name;
 menu.append(new Option(name+' · 全部',-2-j));
 ids.forEach(i=>menu.append(new Option(cats[i],i)));
 topic.append(menu);
});
function sidebar(available){
 const counts=cats.map(()=>0);
 for(const r of available)counts[r.c]++;
 const sum=ids=>ids.reduce((n,i)=>n+counts[i],0);
 for(const opt of topic.options){
  const i=Number(opt.value);
  const n=i===-1?available.length:i>=0?counts[i]:sum(groups[-2-i][1]);
  opt.dataset.name??=opt.text;
  opt.text=opt.dataset.name+' · '+n;
 }
 const total=count(3), pct=Math.floor(total*100/rows.length);
 $('stats').textContent='已掌握 '+total+' / '+rows.length;
 $('pct').textContent=pct+'%';
 document.querySelector('.ring').style.setProperty('--pct',pct+'%');
 $('views').innerHTML=views.map((s,i)=>'<button data-view="'+i+'" class="'+(!examplesOnly&&!route&&view===i&&!post&&cat===-1&&$('feed').hidden?'selected':'')+'">'+icon(i)+s+'<em>'+count(i)+'</em></button>').join('');
 $('topics').innerHTML=groups.map(([name,ids],j)=>
 '<button class="area '+(cat===-2-j?'selected':'')+'" data-cat="'+(-2-j)+'">'+name+'<em>'+sum(ids)+'</em></button>'+
 ids.map(i=>'<button data-cat="'+i+'" class="'+(cat===i?'selected':'')+'">'+icon(4+i%10)+cats[i]+'<em>'+counts[i]+'</em></button>').join('')).join('');
}
function answer(r){
 const state=data[r.id]?.state;
 return '<div class="answer"><b>AI 参考回答</b>'+r.a+citations(r)+'<div class="actions"><a target="_blank" rel="noopener" href="'+sources[r.s].url+'">'+label(r.s)+' ↗</a>'+[2,3].map(n=>'<button data-state="'+n+'" data-id="'+r.id+'" class="'+(state===n?'selected':'')+'">'+(n===2?'待复习':'已掌握')+'</button>').join('')+'</div></div>';
}
function render(){
 const term=query.value.trim().toLowerCase();
 review.setAttribute('aria-pressed',String(examplesOnly));
 review.textContent=(examplesOnly?'✓ 已筛选 · 可运行样例':'只看可运行样例')+' '+examples.length+' 题';
 const pool=routeRows().filter(r=>(!examplesOnly||hasExample(r))&&match(r,view)&&(!scope.value||sources[r.s].kind===scope.value)&&(!post||post===r.s)&&(!company.value||company.value===sources[r.s].name)&&[r.id,r.q,r.a,cats[r.c],sources[r.s].name].join(' ').toLowerCase().includes(term));
 const counts=[0,0,0,0];
 for(const r of pool)if(fits(r)){counts[0]++;counts[r.difficulty]++}
 levelButtons.forEach((b,i)=>{
  b.lastChild.textContent=counts[i];
  b.setAttribute('aria-pressed',String(difficulty===i));
 });
 const curated=route==='pick'||route==='quick';
 orderHint.textContent=curated?'按追问顺序':'由易到难';
 const available=difficulty?pool.filter(r=>r.difficulty===difficulty):pool;
 filtered=available.filter(fits);
 if(!curated)filtered.sort((a,b)=>a.difficulty-b.difficulty||a.c-b.c||a.id-b.id);
 const signature=JSON.stringify([difficulty,examplesOnly,route,track.value,view,cat,post,term,scope.value,company.value]);
 if(previous!==signature){limit=route==='pick'?65:50;previous=signature}
 $('more').hidden=filtered.length<=limit;
 $('more').textContent='再看 '+Math.min(50,filtered.length-limit)+' 题 · 余 '+(filtered.length-limit)+' 题';
 sidebar(available);
 $('heading').innerHTML=(post?sources[post].name+' · 单篇练习':chosen()?chosen()[0]:cat>=0?cats[cat]:route==='new'?'本期新增':examplesOnly?'可运行样例':route==='pick'?'精选面试题':route==='quick'?'考前速刷':views[view])+'<span>'+filtered.length+' 题</span>';
 $('expand').hidden=!filtered.length;
 $('expand').textContent=filtered.every(r=>opened.has(r.id))?'收起全部答案':'展开全部答案';
 $('practice').disabled=!filtered.length;
 $('practice').textContent=filtered.length?'随机练习 '+Math.min(filtered.length,10)+' 题　→':'暂无可练题目';
 $('list').innerHTML=filtered.slice(0,limit).map((r,i)=>{
  const show=opened.has(r.id),d=data[r.id]||{};
  const group=route==='pick'&&tracks.find(t=>t[2].includes(r.id));
  const banner=group&&(!i||!group[2].includes(filtered[i-1].id))?'<div class="group"><strong>'+String(tracks.indexOf(group)+1).padStart(2,'0')+'　'+group[0]+'</strong><div>'+group[1]+'</div></div>':'';
  return banner+'<article id="cn'+r.id+'"><div class="row"><span class="num">'+String(r.id).padStart(3,'0')+'</span><button class="ask" data-open="'+r.id+'" aria-expanded="'+show+'">'+r.q+'<span class="meta">'+badge(r)+'<span class="tag t'+r.c+'">'+cats[r.c]+'</span>'+sources[r.s].name+' · '+sources[r.s].kind+(hasExample(r)?'<span class="research-tag">可运行样例</span>':'')+(d.state?'<span class="'+(d.state===3?'done':'later')+'">· '+views[d.state]+'</span>':'')+'</span></button><button class="icon '+(d.star?'saved':'')+'" aria-label="收藏" aria-pressed="'+!!d.star+'" data-star="'+r.id+'">'+icon(1)+'</button><button class="icon" aria-label="显示或收起答案" data-open="'+r.id+'">'+icon(show?16:15)+'</button></div>'+(show?answer(r):'')+'</article>';
 }).join('')||'<div class="empty">这里暂时没有题目。<button data-view="0">返回全部题目</button></div>';
}
function page(feed){
 $('feed').hidden=!feed;
 $('hero').hidden=$('browse').hidden=feed;
 $('library').classList.toggle('active',!feed);
 $('posts').classList.toggle('active',feed);
}
function reset(v=0,c=-1,s='',feed=false){
 setDifficulty(0);reviewMode(false);route='';track.value='';view=v;cat=c;post=s;topic.value=cat;scope.value=company.value=query.value='';opened.clear();page(feed);render();window.scrollTo(0,0);
}
$('links').innerHTML=Object.entries(sources).sort((a,b)=>Number(a[1].kind==='面经整理')-Number(b[1].kind==='面经整理')).map(([s,x])=>'<div class="source"><a target="_blank" rel="noopener" href="'+x.url+'"><small>'+label(s)+' · '+x.name+'</small>'+x.title+' ↗</a><button data-source="'+s+'">'+rows.filter(r=>r.s===s).length+' 题 →</button></div>').join('');
$('library').onclick=()=>reset();
$('more').onclick=()=>{limit+=50;render()};
$('posts').onclick=()=>reset(0,-1,'',true);
scope.onchange=()=>{post='';render()};
company.onchange=()=>{post='';render()};
topic.onchange=()=>{cat=+topic.value;post='';render()};
query.oninput=render;
$('expand').onclick=()=>{limit=Math.max(limit,filtered.length);opened=new Set(filtered.every(r=>opened.has(r.id))?[]:filtered.map(r=>r.id));render()};
const dialog=document.querySelector('dialog');
function step(reveal=false){
 const r=queue[at];
 $('session').innerHTML='<div class="step"><strong>随机练习 · '+Math.min(at+1,queue.length)+' / '+queue.length+'</strong><button data-close>退出</button></div>'+(r?'<h2>'+r.q+'</h2><p>'+badge(r)+' · '+cats[r.c]+' · '+sources[r.s].name+'</p>'+(reveal?answer(r):'<button class="primary" data-reveal>查看参考回答</button>'):'<h2>本轮完成</h2><p>本轮已掌握 '+queue.filter(r=>match(r,3)).length+' 题，其余已加入待复习。</p><button class="primary" data-close>返回题库</button>');
}
$('practice').onclick=()=>{
 queue=filtered.slice();
 for(let i=queue.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}
 queue=queue.slice(0,10).sort((a,b)=>a.difficulty-b.difficulty);at=0;step();dialog.showModal();
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if('level'in d){setDifficulty(+d.level);render()}
 if('route'in d)setRoute(d.route);
 if('view'in d)reset(+d.view);
 if('cat'in d){
  if(!$('feed').hidden)reset(0,+d.cat);
  else{topic.value=cat=+d.cat;post='';render();window.scrollTo(0,0)}
 }
 if(d.source)reset(0,-1,d.source);
 if(d.open){const n=+d.open;opened.has(n)?opened.delete(n):opened.add(n);render()}
 if(d.star){const a=data[d.star]??={};a.star=!a.star;save();render()}
 if(d.state){
  const a=data[d.id]??={};a.state=!dialog.open&&a.state===+d.state?0:+d.state;save();render();
  if(dialog.open){at++;step()}
 }
 if('close'in d)dialog.close();
 if('reveal'in d)step(true);
});
document.onkeydown=e=>{if(e.key==='/'&&!dialog.open&&e.target!==query){e.preventDefault();page(false);query.focus()}};
render();
