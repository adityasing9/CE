// Explain the exact boundary transition, including candidates pruned by trace().
function lesson(data,states,n,find=false){
 const [x,pos]=data[n-1], prev=states[n-1], now=states[n]
 const attrs=find?fields:names
 const before=find?prev.h:prev.s||attrs.map(()=>'Ø')
 const after=find?now.h:now.s
 const tuple=h=>'⟨'+(h||attrs.map(()=>'Ø')).join(', ')+'⟩'
 const rules=gs=>gs.length?gs.map(tuple).join(' · '):'∅'
 const rule=h=>h?(h.map((v,i)=>v==='?'?'':attrs[i]+' = '+v).filter(Boolean).join(' AND ')||'Any vehicle'):'Accept nothing'
 const empty=!find&&!now.g.length
 const start=before.every(v=>v==='Ø')
 const diff=before.map((v,i)=>v!=='?'&&v!==x[i]?i:-1).filter(i=>i>=0)
 const p=s=>'<p>'+s+'</p>'
 const section=(title,body)=>'<section><h3>'+title+'</h3>'+body+'</section>'
 const heading='<div class=line><h2>Example '+n+' · '+(find?'Applicant':x[1])+'</h2>'+label(pos)+'</div>'
 const target=pos?'This row is positive. We need a rule that accepts it.':find?'This row is negative. Find-S skips it, even if S accepts it.':'This row is negative. Each remaining rule must reject it.'
 const finish=body=>'<div class=lesson>'+heading+p('<b>'+x.join(' · ')+'</b>')+p(target)+body+'</div>'
 if(!find&&!prev.g.length)return finish(p('No rule fit the earlier rows. Adding another example cannot undo that conflict. S and G stay empty.'))
 const snapshot=(s,g,k)=>'<div class=boundlines><code>S<sub>'+k+'</sub> = '+(!find&&!g.length?'∅':tuple(s))+'</code>'+(find?'':'<code>G<sub>'+k+'</sub> = '+rules(g)+'</code>')+'</div>'
 let body=section('1. Start with the previous '+(find?'hypothesis':'boundaries'),snapshot(before,prev.g,n-1)+p('A ? accepts any value. Ø accepts nothing.'))
 const decision=pos?start?'Copy the first positive row into S.':diff.length?'Replace each mismatch with ?. This lets S accept both the old and new positive values.':'S already accepts every value in this row. Keep it unchanged.':
 find?'Keep S exactly as it was. Only positive examples can change Find-S.':
 start?'S accepts nothing yet, so it already rejects this row.':diff.length?'One mismatch is enough to reject a row. S already rejects it, so keep S unchanged.':'S accepts this negative row. Every broader rule also accepts it. No rule can fit all the examples.'
 const table='<table><thead><tr><th>Attribute</th><th>Old S</th><th>Row '+n+'</th><th>Decision</th></tr></thead><tbody>'+before.map((v,i)=>{
 const mismatch=diff.includes(i)
 const action=find&&!pos?'Skip':pos&&start?'Copy '+x[i]:v==='?'?'Any · keep ?':!mismatch?'Match · keep':pos?'Differs · use ?':'Differs · rejects'
 return '<tr><th>'+attrs[i]+'</th><td>'+v+'</td><td>'+x[i]+'</td><td class="'+(mismatch&&(!find||pos)?'mark':'')+'">'+action+'</td></tr>'
 }).join('')+'</tbody></table>'
 body+=section('2. '+(find&&!pos?'Skip this negative example':'Check S one value at a time'),table+p(decision)+(find&&!pos&&!diff.length?p('Notice that S accepts this negative applicant. Find-S ignores negative rows, so it cannot fix this mistake.'):''))
 if(!find){
 let checks='',tries='',seen=new Set()
 prev.g.forEach((h,k)=>{
 const accepts=covers(h,x)
 const why=!h?'It accepts nothing.':accepts?h.every(v=>v==='?')?'Every slot is ?.':'The row meets every condition.':h.map((v,i)=>v==='?'||v===x[i]?'':attrs[i]+' is '+x[i]+', but the rule needs '+v+'.').filter(Boolean).join(' ')
 const action=accepts===pos?'Keep':pos?'Remove':empty?'Remove':'Make stricter'
 checks+='<div class=checkrule><b>Rule '+(k+1)+' · '+rule(h)+'</b>'+p(why+' This rule '+(accepts?'accepts':'rejects')+' example '+n+'. <strong>'+action+'.</strong>')+'</div>'
 if(!pos&&accepts&&!empty){
 let candidates=''
 for(const c of specializations(dom,h,x,prev.s)){
 const j=c.findIndex((v,i)=>v!==h[i])
 const same=now.g.some(g=>g&&g.every((v,i)=>v===c[i]))
 const broad=now.g.find(g=>covers(g,c))
 const key=tuple(c)
 const why=seen.has(key)?'Skip the duplicate. We already tried this rule.':same?'Keep it. The new condition excludes '+x[j]+' and '+(start?'there are no positive rows to check yet.':'still accepts every earlier positive row.'):'Drop it. Every vehicle matching this rule already matches <b>'+rule(broad)+'</b>. G keeps the broader rule.'
 candidates+='<li><b>'+rule(c)+'</b><code>'+key+'</code>'+p(why)+'</li>'
 seen.add(key)
 }
 const options=h.map((v,i)=>{
  const reason=v!=='?'?'Already fixed at '+v+'. Keep it.':start?'Try any value except '+x[i]+'.':before[i]==='?'?'S allows any value here. Earlier positives differ.':before[i]===x[i]?'Both have '+x[i]+'. It cannot exclude this row.':'Use '+before[i]+' to exclude '+x[i]+'.'
  return '<li><b>'+attrs[i]+'</b> · '+reason+'</li>'
 }).join('')
 tries+='<h4>Rule '+(k+1)+' · '+rule(h)+'</h4><ul>'+options+'</ul><b>Possible replacements</b>'+(candidates?'<ol>'+candidates+'</ol>':p('No extra condition can save this rule.'))
 }
 })
 body+=section('3. Check each rule in G',p('Each line is a separate possible rule. Within one rule, AND means every condition must hold.')+checks)
 if(tries){
 const hint=start?'No positive example has appeared. Try each alternative value in one open slot.':'Keep the old conditions. Fill one ? with a fixed value from S that differs from this row. A ? in S means the positives disagree there, so we cannot require one value.'
 body+=section('4. Which stricter rules survive?',p(hint)+tries)
 }
 }
 const summary=empty?'No rule fits all the labels. Both boundaries are empty.':find?meaning(after):now.g.length===1&&now.s&&covers(now.s,now.g[0])&&covers(now.g[0],now.s)?'S and G agree. Only one rule remains.':now.g[0]===null?'Only the rule that rejects everything remains.':'G now contains '+now.g.length+' possible '+(now.g.length===1?'rule.':'rules.')
 return finish(body+section('Result after example '+n,snapshot(after,now.g,n)+p(summary)))
}
function lessonLink(){
 return '<button class="blue lessonLink" onclick="document.getElementById(\'walkthrough\').scrollIntoView()">Explain step by step</button>'
}
function fullLesson(...args){
 return '<article id=walkthrough>'+lesson(...args)+'<button class=blue onclick="document.querySelector(\'.controls\').scrollIntoView({block:\'center\'})">Back to step controls</button></article>'
}
function reviewLesson(...args){
 return '<details class=note><summary>Explain example '+args[2]+' step by step</summary>'+lesson(...args)+'</details>'
}
