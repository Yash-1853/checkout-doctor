// Run with node lab.test.js. The UI adapter simulates DOM click propagation, storage and time.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const code=fs.readFileSync('lab.html','utf8').split('<script>')[1].split('</script>')[0]
const nodes={},clock=new Map()
let serial=0
const sandbox=vm.createContext({document:{getElementById(id){return nodes[id]??={}},createElement(){return {handlers:[],addEventListener(k,f){this.handlers.push(f)},click(){let halt=false;for(let f of this.handlers){f({stopImmediatePropagation:()=>halt=true});if(halt)break}}}}},window:{},localStorage:{getItem(){return '[]'},setItem(){}},setTimeout:(f,ms)=>{clock.set(++serial,[f,ms]);return serial},clearTimeout:key=>clock.delete(key)})
const run=x=>vm.runInContext(x,sandbox),check=x=>assert(run(x),x),act=(...steps)=>steps.forEach(a=>run("move('"+a+"')"))
run(code)
for(let k of ['healthy','cart','bank','tracking','mixed']){run("loadCase('"+k+"')");check("d.route==='"+k+"'")}
const start=()=>{run("loadCase('cart')");act('tap','investigate','replay');check("basket==='blocked' && phase==='approve' && pair.first===4 && pair.second===10")}
start();act('permission','approve');check('!flag');act('permission','fallback','approve');check('!flag')
act('fallback','approve','standard');check("phase==='run'");act('tap','pay');check("basket==='paid'");act('standard');check("result.gross===120000&&!flag");act('tap');check("basket==='blocked'")
for(let action of ['mismatch','stop','harm','expiry']){start();act('approve','tap',action);check("phase==='stopped'&&!result&&!flag")}
start();act('cap','approve','tap','flat');check('result.gross===0&&result.n===1000')
run("loadCase('cart')");act('investigate','quiet','approve');check("phase==='refer'&&!flag")
run("loadCase('upload',parseCSV(fixture('cart').replace('850,580','753,580')))");act('investigate','replay','approve');check("phase==='refer'&&!flag&&d.top.gap===597")
assert.throws(()=>run("parseCSV('a,b')"))
run('tour()');for(const [f,ms] of [...clock.values()].sort((a,b)=>a[1]-b[1]))if(ms<=90000)f()
check("!flag&&!playing&&result.gross===120000&&vote===''&&reviews.length===0&&tab===2")
console.log('Pass: incident routing, consent, mobile replay, payment, restored path, guardrails, flat trial, imported incidents, timed tour.')
act('tab0','helpful');check("reviews.length===1")
for(const k of ['cart','bank','tracking','mixed','healthy']){
 sandbox.sample=fs.readFileSync(k+'.csv','utf8')
 run("loadCase('upload',parseCSV(sample))");check("d.route==='"+k+"'&&!ready()")
}
;(async()=>{
 await run('explain()')
 assert.match(nodes.explanation.textContent,/Rule summary/)
 sandbox.window.LanguageModel={availability:async()=>'available',create:async()=>({prompt:async()=>'Test draft'})}
 await run('explain()')
 assert.match(nodes.explanation.textContent,/Test draft/)
 check('!flag')
 console.log('Pass: feedback isolation, bundled CSV files, model fallback and stub.')
})().catch(e=>{console.error(e);process.exitCode=1})
