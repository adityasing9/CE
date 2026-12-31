const {findTrace,findSets,mistakes}=require('./dist/find.js'),assert=require('node:assert/strict')
const t=findTrace(findSets[0])
assert.deepEqual(t.map(s=>s.h),[Array(4).fill('Ø'),findSets[0][0][0],findSets[0][0][0],['Masters','?','Python','Good'],['Masters','?','Python','?']])
assert.deepEqual(mistakes(t[1].h,t[4].h),[1,3])
assert.deepEqual(mistakes(t[4].h,t[4].h),[])
assert.deepEqual(findTrace(findSets[2]).at(-1).h,t[1].h)
let tested=0
function check(data){
 const pos=data.filter(r=>r[1])
 const expected=[0,1,2,3].map(j=>!pos.length?'Ø':pos.every(([x])=>x[j]===pos[0][0][j])?pos[0][0][j]:'?')
 assert.deepEqual(findTrace(data).at(-1).h,expected)
 tested++
 if(data.length<5)for(const r of [...findSets[0],findSets[1][2]])check([...data,r])
}
check([])
console.log(tested,'Find-S traces passed')
