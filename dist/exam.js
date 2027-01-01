function grade(a,state){
 const values=h=>h||Array(5).fill('Ø')
 const key=h=>values(h).join('|')
 const expected=new Set(state.g.map(key)),given=new Set()
 const extra=[],missing=[]
 a.g.forEach((h,i)=>{
  if(!expected.has(key(h))||given.has(key(h)))extra.push(i+1)
  given.add(key(h))
 })
 for(const h of state.g)if(!given.has(key(h)))missing.push(h)
 const fixes=values(state.s).map((v,i)=>values(a.s)[i]===v?'':i).filter(i=>i!=='')
 const empty=!state.g.length
 return {s:empty===a.empty&&(empty||!fixes.length),g:empty===a.empty&&(empty||(!extra.length&&!missing.length)),extra,missing,fixes}
}
if(typeof module!=='undefined')module.exports=grade
var run
function startExam(i){
 const data=i===3?rows:sets[i]
 run={i,data,signature:JSON.stringify(data),states:trace(dom,data),n:1,score:0}
 prepare()
}
function wildcardRule(){return dom.map(()=>'?')}
function prepare(){
 const r=run,old=r.states[r.n-1]
 const copy=h=>h?[...h]:names.map(()=>'Ø')
 r.a={s:copy(old.s),g:old.g.length?old.g.map(copy):[dom.map(()=>'?')],empty:!old.g.length}
 r.result=null;r.last=null;r.attempts=0
 exam()
}
function updateExam(){
 if(run.result)run.last=run.result
 run.result=null
 exam()
}
function submitExam(){
 const r=run,t=r.states[r.n]
 r.result=grade(r.a,t)
 if(!r.attempts++)r.score+=Number(r.result.s)+Number(r.result.g)
 exam()
 $('#feedback').scrollIntoView({block:'nearest'})
}
function advance(){
 if(run.n===run.data.length)run.finished=true
 else {run.n++;prepare()}
 exam()
 window.scrollTo(0,0)
}
function exam(){
 if(!run||run.i===3&&run.signature!==JSON.stringify(rows)){
  startExam(index===3&&rows.length?3:0);return
 }
 const r=run,{n,data,a,result:f,i}=r
 const total=data.length,prior=r.states[n-1],target=r.states[n],[x,y]=data[n-1]
 const ok=f&&f.s&&f.g
 const list=['Vehicles · BAI503 PYQ','Two constraints · Original','Conflict · Original']
 if(index===3&&rows.length)list.push('Custom · Simulator rows')
 const bar=`<div class="line examhead"><select aria-label="Exam dataset" onchange="startExam(+this.value)">${options(list,i)}</select><b>First try · ${r.score} / ${total*2}</b><button class=plain onclick="startExam(run.i)">${icon(6)} Restart</button></div>`
 if(r.finished){
 out.innerHTML=bar+`<article class=copy><b class=eyebrow>EXAM COMPLETE</b><h2>${r.score} / ${total*2} on your first attempts</h2><p>You solved all ${total} examples. Each correct boundary earned one point on the first check.</p><button class=primary onclick="startExam(run.i)">Try again</button></article>`
 return
 }
 const editor=(h,k)=>`<div class=pick>${h.map((v,j)=>{
 const choices=['?','Ø',...dom[j]]
 return `<label>${j===1?'Maker':names[j]}<select ${ok?'disabled':''} aria-label="${k<0?'S':'G '+(k+1)} ${names[j]}" onchange="( ${k<0?'run.a.s':'run.a.g['+k+']'} )[${j}]=this.selectedOptions[0].text;updateExam()">${options(choices,choices.indexOf(v))}</select></label>`
 }).join('')}</div>`
 const status=b=>f?'<span class="pill '+(b?'pos">Correct':'neg">Review')+'</span>':''
 const rules=h=>h.map(fmt).join(' · ')
 const fix=()=>target.g.length===0?'Both boundaries must be empty. Select “No consistent rule”.':a.empty?'Consistent rules still exist. Clear the checkbox and enter both boundaries.':''
 out.innerHTML=bar+`<div class="grid exam"><article><div class=line><h2>Example ${n} of ${total}</h2>${label(y)}</div>
 <p class=prompt>Update S and G after processing this vehicle.</p>
 <div class=vehicle>${x.map((v,j)=>'<div><small>'+names[j]+'</small><b>'+v+'</b></div>').join('')}</div>
 <div class=note><h3>Before example ${n}</h3><p class=blue>S · ${prior.g.length?fmt(prior.s):'∅'}</p><p style="color:#753dc2">G · ${rules(prior.g)||'∅'}</p></div>
 <p class=prompt>Start with the previous boundaries. Use <b>?</b> for any value and <b>Ø</b> in every slot for a rule that accepts nothing. Enter each G rule once, in any order.</p>
 <p class=sub>Earn one point per correct boundary on your first check. Retry as often as you need.</p>
 ${n>1?'<details class=note><summary>Earlier examples</summary>'+data.slice(0,n-1).map(([h,p],j)=>'<p>'+(j+1)+'. '+fmt(h)+(p?' +':' −')+'</p>').join('')+'</details>':''}
 </article><article><h2>Your answer</h2>
 <label class=empty><input type=checkbox ${a.empty?'checked':''} ${ok?'disabled':''} onchange="run.a.empty=this.checked;updateExam()"> No consistent rule (S = G = ∅)</label>
 <div class=boundary><div class=line><h3 class=title><span class=letter>S</span> Specific boundary</h3>${status(f?.s)}</div>${a.empty?'∅':editor(a.s,-1)}</div>
 <div class="boundary general"><div class=line><h3 class=title><span class=letter>G</span> General boundary</h3>${status(f?.g)}</div>
 ${a.empty?'∅':a.g.map((h,k)=>`<div class=line><small>Rule ${k+1}</small>${!ok&&a.g.length>1?'<button class=plain onclick="run.a.g.splice('+k+',1);updateExam()">Remove</button>':''}</div>${editor(h,k)}`).join('')}
 ${ok||a.empty?'':'<button class=blue onclick="run.a.g.push(wildcardRule());updateExam()">+ Add G rule</button>'}</div>
 ${!f&&r.last?'<details open class=note><summary>Reference for your retry</summary><p>S · '+(target.g.length?fmt(target.s):'∅')+'</p><p>G · '+(rules(target.g)||'∅')+'</p></details>':''}
 <div id=feedback aria-live=polite>${f?`<div class="notice ${ok?'pos':'neg'}"><b>${ok?'Both boundaries are correct.':'Check example '+n+' again.'}</b>
 ${ok?'':fix()||[f.s?'':'S · '+f.fixes.map(j=>names[j]+' should be '+(target.s?.[j]||'Ø')).join(', ')+'.',f.extra.length?'G · Remove or change rule '+f.extra.join(', ')+'.':'',f.missing.length?'G · Missing '+rules(f.missing):''].filter(Boolean).map(m=>'<p>'+m+'</p>').join('')}</div><div class=note>${explain(target)}${reviewLesson(data,r.states,n)}</div>`:''}</div>
 <button class="primary check" onclick="${ok?'advance()':'submitExam()'}">${ok?(n===total?'View score':'Next example'):r.attempts?'Check again':'Check answer'}</button></article></div>`
}
