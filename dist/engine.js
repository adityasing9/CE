const covers=(h,x)=>h!==null&&h.every((a,i)=>a==='?'||a===x[i])
function trace(dom,rows){
 let s=null,g=[dom.map(()=>'?')],states=[{s,g}]
 for(const [x,pos] of rows){
 let why=[]
 if(!g.length)why.push('No rules remain. Adding another example cannot restore a rule that already failed.')
 else if(pos){
 const old=g.length, lost=g.filter(h=>!covers(h,x))
 g=g.filter(h=>covers(h,x))
 why.push(old===g.length?'G already accepts this row, so keep every rule.':'Remove '+(old-g.length)+' from G because those rules reject this positive row.')
 if(lost.length&&lost.length<=4)why.push({lost})
 if(s===null){s=x;why.unshift('Copy all values into S to accept the first positive row.')}
 else {
 const edits=[]
 s=s.map((v,i)=>{if(v==='?'||v===x[i])return v;edits.push([i,v,x[i]]);return '?'})
 why.unshift(edits.length?edits:'S already accepts this row. Keep it unchanged.')
 }
 if(!g.length||!g.some(h=>covers(h,s)))g=[]
 }else{
 const prior=g,next=[],removed=g.filter(h=>covers(h,x)).length
 for(const h of g){
 if(!covers(h,x)){next.push(h);continue}
 next.push(...specializations(dom,h,x,s))
 }
 const unique=[...new Map(next.map(h=>[JSON.stringify(h),h])).values()]
 g=unique.filter(h=>!unique.some(k=>k!==h&&covers(k,h)))
 if(!s&&!g.length)g=[null]
 why.push(covers(s,x)?'S accepts this negative row. Every more general rule also accepts it.':'S already rejects this row. Keep it unchanged.')
 why.push(removed?'Replace '+removed+' matching G rule'+(removed===1?'':'s')+'. Try fixing one attribute to exclude this row. Keep only the broadest rules that still accept every positive row.':'Every G rule already rejects this row, so G stays the same.')
 if(removed&&g.length&&g.length<=4&&g[0])why.push({added:g.filter(h=>!prior.includes(h))})
 }
 if(!g.length)s=null
 states.push({s,g,why})
 }
 return states
}
if(typeof module!=='undefined')module.exports=trace

function specializations(dom,h,x,s){
 const next=[]
 h.forEach((a,i)=>{
  if(a!=='?')return
  for(const v of dom[i])if(v!==x[i]&&(!s||s[i]===v))next.push(h.with(i,v))
 })
 return next
}
