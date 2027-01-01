const paths=['M3 4h18v16H3zM3 9h18M9 9v11','M4 6h5l3 3 3-3h5M12 9v10M4 16h4v5H4zM16 16h4v5h-4zM12 13H6v3m6-3h6v3','M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14','M8 4H4v17h16V4h-4M8 2h8v5H8zM8 14l3 3 5-6','M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3','M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M9 9a3 3 0 1 1 4 3q-1 1-1 2M12 17h.01','M5 6a9 9 0 1 1-1 10M4 2v6h6','M4 16L17 3l4 4-13 13-5 1zM14 6l4 4','M5 5l14 14M5 19L19 5','M5 4l14 8-14 8z','M12 4v16M4 12h16','M4 18l8-4 8 4-8 4zM4 12l8-4 8 4M12 8V3']
const icon=i=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+paths[i]+'"/></svg>'
const $=s=>document.querySelector(s),out=$('#content'),dlg=$('dialog')
$('#guide').insertAdjacentHTML('afterbegin',icon(5))
const names=['Origin','Manufacturer','Color','Decade','Type'],dom=[['Japan','USA'],['Honda','Toyota','Chrysler'],['Blue','Green','Red','White'],['1980','1970','1990'],['Economy','Sports']]
const make=(a,b,c,d,e,y)=>[[a,b,c,d,e].map((v,i)=>dom[i][v]),!!y]
const sets=[[make(0,0,0,0,0,1),make(0,1,1,1,1,0),make(0,1,0,2,0,1),make(1,2,2,0,0,0),make(0,0,3,0,0,1)],[make(0,0,0,0,0,1),make(1,0,2,0,0,0),make(0,1,2,0,0,1)],[make(0,0,0,0,0,1),make(0,0,0,0,0,0)],[]]
let index=0,rows=sets[0].slice(),step=1,page=location.hash==="#exam"?3:0,q=0,answers=[]
const fmt=h=>'⟨'+(h||dom.map(()=>'Ø')).join(', ')+'⟩'
const label=p=>'<span class="pill '+(p?'pos':'neg')+'">'+(p?'+ Positive':'− Negative')+'</span>'
const options=(list,v)=>list.map((a,i)=>'<option value="'+i+'" '+(v===i?'selected':'')+'>'+a+'</option>').join('')
function render(){
 algorithmBar()
 $('nav').innerHTML=['Simulator','Worked problems','Practice','Exam mode'].map((n,i)=>'<button class="'+(page===i?'active':'')+'" onclick="navigate(finding,'+i+')">'+icon([9,2,3,7][i])+n+'</button>').join('')
 if(finding)return findPage()
 if(page===3)return exam()
 if(page===1)return worked()
 if(page===2)return quiz()
 const historySteps=trace(dom,rows),state=historySteps[step],{s,g}=state,r=rows[step-1]
 const tokens=h=>'<div class=tokens>'+(h||dom.map(()=>'Ø')).map((a,i)=>'<span title="'+names[i]+'" class="token '+(a==='?'?'any':'')+'">'+a+'</span>').join('')+'</div>'
 out.innerHTML=`<div class=grid><article><div class=line><h2 class=title><span class=blue>${icon(0)}</span>Training examples</h2><button class="plain blue" onclick="edit(-1)">${icon(10)} Add row</button></div>
 <div class="line dataset"><select aria-label="Dataset" onchange="loadSet(+this.value)">${options(['Vehicles · BAI503 PYQ','Two constraints · Original','Conflict · Original','Custom dataset'],index)}</select><span class=sub>${index===0?'Q1(c) · 10 marks':rows.length+' examples'}</span></div>
 <div class=head><span>#</span><span>Vehicle</span><span>Color</span><span>Decade</span><span>Type</span><span>Class</span></div><div class=scroll>
 ${rows.map(([[o,m,c,d,t],y],i)=>`<div class="data ${step===i+1?'selected':''}" tabindex=0 role=button aria-label="Process through example ${i+1}, ${y?'positive':'negative'}" onclick="go(${i+1})" onkeydown="if(event.target===this&&event.key==='Enter')go(${i+1})"><span>${i+1}</span><span><b>${m}</b><small>${o}</small></span><span><i class=swatch style="background:${['#467bee','#32b583','#ef596b','#fff'][dom[2].indexOf(c)]}"></i>${c}</span><span>${d}</span><span>${t}</span><span class="pill ${y?'pos':'neg'}">${y?'+':'−'}</span><button aria-label="Edit example ${i+1}" class=icon onclick="event.stopPropagation();edit(${i})">${icon(7)}</button></div>`).join('')||'<p class=note>Add a row to start your own vehicle dataset.</p>'}</div>
 <div class=legend><span><b class="pill pos">+</b> Positive</span><span><b class="pill neg">−</b> Negative</span><span>Select a row to jump to it</span></div></article>
 <article aria-live=polite><div class=line><h2 class=title><span class=blue>${icon(11)}</span>Hypothesis boundaries</h2><span class=badge>${step} / ${rows.length}</span></div>
 ${['Specific','General'].map((n,i)=>`<section class="boundary ${i?'general':''}"><h3 class=title><span class=letter>${n[0]}</span>${n} boundary</h3>${i?'':'<div class="tokens labels"><span>Origin</span><span>Maker</span><span>Color</span><span>Decade</span><span>Type</span></div>'}${g.length?(i?g.map(tokens).join(''):tokens(s)):'∅ · No rules'}</section>`).join('')}
 <div class=legend><span><b>?</b> Any value</span><span><b>Ø</b> No value</span></div>
 <div class=note>${r?`<div class=line><h3>Example ${step} · ${r[0][1]}</h3>${label(r[1])}</div><p>${r[0].join(' · ')}</p>${explain(state)}${lessonLink()}`:'<h3>Initial state</h3><p>S accepts nothing. G accepts everything. '+(rows.length?'Choose Next step to process example 1.':'Add your first training example.')+'</p>'}</div></article></div>
 <div class=controls><button class=plain onclick="go(0)">${icon(6)} Reset</button><b>Step ${step} of ${rows.length}</b><div class=progress>${rows.map((_,i)=>'<i class="'+(i<step?'done':'')+'"></i>').join('')}</div><div class=actions><button onclick="go(step-1)" ${step?'':'disabled'}>Previous</button><button class=primary onclick="go(step+1)" ${step===rows.length?'disabled':''}>${step===rows.length&&step?'Complete':'Next step'}</button></div></div>${step?fullLesson(rows,historySteps,step):""}`
 const el=$('.selected'),box=$('.scroll')
 if(el)box.scrollTop=el.offsetTop-box.offsetTop-box.clientHeight/2+el.clientHeight/2
}
function explain({why,s,g}){
 const rule=h=>h?h.map((v,i)=>v==='?'?'':names[i]+' = '+v).filter(Boolean).join(' AND '):'reject all'
 return why.map(x=>'<p>'+(typeof x==='string'?x:x.lost?'Rejected rules were '+x.lost.map(rule).join(' / ')+'.':x.added?(x.added.length?(x.added.length===1?'One new rule in G requires ':'New rules in G are ')+x.added.map(rule).join(' / ')+'.':'The remaining rules already cover every valid replacement.'):'In S, replace each mismatch with <b>?</b>. '+x.map(([i,a,b])=>names[i]+' changed from '+a+' to '+b+'.').join(' '))+'</p>').join('')+(!g.length?'<b>Empty version space. No rule fits all processed examples.</b>':g.length===1&&s&&covers(g[0],s)&&covers(s,g[0])?'<b>One rule remains. S and G agree.</b>':'')
}
function go(n){step=n;render()}
function loadSet(i){index=i;rows=sets[i].slice();step=0;navigate(false,0);window.scrollTo(0,0)}
function popup(title,html){$('#modal').innerHTML='<div class=line><h2>'+title+'</h2><button aria-label=Close class=icon onclick="dlg.close()">'+icon(8)+'</button></div>'+html;dlg.showModal()}
function guide(){popup('How to read a rule','<p>Read the boxes in order. <b>Origin, Manufacturer, Color, Decade, Type.</b></p><p>⟨Japan, ?, ?, ?, Economy⟩ accepts every Japanese economy car. Each ? allows any value. Ø means nothing matches.</p><p><b>S</b> is the strictest rule that fits. <b>G</b> lists the broadest rules that fit. Each line is a separate possible answer. All consistent rules between these boundaries form the version space.</p><p>For a positive row, loosen S and discard G rules that reject it. For a negative row, tighten G rules that accept it and keep them compatible with S.</p><p>Select a row to process all examples up to it. Reset rewinds without deleting edits. Switching datasets discards edits. Custom rows use the vehicle values in the editor.</p>')}
function edit(i){
 const [x,y]=rows[i]||sets[0][0]
 popup(i<0?'Add training example':'Edit example '+(i+1),'<form>'+[...names,'Class'].map((a,j)=>'<label>'+a+'<select>'+options(dom[j]||['Positive','Negative'],j===5?+!y:dom[j].indexOf(x[j]))+'</select></label>').join('')+'<div class=line>'+(i<0?'':'<button type=button id=remove>Delete row</button>')+'<button class=primary>Save example</button></div></form>')
 const save=n=>{index=3;dlg.close();go(n)}
 if(i>=0)$('#remove').onclick=()=>{rows.splice(i,1);save(Math.min(step,rows.length))}
 $('form').onsubmit=e=>{e.preventDefault();const values=Array.from(dlg.querySelectorAll('select'),v=>+v.value);values[5]=!values[5];const k=i<0?rows.length:i;rows[k]=make(...values);save(k+1)}
}
function worked(){
 out.innerHTML=sets.slice(0,2).map((data,i)=>{
 const states=trace(dom,data)
 return `<article class=copy><div class=line><b class=eyebrow>${i?'ORIGINAL PRACTICE · 6 MARKS':'BAI503 · PREVIOUS-YEAR QUESTION · Q1(c) · 10 MARKS'}</b><button class=blue onclick="loadSet(${i})">Open in simulator</button></div><h2>${i?'Which constraint survives?':'Vehicle classification'}</h2><p>${i?'Trace both boundaries. Explain why the final positive example eliminates one G rule.':'Demonstrate the use of the Candidate-Elimination Algorithm to narrow down hypothesis space for the following specific problem.'}</p><p>Attribute order is ${names.join(', ')}.</p>${data.map(([x,y],j)=>'<code>'+(j+1)+'. '+fmt(x)+(y?' +':' −')+'</code>').join('')}<details class=note><summary style="cursor:pointer;color:#2556d6;font-weight:600">Step-by-step solution</summary><p>Start with S = {${fmt(null)}} and G = {${fmt(dom.map(()=>'?'))}}.</p>${states.slice(1).map((st,j)=>'<div class=worked><b>Example '+(j+1)+' · '+data[j][0].join(', ')+(data[j][1]?' (+)':' (−)')+'</b>'+explain(st)+reviewLesson(data,states,j+1)+'<code>S = {'+fmt(st.s)+'}</code><code>G = {'+st.g.map(fmt).join(', ')+'}</code></div>').join('')}<p><b>Conclusion</b> · ${i?'The red Toyota rules out Color = Blue. Origin = Japan still excludes the negative US Honda. Several consistent rules remain.':'The only consistent rule accepts vehicles from Japan of type Economy. Manufacturer, color and decade can vary.'}</p></details></article>`
 }).join('')
}
const questions=[
['Before example 1, what does G accept?',['Nothing','Every vehicle','Only positive examples'],1,'Every slot starts as ?, so no attribute is restricted.'],
['S requires Honda. A positive Toyota arrives with all other values unchanged. What replaces Honda?',['Toyota','Ø','?'],2,'Both manufacturers must match. A wildcard accepts both.'],
['A negative example is already rejected by every G rule. What changes?',['Nothing','Remove all G rules','Generalize S'],0,'Every candidate already excludes this row.'],
['A positive blue Honda arrives. Which rule must leave G?',['⟨?, ?, Blue, ?, ?⟩','⟨?, Toyota, ?, ?, ?⟩','⟨?, Honda, ?, ?, ?⟩'],1,'The Toyota requirement rejects the current positive Honda.'],
['S requires Japan and Blue. G has one all-? rule. A negative red US car arrives. How many maximally general rules survive?',['One','Two','Zero'],1,'Origin = Japan and Color = Blue each reject the car independently. Requiring both would be unnecessarily strict.'],
['The exact same vehicle is marked positive and negative. What remains?',['Only S','The all-? rule','No consistent rule'],2,'A deterministic rule cannot assign two labels to identical inputs. Both boundaries become empty.']]
function quiz(){
 const [ask,opts,right,why]=questions[q],a=answers[q],done=a!==undefined
 out.innerHTML=`<article class=copy><div class=line><b class=eyebrow>ORIGINAL PRACTICE · ${q+1} / ${questions.length}</b><button class=plain onclick="answers=[];q=0;quiz()">${icon(6)} Reset</button></div><h2>${ask}</h2>${opts.map((v,i)=>`<button class="answer ${done?(i===right?'pos':i===a?'neg':''):''}" onclick="if(answers[q]===undefined){answers[q]=${i};quiz()}">${'ABC'[i]}. &nbsp; ${v}</button>`).join('')}<div aria-live=polite>${done?`<p class="${a===right?'pos':'neg'}"><b>${a===right?'Correct.':'Correct answer is '+'ABC'[right]+'.'}</b> ${why}</p>`:''}</div><div class="line note"><b>${answers.filter((v,i)=>v===questions[i][2]).length} correct out of ${answers.length} answered</b><button class=primary ${done?'':'disabled'} onclick="if(++q===questions.length){q=0;answers=[]}quiz()">${q===questions.length-1?'Try again':'Next question'}</button></div></article>`
}

