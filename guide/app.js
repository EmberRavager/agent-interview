'use strict';

const $ = id => document.getElementById(id);
const esc = value => String(value).replace(/[&<>"']/g, ch =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const paths = {
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  bookmark: 'M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z',
  review: 'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l3 2',
  done: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M8 12l3 3 5-6',
  bot: 'M6 7h12q2 0 2 2v9q0 2-2 2H6q-2 0-2-2V9q0-2 2-2ZM12 7V3H9M9 12v2M15 12v2M2 12v3M22 12v3',
  book: 'M3 5q4-2 9 1 4-3 9-1v14q-4-2-9 1-4-3-9-1zM12 6v14',
  shield: 'M12 2l8 4v6q0 6-8 10-8-4-8-10V6zM9 12l2 2 4-4',
  layers: 'm12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
  case: 'M3 7h18v13H3zM8 7V4h8v3M3 12h18M12 11v3',
  code: 'm7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
  down: 'm6 9 6 6 6-6', right:'m9 6 6 6-6 6', left:'m15 6-6 6 6 6', x:'m6 6 12 12M6 18 18 6',
  expand: 'm8 8 4-4 4 4m-8 8 4 4 4-4', collapse: 'm8 4 4 4 4-4m-8 16 4-4 4 4',
  device: 'M3 4h18v13H3zM8 21h8M12 17v4',
  moon: 'M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  external:'M6 18 18 6H8m10 0v10', filters:'M3 7h3m4 0h11M3 17h11m4 0h3M6 5h4v4H6zM14 15h4v4h-4z',
  bolt: 'M13 2 4 14h7l-1 8 10-12h-8z', menu:'M3 6h18M3 12h18M3 18h18',
  shuffle:'M3 6h2q3 0 6 5l2 3q3 4 6 4h2m-3-3 3 3-3 3M3 18h2q2 0 4-3m4-6q3-3 5-3h3m-3-3 3 3-3 3',
  arrow:'M4 12h16m-7-7 7 7-7 7', play:'M7 4v16l13-8Z', pause:'M8 5v14m8-14v14',
  undo:'M3 11h12a5 5 0 0 1 0 10h-2M9 5l-6 6 6 6',
  mountain:'M2 19 11 4l4 7 2-3 6 11H2zm5-8 4 2 3-3',
  eye:'M2 12Q12-3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
};
const icon = name => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));

const {rows, cats, sources, groups, tracks, quick, levels, references, layers} = bank;
const byId = new Map(rows.map(r => [r.id, r]));
const postList = Object.entries(sources).sort((a,b) => Number(a[1].kind === '面经整理') - Number(b[1].kind === '面经整理'));
const companyNames = [...new Set(postList.map(([,s]) => s.name))].sort((a,b) => a.localeCompare(b,'zh'));
const hasExample = r => r.evidence.some(k => references[k].scope === '本地运行');
const fromIds = ids => ids.map(n => byId.get(n));
const sets = {
  all: rows, pick: fromIds(tracks.flatMap(t => t[2])), quick: fromIds(quick), new: rows.filter(r => r.id > 500)
};
const setNames = {all:'全部题目', pick:'场景精选', quick:'考前速刷', new:'本期新增'};
const views = ['全部题目','我的收藏','待复习','已掌握'];
const viewIcons = ['grid','bookmark','review','done'];
const groupIcons = ['bot','book','shield','layers','case','code'];
const levelIds = ['','easy','medium','hard'];
const pageSize = 30;
const postKind = s => sources[s].kind === '面经整理' ? '面灵面经 · 整理页' : s === '00' ? 'LINUX DO · 帖子' : '牛客 · 帖子';
const searchIndex = new Map(rows.map(r => [r.id, [r.id,r.q,r.a,cats[r.c],sources[r.s].name,sources[r.s].title].join(' ').toLowerCase()]));
const topicName = n => n < -1 ? groups[-2-n][0] : cats[n];
const covers = {
  all:['Agent 工程师面试题库', [rows.length+' 道面试题',cats.length+' 个专题',postList.length+' 篇面经']],
  pick:['场景精选', [tracks.length+' 组场景',sets.pick.length+' 道题','连续追问']],
  quick:['考前速刷', [quick.length+' 道题','一分钟口述']],
  new:['本期新增', [sets.new.length+' 道题','第 03 期','专题练习']],
};
const compactCover = matchMedia('(max-width:640px)');
compactCover.addEventListener('change', () => renderCover(true));
function renderCover(force = false) {
  const print = $('print');
  if (!force && print.dataset.collection === state.route) return;
  const [title,info] = covers[state.route];
  $('headline').textContent = title;
  $('summary').innerHTML = info.join('<i></i>');
  print.dataset.collection = state.route;
  print.innerHTML = atlasPrint(state.route,compactCover.matches);
}
$('quick').insertAdjacentHTML('beforeend', ` ${quick.length} 题`);
$('company').add(new Option('全部公司',''));
companyNames.forEach(name => $('company').add(new Option(name,name)));
$('track').add(new Option('全部 '+tracks.length+' 组场景',''));
tracks.forEach(([name],i) => $('track').add(new Option((i+1)+' · '+name,i)));
$('examples').parentNode.append('（'+rows.filter(hasExample).length+' 题）');

