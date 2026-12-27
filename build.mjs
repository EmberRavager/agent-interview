import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

const {rows,cats,sources,groups,references,layers,tracks,quick} = JSON.parse(readFileSync('guide/bank.js','utf8').replace(/^const bank = /,'').replace(/;\s*$/,''));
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
const picked=tracks.flatMap(t=>t[2]);
assert.equal(new Set(picked).size,65);
assert.equal(new Set(quick).size,15);
assert(quick.every(id=>picked.includes(id)));
assert(tracks.every(t=>t[2].some(id=>quick.includes(id))));
assert.equal(new Set(picked.map(id=>rows[id-1].s)).size,20);
const sample = rows.find(r => r.id === 41);
const followUp = rows.find(r => r.id === 44);
const sourceCount = new Set(picked.map(id => rows[id - 1].s)).size;
const site = 'https://emberravager.github.io/agent-interview/guide/';
let intro = `# Agent Atlas

**国内 Agent 工程师面试题库** · ${rows.length} 道题 · ${cats.length} 个专题 · ${all.length} 篇公开面经

[在线练习](${site}) · [考前速刷 ${quick.length} 题](guide/selected.md) · [只看四层调研题](${site}?review=1) · [面经来源](guide/sources.md) · [纠错与投稿](https://github.com/EmberRavager/agent-interview/issues/new)

## 先答一道题

> **[第 ${sample.id} 题](guide/selected.md#pick${sample.id})**　${sample.q}

如果第一个请求已经创建了工单，第二次请求又会发生什么？先给出你的判断，再展开参考答案。

<details>
<summary>看参考回答和一个追问</summary>

${sample.a}

对照[原题与依据](guide/selected.md#pick${sample.id})，检查你的方案依赖下游提供哪些能力。

**追问**　同一项任务先后交给了两个 Worker。[${followUp.q}](guide/selected.md#pick${followUp.id})

</details>

## 三种练法

| 今天的目标 | 建议入口 | 怎么练 |
| --- | --- | --- |
| 临近面试，快速找盲点 | [速刷 ${quick.length} 题](guide/selected.md) | 每题用一分钟讲清判断、理由和边界，再对照答案。 |
| 把零散知识串成项目经验 | [${tracks.length} 组场景 · 精选 ${new Set(picked).size} 题](guide/selected.md) | 从 ${sourceCount} 篇社区帖子选题，围绕同一场景连续追问。 |
| 核对一个技术结论 | [四层调研题集](${site}?review=1) | 从答案追到文档、源码、研究和工程实践，找出适用条件。 |

[在线版](${site})支持按公司、专题、来源和本期新增筛选，也可以从结果中随机抽取最多 10 题。收藏和进度保存在当前浏览器。

## 题目和答案分别从哪里来

题干根据公开面经转述，保留会影响解法的条件。题源说明问题的出处，**参考回答由 AI 撰写**，可用于自测。面试经历未逐一独立核实，部分原帖只开放节选。

${summary}
**第 03 期回答进度**　${reviewed.length} / ${rows.length} 题完成四层资料对照，${rows.length - reviewed.length} 题待复核。可查阅 [${refs.length} 份技术资料](guide/research.md)。

| 查阅顺序 | 要核对的事 |
| --- | --- |
| P0 · 官方文档与工程博客 | 接口或框架承诺了什么，在哪些版本成立？ |
| P1 · 开源实现与测试 | 代码如何处理失败和边界条件？ |
| P2 · 论文、技术报告与评测 | 实验设置能否支持这个结论？ |
| P3 · 国内工程实践 | 真实部署时做了哪些取舍，前提能否迁移？ |

同一团队的多份材料可能共享证据。工程选型包含编辑判断，论文阅读范围和源码文件指纹见资料索引。本库没有逐一复现实验或验证企业生产效果。

## 按考点复习

点击专题可直接阅读 Markdown 版。最后一列给出一道真实收录的题目。
`;
for(const [name,topics] of groups){
intro+='\n### '+name+' · '+rows.filter(r=>topics.includes(r.c)).length+' 题\n\n| 专题 | 题数 | 已对照四层资料 | 面试问题举例 |\n| --- | ---: | ---: | --- |\n';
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
intro += `
## 纠错与贡献

[提交问题](https://github.com/EmberRavager/agent-interview/issues/new)时，请附题号、具体争议和可公开查阅的出处。投稿请标出原帖里的问题位置，去除隐私和保密内容。收录时合并同类题，保留改变解法的追问，不收录自拟预测题。

<details>
<summary>维护题库和重新生成文档</summary>

1. 在 [bank.js](guide/bank.js) 的题目数组末尾追加条目，保留历史 ID，以免读者的收藏失效。
2. 新增或修改答案时，分别核对四层资料。在 \`references\` 记录名称、网址与层级，源码补充 Git blob，研究补充阅读范围和发现。按顺序填写四个 \`evidence\` 引用及 \`reviewed\` 日期。
3. 在仓库根目录运行 \`node build.mjs\`。检查生成的主页、专题、精选和资料索引，并核对在线版的期次与统计。主页由脚本生成，调整结构请修改 \`build.mjs\`。
4. \`legacy-answers.json\` 仅保留旧版待复核问答的指纹。请勿更新指纹绕过复核。自动校验会检查字段与指纹，引用是否切题仍需人工判断。

</details>

<details>
<summary>收录历史</summary>

- 第 03 期新增 500 道（501–1000），重排为 ${groups.length} 个方向、${cats.length} 个专题，保留题号和收藏。
- 第 02 期新增 400 道（101–500），补充模型、数据库、并发、算法和项目复盘等内容。工程基础题来自涉及 Agent 的开发、全栈及算法岗位面经。
- 第 01 期收录 100 道（001–100）。

计划每两周检索一次公开面经，优先更新过时答案、补充新考点和核对原帖。

</details>
`;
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
