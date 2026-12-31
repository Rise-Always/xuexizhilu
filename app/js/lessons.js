
window.ZXModules=[function lessons(A){
'use strict'
const {E,$,s,ui,esc,icon,label,entries,btn,bar,toast,persist,go,reach,progress,current,routes,courseTo,actions,pages}=A
const list=(lines,tag='ul')=>`<${tag} class="reading">${lines.map(x=>`<li>${esc(x)}</li>`).join('')}</${tag}>`
const ordinal=n=>String(n).padStart(2,'0')
const note=c=>s.notes[c.id]?`<aside class="note"><b>${icon('pencil')} 我的预习疑问</b><p>${esc(s.notes[c.id])}</p>${btn('editNote','修改疑问','','text')}</aside>`:''
const steps=arr=>`<ol class="guide">${arr.map((x,i)=>`<li><b>${ordinal(i+1)}</b><span>${esc(x)}</span></li>`).join('')}</ol>`
const factBox=c=>`<div class="facts">${[...c.prep.formulas,...c.review.more].map((x,i)=>`<div><b>${esc(c.lessons[i]?.name||'补充要点')}</b><p>${esc(x)}</p></div>`).join('')}</div>`
function solution(x){
 const parts=x.split(/[①②③④⑤⑥⑦⑧]/).map(y=>y.trim()).filter(Boolean)
 return parts.length>1?list(parts,'ol'):`<p>${esc(x)}</p>`
}
function shell(c,types){
 const subject=E.subjects.find(x=>x.id===c.subject),tab=s.courseTab,p=progress(c)
 const tabs=types?`<div class="method-total">${label(c.subject)} <b>${c.lessons.length} 个核心方法</b></div>`:`<div class="switcher">${['prep','lesson','review'].map((id,i)=>btn('tab',`${routes[id]}${p[id]?icon('check'):''}`,id,tab===id?'active':'')).join('')}</div>`
 return `<section class="card toolbar"><div class="subjects-tabs">${E.subjects.map(x=>btn('subject',`${icon(x.id)}${x.name}`,x.id,x.id===c.subject?'selected':'')).join('')}</div>${tabs}</section>
 <div class="coursebody">
 <aside class="card rail"><div class="rail-head"><strong>${subject.name} · 必修一</strong><small>共 ${subject.chapters.length} 章</small></div>
 <label class="rail-select"><span>选择章节</span><select id="chapters">${subject.chapters.map((x,i)=>`<option value="${x.id}" ${x===c?'selected':''}>${i+1}. ${esc(x.title)} · ${progress(x).percent}%</option>`).join('')}</select></label>
 <div class="rail-buttons">${subject.chapters.map((x,i)=>{
 const r=progress(x)
 return `<button class="chapter ${x===c?'selected':''}" data-act="selectChapter" data-val="${x.id}"><b>${ordinal(i+1)}</b><span>${esc(x.title)}
 <small class="dots">${['prep','lesson','review'].map(id=>`<i class="${r[id]?'on':''}" title="${routes[id]}"></i>`).join('')} ${r.percent}%</small></span></button>`}).join('')}</div>
 <small class="rail-foot">三个圆点依次代表预习、跟学、复习。每学完一个课时也会计入百分比。</small></aside>
 <article class="card lesson"><div class="head"><div class="kicker">${subject.name}　/　第 ${Number(c.id.slice(1))} 章</div><small>${p.percent}% 完成</small></div>
 <h2 class="chapter-name">${esc(c.title)}</h2>${bar(p.percent)}
 ${types?methods(c):({prep:preview,lesson:lecture,review:review})[tab](c,p)}
 </article></div>`
}
function preview(c,p){
 return `<div class="reading-grid"><section><h3>${icon('target')}学习目标</h3>${list(c.prep.objectives)}</section><section><h3>${icon('courses')}学前准备</h3><p>${esc(c.prep.review)}</p><p class="muted">${esc(c.review.compare[0])}</p></section></div>
 <section><h3>预习导学提纲</h3>${steps(c.prep.guide)}</section>
 <section><h3>核心概念与公式速览</h3>${factBox(c)}</section>
 <section><h3>预习自测 <small>3 题 · 先作答，再核对</small></h3>${c.prep.quiz.map((q,i)=>A.quiz(E.byId[q.id],'inline',i+1)).join('')}</section>
 <section id="notes"><h3><label for="chapterNote">我的预习疑问</label><small id="noteSave">输入后自动保存</small></h3>
 <textarea id="chapterNote" rows="3" maxlength="1000" placeholder="写下还没弄懂的那一步，课堂会提醒你。">${esc(s.notes[c.id]||'')}</textarea>
 <div class="actions">${btn('finishPrep',p.prep?'已预习，进入跟学课堂':'完成本章预习打卡 '+icon('check'),'','primary')}${btn('tab','直接去跟学','lesson','text')}</div></section>`
}
function lecture(c,p){
 const i=s.lessonIndex,l=c.lessons[i],done=j=>s.progress[c.id+'_lesson_'+j],last=i===c.lessons.length-1
 const firstMissing=c.lessons.findIndex((v,n)=>n!==i&&!done(n))
 return `${note(c)}<section class="lecture"><aside class="lesson-nav"><b>课时 ${p.n} / ${c.lessons.length} · ${Math.round(p.n/c.lessons.length*100)}%</b>
 ${c.lessons.map((x,j)=>btn('lesson',`<span>${done(j)?icon('check'):ordinal(j+1)}</span> ${esc(x.name)}`,j,i===j?'selected':'')).join('')}</aside>
 <div class="lesson-copy"><div class="kicker">第 ${i+1} 课时</div><h2>${esc(l.name)}</h2>
 <h3>${esc(l.lead)}</h3><p>${esc(l.body)}</p>
 <div class="rule"><b>概念与适用条件</b><p>${esc(l.rule)}</p></div>
 ${A.diagram?.(c,i)||''}
 <h3>怎样入手</h3><p>${esc(l.approach)}</p>
 <div class="example"><b>典型例题</b><p>${esc(l.example)}</p><details><summary>查看分步解析</summary>${solution(l.solution)}</details></div>
 <aside class="warning"><b>易错提醒</b><p>${esc(l.commonError)}</p></aside>
 <h3>即学即练</h3>${l.practice.map((q,j)=>A.quiz(E.byId[q.id],'inline',j+1)).join('')}
 <footer class="actions">${btn('lesson',icon('prev')+'上一课',i-1,'outline',i===0)}${btn('finishLesson',(done(i)?'已学，':'标记已学，')+(last?(firstMissing<0?'进入章节复习':'继续未学课时'):'学下一课')+icon('next'),'','primary')}</footer></div></section>`
}
function review(c,p){
 const pair=window.ZX_COMPARE[c.id],score=s.scores[c.id]
 return `<section><div class="head"><h3>知识网络</h3>${btn('chapterBank','去做本科目高考真题 '+icon('next'),'','text')}</div>
 <div class="tree"><b>${esc(c.title)}</b><ul>${c.review.network.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></section>
 <section><h3>公式与结论速查</h3>${factBox(c)}</section>
 <section><h3>易混概念对比</h3><div class="compare">${[0,2].map(n=>`<div><strong>${esc(pair[n])}</strong><p>${esc(pair[n+1])}</p></div>`).join('')}</div><div class="rule">${esc(pair[4])}</div>
 <details><summary>再检查 ${c.review.compare.length} 个容易出错的地方</summary>${list(c.review.compare)}</details></section>
 <section><h3>本章通用解题步骤</h3>${steps(c.review.method)}</section>
 <section><h3>常见题型</h3><div class="type-links">${btn('method','查看本科目高考真题题型 '+icon('next'),'','soft')}</div>
 <h3>这一章怎么复习</h3>${list(c.review.plan)}</section>
 <section class="review-end"><div><h3>掌握度自评</h3><div class="star-row">${[1,2,3,4,5].map(n=>`<button data-act="rate" data-val="${n}" class="${n<=s.stars[c.id]?'on':''}" aria-label="${n} 星" aria-pressed="${s.stars[c.id]===n}">★</button>`).join('')}</div>
 <span id="rating">${['给自己打个分','需要从头再学','能说出概念','能独立做基础题','能解决变式题','能清楚讲给同学听'][s.stars[c.id]||0]}</span></div>
 <div class="stack sm">${btn('finishReview',p.review?'已完成复习 '+icon('check'):'完成本章复习','','outline',p.review)}${btn('test','生成章节自测卷 · 10 题',c.id,'primary')}${score?`<small>最近自测 ${score.date}　${score.right} / ${score.total}</small>`:''}</div></section>`
}
function methods(c){
 const qs=E.bank.filter(q=>q.cid===c.id),source=window.STUDY_SUBJECT_CONTENT?.subjects.find(x=>x.id===c.subject)?.chapters.find(x=>x.id===c.id)
 const other=Array.from(new Set(qs.map(q=>q.qtype))).filter(k=>!c.lessons.some(l=>l.qtype===k))
 const examQs=qs.filter(q=>q.examType)
 const picked=ui.typeName
 return `<div class="type-links">${btn('pickMethod','核心方法','',''+(!picked?'primary':'soft'))}${[...c.review.types,...other].map(k=>btn('pickMethod',esc(k),k,k===picked?'primary':'soft')).join('')}</div>
 <div id="methodCards">${(source?.questionTypes||c.lessons.map(l=>({...l,name:l.qtype}))).filter(l=>!picked||picked===l.name).map((l,i)=>`<section class="method">
 <div class="kicker">${esc(c.lessons.find(x=>x.qtype===l.name)?.name||c.title)}</div><h3>${esc(l.name)}</h3>
 <b>识别线索</b><p>${esc(c.lessons.find(x=>x.qtype===l.name)?.lead||l.approach)} ${esc(c.lessons.find(x=>x.qtype===l.name)?.rule||l.approach)}</p>
 <b>解题步骤</b><p>${esc(l.approach)}</p>
 <div class="example"><b>试一试</b><p>${esc(l.example)}</p><details><summary>展开例题详解</summary>${solution(l.solution)}</details></div>
 <aside class="warning"><b>易错提醒</b><p>${esc(l.commonError)}</p></aside>
 ${btn('typeBank',`去练相关题型 · ${qs.filter(q=>q.qtype===l.name).length} 题 ${icon('next')}`,l.name,'primary')}</section>`).join('')}
 ${other.includes(picked)?extraMethod(c,qs.filter(q=>q.qtype===picked)):''}</div>
 ${examBlock(c,examQs)}`
}
function examBlock(c,examQs){
 if(!examQs.length)return ''
 return `<section class="exam-block" id="examBlock"><div class="head wrap"><div><div class="kicker">中高考真题 · 真实出处</div><h3>本章真题</h3></div>${btn('examBank','只练本章真题 · '+examQs.length+' 题 '+icon('next'),c.id,'soft')}</div>
 <p class="muted">这里只收录能核对到公开试卷出处的原题，答案与解析已独立验算；原有同步/仿真题继续保留，不冒充真题。</p>
 ${examQs.map(q=>`<article class="exam-card"><div class="exam-meta"><span class="exam-tag">${esc(q.examType)}真题</span><b>${esc(q.source)}</b></div>
 <p class="exam-q">${esc(q.question)}</p>${A.printOptions(q)}
 <details><summary>查看答案与解析</summary>${A.explain(q)}</details></article>`).join('')}</section>`
}
function extraMethod(c,qs){
 const q=qs[0],k=q.qtype
 const method=window.ZX_METHODS?.[k]
 return `<section class="method"><div class="kicker">扩展题型 · ${esc(q.point)}</div><h3>${esc(k)}</h3>
 <b>识别线索</b><p>${esc(method?.[0]||q.question)}</p>
 <b>解题步骤</b>${steps(method?.[1]||[c.review.method[0],q.analysis,c.review.method.at(-1)])}
 <div class="example"><b>典型例题</b><p>${esc(q.question)}</p>${A.printOptions(q)}<details><summary>展开例题详解</summary>${A.explain(q)}</details></div>
 <aside class="warning"><b>易错提醒</b><p>${esc(method?.[2]||c.review.compare[0])}</p></aside>
 ${btn('typeBank',`去练相关题型 · ${qs.length} 题 ${icon('next')}`,k,'primary')}</section>`
}
function selectChapter(cid){
 if(ui.view==='types'){ui.typeChapter=cid;ui.typeName='';go('types')}
 else courseTo(cid,s.courseTab)
}
const EXAM_SUBJECTS=['math','physics','chemistry','geography']
const examRich=x=>(window.ZXMath?window.ZXMath.rich(x):esc(x))
function examSubject(){return EXAM_SUBJECTS.includes(ui.examSubject)?ui.examSubject:s.courseSubject}
function examTypeCard(subject,t,list){
 const sample=list.slice(0,4),b1=list.filter(q=>q.scope==='必修一').length
 const years=list.map(q=>q.year)
 return `<section class="method exam-method"><div class="head wrap"><div><div class="kicker">高考真题题型 · ${list.length} 题</div><h3>${esc(t)}</h3></div>${btn('filterExam',`去练这个题型 · ${list.length} 题 ${icon('next')}`,subject+'|'+t,'primary')}</div>
 <p class="muted exam-method-meta">${b1?`必修一 ${b1} 题`:''}${b1&&list.length-b1?' · ':''}${list.length-b1?`高考拓展 ${list.length-b1} 题`:''}${(b1||list.length-b1)?' · ':''}年份 ${Math.min(...years)}–${Math.max(...years)}</p>
 <p class="exam-howto"><b>怎么做：</b>先独立做，限时 1–2 分钟/题；对答案后把错因归到「概念 / 计算 / 审题 / 方法」四类之一，记进错题本，隔天重做。</p>
 ${sample.map((q,i)=>`<article class="exam-card"><div class="exam-meta"><span class="exam-tag">${esc(q.examType)}真题</span><b>${esc(q.source)}</b><em>${esc(q.scope||'')}</em></div>
 <div class="exam-q">${examRich(q.question)}</div>${A.printOptions(q)}
 <details ${i===0?'open':''}><summary>查看答案与解析</summary>${A.explain(q)}</details></article>`).join('')}
 ${list.length>sample.length?`<p class="exam-more">还有 ${list.length-sample.length} 题未在此展开；点「去练这个题型」进题库逐题练习。</p>`:''}
 </section>`
}
function examPage(){
 const subject=examSubject(),qs=E.bank.filter(q=>q.subject===subject&&q.qtype&&!/^(单选题?|多选题?|填空题?|解答题?|计算题?)$/.test(q.qtype))
 const groups=new Map()
 for(const q of qs){if(!groups.has(q.qtype))groups.set(q.qtype,[]);groups.get(q.qtype).push(q)}
 const types=[...groups.entries()].sort((a,b)=>b[1].length-a[1].length)
 const picked=ui.examType&&groups.has(ui.examType)?ui.examType:(ui.typeName&&groups.has(ui.typeName)?ui.typeName:'')
 const shown=picked?types.filter(([t])=>t===picked):types
 const b1=qs.filter(q=>q.scope==='必修一').length
 return `<section class="card toolbar exam-lib-head"><div class="subjects-tabs">${EXAM_SUBJECTS.map(id=>btn('examSubject',`${icon(id)}${E.names[id]}`,id,id===subject?'selected':'')).join('')}</div>
 <div class="exam-lib-title"><div><div class="kicker">精讲四科 · 知识点细分题型</div><h2>${esc(E.names[subject])} · 知识点真题题型</h2></div><span class="exam-tag">全高考真题</span></div>
 <p class="muted exam-lib-note">本区为数学、物理、化学、地理四科按<strong>具体知识点</strong>细分的纯文本可即时判分真题（当前科目 <b>${qs.length}</b> 道 / <b>${types.length}</b> 个细分知识点，已剔除新高考不考的三视图、线性规划、程序框图、极坐标与参数方程、定积分、茎叶图等题型，全部为无图纯文本题并逐题标注年份卷别）。<br><strong>生物、历史、政治、语文、英语真题在哪？计算题、应用题、解答题在哪？</strong>点下方按钮直达「九科高考真题与大题专区」，<strong>全部九科</strong>真题与大题齐全，支持按学科、题型、年份、卷别、关键词筛选与随机抽题。</p>
 <div style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="btn primary" data-nqb="scroll-ext">⬇ 去刷九科全部真题与大题（含计算/应用/解答题）</button></div></section>
 ${qs.length?`<div class="type-links exam-chips">${btn('pickExamType','全部高考题型 · '+qs.length,'',''+(!picked?'primary':'soft'))}${types.map(([t,n])=>btn('pickExamType',`${esc(t)} · ${n.length}`,t,t===picked?'primary':'soft')).join('')}</div>
 <div id="examTypeCards">${shown.map(([t,list])=>examTypeCard(subject,t,list)).join('')}</div>`:'<section class="card"><p class="empty">本科目暂未收录高考真题。</p></section>'}`
}
function finish(key){if(!s.progress[key])s.progress[key]=E.today()+'T'+new Date().toTimeString().slice(0,8);persist()}
Object.assign(actions,{
 subject:id=>selectChapter(E.subjects.find(x=>x.id===id).chapters[0].id),selectChapter,
 tab:id=>courseTo(s.courseChapter,id),lesson:i=>courseTo(s.courseChapter,'lesson',Number(i)),
 editNote:()=>{courseTo(s.courseChapter,'prep');reach('#notes');$('#chapterNote').focus()},
 finishPrep:()=>{finish(s.courseChapter+'_prep');courseTo(s.courseChapter,'lesson');toast('预习已打卡')},
 finishLesson:()=>{
  const c=current(),next=s.lessonIndex+1
  finish(c.id+'_lesson_'+s.lessonIndex)
  const missing=c.lessons.findIndex((x,i)=>!s.progress[c.id+'_lesson_'+i])
  if(next<c.lessons.length)courseTo(c.id,'lesson',next)
  else if(missing>=0)courseTo(c.id,'lesson',missing)
  else courseTo(c.id,'review')
  toast('课时进度已更新')
 },
 rate:v=>{s.stars[s.courseChapter]=Number(v);go('courses',false);reach('.review-end');toast('已记录 '+v+' 星')},
 finishReview:()=>{finish(s.courseChapter+'_review');go('courses',false);toast('本章复习已打卡')},
 method:k=>{ui.examSubject=s.courseSubject;ui.examType='';ui.typeName=k;go('types')},
 pickMethod:k=>{ui.examSubject=s.courseSubject;ui.examType='';ui.typeName=k;go('types',false);reach('#methodCards')},
 typeBank:k=>A.filterTo(ui.typeChapter,k),chapterBank:()=>A.filterTo(s.courseChapter),
 examSubject:id=>{ui.examSubject=id;ui.examType='';ui.typeName='';go('types',false)},
 pickExamType:k=>{ui.examType=k;ui.typeName='';go('types',false);reach('#examTypeCards')},
 filterExam:arg=>{const [subject,qtype]=String(arg||'').split('|');A.filterExam(subject,qtype)}
})
document.addEventListener('change',ev=>{if(ev.target.id==='chapters')selectChapter(ev.target.value)})
document.addEventListener('input',ev=>{
 if(ev.target.id==='chapterNote'){s.notes[s.courseChapter]=ev.target.value;$('#noteSave').textContent=persist()?'已保存到本机':'仅本次可见'}
})
pages.courses=()=>shell(current(),false)
pages.types=examPage
}]