// The existing bookmark/state format is shared with earlier releases.
const progressKey = 'atlas:cn:1', roundKey = 'atlas:round:1';
function read(key) {
  try {return JSON.parse(localStorage.getItem(key))} catch {return null}
}
function store(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    $('local').textContent = '存储不可用，进度仅本页有效';
    notify('浏览器存储不可用，进度仅本页有效');
  }
}
let data = read(progressKey) || {};
let round = read(roundKey);
if (!Array.isArray(round?.ids) || !round.ids.length || !round.ids.every(n => byId.has(n)) ||
    !Array.isArray(round?.marks) || round.marks.length >= round.ids.length) round = null;
// Progress backup is intentionally separate from the resumable practice round.
const backupDialog = $('backupDialog'), backupFile = $('backupFile');
const questionIds = new Set(byId.keys());
let pendingBackup = null, backupSelection = 0;
function clearBackup() {
  ++backupSelection;
  pendingBackup = null;
  backupFile.value = '';
  $('backupApply').disabled = true;
  $('backupPreview').textContent = '先选择备份文件，再预览将要合并的记录。';
}
$('backup').onclick = () => {clearBackup(); backupDialog.showModal()};
$('backupClose').onclick = () => backupDialog.close();
backupDialog.onclose = () => {if (!backupDialog.open) clearBackup()};
$('backupExport').onclick = () => {
  try {
    const payload = atlasProgress.exportProgress(data,questionIds);
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'agent-atlas-progress-'+new Date().toISOString().slice(0,10)+'.json';
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url),1000);
    if (!pendingBackup) $('backupPreview').textContent = '已生成进度备份。请将 JSON 文件保存到安全的位置。';
    else notify('已生成进度备份');
  } catch (error) { $('backupPreview').textContent = '导出失败：'+error.message }
};
backupFile.onchange = async () => {
  const selection = ++backupSelection;
  const file = backupFile.files[0];
  pendingBackup = null;
  $('backupApply').disabled = true;
  if (!file) return clearBackup();
  $('backupPreview').textContent = '正在检查备份…';
  try {
    if (file.size > 1024 * 1024) throw new Error('备份文件不能超过 1 MB');
    const text = await file.text();
    if (selection !== backupSelection || !backupDialog.open) return;
    const sourceRaw = localStorage.getItem(progressKey);
    // A second tab or an earlier failed local write may have different marks.
    // Require the user to refresh or export before importing over stale state.
    if (JSON.stringify(JSON.parse(sourceRaw || '{}')) !== JSON.stringify(data)) {
      throw new Error('本机进度已有变化，请先备份当前页面的进度并刷新，再重新导入');
    }
    const result = atlasProgress.previewImport(text,data,questionIds);
    pendingBackup = {...result, sourceRaw};
    $('backupPreview').textContent = `新增学习状态 ${result.newStates} · 新增收藏 ${result.newStars} · 状态冲突 ${result.conflicts}（保留本机）`;
    $('backupApply').disabled = false;
  } catch(error) {
    if (selection === backupSelection && backupDialog.open) $('backupPreview').textContent = '无法导入：'+error.message;
  }
};
$('backupApply').onclick = () => {
  if (!pendingBackup) return;
  // Save before replacing the in-memory state so a failed write cannot look
  // like a successful merge or disappear when the user reloads.
  try {
    if (localStorage.getItem(progressKey) !== pendingBackup.sourceRaw) {
      pendingBackup = null;
      backupFile.value = '';
      $('backupApply').disabled = true;
      $('backupPreview').textContent = '本机进度已有变化，请刷新页面后重新预览备份；未执行合并。';
      return;
    }
    localStorage.setItem(progressKey, JSON.stringify(pendingBackup.records));
  }
  catch { $('backupPreview').textContent = '保存失败：当前浏览器无法写入进度，原有状态未改变。'; return }
  data = pendingBackup.records;
  backupDialog.close();
  render();
  notify('学习进度已合并');
};
const matchesView = (r,v) => !v || (v === 1 ? data[r.id]?.star : data[r.id]?.state === v);
const marked = (r,state) => data[r.id]?.state === state;
let timer;
function notify(text) {
  $('status').textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => $('status').textContent = '', 2700);
}
function updateProgress() {
  const total = rows.filter(r => marked(r,3)).length;
  $('meter').max = rows.length;
  $('meter').value = total;
  $('stats').textContent = `已掌握 ${total} / ${rows.length} 题`;
  $('pct').textContent = Number((total*100/rows.length).toFixed(1))+'%';
}
function showTheme() {
  const dark = document.documentElement.dataset.theme === 'dark';
  $('theme').innerHTML = icon(dark ? 'sun' : 'moon');
  $('theme').title = $('theme').ariaLabel = dark ? '切换到浅色模式' : '切换到深色模式';
}
showTheme();
$('theme').onclick = () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try {localStorage.setItem('atlas:theme',next)} catch {}
  showTheme();
};

