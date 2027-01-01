const fields=['Degree','Experience','Language','Interview']
const choices=[['Masters','Bachelors','PhD'],['5 years','4 years','6 years','3 years'],['Python','Java','C++'],['Good','Excellent','Fair']]
const hiring=[
 [['Masters','5 years','Python','Good'],true],
 [['Bachelors','4 years','Python','Good'],false],
 [['Masters','6 years','Python','Good'],true],
 [['Masters','5 years','Python','Excellent'],true]]
const findSets=[hiring,[hiring[1],hiring[0],[['Masters','5 years','Java','Good'],true],hiring[3]],[hiring[0],[hiring[0][0],false]],[]]
const titles=['Hiring · BAI503 Q2(c)','Negative first · Original','Conflict · Original','Custom dataset']
function findTrace(data){
 let h=fields.map(()=>'Ø')
 const states=[{h,why:'Start with Ø in every position. This hypothesis accepts nothing.',changed:[]}]
 for(const [x,positive] of data){
  const before=h
  if(positive)h=h.map((v,j)=>v==='Ø'?x[j]:x[j]===v?v:'?')
  const changed=fields.map((_,j)=>j).filter(j=>h[j]!==before[j])
  let why
  if(!positive)why='Skip this negative example. Find-S learns only from positive examples.'+(h.every((v,j)=>v==='?'||v===x[j])?' The current rule accepts this negative example, but Find-S cannot correct that conflict.':' Keep S unchanged.')
  else if(before[0]==='Ø')why='This is the first positive example. Copy all four values into S.'
  else if(!changed.length)why='S already accepts this positive example. Keep all four positions unchanged.'
  else why=changed.map(j=>fields[j]+' differs ('+before[j]+' vs '+x[j]+'). Replace it with ? to accept both values.').join(' ')+' Keep the other positions unchanged.'
  states.push({h,why,changed})
 }
 return states
}
const mistakes=(answer,target)=>fields.map((_,j)=>j).filter(j=>answer[j]!==target[j])
if(typeof module!=='undefined')module.exports={findTrace,findSets,mistakes}
var finding=false,fd=0,fr=hiring.slice(),fs=1,fe=null,fq=0,fa=[]
const routes=['','worked','practice','exam']
function navigate(find,num){
 finding=find;page=num
 const hash=(find?'find-s':'')+(find&&num?'-':'')+routes[num]
 history.replaceState(null,'',location.pathname+location.search+(hash?'#'+hash:''))
 render();window.scrollTo(0,0)
}
function route(){
 const id=location.hash.slice(1)
 finding=id.startsWith('find-s')
 page=Math.max(0,routes.indexOf(id.replace(/^find-s-?/,'')))
 render()
}
function algorithmBar(){
 $('#algos').innerHTML=['Candidate Elimination','Find-S'].map((a,i)=>'<button aria-pressed="'+(finding===!!i)+'" onclick="navigate('+!!i+',page)">'+a+'</button>').join('')
 $('h1').textContent=finding?'Find-S':'Candidate Elimination'
 document.title='Boundary Lab · '+$('h1').textContent
}
function findGuide(){
 popup('Find-S in three steps','<p>1. Write S = ⟨Ø, Ø, Ø, Ø⟩. No applicant matches yet.</p><p>2. Skip every negative example. Copy the first positive example into S.</p><p>3. For each later positive example, replace only mismatched values with ?. A ? accepts any value and stays a ?.</p><p>Find-S tracks only S. It never checks whether a negative example still matches. Use Exam mode to predict S before seeing the update.</p><p>Edits last until you switch datasets or reload. Reset rewinds the examples.</p>')
}
const fdSelect=()=>'<select aria-label="Find-S dataset" onchange="changeData(+this.value)">'+options(titles,fd)+'</select>'
function changeData(i){fd=i;fr=findSets[i].slice();fs=0;fe=null;render()}
function jump(n){fs=n;render()}
function findPage(){
 if(page===1)return findWorked()
 if(page===2)return findPractice()
 if(page===3)return findExam()
 const t=findTrace(fr),cur=t[fs],r=fr[fs-1]
 const cells=(h,changed=[])=>'<div class=fvalues>'+h.map((v,j)=>'<div class="'+(changed.includes(j)?'changed':'')+'"><small>'+fields[j]+'</small><b>'+v+'</b></div>').join('')+'</div>'
 out.innerHTML=`<div class="grid fgrid"><article><div class=line><h2 class=title><span class=blue>${icon(0)}</span>Training examples</h2><button class="plain blue" onclick="fedit(-1)">+ Add row</button></div>
 <div class="line dataset">${fdSelect()}<span class=sub>${fd===0?'PYQ · 10 marks':fr.length+' examples'}</span></div>
 <div class=fhead><span>#</span><span>Degree</span><span>Years</span><span>Language</span><span>Interview</span><span>Hire</span></div>
 <div class=scroll>${fr.map(([x,y],i)=>`<div class="frow ${fs===i+1?'chosen':''}"><button onclick="jump(${i+1})" aria-label="Example ${i+1}, ${y?'positive':'negative'}"><span>${i+1}</span>${x.map((v,j)=>'<span>'+ (j===1?v.split(' ')[0]:v)+'</span>').join('')}<span class="pill ${y?'pos':'neg'}">${y?'Yes':'No'}</span></button><button class=icon aria-label="Edit example ${i+1}" onclick="fedit(${i})">${icon(7)}</button></div>`).join('')||'<p class=prompt>Add an applicant to begin.</p>'}</div>
 <p class="sub prompt">Select a row to process all examples up to it.</p></article>
 <article aria-live=polite><div class=line><h2>Specific hypothesis</h2><span class=badge>${fs} / ${fr.length}</span></div>
 ${r?`<div class="line prompt"><b>Example ${fs}</b>${label(r[1])}</div><p>${r[0].join(' · ')}</p><h3 class=prompt>Before this example</h3>${cells(t[fs-1].h)}`:''}
 <h3 class="prompt blue">S${fs?' after example '+fs:' at initialization'}</h3>${cells(cur.h,cur.changed)}
 <p class=prompt>${cur.why}</p>${fs?lessonLink():""}<div class=legend><b>? Any value</b><b>Ø No value</b><span>Blue marks a change</span></div>
 ${fs&&fs===fr.length?`<div class=note><b>Final S</b> ${fmt(cur.h)}<p>${meaning(cur.h)}</p><button class=blue onclick="navigate(true,3)">Try exam mode</button></div>`:''}</article></div>
 <div class=controls><button class=plain onclick="jump(0)">${icon(6)} Reset</button><b>Step ${fs} of ${fr.length}</b><div class=progress>${fr.map((_,i)=>'<i class="'+(i<fs?'done':'')+'"></i>').join('')}</div><div class=actions><button onclick="jump(fs-1)" ${fs?'':'disabled'}>Previous</button><button class=primary onclick="jump(fs+1)" ${fs===fr.length?'disabled':''}>${fs===fr.length&&fs?'Complete':'Next step'}</button></div></div>${fs?fullLesson(fr,t,fs,true):""}`
 const selected=$('.chosen')
 if(selected)$('.scroll').scrollTop=selected.offsetTop-$('.scroll').offsetTop-120
}
function meaning(h){
 if(h[0]==='Ø')return 'There were no positive examples, so S still accepts nothing.'
 const cond=h.map((v,j)=>v==='?'?'':fields[j]+' = '+v).filter(Boolean)
 return cond.length?'The learned rule requires '+cond.join(' and ')+'.':'The learned rule accepts every applicant.'
}
function fedit(i){
 const [x,y]=fr[i]||hiring[0]
 popup(i<0?'Add applicant':'Edit example '+(i+1),'<form>'+[...fields,'Hire'].map((a,j)=>'<label>'+a+'<select>'+options(choices[j]||['Yes · Positive','No · Negative'],j===4?+!y:choices[j].indexOf(x[j]))+'</select></label>').join('')+'<div class=line>'+(i<0?'':'<button type=button id=remove>Delete row</button>')+'<button class=primary>Save example</button></div></form>')
 function save(n){fd=3;fe=null;dlg.close();jump(n)}
 if(i>=0)$('#remove').onclick=()=>{fr.splice(i,1);save(Math.min(fs,fr.length))}
 $('form').onsubmit=e=>{e.preventDefault();const v=Array.from(dlg.querySelectorAll('select'),s=>s.selectedIndex),k=i<0?fr.length:i;fr[k]=[choices.map((c,j)=>c[v[j]]),v[4]===0];save(k+1)}
}
function findWorked(){
 out.innerHTML=`<article class=copy><b class=eyebrow>BAI503 · PREVIOUS-YEAR QUESTION · Q2(c) · 10 MARKS</b>
 <h2>Positive hiring decisions</h2><p>Apply FIND–S algorithm to determine the factors that lead to a positive hiring decision.</p><p>Attribute order is degree, experience, language and interview rating.</p>
 ${hiring.map(([x,y],j)=>'<code>'+(j+1)+'. '+fmt(x)+' · '+(y?'Yes':'No')+'</code>').join('')}
 <div class=actions><button class=blue onclick="loadHiring(0)">Open in simulator</button><button class=primary onclick="loadHiring(3)">Start exam</button></div>
 <details class=note><summary>Step-by-step solution</summary>
 ${findTrace(hiring).map((t,j,all)=>'<div class=worked><b>'+(j?'Example '+j+' · '+fmt(hiring[j-1][0])+(hiring[j-1][1]?' (+)':' (−)'):'Initialize')+'</b><p>'+t.why+'</p>'+(j?reviewLesson(hiring,all,j,true):'')+'<code>S'+j+' = '+fmt(t.h)+'</code></div>').join('')}
 <p><b>Conclusion</b> · All three positive rows have Masters and Python in common. Experience and interview rating vary. The learned rule matches any experience and interview rating when degree is Masters and language is Python.</p></details></article>
 <article class=copy><b class=eyebrow>BAI503 · PREVIOUS-YEAR QUESTION · Q1(b) · 5 MARKS</b><h2>Analyse the limitations of FIND-S in identifying the correct hypothesis.</h2>
 <details class=note><summary>Worked answer</summary><ol>
 <li><b>Negative examples are ignored.</b> A rule may accept an applicant labelled No.</li>
 <li><b>Noisy labels can mislead it.</b> One incorrect positive can turn an important condition into a wildcard permanently.</li>
 <li><b>Few positives can leave it too specific.</b> With only example 1, it requires exactly five years of experience.</li>
 <li><b>It returns a single hypothesis.</b> It cannot tell you whether other consistent rules exist. In Q2(c), requiring only Masters also fits the supplied rows.</li>
 <li><b>The rule format is limited.</b> A single value or ? cannot express “four to six years only”.</li></ol>
 <p>Find-S gives the most specific rule covering the positives in this hypothesis space. It cannot guarantee that this is the true target concept.</p></details></article>`
}
function loadHiring(p){fd=0;fr=hiring.slice();fs=0;fe=null;navigate(true,p)}
const fquestions=[
 ['The first applicant is negative. What is S afterward?',['⟨?, ?, ?, ?⟩','⟨Ø, Ø, Ø, Ø⟩','Copy the applicant'],1,'Skip the negative row. No positive has initialized S yet.'],
 ['S requires 5 years. A positive applicant has 6 years. What replaces 5 years?',['6 years','5–6 years','?'],2,'Only the wildcard covers both values in this representation.'],
 ['S already contains ? for language. Another positive applicant uses Python. What happens to that slot?',['It stays ?','It becomes Python','It becomes Ø'],0,'Find-S only generalizes. A wildcard already matches Python.'],
 ['A negative row matches S. What does Find-S do?',['Remove S','Leave S unchanged','Specialize S'],1,'Find-S ignores negative examples, even when they reveal a conflict.'],
 ['Does finding one rule that covers all positives prove it is the only correct rule?',['Yes','No'],1,'Other rules may also fit. Find-S does not enumerate them.']]
