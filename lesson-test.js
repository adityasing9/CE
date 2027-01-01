const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const elements={}
const ctx=vm.createContext({assert,location:{hash:''},document:{querySelector:key=>elements[key]??={insertAdjacentHTML(){},scrollIntoView(){}}}})
for(const file of ['engine','app','exam','lesson','find'])vm.runInContext(fs.readFileSync('dist/'+file+'.js','utf8'),ctx)
vm.runInContext(`
for(const find of [false,true]){
 finding=find
 for(const data of find?findSets:sets){
 const states=find?findTrace(data):trace(dom,data)
 data.forEach((r,i)=>{
 const html=lesson(data,states,i+1,find)
 assert.ok(html.includes('Result after example '+(i+1)))
 assert.ok(!html.includes('undefined'))
 })
 }
 page=0;render();assert.match(out.innerHTML,/id=walkthrough/)
 page=1;render();assert.match(out.innerHTML,/Explain example 2 step by step/)
 page=3;render();assert.doesNotMatch(out.innerHTML,/class=lesson/)
 if(find)fcheck();else submitExam()
 assert.match(out.innerHTML,/Explain example 1 step by step/)
}
finding=false;page=0;go(4)
assert.ok(out.innerHTML.includes("Color = Blue AND Type = Economy"))
assert.ok(out.innerHTML.includes('Drop it. Every vehicle matching this rule already matches <b>Color = Blue'))
assert.ok(out.innerHTML.includes('Origin = Japan AND Type = Economy'))
assert.ok(out.innerHTML.includes('Use Japan to exclude USA'))
const neg=[sets[0][1]]
assert.ok(lesson(neg,trace(dom,neg),1).includes('No positive example'))
finding=true;jump(2);assert.ok(out.innerHTML.includes('Skip this negative example'))
jump(3);assert.ok(out.innerHTML.includes('Differs · use ?'))
`,ctx)
console.log('Step explanations, worked problems and exam visibility passed')