const query = $('query'), dialog = $('dialog');
const defaults = {route:'all',view:0,topic:-1,level:'',company:'',scope:'',order:'',track:'',post:'',examples:0,fresh:0,review:0,page:1};
const state = {...defaults};
const expanded = new Set(innerHeight >= 990 && innerWidth > 960 ? [0] : []);
let feed = false, kind = '', filtered = [], visible = [], opened = new Set();
const curated = () => ['quick','pick'].includes(state.route);
const fits = r => state.topic === -1 || (state.topic < -1 ? groups[-2-state.topic][1].includes(r.c) : r.c === state.topic);

function restore() {
  const p = new URLSearchParams(location.search);
  const get = (key,allowed) => allowed.includes(p.get(key)) ? p.get(key) : defaults[key];
  const topic = Number(p.get('topic') ?? -1);
  Object.assign(state,defaults,{
    route:get('route',Object.keys(sets)), view:Number(get('view',['1','2','3'])),
    topic:Number.isInteger(topic) && topic >= -1-groups.length && topic < cats.length ? topic : -1,
    level:get('level',levelIds), company:get('company',companyNames), scope:get('scope',['社区帖子','面经整理']),
    order:get('order',['id','desc']), track:get('track',tracks.map((_,i) => String(i))),
    post:get('post',Object.keys(sources)), examples:Number(p.get('examples') === '1'), fresh:Number(p.get('fresh') === '1'),
    review:Number(p.get('review') === '1'),
    page:Math.max(1,parseInt(p.get('page'),10) || 1)
  });
  if (state.topic !== -1) expanded.add(groups.findIndex(([,ids],i) => ids.includes(state.topic) || state.topic === -2-i));
  feed = p.get('section') === 'sources';
  kind = ['社区帖子','面经整理'].includes(p.get('kind')) ? p.get('kind') : '';
  query.value = '';
  opened.clear();
  const id = Number(location.hash.match(/^#cn(\d+)$/)?.[1]);
  if (!feed && byId.has(id)) {
    const index = getRows().findIndex(r => r.id === id);
    if (index !== -1) {
      state.page = Math.floor(index/pageSize)+1;
      opened.add(id);
    }
  }
  render();
  if (opened.has(id)) $('cn'+id)?.scrollIntoView();
}
function syncUrl(push = false) {
  const url = new URL(location.href);
  for (const [key,value] of Object.entries(state)) {
    if (value === defaults[key]) url.searchParams.delete(key);
    else url.searchParams.set(key,value);
  }
  url.hash = '';
  url.searchParams.delete('section');
  url.searchParams.delete('kind');
  if (feed) {
    url.searchParams.set('section','sources');
    if (kind) url.searchParams.set('kind',kind);
  }
  // Keep typed searches out of the URL and the referrer.
  if (query.value) url.searchParams.delete('page');
  if (url.href !== location.href) history[push ? 'pushState' : 'replaceState'](null,'',url);
}
function change(patch = {}, {reset = false, posts = false, push = false} = {}) {
  if (reset) {Object.assign(state,defaults); query.value = ''; kind = ''}
  feed = posts;
  Object.assign(state,{page:1},patch);
  opened.clear();
  render();
  syncUrl(push);
  if (reset || posts || window.scrollY > $('hero').offsetHeight) window.scrollTo(0,0);
}
function renderSidebar(available) {
  const counts = cats.map(() => 0);
  available.forEach(r => counts[r.c]++);
  $('views').innerHTML = views.map((name,i) => {
    const current = !feed && state.view === i && (i !== 0 || (state.topic === -1 && !state.post));
    return `<button data-view="${i}" aria-pressed="${current}">${icon(viewIcons[i])}${name}<em>${rows.filter(r => matchesView(r,i)).length}</em></button>`;
  }).join('');
  $('topics').innerHTML = groups.map(([name,ids],j) => {
    const open = expanded.has(j);
    const groupId = -2-j;
    const active = !feed && (state.topic === groupId || ids.includes(state.topic));
    const links = [[groupId,'全部',ids.reduce((sum,id) => sum+counts[id],0)],...ids.map(id => [id,cats[id],counts[id]])];
    return `<button class="area ${active ? 'active' : ''}" data-group="${j}" aria-expanded="${open}" aria-controls="area${j}">
      ${icon(groupIcons[j])}${name}${icon('right')}</button>
      <div class="sub" id="area${j}" ${open ? '' : 'hidden'}>${links.map(([id,title,num]) =>
        `<button data-cat="${id}" aria-pressed="${!feed && state.topic === id}">${title}<em>${num}</em></button>`).join('')}</div>`;
  }).join('');
  updateFold();
  updateProgress();
}
function updateFold() {
  const all = expanded.size === groups.length;
  $('fold').innerHTML = icon(all ? 'collapse' : 'expand');
  $('fold').title = $('fold').ariaLabel = all ? '收起全部专题' : '展开全部专题';
}

function getRows(update = false) {
  const pool = state.route === 'pick' && state.track !== '' ? fromIds(tracks[state.track][2]) : sets[state.route];
  const term = query.value.trim().toLowerCase();
  const number = /^#?\d+$/.test(term) ? Number(term.replace('#','')) : null;
  const words = term.split(/\s+/);
  const matching = pool.filter(r => {
    const source = sources[r.s];
    return matchesView(r,state.view) && (!state.review || r.reviewed) && (!state.post || r.s === state.post) &&
      (!state.examples || hasExample(r)) && (!state.company || source.name === state.company) &&
      (!state.scope || source.kind === state.scope) && (!state.fresh || !marked(r,3)) &&
      (number === null ? words.every(word => searchIndex.get(r.id).includes(word)) : r.id === number);
  });
  const available = matching.filter(r => !state.level || levelIds[r.difficulty] === state.level);
  if (update) {
    renderSidebar(available);
    const counts = [0,0,0,0];
    matching.filter(fits).forEach(r => {counts[0]++; counts[r.difficulty]++});
    $('level').replaceChildren(...['全部难度',...levels].map((s,i) => new Option(s+' · '+counts[i],levelIds[i])));
  }
  const result = available.filter(fits);
  if (!curated()) result.sort((a,b) => state.order === 'id' ? a.id-b.id :
    (a.difficulty-b.difficulty)*(state.order === 'desc' ? -1 : 1) || a.c-b.c || a.id-b.id);
  return result;
}
function renderFilters() {
  renderCover();
  $('routes').innerHTML = Object.entries(setNames).map(([key,name]) =>
    `<button data-route="${key}" aria-pressed="${state.route === key}">${name}<em>${sets[key].length}</em></button>`).join('');
  for (const key of ['level','company','scope','order','track']) $(key).value = state[key];
  $('examples').checked = !!state.examples;
  $('fresh').checked = !!state.fresh;
  $('levelLabel').textContent = levels[levelIds.indexOf(state.level)-1] || '全部难度';
  $('companyLabel').textContent = state.company || '全部公司';
  for (const key of ['level','company']) $(key).parentElement.classList.toggle('active',!!state[key]);
  $('trackbar').hidden = !curated();
  $('track').hidden = state.route !== 'pick';
  $('order').parentNode.hidden = curated();
  $('hint').textContent = state.route === 'pick' ? '选择一组场景，试着连贯回答面试官的追问。' : '按精选顺序练习，每题先试着讲一分钟。';
  const chips = [];
  function add(key,label) {
    chips.push(`<button data-clear="${key}" title="移除该条件">${esc(label)}${icon('x')}</button>`);
  }
  if (state.view) add('view',views[state.view]);
  if (state.topic !== -1) add('topic',topicName(state.topic));
  if (state.post) add('post',sources[state.post].title);
  if (state.scope) add('scope',state.scope);
  if (state.examples) add('examples','可运行样例');
  if (state.fresh) add('fresh','隐藏已掌握');
  if (state.review) add('review','已复核 · 展开答案可查看依据');
  if (state.order && !curated()) add('order',$('order').selectedOptions[0].text);
  if (query.value.trim()) add('query','搜索「'+query.value.trim().slice(0,25)+'」');
  $('results').hidden = !chips.length && !state.level && !state.company && state.track === '';
  $('results').innerHTML = chips.join('')+`<span role="status">共 ${filtered.length} 题</span><button class="text" data-clear="all">清空筛选</button>`;
  const size = Math.min(filtered.length, curated() ? Infinity : 10);
  $('practice').disabled = !size;
  $('practice').innerHTML = size ? icon(curated() ? 'play' : 'shuffle') + (curated() ? '顺序练习 ' : '随机练习 ')+size+' 题' : '暂无可练题目';
  $('quick').hidden = state.route === 'quick';
}
function badge(r) {
  return `<span class="difficulty d${r.difficulty}"><span class="signal"><i></i><i></i><i></i></span>${levels[r.difficulty-1]}</span>`;
}
function bookmark(r) {
  const saved = !!data[r.id]?.star;
  return `<button class="icon star" data-star="${r.id}" aria-pressed="${saved}" aria-label="收藏第 ${r.id} 题" title="${saved ? '取消收藏' : '收藏'}">${icon('bookmark')}</button>`;
}
function citations(r) {
  return `<details><summary>${icon('book')}查看回答依据<span>${r.evidence.length} 份资料 · ${esc(r.reviewed || '待复核')}</span>${icon('down')}</summary>
    ${r.evidence.map(k => {
      const x = references[k];
      return `<div class="ref"><span>${layers[x.layer]}</span><div><a target="_blank" rel="noopener" href="${esc(x.url)}">${esc(x.name)}${x.scope ? '（'+esc(x.scope)+'）' : ''} ${icon('external')}</a>
        ${x.finding ? `<p>${esc(x.finding)}</p>` : ''}</div></div>`;
    }).join('')}
    <small>资料用于核对机制或对照案例。「测试选读」仅指阅读测试代码，工程建议需按场景验证。</small>
  </details>`;
}
function answer(r, inRound = false) {
  return `<div class="answer">
    <div class="answer-heading"><strong>AI 参考回答</strong>
      <a href="${esc(sources[r.s].url)}" target="_blank" rel="noopener">${postKind(r.s)} ${icon('external')}</a></div>
    <p>${esc(r.a)}</p>${citations(r)}
    <div class="actions">${[2,3].map(n =>
      `<button data-id="${r.id}" data-state="${n}" ${inRound ? '' : `aria-pressed="${marked(r,n)}"`}>
        ${icon(viewIcons[n])}${views[n]}${inRound ? icon('arrow') : ''}</button>`).join('')}</div>
  </div>`;
}
function item(r) {
  const show = opened.has(r.id);
  const status = marked(r,3) ? 3 : marked(r,2) ? 2 : 0;
  const number = String(r.id).padStart(3,'0');
  const flag = hasExample(r) ? `<span class="example" title="含可运行样例" aria-label="可运行样例">${icon('code')}</span>` : '';
  return `<article id="cn${r.id}">
    <div class="row">
      <button class="grid ask" data-open="${r.id}" aria-expanded="${show}" aria-controls="answer${r.id}">
        <span class="num">${number}${status ? `<span class="state${status}" title="${views[status]}" aria-label="${views[status]}">${icon(viewIcons[status])}</span>` : ''}</span>
        <span class="title">${esc(r.q)}${flag}</span>${badge(r)}
        <span class="topic"><span>${esc(cats[r.c])}</span></span>
        <span class="company">${esc(sources[r.s].name)}</span>
        <span class="reveal">${icon('down')}</span>
      </button>${bookmark(r)}
    </div>
    <div id="answer${r.id}" ${show ? '' : 'hidden'}>${show ? answer(r) : ''}</div>
  </article>`;
}
function updateExpand() {
  const collapse = visible.every(r => opened.has(r.id));
  $('expand').textContent = collapse ? '收起答案' : '展开答案';
  $('expand').title = $('mobileExpand').textContent = (collapse ? '收起' : '展开')+'本页全部答案';
  $('mobileExpand').hidden = !visible.length;
}
function renderList() {
  const last = Math.max(1,Math.ceil(filtered.length/pageSize));
  state.page = Math.min(last,state.page);
  const from = (state.page-1)*pageSize;
  visible = filtered.slice(from,from+pageSize);
  $('list').innerHTML = visible.map((r,i) => {
    const group = state.route === 'pick' && tracks.find(t => t[2].includes(r.id));
    const heading = group && (!i || !group[2].includes(visible[i-1].id)) ?
      `<div class="group"><strong>${String(tracks.indexOf(group)+1).padStart(2,'0')}　${esc(group[0])}</strong><p>${esc(group[1])}</p></div>` : '';
    return heading+item(r);
  }).join('') || `<div class="empty">${icon('search')}<strong>${state.view && !rows.some(r => matchesView(r,state.view)) ?
      ['','还没有收藏的题目','目前没有待复习的题目','还没有标为已掌握的题目'][state.view] : '没有符合条件的题目'}</strong><button class="text" data-view="0">返回全部题目</button></div>`;
  $('expand').hidden = !visible.length;
  updateExpand();
  $('pager').hidden = last <= 1;
  $('pager').innerHTML = `<span>第 ${from+1}–${from+visible.length} 题，共 ${filtered.length} 题</span>
    <button class="icon" data-page="${state.page-1}" aria-label="上一页" ${state.page === 1 ? 'disabled' : ''}>${icon('left')}</button>
    <select id="page" aria-label="跳转页码">${Array.from({length:last},(_,i) => `<option value="${i+1}" ${i+1 === state.page ? 'selected' : ''}>${i+1} / ${last}</option>`).join('')}</select>
    <button class="icon" data-page="${state.page+1}" aria-label="下一页" ${state.page === last ? 'disabled' : ''}>${icon('right')}</button>`;
}
const postCounts = {};
rows.forEach(r => postCounts[r.s] = (postCounts[r.s] || 0)+1);
const kinds = ['', '社区帖子', '面经整理'];
function renderSources() {
  const term = query.value.trim().toLowerCase();
  const matches = postList.filter(([,s]) => (s.name+' '+s.title).toLowerCase().includes(term));
  const ofKind = k => matches.filter(([,s]) => !k || s.kind === k);
  $('sourceInfo').textContent = `收录 ${postList.length} 篇面经，涉及 ${rows.length} 道题。公司和轮次以原帖描述为准，未经企业核实。`;
  $('kinds').innerHTML = kinds.map(k =>
    `<button data-kind="${k}" aria-pressed="${k === kind}">${k || '全部来源'}<em>${ofKind(k).length}</em></button>`).join('');
  $('links').innerHTML = ofKind(kind).map(([s,x]) =>
    `<div class="source"><a target="_blank" rel="noopener" href="${esc(x.url)}"><small>${esc(x.name)} · ${postKind(s)}</small>${esc(x.title)} ${icon('external')}</a>
    <button data-source="${s}">练习 ${postCounts[s]} 题 ${icon('arrow')}</button></div>`).join('') ||
    '<div class="empty">没有匹配的面经<button class="text" data-reset-posts>查看全部来源</button></div>';
}
function render() {
  $('feed').hidden = !feed;
  $('hero').hidden = $('browse').hidden = feed;
  $('library').setAttribute('aria-pressed',!feed);
  $('posts').setAttribute('aria-pressed',feed);
  query.placeholder = feed ? '搜索面经标题或公司' : '搜索题目、公司或关键词';
  if (feed) {
    renderSidebar(rows);
    renderSources();
  } else {
    filtered = getRows(true);
    renderFilters();
    renderList();
  }
  showResume();
}

// A round has its own order. Only an explicit self-assessment changes progress.
function showResume() {
  const show = !feed && round && round.marks.length < round.ids.length;
  $('resume').hidden = !show;
  $('resume').innerHTML = show ? `${icon('pause')}<span>上次练习 · 第 ${round.marks.length+1} / ${round.ids.length} 题</span>
    <button class="text" data-resume>继续练习 ${icon('arrow')}</button>` : '';
}
let quickStart = false;
function begin() {
  if (quickStart) return startRound([...quick],setNames.quick);
  if (!filtered.length) return;
  const items = filtered.slice();
  if (!curated()) {
    for (let i=items.length-1; i>0; i--) {
      const j = Math.floor(Math.random()*(i+1));
      [items[i],items[j]] = [items[j],items[i]];
    }
    items.splice(10);
    if (state.order !== 'desc') items.sort((a,b) => a.difficulty-b.difficulty);
    else items.sort((a,b) => b.difficulty-a.difficulty);
  }
  startRound(items.map(r => r.id),curated() ? setNames[state.route] : '随机练习');
}
function startRound(ids,label) {
  round = {ids,label,marks:[]};
  store(roundKey,round);
  showStep();
}
function showStep(revealed = false) {
  const {ids,marks,label} = round;
  const r = byId.get(ids[marks.length]);
  const retry = marks.filter(m => m.state === 2).map(m => m.id);
  const group = label === setNames.pick && r && tracks.find(t => t[2].includes(r.id));
  const undo = marks.length ? `<button class="text" data-undo>${icon('undo')}撤销上一题</button>` : '';
  $('session').innerHTML = `<div class="step"><strong>${esc(label)}</strong>${r ? (marks.length+1)+' / '+ids.length : ''}
    <button data-close class="icon" title="关闭" aria-label="关闭">${icon('x')}</button></div>
    <progress max="${ids.length}" value="${marks.length}" aria-label="本轮已练习"></progress>
    ${r ? `<section class="question"><div class="meta">${badge(r)}<span>${esc(cats[r.c])} · ${esc(sources[r.s].name)}</span>${bookmark(r)}</div>
      ${group ? `<small>${esc(group[0])}</small>` : ''}<h2>${esc(r.q)}</h2>
      ${revealed ? answer(r,true) : `<p>先试着讲一分钟。说出结论和理由，举个例子，再想想它的适用边界。</p>
        <button class="primary" data-reveal>${icon('eye')}查看参考回答</button>`}</section>
        <div class="step foot">${undo}<button class="text" data-close>暂停练习</button></div>` :
      `<div class="finish">${icon('mountain')}<h2>本轮练习完成</h2><p>已掌握 ${ids.length-retry.length} 题 · 待复习 ${retry.length} 题</p>
        <div class="launch"><button class="secondary" data-close>返回题库</button>
        ${retry.length ? `<button class="primary" data-retry>重练待复习的 ${retry.length} 题</button>` : ''}</div>${undo}</div>`}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector('[data-reveal], [data-state], [data-retry], .finish [data-close]').focus({preventScroll:true});
}
$('quick').onclick = $('practice').onclick = e => {
  quickStart = e.currentTarget === $('quick');
  if (!round) return begin();
  $('session').innerHTML = `<section class="question"><h2>上次练到第 ${round.marks.length+1} 题</h2>
    <p>开始新一轮会替换上次的练习顺序。已标记的进度和收藏都会保留。</p>
    <div class="launch"><button class="text" data-close>取消</button><button class="secondary" data-begin>开始新一轮</button><button class="primary" data-resume>继续上次练习</button></div></section>`;
  dialog.showModal();
};
dialog.onclose = () => {
  if (dialog.open) return;
  if (round && round.marks.length === round.ids.length) round = null;
  $('session').replaceChildren();
  render();
};
function assess(id,n) {
  const record = data[id] ??= {};
  if (dialog.open) {
    if (round.ids[round.marks.length] !== id) return;
    round.marks.push({id,state:n,before:record.state || 0});
    record.state = n;
    store(roundKey,round.marks.length < round.ids.length ? round : null);
    showStep();
  } else {
    record.state = record.state === n ? 0 : n;
    render();
  }
  store(progressKey,data);
}
function undo() {
  const mark = round.marks.pop();
  if (!mark) return;
  data[mark.id].state = mark.before;
  store(progressKey,data);
  store(roundKey,round);
  showStep(true);
}
function toggleStar(btn,id) {
  const record = data[id] ??= {};
  record.star = !record.star;
  store(progressKey,data);
  if (!dialog.open && state.view === 1) render();
  else {
    btn.setAttribute('aria-pressed',record.star);
    btn.title = record.star ? '取消收藏' : '收藏';
    document.querySelector('[data-view="1"] em').textContent = rows.filter(r => matchesView(r,1)).length;
  }
}
function goToPage(page) {
  state.page = page;
  opened.clear();
  renderList();
  syncUrl();
  $('browse').scrollIntoView();
}
function drawer(open) {
  document.body.classList.toggle('drawer',open);
  $('shade').hidden = !open;
  $('menu').setAttribute('aria-expanded',open);
  document.querySelector('main').inert = document.querySelector('header').inert = open;
  if (open) $('hideSide').focus();
  else $('menu').focus({preventScroll:true});
}
$('menu').onclick = $('mobileTopics').onclick = () => drawer(true);
$('hideSide').onclick = $('shade').onclick = () => drawer(false);
matchMedia('(min-width: 961px)').addEventListener('change',() => {if (!$('shade').hidden) drawer(false)});
$('library').onclick = () => change({}, {reset:true,push:true});
$('posts').onclick = () => change({}, {reset:true,posts:true,push:true});
$('filters').onclick = () => {
  $('extra').hidden = !$('extra').hidden;
  $('filters').setAttribute('aria-expanded',!$('extra').hidden);
};
$('mobileExpand').onclick = $('expand').onclick = () => {
  const hide = visible.every(r => opened.has(r.id));
  visible.forEach(r => hide ? opened.delete(r.id) : opened.add(r.id));
  renderList();
};
$('fold').onclick = () => {
  if (expanded.size === groups.length) expanded.clear();
  else groups.forEach((_,i) => expanded.add(i));
  render();
};
for (const name of ['company','scope','level','track','order','examples','fresh']) {
  $(name).onchange = e => change({[name]:e.target.type === 'checkbox' ? Number(e.target.checked) : e.target.value});
}
function search(show = true) {
  document.body.classList.toggle('searching',show);
  if (show) query.focus();
  else query.blur();
}
$('showSearch').onclick = () => search(!document.body.classList.contains('searching'));
query.oninput = () => change({}, {posts:feed});
query.onkeydown = e => {if (e.key === 'Enter') search(false)};
$('pager').onchange = e => goToPage(+e.target.value);
window.addEventListener('popstate',restore);
$('backTop').onclick = () => window.scrollTo(0,0);
window.addEventListener('scroll',() => {
  $('backTop').hidden = scrollY < innerHeight * .8;
},{passive:true});
document.addEventListener('keydown',e => {
  if (dialog.open || backupDialog.open) return;
  if (e.key === 'Escape') {
    if (!$('shade').hidden) drawer(false);
    else search(false);
  }
  if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && e.target !== query && $('shade').hidden) {
    e.preventDefault();
    search();
  }
});
document.addEventListener('click',e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if ('view' in d || 'cat' in d) {
    if (!$('shade').hidden) drawer(false);
    search(false);
    if ('view' in d) change({view:+d.view},{reset:true,push:true});
    else {
      change({topic:state.topic === +d.cat ? -1 : +d.cat},{reset:feed,push:true});
      window.scrollTo(0,0);
    }
  }
  if ('group' in d) {
    const i = +d.group;
    expanded.has(i) ? expanded.delete(i) : expanded.add(i);
    b.setAttribute('aria-expanded',expanded.has(i));
    $('area'+i).hidden = !expanded.has(i);
    updateFold();
    const area = $('area'+i);
    if (expanded.has(i)) {
      const rail = document.querySelector('.side-nav');
      const over = area.getBoundingClientRect().bottom - rail.getBoundingClientRect().bottom;
      if (over > 0) rail.scrollTop += Math.min(over+8,b.offsetTop-rail.scrollTop);
    }
  }
  if ('route' in d) change({route:d.route,track:'',order:''},{push:true});
  if ('kind' in d) {kind = d.kind; change({}, {posts:true})}
  if ('resetPosts' in d) change({},{reset:true,posts:true});
  if ('source' in d) change({post:d.source},{reset:true,push:true});
  if ('clear' in d) {
    if (d.clear === 'all' || d.clear === 'query') {query.value = ''; search(false)}
    if (d.clear === 'all') change({route:state.route},{reset:true});
    else change(d.clear === 'query' ? {} : {[d.clear]:defaults[d.clear]});
  }
  if ('page' in d) goToPage(+d.page);
  if ('open' in d) {
    const id = +d.open;
    const hide = opened.has(id);
    hide ? opened.delete(id) : opened.add(id);
    b.setAttribute('aria-expanded',!hide);
    const content = $('answer'+id);
    content.hidden = hide;
    content.innerHTML = hide ? '' : answer(byId.get(id));
    updateExpand();
    if (!hide && content.getBoundingClientRect().bottom > innerHeight) b.scrollIntoView({block:'start'});
  }
  if ('star' in d) toggleStar(b,+d.star);
  if ('state' in d) assess(+d.id,+d.state);
  if ('close' in d) dialog.close();
  if ('begin' in d) begin();
  if ('reveal' in d) showStep(true);
  if ('resume' in d) showStep();
  if ('undo' in d) undo();
  if ('retry' in d) startRound(round.marks.filter(m => m.state === 2).map(m => m.id),'复习练习');
});
restore();
