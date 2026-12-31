const trace=require('./dist/engine'),assert=require('node:assert/strict')
const dom=[['a','b'],['1','2']],xs=dom[0].flatMap(a=>dom[1].map(b=>[a,b]))
const H=[null,...['a','b','?'].flatMap(a=>['1','2','?'].map(b=>[a,b]))]
const matches=(h,x)=>!!h&&h.every((v,i)=>v==='?'||x[i]===v)
const sup=(h,k)=>xs.every(x=>!matches(k,x)||matches(h,x))
let n=0
function check(rows){
 const valid=H.filter(h=>rows.every(([x,y])=>matches(h,x)===y))
 const max=valid.filter(h=>!valid.some(k=>k!==h&&sup(k,h)))
 const min=valid.filter(h=>!valid.some(k=>k!==h&&sup(h,k)))
 const {s,g}=trace(dom,rows).at(-1)
 assert.deepEqual(new Set(g),new Set(max));assert.deepEqual(s,min[0]??null);n++
 if(rows.length<5)for(const x of xs)for(const y of [true,false])check([...rows,[x,y]])
}
check([])
console.log(n,'exhaustive checks passed')
const source=require('fs').readFileSync('dist/app.js','utf8')
eval(source.slice(source.indexOf('const names='),source.indexOf('let index='))+`
const result=trace(dom,sets[0])
assert.deepEqual(result.map(t=>t.g.length),[1,1,4,2,2,1])
assert.deepEqual(result.at(-1).s,['Japan','?','?','?','Economy'])
assert.deepEqual(result.at(-1).g,[result.at(-1).s])
assert.deepEqual(trace(dom,sets[2]).at(-1).g,[])
console.log('Vehicle and conflict checks passed')`)
const grade=require('./dist/exam')
eval(source.slice(source.indexOf('const names='),source.indexOf('let index='))+`
for(const set of sets)for(const t of trace(dom,set)){
 const a={s:t.s,g:[...t.g].reverse(),empty:!t.g.length}
 assert.ok(grade(a,t).s&&grade(a,t).g)
 if(t.g.length){
 assert.equal(grade({...a,g:[...a.g,a.g[0]]},t).g,false)
 assert.equal(grade({...a,g:a.g.slice(1)},t).g,false)
 }
 assert.equal(grade({...a,empty:!a.empty},t).s,false)
}
assert.deepEqual(grade({s:null,g:[dom.map(()=>'?')],empty:false},trace(dom,sets[0])[1]).fixes,[0,1,2,3,4])
console.log('Exam grading passed')
`)
