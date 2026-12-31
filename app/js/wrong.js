
window.ZXModules.push(function wrong(A){
'use strict'
const {E,$,s,ui,esc,icon,label,btn,toast,persist,nav,go,reach,popup,close,stats,actions,pages,quiz,printOptions,explain,meta,select,subjects}=A
let afterRemove=null,removing='',first=''
const all=()=>Object.values(s.wrong)
function results(){
 const f=s.reviewFilters
 return all().filter(w=>(!f.subject||f.subject===w.subject)&&(!f.cid||f.cid===w.cid)&&(!f.level||w.status===f.level)&&(!f.reason||w.reason===f.reason)&&(!f.due||w.status!=='已掌握'&&w.nextReviewDate<=E.today()))
 .sort((a,b)=>(a.nextReviewDate||'9999').localeCompare(b.nextReviewDate||'9999')||b.wrongCount-a.wrongCount||b.addedAt.localeCompare(a.addedAt))
}
function summary(){
 const list=all()
 return stats([['wrong','错题总数',list.length,'题'],['mark','未掌握',list.filter(w=>w.status==='未掌握').length,'题'],['fire','今日应复习',E.due(s).length,'题'],['check','已掌握',list.filter(w=>w.status==='已掌握').length,'题']])
}
function item(w){
 return `<article class="card mistake" id="wrong_${w.id}">
 <div class="head wrap">${meta(w)}<span class="tag ${w.status==='已掌握'?'good':''}">${w.status}</span></div>
 <h3>${esc(w.question)}</h3>
 <div class="history"><small>累计错 ${w.wrongCount} 次</small><small>第 ${w.reviewStage+1} 阶段</small>${w.lastReviewDate?`<small>上次复习 ${w.lastReviewDate}</small>`:''}${w.nextReviewDate?`<small>下次复习 ${w.nextReviewDate}</small>`:''}</div>
 <div class="actions"><label class="reason">错因<select data-reason="${w.id}">${E.reasons.map(x=>`<option ${x===w.reason?'selected':''}>${x}</option>`).join('')}</select></label>
 ${btn('redo',ui.redo===w.id?'收起重做':'重做本题',w.id,'soft')}${w.status==='已掌握'?btn('again','重新复习',w.id,'text'):btn('master','标记已掌握',w.id,'text')}
 ${btn('remove','移出错题本',w.id,'danger text')}</div>
 ${ui.redo===w.id?quiz(E.byId[w.id],'redo'):''}
 <details><summary>显示 / 隐藏答案与解析</summary>${printOptions(w)}<p>上次错答　${esc(w.wrongAnswer||'手动加入，暂无错答')}</p>${explain(w)}<small>考查题型 · ${esc(w.qtype)}</small></details>
 </article>`
}
function wrong(){
 const f=s.reviewFilters,list=results(),total=all().length,n=E.due(s).length
 const start=ui.wrongPage=ui.wrongPage>=list.length?0:ui.wrongPage||0
 return `<div id="wrongStats">${summary()}</div>
 <section class="card" id="reviewArea"><div class="head wrap"><h2>今日错题回炉</h2>${btn('deckStart','开始今日闪卡回炉','','primary',!n)}</div>
 <p class="muted">每轮最多 10 题。先想答案，翻开解析再自评。初次答错后次日提醒，连续答对后间隔逐次延长。</p>
 <div id="deck"></div></section>
 <section class="card filters" id="wrongFilters"><div class="head wrap"><h2>错题清单</h2>${btn('resetWrong','重置筛选','','text')}</div>
 <div class="fields wrong-fields">${subjects(f)}${select('掌握状态','level',E.levels,f.level)}${select('错误原因','reason',E.reasons,f.reason)}${select('复习日期','due',[['now','今天已到期']],f.due)}</div>
 <div class="head wrap"><span>符合筛选的错题 <b>${list.length}</b> 道</span><div class="actions">${btn('practiceWrong','按筛选重练','','soft',!list.length)}${btn('printSheet',icon('print')+'生成错题重练卷','','outline',!list.length)}</div></div></section>
 <div id="wrongList" class="stack">${list.length?list.slice(start,start+12).map(item).join(''):`<section class="card empty"><h3>${total?'没有符合这些条件的错题':'还没有错题'}</h3><p>${total?'可以重新选择科目或错因。':'做错的题会保留作答、考点和解析，也可以在题库中手动加入。'}</p>${btn(total?'resetWrong':'list',total?'清除筛选':'去题库练习','','soft')}</section>`}</div>
 ${list.length>12?`<div class="pagination">${btn('wrongPage','上一页',start-12,'outline',start===0)}<span>${start/12+1} / ${Math.ceil(list.length/12)}</span>${btn('wrongPage','下一页',start+12,'outline',start+12>=list.length)}</div>`:''}`
}
function flash(id,action){
 const w=s.wrong[id]
 if(!w||w.status==='已掌握'||w.nextReviewDate>E.today())return
 E.review(w,action==='mastered')
 E.tally(s).reviews++
 go('wrong',false)
 toast(w.status==='已掌握'?'已完成全部复习阶段':'下次复习 · '+w.nextReviewDate)
}
A.mountDeck=()=>{
 const el=$('#deck'),items=E.due(s).slice(0,10).map(w=>({id:w.id,subject:E.names[w.subject],chapter:w.chapter,stem:w.question,difficulty:w.difficulty}))
 first=items[0]?.id||''
 const w=s.wrong[first]
 if(typeof window.ZXWidgets?.mountReviewCard==='function'){
  A.instances().push(window.ZXWidgets.mountReviewCard(el,{title:'间隔复习闪卡',items,onAction:flash}))
  if(w)$('.zxw-stem',el)?.insertAdjacentHTML('afterend',`${printOptions(w)}<details><summary>翻开答案与思路</summary>${explain(w)}</details>`)
 }else el.innerHTML=w?`<div class="fallback flash"><small>${esc(w.chapter)}　·　剩余 ${items.length} 张</small><h3>${esc(w.question)}</h3>${printOptions(w)}<details><summary>翻开答案与思路</summary>${explain(w)}</details><div class="actions">${btn('flash','还没掌握','again')}${btn('flash','已掌握','mastered','primary')}</div></div>`:'<p class="empty">今天没有到期错题，新错题明天提醒。</p>'
}
A.removeWrong=(id,fn)=>{
 afterRemove=fn;removing=id
 popup('移出错题本',`<p>${esc(E.byId[id].question)}</p><p>移出后会删除这道题的错因和回炉计划，历史作答统计仍会保留。</p><div class="actions">${btn('confirmRemove','确认移出','','danger')}${btn('close','取消','','outline')}</div>`)
}
A.refreshWrong=id=>{
 const node=$('#wrong_'+id)
 if(!node||!s.wrong[id])return go('wrong',false)
 node.outerHTML=item(s.wrong[id])
 $('#wrongStats').innerHTML=summary();persist();nav()
 const deck=$('#deck')
 if(deck&&first===id){go('wrong',false);reach('#wrong_'+id)}
}
function paper(){
 const list=results()
 if(!list.length)return
 const html=`<div class="paper-content"><h1>学习之路 · 错题重练卷</h1><p>${E.today()}　共 ${list.length} 题　姓名 ______________　成绩 ________</p>
 ${list.map((w,i)=>`<section class="print-question"><b>${i+1}. ［${E.names[w.subject]} · ${E.types[w.type]}］${esc(w.question)}</b>${printOptions(w)}<div class="work-line"></div></section>`).join('')}
 <section class="keys"><h2>答案速查</h2><div>${list.map((w,i)=>`<span>${i+1}. ${esc(w.answer)}</span>`).join('')}</div></section></div>`
 $('#paper').innerHTML=html
 document.body.classList.add('printing')
 const native=typeof window.ZXAndroid?.printPaper==='function'
 popup('错题重练卷预览',`<div class="actions">${btn('print',icon('print')+'打印 / 保存 PDF','','primary')}${btn('close','返回错题本')}</div><p class="small muted">本卷仅包含当前筛选的错题。答案单独排在最后。</p>${html}`)
 if(native)$('#paper').dataset.native='true'
}
Object.assign(actions,{
 flash:v=>flash(first,v),deckStart:()=>{reach('#deck');$('#deck summary')?.focus({preventScroll:true})},
 resetWrong:()=>{s.reviewFilters={};ui.wrongPage=0;go('wrong',false);reach('#wrongFilters')},
 wrongPage:v=>{ui.wrongPage=Number(v);go('wrong',false);reach('#wrongFilters')},
 redo:id=>{
  ui.redo=ui.redo===id?'':id;delete ui.inline['redo'+id];delete s.drafts[id]
  go('wrong',false);reach('#wrong_'+id)
 },
 again:id=>{const w=s.wrong[id];E.review(w,false);go('wrong',false);toast('将于明天再次提醒')},
 master:id=>{const w=s.wrong[id];w.status='已掌握';w.reviewStage=5;w.lastReviewDate=E.today();w.nextReviewDate='';go('wrong',false);toast('已标记掌握，不再提醒')},
 remove:id=>A.removeWrong(id,()=>go('wrong',false)),
 confirmRemove:()=>{
  delete s.wrong[removing];delete ui.inline['redo'+removing]
  if(ui.redo===removing)ui.redo=''
  close();persist();afterRemove?.();afterRemove=null;toast('已移出错题本')
 },
 practiceWrong:()=>A.start(results().map(w=>E.byId[w.id]),'retry'),
 printSheet:paper,
 print:()=>{
  if(typeof window.ZXAndroid?.printPaper==='function'){
   close();document.body.classList.add('native-print')
   requestAnimationFrame(()=>requestAnimationFrame(()=>window.ZXAndroid.printPaper()))
  }else window.print()
 }
})
document.addEventListener('change',ev=>{
 const el=ev.target,id=el.dataset.reason
 if(!id)return
 s.wrong[id].reason=el.value;persist()
 if(s.reviewFilters.reason)go('wrong',false)
 toast('已记录错因')
})
A.modal.addEventListener('close',()=>{if(!document.body.classList.contains('native-print')){document.body.classList.remove('printing');$('#paper').replaceChildren()}})
pages.wrong=wrong
})