function findPractice(){
 const [question,opts,right,why]=fquestions[fq],answer=fa[fq],done=answer!==undefined
 out.innerHTML=`<article class=copy><div class=line><b class=eyebrow>ORIGINAL PRACTICE · ${fq+1} / ${fquestions.length}</b><button class=plain onclick="fq=0;fa=[];render()">Reset</button></div><h2>${question}</h2>
 ${opts.map((v,i)=>`<button class="answer ${done?(i===right?'pos':i===answer?'neg':''):''}" onclick="if(fa[fq]===undefined){fa[fq]=${i};render()}">${'ABC'[i]}. &nbsp; ${v}</button>`).join('')}
 <div aria-live=polite>${done?`<p class="${answer===right?'pos':'neg'}"><b>${answer===right?'Correct.':'Correct answer is '+'ABC'[right]+'.'}</b> ${why}</p>`:''}</div><div class="line note"><b>${fa.filter((v,i)=>v===fquestions[i][2]).length} correct out of ${fa.length} answered</b><button class=primary ${done?'':'disabled'} onclick="if(++fq===fquestions.length){fq=0;fa=[]}render()">${fq===fquestions.length-1?'Try again':'Next question'}</button></div></article>`
}
function fprepare(){
 fe.a=fe.t[fe.n-1].h.slice();fe.checked=false;fe.tried=false
}
function fcheck(){
 if(fe.checked)return
 if(!fe.tried&&!mistakes(fe.a,fe.t[fe.n].h).length)fe.score++
 fe.tried=true;fe.checked=true;render()
 $('#feedback').scrollIntoView({block:'nearest'})
}
function fnext(){fe.n++;if(fe.n<=fr.length)fprepare();render();window.scrollTo(0,0)}
function findExam(){
 if(!fr.length){out.innerHTML='<article class=copy>'+fdSelect()+'<p>Add applicants in the simulator or choose a dataset above.</p><button onclick="navigate(true,0)">Open simulator</button></article>';return}
 if(!fe){fe={t:findTrace(fr),n:1,score:0};fprepare()}
 const {n,t,a,score,tried,checked}=fe
 const bar=`<div class="line examhead">${fdSelect()}<b>First try · ${score} / ${fr.length}</b><button class=plain onclick="fe=null;render()">${icon(6)} Restart</button></div>`
 if(n>fr.length){out.innerHTML=bar+`<article class=copy><b class=eyebrow>EXAM COMPLETE</b><h2>${score} / ${fr.length} correct on the first try</h2><p>Final S = ${fmt(t.at(-1).h)}</p><p>${meaning(t.at(-1).h)}</p>${t.slice(1).map((s,j)=>'<p>Example '+(j+1)+' · '+fmt(s.h)+'</p>').join('')}<button class=primary onclick="fe=null;render()">Try again</button></article>`;return}
 const [x,y]=fr[n-1],bad=mistakes(a,t[n].h),ok=checked&&!bad.length
 out.innerHTML=bar+`<div class="grid exam"><article><div class=line><h2>Example ${n} of ${fr.length}</h2>${label(y)}</div><p class=prompt>Predict S after processing this applicant.</p>
 <div class=vehicle>${x.map((v,j)=>'<div><small>'+fields[j]+'</small><b>'+v+'</b></div>').join('')}</div>
 <div class=note><h3>Before example ${n}</h3><p>${fmt(t[n-1].h)}</p></div>
 <p class=prompt>Start with the previous S. Select ? for any value or Ø for no value. Find-S tracks only S.</p>
 <p class=sub>Earn one point for each row correct on your first check. Retries are unlimited.</p></article>
 <article><h2>Your hypothesis</h2><div class="boundary"><h3 class=title><span class=letter>S</span> After example ${n}</h3><div class="pick fpick">${fields.map((v,j)=>{
 const opts=['Ø','?',...choices[j]]
 return `<label>${v}<select aria-label="S ${v}" class="${checked&&bad.includes(j)?'wrong':''}" ${ok?'disabled':''} onchange="fe.a[${j}]=this.selectedOptions[0].text;fe.checked=false;render()">${options(opts,opts.indexOf(a[j]))}</select></label>`
 }).join('')}</div></div>
 <div id=feedback aria-live=polite>${checked?`<div class="notice ${ok?'pos':'neg'}"><b>${ok?'Correct.':'Review example '+n+'.'}</b>${bad.map(j=>'<p>'+fields[j]+' should be <b>'+t[n].h[j]+'</b> instead of '+a[j]+'.</p>').join('')}</div><p class=prompt>${t[n].why}</p>${reviewLesson(fr,t,n,true)}`:tried?'<p>Retry reference · '+fmt(t[n].h)+'</p>':''}</div>
 <button class="primary check" onclick="${ok?'fnext()':'fcheck()'}">${ok?(n===fr.length?'View score':'Next example'):tried?'Check again':'Check answer'}</button></article></div>`
}
if(typeof window!=='undefined'){window.addEventListener('hashchange',route);route()}
