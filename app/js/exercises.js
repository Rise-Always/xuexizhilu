
window.ZXModules.push(function exercises(A){
'use strict'
const {E,$,$$,s,ui,esc,icon,label,entries,btn,bar,toast,persist,nav,render,go,reach,popup,close,actions,pages}=A
const letters='ABCD',typeOptions=Object.entries(E.types),subjectOptions=Object.entries(E.names)
const unique=arr=>Array.from(new Set(arr))
const rich=x=>(window.ZXMath?window.ZXMath.rich(x):esc(x))
function select(name,key,values,value,all='全部'){
 return `<label><span>${name}</span><select data-filter="${key}"><option value="">${all}</option>${values.map(item=>{const [k,v]=Array.isArray(item)?item:[item,item];return `<option value="${esc(k)}" ${String(k)===value?'selected':''}>${esc(v)}</option>`}).join('')}</select></label>`
}
const subjectQs=f=>E.bank.filter(q=>(!f.subject||q.subject===f.subject))
function subjects(f){
 const years=unique(subjectQs(f).map(q=>q.year)).sort((a,b)=>b-a).map(y=>[String(y),y+' 年'])
 return select('科目','subject',subjectOptions,f.subject,'全部科目')+select('年份','year',years,f.year,'全部年份')
}
function filtered(){
 const f=s.bankFilters,keyword=E.norm(f.keyword)
 const validQtype=f.qtype&&E.bank.some(q=>(!f.subject||q.subject===f.subject)&&(q.qtype===f.qtype||(Array.isArray(q.chapterQtypes)&&q.chapterQtypes.includes(f.qtype))))?f.qtype:''
 const chFilter=f.cid?E.byChapter[f.cid]:null
 return subjectQs(f).filter(q=>(!f.cid||(chFilter&&Array.isArray(chFilter.examIds)&&chFilter.examIds.includes(q.id))||(q.cid===f.cid&&!f.qtype))&&(!validQtype||(validQtype===q.qtype||(Array.isArray(q.chapterQtypes)&&q.chapterQtypes.includes(validQtype))))&&(!f.type||f.type===q.type)&&(!f.difficulty||Number(f.difficulty)===q.difficulty)&&
 (!f.scope||f.scope===q.scope)&&(!f.year||String(q.year)===String(f.year))&&
 (!f.track||({new:!s.answers[q.id],star:s.favorites[q.id],wrong:s.wrong[q.id],done:s.answers[q.id]})[f.track])&&
 (!keyword||E.norm([q.question,q.point,q.qtype,q.chapter,...q.options].join(' ')).includes(keyword)))
}
function bank(){
 if(ui.practicing&&s.queue)return practice()
 const f=s.bankFilters,choices=unique(subjectQs(f).flatMap(q=>[q.qtype,...(Array.isArray(q.chapterQtypes)?q.chapterQtypes:[])]).filter(Boolean)),z=s.queue
 return `<section class="card filters"><div class="head"><h2>选择练习内容</h2>${btn('reset','重置筛选','','text')}</div>
 <div class="fields">${subjects(f)}${select('高考题型','qtype',choices,f.qtype,'全部高考题型')}${select('章节','cid',(E.subjects||[]).flatMap(su=>su.chapters||[]).filter(ch=>!f.subject||ch.subject===f.subject).map(ch=>[ch.id,(ch.book?ch.book+' · ':'')+ch.title]),f.cid,'全部章节（匹配本章真题）')}${select('教材册别','scope',unique(subjectQs(f).map(q=>q.scope).filter(Boolean)).sort(),f.scope,'全部册别')}${select('题目类型','type',typeOptions,f.type)}${select('难度','difficulty',[[1,'★ 基础'],[2,'★★ 中等'],[3,'★★★ 提高']],f.difficulty)}
 ${select('练习范围','track',[['star','我的收藏'],['wrong','错题本'],['new','未作答'],['done','已作答']],f.track)}
 <label class="search"><span>关键词搜索</span><input id="keyword" type="search" maxlength="160" placeholder="查题干、选项或考点" value="${esc(f.keyword)}"></label></div>
 <p class="bank-note">${f.cid?`当前定位：<b>${esc(E.byChapter[f.cid]?.title||f.cid)}</b> 配套高考真题（与课后练习、复习题同源）　`:'' }高考真题库共 ${E.bank.length} 道，全部来自历年高考真题（全国甲/乙卷、全国Ⅰ/Ⅱ卷、新课标卷、新高考Ⅰ/Ⅱ卷及各省份高考真题，纯文本可完整作答）；无中考题、无模拟题。</p>
 <div id="startActions"></div></section>
 ${z?`<section class="card head resume"><span><strong>${z.finished?'上次成绩与解析':z.mode==='test'?'未交卷的章节测验':'上次练习'}</strong>　${answered(z)} / ${z.ids.length} 题</span>${btn('resume',(z.finished?'查看解析':'继续作答')+icon('next'),'','soft')}</section>`:''}
 <section class="card" id="list"></section>`
}
function browse(){
 const qs=filtered()
 if(ui.start>=qs.length||ui.start<0)ui.start=0
 $('#startActions').innerHTML=`<div class="head wrap"><span>找到 <b>${qs.length}</b> 题 <small>／ 共 ${E.bank.length} 题</small></span><div class="actions">${btn('random',`随机抽 ${Math.min(20,qs.length)||20} 题`,'','outline',!qs.length)}${btn('begin','按顺序练习 '+icon('next'),'','primary',!qs.length)}</div></div>`
 $('#list').innerHTML=`<div class="head"><h2>题目预览</h2><small>已做 ${qs.filter(q=>s.answers[q.id]).length} 题 · 收藏 ${qs.filter(q=>s.favorites[q.id]).length} 题</small></div>
 ${qs.length?qs.slice(ui.start,ui.start+12).map((q,i)=>`<div class="preview-row"><button data-act="from" data-val="${ui.start+i}">
 <span class="index">${ui.start+i+1}</span><span>${meta(q)}<strong>${rich(q.question)}</strong><small>${esc(q.qtype)}${s.answers[q.id]?` · 已做 ${s.answers[q.id].attempts} 次，答对 ${s.answers[q.id].hits} 次`:''}</small></span>${icon('chev')}</button>${fav(q)}</div>`).join(''):'<p class="empty">没有符合这些条件的题目。换个关键词或重置筛选试试。</p>'}
 ${qs.length>12?`<div class="pagination">${btn('browsePage','上一页',ui.start-12,'outline',!ui.start)}<span>${ui.start/12+1} / ${Math.ceil(qs.length/12)}</span>${btn('browsePage','下一页',ui.start+12,'outline',ui.start+12>=qs.length)}</div>`:''}`
}
function fav(q){
 return `<button aria-label="${s.favorites[q.id]?'取消收藏':'收藏本题'}" title="${s.favorites[q.id]?'取消收藏':'收藏本题'}" class="icon fave ${s.favorites[q.id]?'on':''}" data-act="favorite" data-val="${q.id}" aria-pressed="${!!s.favorites[q.id]}">${icon('star')}</button>`
}
function meta(q){
 return `<span class="meta">${label(q.subject)}<small>${esc(q.chapter||q.topic||'高考真题')}</small><span class="difficulty" aria-label="${q.difficulty} 星">${'★'.repeat(q.difficulty)}</span><small>${E.types[q.type]}</small>${q.examType?`<span class="exam-tag">${esc(q.examType)}真题</span>`:''}${q.scope?`<small>${esc(q.scope)}</small>`:''}</span>`
}
const answerText=(q,a)=>q.type==='single'&&letters.includes(a)?a+'　'+q.options[letters.indexOf(a)]:a
const explain=q=>`<div class="explain"><b>参考答案　${rich(answerText(q,q.answer))}</b><p>${rich(q.analysis)}</p><small>考点 · ${esc(q.point)}</small></div>`
function printOptions(q){
 return q.type==='single'?`<div class="print-options">${q.options.map((x,i)=>`<span>${letters[i]}. ${rich(x)}</span>`).join('')}</div>`:`<p>${q.type==='judge'?'□ 对　　□ 错':'答　______________________'}</p>`
}
function quiz(q,kind='bank',n=''){
 const id=q.id,z=s.queue,session=kind==='bank',test=session&&z.mode==='test'&&!z.finished
 const result=session?z.results[id]:ui.inline[kind+id],draft=result?result.myAnswer:(session?z.drafts[id]:s.drafts[id])||''
 const controls=q.type==='blank'?`<input data-blank="${id}" maxlength="300" aria-label="我的答案" placeholder="填写你的答案" value="${esc(draft)}" ${result?'readonly':''}>`:
 `<div class="choice-list ${q.type==='judge'?'judges':''}">${(q.type==='single'?q.options:['对','错']).map((opt,i)=>{
 const v=q.type==='single'?letters[i]:opt,pick=draft===v,good=result&&q.answer===v,bad=result&&pick&&!good
 return `<button class="choice ${good?'good':bad?'bad':pick?'picked':''}" aria-pressed="${pick}" data-act="choose" data-val="${v}" ${result?'disabled':''}>${q.type==='single'?`<b>${v}</b>`:''}<span>${rich(opt)}</span>${good?icon('check'):bad?icon('close'):''}</button>`}).join('')}</div>`
 const allowChange=result&&q.type==='blank'&&s.answers[id]?.serial===result.serial&&s.answers[id]?.date===result.date
 return `<div class="quiz" data-quiz="${id}" data-kind="${kind}" data-n="${n}">
 ${session?`<div class="head">${meta(q)}${fav(q)}</div><p class="muted">${esc(q.qtype)}</p>`:`<div class="head"><small>${n?'第 '+n+' 题 · ':''}${E.types[q.type]} · ${esc(q.point)}</small>${fav(q)}</div>`}
 ${q.source?`<p class="exam-source"><span class="exam-tag">${esc(q.examType||'真题')}</span>${esc(q.source)}</p>`:''}
 <h3 class="stem">${rich(q.question)}</h3>${controls}
 ${result?`<div role="status" class="feedback ${result.correct?'good':'bad'}"><strong>${result.correct?icon('check')+' 回答正确':icon('close')+' 回答错误'}</strong>
 <p>我的答案　${rich(answerText(q,result.myAnswer))}</p>${explain(q)}
 ${allowChange?`<div class="actions"><small>等价写法判分有误？</small>${btn('correct',result.correct?'我答错了':'我答对了',result.correct?'0':'1','outline')}</div>`:''}</div>`:''}
 <div class="actions">${!test&&!result?btn('submit',session?'提交本题':'核对答案','','primary'):`${test?'<small>已选答案自动暂存，交卷后统一判分。</small>':''}`}
 ${!test?btn('toggleWrong',s.wrong[id]?'移出错题本':'加入错题本',id,'text'):''}
 ${result&&!session?btn('retry','再做一次','','outline'):''}</div></div>`
}
function shuffle(qs){
 const a=qs.slice()
 for(let n=a.length-1;n>0;n--){const j=Math.floor(Math.random()*(n+1));[a[n],a[j]]=[a[j],a[n]]}
 return a
}
const answered=z=>z.mode==='test'&&!z.finished?z.ids.filter(id=>z.drafts[id]?.trim()).length:Object.keys(z.results).length
let pending=null
function start(qs,mode='exercise',position=0,force=false){
 if(!qs.length)return toast('请先调整筛选范围')
 const z=s.queue
 if(!force&&z&&!z.finished&&(answered(z)||Object.values(z.drafts).some(x=>x.trim()))&&(z.mode==='test'||answered(z)<z.ids.length)){
  pending=()=>start(qs,mode,position,true)
  popup('有一组练习还未完成',`<p>开始新练习会替换上次的答题卡。已判分的记录会保留，尚未交卷的测验答案会丢失。</p><div class="actions">${btn('replace','开始新的练习','','primary')}${btn('resume','继续原来的练习')}${btn('close','取消','','text')}</div>`)
  return
 }
 s.queue={ids:qs.map(q=>q.id),mode,drafts:{},results:{},finished:false}
 s.position=position;ui.practicing=true;go('bank')
}
function practice(){
 const z=s.queue,n=z.ids.length,i=s.position,q=E.byId[z.ids[i]],count=answered(z),test=z.mode==='test',graded=!!z.results[q.id],done=z.finished,correct=Object.values(z.results).filter(a=>a.correct).length
 const title=test?'章节模拟测验':z.mode==='retry'?'错题重练':'刷题练习'
 const submit=test&&!done,missing=n-count
 return `<section class="card session-head"><div class="head wrap"><div><h2>${title}</h2><small>${submit?'答完后交卷，交卷前可以修改答案。':done?'点击答题卡查看每题解析。':'选好或填好后提交，答错会自动收入错题本。'}</small></div>
 <div class="actions">${btn('list',done?'返回题库':'暂停并返回题库','','outline')}${submit?btn('handIn','交卷 · 剩 '+missing+' 题','','primary'):''}${done&&test?btn('backReview','回到章节复习',q.cid,'soft'):''}</div></div>
 ${done?`<div class="result"><strong>${Math.round(correct*100/n)} 分</strong><span>答对 ${correct} / ${n} 题</span>${correct<n?btn('practiceMissed','只练错题','','outline'):''}${btn('repeat','再练一组','','outline')}</div>`:''}</section>
 <div class="exercise-grid">
 <article class="card paper-card"><div class="head"><div class="kicker">第 ${i+1} / ${n} 题</div><small>${count} 题已答</small></div>${bar(100*count/n)}
 ${quiz(q)}
 <div class="head wrap">${btn('jump',icon('prev')+'上一题',i-1,'outline',!i)}
 ${i<n-1?btn('jump','下一题 '+icon('next'),i+1,graded?'primary':'outline'):missing?btn('unanswered','继续未答题','','soft'):submit?btn('handIn','提交试卷','','primary'):done?btn('list','回到题库','','primary'):btn('finish','查看本组成绩','','primary')}</div>
 ${!done&&!test&&count===n&&i<n-1?btn('finish','全部已答，查看成绩','','text'):''}
 </article>
 <aside class="card sheet"><div class="head"><h3>答题卡</h3><span>${count}/${n}</span></div>
 <div class="legend"><span>未答</span>${submit?'<span class="sel">已填</span>':'<span class="yes">答对</span><span class="no">答错</span>'}</div>
 <div class="jumps">${z.ids.map((id,j)=>`<button data-act="jump" data-val="${j}" class="jump ${j===i?'current':''} ${z.results[id]?(z.results[id].correct?'good':'bad'):z.drafts[id]?.trim()?'saved':''}" aria-label="第 ${j+1} 题">${j+1}</button>`).join('')}</div>
 </aside></div>`
}
function updateScore(){
 const z=s.queue
 if(z?.mode==='test'&&z.finished)s.scores[E.byId[z.ids[0]].cid||E.byId[z.ids[0]].subject]={date:Object.values(z.results)[0].date,total:z.ids.length,right:Object.values(z.results).filter(a=>a.correct).length}
}
function finish(){
 const z=s.queue
 if(z.finished)return
 if(answered(z)!==z.ids.length)return actions.unanswered()
 if(z.mode==='test')for(const id of z.ids)z.results[id]=E.grade(s,E.byId[id],z.drafts[id])
 z.finished=true;updateScore();s.position=0;go('bank')
}
const context=b=>{const el=b.closest('[data-quiz]');return {el,kind:el.dataset.kind,id:el.dataset.quiz,n:el.dataset.n}}
function repaint(ctx){
 const {kind,el,id,n}=ctx
 persist()
 if(kind==='bank')go('bank',false)
 else if(kind==='redo'){A.refreshWrong(id)}
 else {el.outerHTML=quiz(E.byId[id],kind,n);nav()}
}
function draft(b,x){
 const {id,kind,el}=context(b)
 if(kind==='bank'){
  const z=s.queue;if(z.results[id])return
  z.drafts[id]=x
  const jump=$('.jump.current')
  if(jump)jump.classList.toggle('saved',!!x.trim())
  if(z.mode==='test'){
   const n=answered(z),total=z.ids.length
   $('.paper-card>.head small').textContent=n+' 题已答'
   $('.sheet .head span').textContent=n+'/'+total
   $('.paper-card .bar i').style.width=(100*n/total)+'%'
   $('.session-head [data-act="handIn"]').textContent='交卷 · 剩 '+(total-n)+' 题'
   if(s.position===total-1){
    const last=$('.paper-card>.head:last-child .btn:last-child')
    if(last)last.outerHTML=n===total?btn('handIn','提交试卷','','primary'):btn('unanswered','继续未答题','','soft')
   }
  }
 }else s.drafts[id]=x
 for(const opt of $$('.choice',el)){opt.classList.toggle('picked',opt.dataset.val===x);opt.setAttribute('aria-pressed',String(opt.dataset.val===x))}
 persist()
}
function submit(b,forced){
 const ctx=context(b),{kind,id}=ctx,q=E.byId[id],bank=kind==='bank'
 const value=bank?s.queue.drafts[id]:s.drafts[id],last=bank?s.queue.results[id]:ui.inline[kind+id]
 if(!value?.trim())return toast(q.type==='blank'?'请先填写答案':'请先选择一个答案')
 if(last&&forced===undefined||!last&&forced!==undefined)return
 if(bank&&s.queue.mode==='test'&&!s.queue.finished)return
 const answer=E.grade(s,q,value,forced,last)
 if(bank){s.queue.results[id]=answer;updateScore()}else ui.inline[kind+id]=answer
 repaint(ctx)
 if(forced!==undefined)toast('已更正原记录，作答次数不变')
 else if(!answer.correct)toast('已加入错题本，明天再练一次')
}
function filterTo(cid,qtype=''){
 const c=E.byChapter[cid]
 if(!c){s.bankFilters={subject:cid};ui.practicing=false;ui.start=0;go('bank');return}
 const hasType=qtype&&E.bank.some(q=>(q.qtype===qtype||(Array.isArray(q.chapterQtypes)&&q.chapterQtypes.includes(qtype))))
 s.bankFilters={subject:c.subject,cid:c.id,...(hasType?{qtype}:{})};ui.practicing=false;ui.start=0;go('bank')
}
function filterExam(subject,qtype=''){
 s.bankFilters={subject,...(qtype?{qtype}:{})};ui.practicing=false;ui.start=0;go('bank')
}
function changeFilter(el){
 const key=el.dataset.filter,f=ui.view==='wrong'?s.reviewFilters:s.bankFilters
 f[key]=el.value
 if(key==='subject')f.cid=''
 if(key==='subject'||key==='cid')f.qtype=''
 ui.start=0;ui.wrongPage=0;go(ui.view,false)
}
document.addEventListener('change',ev=>{if(ev.target.dataset.filter)changeFilter(ev.target)})
document.addEventListener('input',ev=>{
 const el=ev.target
 if(el.id==='keyword'){s.bankFilters.keyword=el.value;ui.start=0;persist();browse()}
 else if(el.matches('[data-blank]'))draft(el,el.value)
})
Object.assign(actions,{
 reset:()=>{s.bankFilters={};ui.start=0;go('bank',false)},
 random:()=>start(shuffle(filtered()).slice(0,20)),begin:()=>start(filtered()),from:v=>start(filtered(),'exercise',Number(v)),
 browsePage:v=>{ui.start=Number(v);browse();reach('#list')},
 choose:(v,b)=>draft(b,v),submit:(v,b)=>submit(b),correct:(v,b)=>submit(b,v==='1'),
 retry:(v,b)=>{const ctx=context(b);delete ui.inline[ctx.kind+ctx.id];delete s.drafts[ctx.id];repaint(ctx)},
 favorite:(id,b)=>{
  s.favorites[id]=!s.favorites[id];persist()
  if(ui.view==='bank'&&!ui.practicing)browse()
  else b.outerHTML=fav(E.byId[id])
  toast(s.favorites[id]?'已收藏，可在题库筛选收藏题':'已取消收藏')
 },
 toggleWrong:(id,b)=>{
  if(s.wrong[id])return A.removeWrong(id,()=>repaint(context(b)))
  E.wrong(s,E.byId[id],s.answers[id]?.myAnswer||'',true);repaint(context(b));toast('已加入错题本')
 },
 jump:v=>{s.position=Number(v);go('bank',false);reach('.paper-card')},
 unanswered:()=>{
  const z=s.queue,i=z.ids.findIndex(id=>z.mode==='test'?!z.drafts[id]?.trim():!z.results[id])
  if(i>=0){actions.jump(i);toast('还有未答题，已定位到第 '+(i+1)+' 题')}
 },
 list:()=>{ui.practicing=false;go('bank')},
 resume:()=>{close();ui.practicing=true;go('bank')},
 replace:()=>{close();pending?.();pending=null},finish,
 test:cid=>{const ch=E.byChapter[cid];const subject=ch?ch.subject:cid;const seen=new Set(),pool=[];const push=q=>{if(q&&q.type==='single'&&!seen.has(q.id)){seen.add(q.id);pool.push(q)}};if(ch){shuffle((ch.examIds||[]).map(id=>E.byId[id])).forEach(push);shuffle(E.bank.filter(q=>q.cid===cid&&q.examType)).forEach(push)}shuffle(E.bank.filter(q=>q.subject===subject)).forEach(push);start(pool.slice(0,10),'test')},
 handIn:()=>{
  const z=s.queue
  if(answered(z)!==z.ids.length)return actions.unanswered()
  popup('确认交卷',`<p>已答完 ${z.ids.length} 题。交卷后显示本次成绩与逐题解析，错题会自动收入错题本。</p><div class="actions">${btn('confirmPaper','确认交卷','','primary')}${btn('close','继续检查')}</div>`)
 },
 confirmPaper:()=>{close();finish()},backReview:cid=>A.courseTo(cid,'review'),
 practiceMissed:()=>start(s.queue.ids.filter(id=>!s.queue.results[id].correct).map(id=>E.byId[id]),'retry'),
 repeat:()=>{const z=s.queue;if(z.mode==='test')actions.test(E.byId[z.ids[0]].cid||E.byId[z.ids[0]].subject);else start(shuffle(z.ids.map(id=>E.byId[id])).slice(0,20))}
})
Object.assign(A,{quiz,filterTo,filterExam,printOptions,explain,meta,select,subjects,start,browse})
pages.bank=bank
})
