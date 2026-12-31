
(function(root){
'use strict'
const E=root.ZXEngine,W=root.StudyWinter
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>Array.from(el.querySelectorAll(s))
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const icon=id=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${id}"/></svg>`
const label=s=>`<span class="chip ${s}">${icon(s)}${E.names[s]}</span>`
const entries=(obj,fn)=>Object.entries(obj).map(([k,v],i)=>fn(k,v,i)).join('')
const btn=(act,title,arg='',cl='outline',disabled=false)=>`<button class="btn ${cl}" data-act="${act}" data-val="${esc(arg)}" ${disabled?'disabled':''}>${title}</button>`
const bar=p=>`<div class="bar"><i style="width:${p}%"></i></div>`
const localDate=(iso=E.today())=>new Intl.DateTimeFormat('zh-CN',{month:'long',day:'numeric',weekday:'long',timeZone:'UTC'}).format(new Date(iso+'T12:00:00Z'))
const page=$('#page'),modal=$('#modal'),body=$('#modalContent')
const loaded=E.load(),s=loaded||E.fresh()
if(!loaded){try{const bad=localStorage.getItem(E.key);if(bad)localStorage.setItem(E.key+'_corrupt_rescue',bad)}catch(_){}}
const ui={view:'home',typeChapter:s.courseChapter,typeName:'',practicing:false,inline:{},redo:'',day:'',tab:'term',start:0}
let notice=0,blocked=false,restore=null,timer=null,instances=[],shownDate=E.today()
const navs={home:['首页总览','首页'],courses:['同步课程','课程'],bank:['题库刷题','刷题'],wrong:['错题本','错题'],types:['题型库','题型'],plan:['计划与专注','计划'],materials:['学习资料','资料'],manual:['使用说明书','说明']}
function toast(message){
 const n=$('#notice')
 clearTimeout(notice);n.textContent=message;n.hidden=false
 notice=setTimeout(()=>n.hidden=true,2600)
}
function alertStorage(msg){const el=$('#saveAlert');el.hidden=!msg;el.textContent=msg}
function persist(){
 if(blocked)return false
 try{
  const raw=JSON.stringify(s)
  localStorage.setItem(E.key,raw)
  // 滚动快照兜底：snap1 始终与主记录同步；每满 30 分钟把上一代快照向后轮转成 snap2/snap3，防误改与极端损坏
  try{
   const metaKey=E.key+'_snapMeta'
   let meta={ts:0}
   try{meta=JSON.parse(localStorage.getItem(metaKey))||{ts:0}}catch(_){}
   const now=Date.now()
   if(now-(meta.ts||0)>30*60*1000){
    const s1=localStorage.getItem(E.key+'_snap1')
    const s2=localStorage.getItem(E.key+'_snap2')
    if(s1&&s1!==raw){if(s2)localStorage.setItem(E.key+'_snap3',s2);localStorage.setItem(E.key+'_snap2',s1)}
    localStorage.setItem(metaKey,JSON.stringify({ts:now}))
   }
   localStorage.setItem(E.key+'_snap1',raw)
  }catch(_){}
  alertStorage('');return true
 }catch{
  alertStorage('本次更改暂时只在内存中，请先导出备份，再检查存储空间和浏览器权限。');return false
 }
}
function nav(){
 const due=E.due(s).length
 $('#nav').innerHTML=entries(navs,(id,n)=>`<button class="nav-item ${ui.view===id?'active':''}" data-view="${id}" aria-label="${n[0]}" aria-current="${ui.view===id?'page':'false'}">${icon(id)}<span class="long">${n[0]}</span><span class="short">${n[1]}</span>${id==='wrong'&&due?`<b class="badge">${due}</b>`:''}</button>`)
 $('#pageTitle').textContent=navs[ui.view][0]
 $('#dateText').textContent=localDate()
}
function popup(title,html){
 $('#modalTitle').textContent=title;body.innerHTML=html
 $('#clockDock').hidden=true
 if(!modal.open){if(modal.showModal)modal.showModal();else modal.setAttribute('open','')}
 modal.scrollTop=0
}
function close(){if(modal.close)modal.close();else modal.removeAttribute('open');body.replaceChildren();restore=null}
function render(){
 for(const part of instances)part?.destroy?.()
 instances=[];shownDate=E.today();nav()
 page.innerHTML=pages[ui.view]()
 if($('#list'))api.browse()
 if($('#heat'))mountHeat()
 if($('#deck'))api.mountDeck()
 if(ui.view==='bank'&&ui.practicing){const el=$('.jump.current');if(el)el.parentNode.scrollTop=el.offsetTop-70}
}
function go(view,top=true){
 if(!navs[view])return
 if(view==='types'&&ui.view==='courses'){ui.typeChapter=s.courseChapter;ui.typeName='';ui.examSubject=s.courseSubject;ui.examType=''}
 ui.view=view;persist();render()
 if(top)window.scrollTo(0,0)
}
function reach(sel){$(sel)?.scrollIntoView({block:'start'})}
function progress(c){
 const finished=x=>!!s.progress[c.id+'_'+x]
 const idx=c.lessons.map((l,i)=>i).filter(i=>!E.isOptionalLesson(c,c.lessons[i]))
 const prep=finished('prep'),review=finished('review'),n=idx.filter(i=>finished('lesson_'+i)).length
 const steps=Number(prep)+Number(review)+n,total=idx.length+2
 const lesson=n===idx.length
 return {steps,total,percent:Math.round(100*steps/total),prep,lesson,review,n,next:!prep?'prep':!lesson?'lesson':!review?'review':'bank'}
}
const current=()=>E.byChapter[s.courseChapter]
const routes={prep:'课前预习',lesson:'跟学课堂',review:'章节复习',bank:'章节练习'}
function courseTo(cid,tab='prep',index){
 const c=E.byChapter[cid]
 if(tab==='bank')return filterTo(cid)
 const same=s.courseChapter===cid
 s.courseChapter=cid;s.courseSubject=c.subject;s.courseTab=tab
 s.lessonIndex=index??(same?s.lessonIndex:Math.max(0,c.lessons.findIndex((l,i)=>!E.isOptionalLesson(c,l)&&!s.progress[cid+'_lesson_'+i])))
 go('courses')
}
function stats(entries){
 return `<div class="stats" style="--num:${entries.length}">${entries.map(([id,k,v,u],i)=>`<article><span class="swatch tone${i}">${icon(id)}</span><div><small>${k}</small><strong>${v}<em>${u}</em></strong></div></article>`).join('')}</div>`
}
function home(){
 const t=E.stats(s),c=current(),p=progress(c),today=E.today(),left=E.days(s.examDate,today)
 const next=routes[p.next],lesson=c.lessons.find((l,i)=>!E.isOptionalLesson(c,l)&&!s.progress[c.id+'_lesson_'+i])||c.lessons[0]
 const after=today>s.examEnd,school=today>=s.returnDate
 const title=left>0?'距期末首场考试':!after?'考试进行中':school?'已到返校日':'距离返校'
 const remaining=left>0?left:after&&!school?E.days(s.returnDate,today):0
 const work=E.term(s,today),checks=work.filter(x=>s.tasks[x.id]).length
 const chapter= c.title
 return `<div class="hero-grid"><section class="hero">
 <div class="art">${$('#heroLandscape').innerHTML}</div>
 <div class="hero-content"><div class="kicker"><i></i> 高一 · 必修一　/　${E.names[c.subject]}</div>
 <h2>${t.done||p.steps?'继续今天的学习':'今天，从这里出发'}</h2>
 <p>${esc(chapter)} · ${p.steps}/${p.total} 步</p>
 <div class="actions">${btn('nextStep',`${p.steps?'继续':'开始'}${next} ${icon('next')}`,p.next,'primary')}${btn('changeCourse','切换章节','','glass')}</div></div></section>
 <section class="countdown"><div class="head"><span>${icon('flag')} ${title}</span>${btn('settings','调整','','text')}</div>
 <div class="big-number">${remaining>0?`${remaining}<em>天</em>`:school?'开学啦':'加油！'}</div>
 <div class="count-date">${after?s.returnDate:s.examDate} · ${after?'返校':'首场考试'}</div>
 <button class="count-action" data-act="todayPlan">${after?'查看语英衔接计划':work.length?`今日计划　${checks} / ${work.length} 项`:E.dayKind(s,today)==='rest'?'今日休息 · 查看计划':'考试日 · 查看安排'}${icon('next')}</button></section></div>
 <div class="head overview"><h2>今日概览</h2><span class="points">${icon('star')}${t.points} 积分</span></div>
 ${stats([['bank','今日作答',t.done,'题'],['target','正确率',t.done?t.rate:'—',t.done?'%':''],['wrong','累计错题',t.wrong,'题'],['fire','待回炉',t.due,'题'],['check','连续学习',t.streak,'天'],['clock','专注时长',t.minutes,'分']])}
 <div class="dashboard"><div class="stack">
 <section class="card path"><div class="head"><h2>今日推荐学习路径</h2>${label(c.subject)}</div>
 <p class="muted">${esc(chapter)}</p>
 <div class="steps">${entries(routes,(id,name,i)=>`<button class="step ${p.next===id?'active':''} ${p[id]?'done':''}" data-act="nextStep" data-val="${id}">
 <b>${p[id]?icon('check'):i+1}</b><span><strong>${name}</strong><small>${esc([`回顾旧知，做 ${c.prep.quiz.length} 道基础题`,`${lesson.name} · 已学 ${p.n}/${c.lessons.filter(l=>!E.isOptionalLesson(c,l)).length} 课时`,'梳理知识网络，给掌握度打星',`从本章 ${E.bank.filter(x=>x.cid===c.id).length} 道题中挑选练习`][i])}</small></span>${p.next===id?'<em>下一步</em>':''}${icon('chev')}</button>`)}</div></section>
 <section class="card"><div class="head"><h2>今日错题回炉</h2>${btn('wrong',`打开错题本 ${icon('next')}`,'','text')}</div>${t.due?`<p>还有 ${t.due} 道题等你复习。先独立作答，再核对思路。</p>${btn('due','开始今日回炉','','primary')}`:`<p class="muted">${t.wrong?'今天的回炉已完成，下一次到期再来。':'新错题会在次日提醒你重做。'}</p>`}</section></div>
 <div class="stack"><section class="card subjects"><div class="head"><h2>四科学习进度</h2><small>${E.chapters.length} 章 · ${E.subjects.flatMap(x=>E.unitsFor(x)).length} 课时</small></div>
 ${E.subjects.map(x=>{
 const list=x.chapters.map(progress),pct=Math.round(100*list.reduce((a,b)=>a+b.steps,0)/list.reduce((a,b)=>a+b.total,0))
 return `<button class="subject-row ${x.id}" data-act="chapter" data-val="${(x.chapters.find(y=>progress(y).percent<100)||x.chapters[0]).id}">${label(x.id)}<span>${x.chapters.length} 章</span>${bar(pct)}<strong>${pct}%</strong>${icon('chev')}</button>`}).join('')}</section>
 <section class="card"><div id="heat"></div><small>点选日期查看作答、打卡和专注记录。</small></section></div></div>`
}
function daySummary(d){
 const a=s.daily[d]||{},tasks=['tasks','winter'].flatMap(k=>Object.keys(s[k]).filter(id=>s[k][id]&&id.startsWith(d))).length
 popup(d+' 学习记录',`<div class="stack sm"><p>作答 ${a.done||0} 题，答对 ${a.right||0} 题。完成 ${a.reviews||0} 次闪卡复习、${tasks} 项计划和 ${s.records[d]||0} 分钟专注。</p><p>${Object.keys(s.progress).filter(k=>s.progress[k].startsWith(d)).map(k=>esc((E.byChapter[k.split('_')[0]]?.title||'学习')+' · '+(routes[k.split('_')[1]]||'学习'))).join('<br>')}</p><p>${esc(s.journal[d]||'')}</p></div>`)
}
function mountHeat(){
 const el=$('#heat'),records=E.activity(s)
 if(typeof root.ZXWidgets?.mountHeatmap==='function'){
  instances.push(root.ZXWidgets.mountHeatmap(el,{records,title:'近 16 周学习足迹',onSelect:daySummary}))
 }else{
  const first=E.add(-105-((new Date().getDay()+6)%7))
  el.innerHTML=`<h2>近 16 周学习足迹</h2><div class="heat-grid">${Array.from({length:112},(_,i)=>{const d=E.add(i,first);return `<button aria-label="${d}" title="${d}" data-act="daySummary" data-val="${d}" class="h${Math.min(4,Math.ceil((records[d]||0)/3))}" ${d>E.today()?'disabled':''}></button>`}).join('')}</div>`
 }
}
const actions={
 nextStep:tab=>courseTo(s.courseChapter,tab,Math.max(0,current().lessons.findIndex((l,i)=>!E.isOptionalLesson(current(),l)&&!s.progress[s.courseChapter+'_lesson_'+i]))),
 changeCourse:()=>{courseTo(s.courseChapter,s.courseTab);const list=$('#chapters');if(list?.offsetWidth)list.focus()},
 chapter:id=>courseTo(id),wrong:()=>go('wrong'),due:()=>{go('wrong');reach('#deck')},daySummary,close
}
const pages={home}
const api={E,W,$,$$,esc,icon,label,entries,btn,bar,localDate,page,body,modal,s,ui,toast,persist,nav,popup,close,render,go,reach,progress,current,routes,courseTo,stats,actions,pages,instances:()=>instances}
function filterTo(...args){api.filterTo(...args)}
for(const init of root.ZXModules)init(api)
if(!loaded)toast('未读取到旧记录（已自动保护），已为你建立全新的学习空间')
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b||b.disabled)return
 if(b.dataset.view){
  if(b.dataset.view==='bank'&&ui.view==='bank')ui.practicing=false
  go(b.dataset.view);return
 }
 const a=b.dataset.act
 if(a&&actions[a])actions[a](b.dataset.val,b)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')$('#clockDock').hidden=true
 if(e.key==='Enter'&&!e.isComposing&&e.target.matches('[data-blank]'))e.target.closest('[data-quiz]').querySelector('[data-act="submit"]')?.click()
})
function refreshDate(){
 if(shownDate===E.today()||document.hidden)return
 if(!modal.open){ui.day='';ui.tab=E.today()>s.examEnd?'winter':'term';render()}
}
addEventListener('focus',refreshDate);document.addEventListener('visibilitychange',refreshDate)
addEventListener('pagehide',()=>{for(const p of instances)p?.destroy?.();timer?.destroy?.();timer=null})
addEventListener('pageshow',e=>{if(e.persisted){$('#clockDock').hidden=true;render()}})
api.replaceState=fresh=>{
 const previous={...s},oldBlocked=blocked
 blocked=false;Object.assign(s,fresh)
 if(!persist()){Object.assign(s,previous);blocked=oldBlocked;throw Error('无法保存导入的记录，请检查本机空间。')}
 timer?.destroy?.();timer=null;$('#clockDock').hidden=true
 Object.assign(ui,{practicing:!!s.queue,inline:{},redo:'',day:'',tab:'term',start:0,typeChapter:s.courseChapter,typeName:''})
 try{
  if(s.pubProfile && s.pubProfile.onboarded && root.ZXPublicPlanner && typeof root.ZXPublicPlanner.getDayPlan==='function'){
   if(!root.ZXPublicPlanner.getDayPlan(api, E.today())){
    try{ root.ZXPublicPlanner.generate(api, s.pubProfile, {continueFromPrevious:true}); persist(); }catch(_e){}
   }
  }
 }catch(_e){}
 close();go('home');toast('记录已恢复')
}
api.clock=(create)=>{if(!timer)timer=create();return timer}
render()
})(window)
