const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const app=fs.readFileSync('prototype.html','utf8').split('<script>')[1].split('</script>')[0]
// Minimal event target for exercising the same local click handler and decision logic.
const node=()=>({querySelectorAll:()=>[],replaceChildren(){},handlers:[],addEventListener(k,f){this.handlers.push(f)},click(){let stop=false;for(const f of this.handlers){f({stopImmediatePropagation(){stop=true}});if(stop)break}}})
const ui={},context=vm.createContext({document:{getElementById:id=>ui[id]??=node(),createElement:node,querySelectorAll:()=>[]},window:{},setTimeout,clearTimeout})
const run=js=>vm.runInContext(js,context)
run(app)
const path=(...steps)=>{for(const a of ['reset',...steps])run('act("'+a+'")')}
const review=['look','test','plan','small'],trial=[...review,'approve']
for(let a of ['revoke','fallback']){path(...review,a,'approve');assert(run('!active && s===2'))}
path('look','quiet','plan','small','approve');assert(run('!active && s===2'))
path(...trial,'case1');assert(run('active && s===5'));run('act("rollback")')
for(const a of ['mismatch','harm','rollback']){path(...trial,a);assert(run('!active && s===8 && ending===null'))}
path(...trial,'flat','finish');assert(run('ending.extra===0'))
path(...trial,'results','finish');assert(run('ending.extra===120000 && pair.before===4 && pair.after===10'))
path('look','test','plan','large','approve','results','finish');assert(run('ending.extra===240000'))
for(const a of ['case1','case2','case3']){path(a,'approve');assert(run('!active && s===7'))}
path(...review,'send');assert(run('s===10 && !active'))
console.log('Workflow checks passed')
// Advance the same tour callbacks with a deterministic clock.
const queue=[]
context.setTimeout=(fn,ms)=>{queue.push([ms,fn]);return queue.length}
run('tour()')
assert.equal(queue.length,9)
for(const [ms,fn] of queue){fn();assert.equal(run('s'),[1,2,3,4,5,6,9,7,7][ms/10000-1])}
assert(run('!active && !playing'))
assert.equal(queue.at(-1)[0],90000)
console.log('Tour steps and 90s schedule passed')
