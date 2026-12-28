'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname,'../guide/progress-backup.js');
const known = new Set([1,2,3,4]);
const format = 'agent-atlas-progress';
const payload = records => ({format,version:1,records});
function api() {
  assert(fs.existsSync(file),'progress backup is not implemented');
  return require(file);
}

test('exports only supported nonempty progress and favorites', () => {
  const {exportProgress} = api();
  assert.deepEqual(exportProgress({'1':{state:3,star:true},'2':{state:0,star:false},'3':{state:2},'4':{star:true},'5':{state:2}},known),payload({'1':{state:3,star:true},'3':{state:2},'4':{star:true}}));
});
test('preview adds missing states, unions favorites and preserves conflicting local states',()=>{
  const {previewImport} = api();
  const current = {'1':{state:3,star:true},'2':{state:2},'4':{state:0}};
  const input = payload({'1':{state:2},'2':{star:true},'3':{state:3,star:true},'4':{state:2}});
  const result = previewImport(JSON.stringify(input),current,known);
  assert.deepEqual(result,{records:{'1':{state:3,star:true},'2':{state:2,star:true},'3':{state:3,star:true},'4':{state:2}},newStates:2,newStars:2,conflicts:1});
  assert.deepEqual(current,{'1':{state:3,star:true},'2':{state:2},'4':{state:0}},'preview never mutates current state');
});
test('rejects malformed, unsupported and foreign records atomically',()=>{
  const {previewImport} = api();
  for(const invalid of ['{broken',JSON.stringify({format:'other',version:1,records:{}}),JSON.stringify({...payload({}),version:2}),JSON.stringify(payload([])),JSON.stringify(payload({'5':{state:2}})),JSON.stringify(payload({'01':{state:2}})),JSON.stringify(payload({'1':{state:'3'}})),JSON.stringify(payload({'1':{star:1}})),JSON.stringify(payload({'1':{extra:'hidden'}})),'{"format":"agent-atlas-progress","version":1,"records":{"__proto__":{"state":3}}}']) {
    assert.throws(()=>previewImport(invalid,{},known));
  }
  assert.equal(Object.prototype.state,undefined);
});
test('does not transfer a round or overwrite any marked state on repeat import',()=>{
  const {previewImport} = api();
  assert.throws(()=>previewImport(JSON.stringify({...payload({}),round:{ids:[1]}}),{},known));
  const result = previewImport(JSON.stringify(payload({'1':{state:3,star:true}})),{'1':{state:3,star:true}},known);
  assert.deepEqual(result,{records:{'1':{state:3,star:true}},newStates:0,newStars:0,conflicts:0});
});
