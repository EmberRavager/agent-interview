'use strict';

// Stable question IDs are the only portable identity. There is no server or
// timestamp to resolve conflicting self-assessments, so preserve local marks.
const atlasProgress = (() => {
  const format = 'agent-atlas-progress';
  const version = 1;
  const marked = state => state === 2 || state === 3;
  const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const known = (id, ids) => /^[1-9]\d*$/.test(id) && ids.has(Number(id));

  function exportProgress(current, ids) {
    if (!object(current)) throw new Error('当前进度格式无效');
    const records = {};
    for (const [id, record] of Object.entries(current)) {
      if (!known(id, ids) || !object(record)) continue;
      const clean = {};
      if (marked(record.state)) clean.state = record.state;
      if (record.star === true) clean.star = true;
      if (Object.keys(clean).length) records[id] = clean;
    }
    return {format, version, records};
  }

  function previewImport(text, current, ids) {
    const input = JSON.parse(text);
    if (!object(input) || input.format !== format || input.version !== version ||
        !object(input.records) || Object.keys(input).some(k => !['format','version','records'].includes(k))) {
      throw new Error('备份格式或版本不受支持');
    }
    if (!object(current)) throw new Error('当前进度格式无效');
    const records = {...current};
    let newStates = 0, newStars = 0, conflicts = 0;
    for (const [id, incoming] of Object.entries(input.records)) {
      if (!known(id, ids)) throw new Error('备份包含当前题库没有的题号：' + id);
      if (!object(incoming) || Object.keys(incoming).some(k => !['state','star'].includes(k)) ||
          ('state' in incoming && ![0,2,3].includes(incoming.state)) ||
          ('star' in incoming && typeof incoming.star !== 'boolean')) {
        throw new Error('第 ' + id + ' 题的记录格式无效');
      }
      const old = records[id] ?? {};
      if (!object(old)) throw new Error('本机第 ' + id + ' 题的记录格式无效');
      const merged = {...old};
      if (marked(incoming.state)) {
        if (!marked(old.state)) {merged.state = incoming.state; newStates++}
        else if (old.state !== incoming.state) conflicts++;
      }
      if (incoming.star === true && old.star !== true) {merged.star = true; newStars++}
      if (Object.keys(merged).length) records[id] = merged;
    }
    return {records, newStates, newStars, conflicts};
  }

  return {exportProgress, previewImport};
})();
if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') module.exports = atlasProgress;
