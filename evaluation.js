// node evaluation.js | run beside prototype.html with Node 18+
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict')
const app=fs.readFileSync('prototype.html','utf8')
const engine=app.split('// ENGINE START')[1].split('// ENGINE END')[0]
const box={};vm.runInNewContext(engine,box)
const names=['cart','bank','tracking','hold']
let seed=2511442
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
// Cause first. Each row specifies the independent chance that an observed flag is positive.
// The stress set adds coincidental releases, false alarms and missing evidence.
const sets={
 normal:[[.94,.77,.86,.04,.05],[.08,.22,.03,.88,.06],[.84,.28,.03,.04,.89],[.45,.35,.04,.04,.04]],
 noisy:[[.78,.55,.63,.19,.15],[.31,.45,.12,.71,.14],[.70,.53,.15,.09,.69],[.53,.44,.18,.16,.18]]}
const rules=x=>x[3]?1:x[4]?2:x[0]&&x[1]?0:3
const checks=x=>x[2]+x[3]+x[4]!==1?3:x[3]?1:x[4]?2:x[0]?0:3
let csv=['id,set,fewer_opens,recent_change,replay_improved,bank_alert,tracking_mismatch,truth,simple_rule,guarded_rule,model'],out={}
for(const [name,probs] of Object.entries(sets)){
 const M=()=>Array.from({length:4},()=>Array(4).fill(0))
 const counts=[M(),M(),M()]
 for(let i=0;i<400;i++){
  let truth=i%4,x=probs[truth].map(p=>Number(random()<p))
  let guesses=[rules(x),checks(x),box.predict(x)]
  guesses.forEach((p,k)=>counts[k][truth][p]++)
  csv.push([name+'-'+(i+1),name,...x,names[truth],...guesses.map(g=>names[g])].join(','))
 }
 out[name]=counts.map((matrix,i)=>({method:['simple','guarded','model'][i],correct:matrix.reduce((a,r,i)=>a+r[i],0),falseCart:matrix.slice(1).reduce((a,r)=>a+r[0],0),missedCart:100-matrix[0][0],matrix}))
}
for(let j=0;j<32;j++){
 let x=[0,1,2,3,4].map(k=>(j>>k)&1)
 if(x.slice(2).reduce((a,b)=>a+b)!==1)assert.equal(box.predict(x),3)
 if(box.eligible(x,true,true))assert(x[0]&&x[2]&&!x[3]&&!x[4])
 assert(!box.eligible(x,false,true)&&!box.eligible(x,true,false))
}
assert.equal(box.measure(500,160,240,1500).extra,120000)
assert.equal(box.measure(500,160,150,1500).extra,-15000)
assert.equal(box.measure(500,160,160,1500).extra,0)
assert.equal(box.replay(6).before,4);assert.equal(box.replay(6).after,10)
assert.equal(box.replay(0).before,10)
fs.writeFileSync('incidents.csv',csv.join('\n')+'\n')
fs.writeFileSync('results.json',JSON.stringify(out,null,2)+'\n')
console.log(JSON.stringify(out))
