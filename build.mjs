import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

const {rows,cats,sources,groups,references,layers} = JSON.parse(readFileSync('guide/bank.js','utf8').replace(/^const bank = /,'').replace(/;\s*$/,''));
const slugs='architecture retrieval context tools runtime evaluation harness coordination scenarios engineering models storage java systems coding projects inference security prompts ranking frameworks multimodal tuning python frontend deployment recommendation'.split(' ');
const all=Object.entries(sources);
assert.equal(cats.length,slugs.length);
assert.deepEqual(groups.flatMap(g=>g[1]).sort((a,b)=>a-b),cats.map((_,i)=>i));
assert(rows.length>=1000);
assert.equal(new Set(rows.map(r=>r.q)).size,rows.length);
assert.equal(new Set(all.map(([,x])=>x.url)).size,all.length);
rows.forEach((r,i)=>{
  assert.equal(r.id,i+1);
  assert(r.a && r.q && sources[r.s] && cats[r.c]);
  assert(!/[<>]/.test(r.q+r.a));
});
// Only the unchanged, explicitly listed legacy Q&A may remain pending.
const pendingBaseline=JSON.parse(readFileSync('legacy-answers.json','utf8'));
const fingerprint=r=>createHash('sha256').update(JSON.stringify([r.id,r.q,r.a])).digest('hex');
const reviewed=rows.filter(r=>r.evidence);
const refs=Object.values(references);
assert.equal(layers.length,4);
assert.equal(new Set(refs.map(x=>x.url)).size,refs.length);
for (const x of refs) {
  assert(x.name && new URL(x.url).protocol==='https:');
  if(x.layer===1)assert(/^[0-9a-f]{40}$/.test(x.blob));
  if(x.layer===2)assert(x.scope && x.finding);
}
for(const r of rows){
  assert.equal(Boolean(r.evidence),Boolean(r.reviewed));
  if(!r.evidence){
    assert.equal(fingerprint(r),pendingBaseline[r.id],
      '题号 '+r.id+' 的新增或修改需补充四层 evidence 和 reviewed 日期');
    continue;
  }
  assert.deepEqual(r.evidence.map(k=>references[k]?.layer),[0,1,2,3],String(r.id));
  assert.equal(new Date(r.reviewed).toISOString().slice(0,10),r.reviewed);
}
function evidence(r){
 if(!r.evidence)return '\n\n*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*';
 return '\n\n**回答依据 · '+r.reviewed+'**\n\n'+r.evidence.map(k=>{
   const x=references[k];
   return '- '+layers[x.layer]+'　['+x.name+']('+x.url+')'+(x.scope?'（'+x.scope+'）'+x.finding:'');
 }).join('\n');
}
const topicPath=i=>'guide/'+String(i+1).padStart(2,'0')+'_'+slugs[i]+'.md';
const label=x=>x.kind==='面经整理'?'面灵面经 · 二次整理':x.url.includes('linux.do')?'LINUX DO · 帖子':'牛客 · 帖子';
let summary='',links='# 面经来源\n\n[专题目录](README.md)\n\n公司、岗位和轮次以分享者或整理页的描述为准。下列数字表示选入本库的题数。不同链接可能来自相同作者或经历，不能用来推算面试频率。\n';
for (const kind of ['社区帖子','面经整理']){
  const pages=all.filter(([,x])=>x.kind===kind);
  const n=rows.filter(r=>sources[r.s].kind===kind).length;
  summary+='- **'+kind+'**　'+pages.length+' 篇，'+n+' 题。'+(kind==='社区帖子'?'链接到牛客或 LINUX DO 的公开帖子，包含个人自述和社区作者整理。':'链接到面灵面经转述页，未逐条核对最初发帖人的原文。')+'\n';
  links+='\n## '+kind+' · '+n+' 题\n\n';
  for(const [key,x] of pages){
    const group=rows.filter(r=>r.s===key);
    assert(group.length && /^https:\/\/(www\.nowcoder\.com|linux\.do|mj\.mianlingai\.com)\//.test(x.url));
    links+='- ['+x.title+']('+x.url+') · '+group.length+' 题 · '+group.map(r=>'#'+r.id).join('、')+'\n';
  }
}
let intro='# Agent Atlas · 国内 Agent 工程师面试题库\n\n[在线刷题与自测](https://emberravager.github.io/agent-interview/guide/) · [查看面经来源](guide/sources.md) · [纠错与投稿](https://github.com/EmberRavager/agent-interview/issues/new)\n\n';
intro+='定期从国内公开面经中整理 Agent 工程师面试问题。保留影响解法的条件，附简短 AI 参考回答和题源链接。\n\n';
intro+='**第 03 期 · '+rows.length+' 题，'+cats.length+' 个专题，'+all.length+' 篇来源**\n\n'+summary;
intro+='\n题源包括个人自述及第三方复盘，未独立验证面试经历。题干为转述，部分原帖只开放节选。模型回答可用于自测，欢迎补充不同解法。\n\n';
intro+='## 回答依据\n\n[四层调研题集](https://emberravager.github.io/agent-interview/guide/?review=1) · '+reviewed.length+' / '+rows.length+' 题已按四层资料重写，'+(rows.length-reviewed.length)+' 题待复核。共引用 '+refs.length+' 份技术资料。\n\n面经链接说明题目出处。回答另列官方文档、开源实现、论文或评测和国内开发实践。资料支持相应机制或提供对照案例，具体选型和排查步骤由编辑综合。论文标注阅读范围，工程示例包含国内开源团队的文档与实践，未独立复现实验或验证企业生产效果。源码链接可能随分支更新，[资料索引](guide/research.md) 记录了阅读时的文件指纹。\n\n';
intro+='## 按考点复习\n\n在线版可按公司、专题、本期新增或来源类型筛题，也可以从结果中随机抽取最多 10 题。收藏和进度保存在当前浏览器。\n';
for(const [name,topics] of groups){
intro+='\n### '+name+' · '+rows.filter(r=>topics.includes(r.c)).length+' 题\n\n| 专题 | 题数 | 已完成四层调研 | 面试问题举例 |\n| --- | ---: | ---: | --- |\n';
topics.forEach(i=>{
  const c=cats[i];
  const group=rows.filter(r=>r.c===i), path=topicPath(i);
  intro+='| ['+c+']('+path+') | '+group.length+' | '+group.filter(r=>r.evidence).length+' | '+group.at(-1).q+' |\n';
  let content='# '+c+' · '+group.length+' 题\n\n[专题目录](README.md) · [面经来源](sources.md)\n';
  for(const r of group){
    const x=sources[r.s];
    content+='\n## '+String(r.id).padStart(3,'0')+'　'+r.q+'\n\n**AI 参考回答**　'+r.a+evidence(r)+'\n\n['+x.name+' · '+label(x)+']('+x.url+')\n';
  }
  writeFileSync(path,content);
});
}
intro+='\n## 更新记录与收录规则\n\n- 第 03 期新增 500 道（501–1000），全库按 6 个方向、27 个专题重新编排，原题号及收藏记录保留。\n- 第 02 期新增 400 道（101–500），新增模型与训练、数据库与中间件、Java 与并发、网络与操作系统、算法与手写题、项目复盘。工程基础题来自涉及 Agent 的开发、全栈及算法等岗位面经。\n- 第 01 期收录 100 道（001–100），原有题号保持不变。\n\n计划每两周检索一次公开面经，优先更新过时答案、补充新考点和核对原帖。合并同类问题，保留改变解法的追问，不收录自拟预测题。投稿请提供公开出处和问题位置，隐去个人隐私和保密内容。\n\n新增或改写时先查阅四层材料，区分资料结论与自己的工程建议。在 references 记录资料名、URL 与层级，源码注明 Git blob，研究注明阅读范围及结论。每题按顺序填写四个 evidence 引用及 reviewed 日期。legacy-answers.json 仅记录本期尚未复核的原始问答指纹，不能用更新指纹跳过调研。构建校验检查字段和指纹，资料是否切题仍需逐条审核。\n\n维护时在 [bank.js](guide/bank.js) 末尾追加题目，保留历史 ID。运行 node build.mjs 校验数据并同步 Markdown，再核对网页页头的期次和统计。\n';
let log='# 回答的技术资料索引\n\n[专题目录](README.md) · [面经出处](sources.md)\n\n每题按四类资料分别核对技术机制、具体实现、研究边界和国内项目的应用方式。论文摘要只支持摘要明确给出的结论。开源实现记录 Git blob ID，可比对同一路径的文件是否已变更。各层资料可能来自同一团队，不能视为四次独立验证。\n';
layers.forEach((name,i)=>{
 log+='\n## '+name+'\n\n';
 for(const [k,x] of Object.entries(references)){
   if(x.layer!==i)continue;
   const linked=reviewed.filter(r=>r.evidence.includes(k));
   assert(linked.length);
   log+='- ['+x.name+']('+x.url+') '+(x.blob?' · Git blob \u0060'+x.blob+'\u0060':x.scope||'')+' · '+linked.map(r=>'#'+r.id).join('、')+'\n';
 }
});
writeFileSync('guide/research.md',log);
writeFileSync('README.md',intro);
writeFileSync('guide/README.md',intro.replaceAll('](guide/',']('));
writeFileSync('guide/sources.md',links+'\n部分原帖检索线索来自 [Agent Interview Hub](https://github.com/Zchary1106/agent-interview-hub) 和 [Agent 岗位面试题解](https://github.com/yimengyisheng/agent-interview-qa)。\n');
console.log(rows.length,all.length,cats.length);

const {tracks,quick}=JSON.parse(readFileSync('guide/bank.js','utf8').replace(/^const bank = /,'').replace(/;\s*$/,''));
const picked=tracks.flatMap(t=>t[2]);
assert.equal(new Set(picked).size,65);
assert.equal(new Set(quick).size,15);
assert(quick.every(id=>picked.includes(id)));
assert(tracks.every(t=>t[2].some(id=>quick.includes(id))));
assert.equal(new Set(picked.map(id=>rows[id-1].s)).size,20);
let guide='# Agent 工程师面试精选\n\n从 20 篇社区帖子选出 65 道题，按工程场景串联。除注明同一篇的案例外，分组为编辑编排，不代表面试顺序或出现频率。回答由 AI 撰写。\n\n## 考前速刷 15 题\n\n';
for(const id of quick)guide+='- ['+rows[id-1].q+'](#pick'+id+')\n';
for(const [name,focus,ids] of tracks){
 guide+='\n## '+name+'\n\n'+focus+'\n';
 for(const id of ids){
  const r=rows[id-1],s=sources[r.s];
  assert.equal(s.kind,'社区帖子');
  guide+='\n<a name="pick'+id+'"></a>\n\n### '+id+' · '+r.q+'\n\n'+r.a+evidence(r)+'\n\n['+s.name+' · '+label(s)+']('+s.url+')\n';
 }
}
writeFileSync('guide/selected.md',guide);
for(const path of ['README.md','guide/README.md']){
 const prefix=path==='README.md'?'guide/':'';
 writeFileSync(path,readFileSync(path,'utf8').replace('## 按考点复习','## 从这里开始\n\n[考前速刷 15 题与精选 65 题]('+prefix+'selected.md) · 从 20 篇社区帖子中选取可追溯、有工程取舍的题，按 10 组场景练习。网页默认展示完整题库，新增题排在前面。\n\n## 按考点复习'));
}
