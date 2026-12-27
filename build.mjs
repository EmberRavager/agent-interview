import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';

const {rows,cats,sources} = JSON.parse(readFileSync('guide/bank.js','utf8').replace(/^const bank = /,'').replace(/;\s*$/,''));
const slugs='architecture retrieval context tools runtime evaluation harness coordination scenarios engineering models storage java systems coding projects'.split(' ');
const all=Object.entries(sources);
assert.equal(cats.length,slugs.length);
assert.equal(new Set(rows.map(r=>r.q)).size,rows.length);
assert.equal(new Set(all.map(([,x])=>x.url)).size,all.length);
rows.forEach((r,i)=>{
  assert.equal(r.id,i+1);
  assert(r.a && r.q && sources[r.s] && cats[r.c]);
  assert(!/[<>]/.test(r.q+r.a));
});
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
intro+='**第 02 期 · '+rows.length+' 题，'+cats.length+' 个专题，'+all.length+' 篇来源**\n\n'+summary;
intro+='\n题源包括个人自述及第三方复盘，未独立验证面试经历。题干为转述，部分原帖只开放节选。模型回答可用于自测，欢迎补充不同解法。\n\n';
intro+='## 按考点复习\n\n在线版可按公司、专题、本期新增或来源类型筛题，也可以从结果中随机抽取最多 10 题。收藏和进度保存在当前浏览器。\n\n| 专题 | 题数 | 面试问题举例 |\n| --- | ---: | --- |\n';
cats.forEach((c,i)=>{
  const group=rows.filter(r=>r.c===i), path=topicPath(i);
  intro+='| ['+c+']('+path+') | '+group.length+' | '+group.at(-1).q+' |\n';
  let content='# '+c+' · '+group.length+' 题\n\n[专题目录](README.md) · [面经来源](sources.md)\n';
  for(const r of group){
    const x=sources[r.s];
    content+='\n## '+String(r.id).padStart(3,'0')+'　'+r.q+'\n\n**AI 参考回答**　'+r.a+'\n\n['+x.name+' · '+label(x)+']('+x.url+')\n';
  }
  writeFileSync(path,content);
});
intro+='\n## 更新记录与收录规则\n\n- 第 02 期新增 400 道（101–500），新增模型与训练、数据库与中间件、Java 与并发、网络与操作系统、算法与手写题、项目复盘。工程基础题来自涉及 Agent 的开发、全栈及算法等岗位面经。\n- 第 01 期收录 100 道（001–100），原有题号保持不变。\n\n计划每两周检索一次公开面经，长期目标为 500–1000 道有出处的题。合并同类问题，保留改变解法的追问，不收录自拟预测题。投稿请提供公开出处和问题位置，隐去个人隐私和保密内容。\n\n维护时在 [bank.js](guide/bank.js) 末尾追加题目，保留历史 ID。运行 node build.mjs 校验数据并同步 Markdown，再核对网页页头的期次和统计。\n';
writeFileSync('README.md',intro);
writeFileSync('guide/README.md',intro.replaceAll('](guide/',']('));
writeFileSync('guide/sources.md',links+'\n部分原帖检索线索来自 [Agent Interview Hub](https://github.com/Zchary1106/agent-interview-hub) 和 [Agent 岗位面试题解](https://github.com/yimengyisheng/agent-interview-qa)。\n');
console.log(rows.length,all.length,cats.length);
