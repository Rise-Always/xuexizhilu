
window.ZXModules.push(function planner(A){
'use strict'
const {E,W,$,s,ui,esc,icon,label,entries,btn,toast,persist,go,reach,popup,close,actions,pages}=A
const phaseNames=['教材同步查漏','题型专题突破','错题回炉与模拟','考试日']
const dates=(from,to)=>Array.from({length:Math.max(0,E.days(to,from)+1)},(_,i)=>E.add(i,from))
const brief=d=>Number(d.slice(5,7))+'/'+Number(d.slice(-2))
const isWinter=()=>ui.tab==='winter'
const sprintDates=()=>E.sprint?E.sprintDates():[]
const first=()=>isWinter()?E.add(1,s.examEnd):(sprintDates()[0]||s.planStart)
const end=()=>isWinter()?E.add(6,s.returnDate):(sprintDates().slice(-1)[0]||s.examEnd)
function selected(){
 const d=ui.day||E.today()
 return d<first()?first():d>end()?end():d
}
function settings(){
 popup('学习安排',$('#settingsTemplate').innerHTML)
 for(const id of ['examDate','examEnd','returnDate','dailyMinutes'])$('#'+id).value=s[id]
}
function saveSettings(){
 const next={...s}
 for(const id of ['examDate','examEnd','returnDate','dailyMinutes'])next[id]=$('#'+id).value
 next.dailyMinutes=Number(next.dailyMinutes)
 const problem=msg=>$('#settingError').textContent=msg
 if(![next.examDate,next.examEnd,next.returnDate].every(E.validDate))return problem('请填写完整有效的日期。')
 if(next.examEnd<next.examDate)return problem('考试结束日不能早于首场考试。')
 if(E.days(next.examEnd,next.examDate)>60)return problem('请把考试日期设在 60 天以内。')
 if(next.returnDate<=next.examEnd||E.days(next.returnDate,next.examEnd)>150)return problem('返校日期应在末场考试后 1 至 150 天。')
 if(!Number.isInteger(next.dailyMinutes)||next.dailyMinutes<30||next.dailyMinutes>240)return problem('每天学习时长请填 30 至 240 之间的整数。')
 if(s.examDate!==next.examDate&&s.examDate<=E.today())next.planStart=E.today()
 if(!E.validDates(next))return problem('请把首场考试安排在备考开始后的两年内。')
 Object.assign(s,next);ui.day='';ui.tab=E.today()>s.examEnd?'winter':'term'
 close();go(ui.view);toast('学习安排已更新')
}
function phaseRanges(){
 const grouped=[]
 const range=isWinter()?dates(first(),end()):sprintDates()
 for(const d of range){
  const day=isWinter()?null:E.sprintDay(d)
  const title=isWinter()?W.planForDate(d,s).title:(day?day.phase:'期末冲刺')
  const last=grouped.at(-1)
  if(last?.title===title)last.end=d
  else grouped.push({title,from:d,end:d})
 }
 const d=selected()
 return `<div class="ranges">${grouped.map(g=>btn('day',`<b>${esc(g.title)}</b><small>${brief(g.from)}${g.end===g.from?'':' – '+brief(g.end)}</small>`,g.from,d>=g.from&&d<=g.end?'selected':'')).join('')}</div>`
}
function winterTasks(d){
 const plan=W.planForDate(d,s)
 const languages=[{id:'cn',label:'语文',min:30,detail:'背默、精练、积累、复盘'},{id:'en',label:'英语',min:30,detail:'词汇、语法、阅读、复盘'}]
 const tasks=plan.tasks.slice()
 if(d<s.returnDate)for(const lang of languages)if(!tasks.some(t=>t.id===lang.id))tasks.push({...lang,optional:true})
 return tasks.map(t=>({...t,id:d+'_'+t.id}))
}
function sprintTaskCard(t,done){
 const isMath=t.subject==='math',isOrient=t.subject==='orient',isLang=t.subject==='language'
 const matLink=isMath?`<a class="sprint-link" href="#/materials/math">数学冲刺包 ↗</a>`:isOrient?`<a class="sprint-link" href="#/materials/start">开始这里 ↗</a>`:isLang?`<a class="sprint-link" href="#/materials/language">语文英语方法 ↗</a>`:''
 const moved=t.moved?` <em class="sprint-tag">顺延自 ${esc(t.origin.slice(5))}</em>`:''
 return `<div class="task sprint-task ${done?'checked':''}" data-sprint-id="${esc(t.id)}">
  <label><input type="checkbox" data-key="tasks" data-task="${esc(t.id)}" ${done?'checked':''}>
  <span><b>${esc(t.title)}${moved}</b><small>${esc(t.subjectName)} · ${esc(t.start)}–${esc(t.end)} · ${t.minutes} 分钟</small>
  <p class="sprint-detail">${esc(t.detail)}</p><p class="sprint-check"><b>完成标准</b>${esc(t.check)}</p></span></label>
  <div class="task-end"><small>${t.minutes} 分钟</small><div class="sprint-actions">${matLink}${done?'':btn('sprintPostpone','放到以后',t.id,'text')}</div></div>
 </div>`
}
function movedOutCard(t){
 return `<div class="task sprint-task moved-out"><label><span><b>${esc(t.title)}</b><small>${esc(t.subjectName)} · ${t.minutes} 分钟 · 已放到 ${esc(t.target.slice(5))}（${esc(t.target)}）</small></span></label><div class="task-end">${btn('sprintRestore','撤回原日',t.id,'text')}</div></div>`
}
function progressPanel(d){
 const day=E.sprintDay(d);if(!day||day.kind!=='study')return ''
 const st=E.sprintStats(s,d),rep=st.reported,pct=st.pct
 const chips=[0,25,50,75,100].map(n=>btn('sprintSetPct',n+'%',n,rep===n?'soft':'text')).join('')
 const unfinished=st.tasks.filter(t=>!s.tasks[t.id])
 const hint=unfinished.length?`没做完的任务点右侧“放到以后”，或${btn('sprintPostponeAll','把未完成项全部智能顺延',d,'text')}；系统会排到后面的学习日（每天最多加 60 分钟，跳过休息日和考试日）。`:(st.movedOut?`今天原计划中的 ${st.movedOut} 项已顺延到以后，可在下方撤回。`:'今天的计划已全部完成。')
 return `<section class="sprint-progress" id="sprintProgress">
  <div class="head wrap"><h3>今日进度</h3><small>按打卡 ${st.done}/${st.total} 项 · ${st.autoPct}%${rep!=null?' · 自报 '+rep+'%':''}</small></div>
  <div class="sprint-bar"><i style="width:${pct}%"></i><span>${pct}%</span></div>
  <div class="sprint-progress-controls"><label>自报完成度 <input id="sprintReported" type="range" min="0" max="100" step="5" value="${rep==null?st.autoPct:rep}" data-date="${d}"><output id="sprintPctOut">${pct}%</output></label><div class="chips">${chips}${btn('sprintSetPct','恢复自动','auto',rep==null?'soft':'text')}</div></div>
  <p class="muted">${hint}</p>
 </section>`
}
function calendar(){
 const d=selected()
 let list,from,to
 if(isWinter()){
  const size=s.winterDays
  const offset=E.days(d,first()),allFrom=E.add(Math.floor(offset/size)*size,first())
  from=allFrom;to=E.add(size-1,from)>end()?end():E.add(size-1,from);list=dates(from,to)
 }else{
  const all=sprintDates(),size=14,idx=Math.max(0,all.indexOf(d)),start=Math.floor(idx/size)*size
  from=all[start];to=all[Math.min(all.length-1,start+size-1)];list=all.slice(start,Math.min(all.length,start+size))
 }
 return `<div class="head wrap"><h3>${isWinter()?'寒假与返校打卡':'每日冲刺计划'}</h3>
 <div class="actions">${isWinter()?[14,21].map(n=>btn('span',n+' 天',n,s.winterDays===n?'soft':'text')).join(''):''}
 ${btn('day',icon('prev')+'前段',E.add(-1,from),'outline',from===first())}${btn('day','后段'+icon('next'),E.add(1,to),'outline',to===end())}</div></div>
 <div class="days">${list.map(day=>{
 const items=isWinter()?winterTasks(day):E.sprintEffectiveTasks(s,day),map=isWinter()?s.winter:s.tasks
 const n=items.filter(x=>map[x.id]).length
 let mark
 if(isWinter())mark=`${n===items.length?'✓ ':''}${n}/${items.length}`
 else{const info=E.sprintDay(day),kind=info?info.kind:'study';mark=kind==='rest'?'休':kind==='exam'?'考':`${items.length&&n===items.length?'✓ ':''}${n}/${items.length}`}
 return btn('day',`<small>${day===E.today()?'今天':'周'+'日一二三四五六'[new Date(day).getUTCDay()]}</small><b>${brief(day)}</b><span>${mark}</span>`,day,(day===d?'selected ':'')+(n?'marked':''))
 }).join('')}</div>`
}
function checkbox(k,id,title,detail,min,action=''){
 return `<div class="task ${s[k][id]?'checked':''}"><label><input type="checkbox" data-key="${k}" data-task="${id}" ${s[k][id]?'checked':''}>
 <span><b>${title}</b><small>${esc(detail)}</small></span></label><div class="task-end"><small>${min>0?min+' 分钟':'按需'}</small>${action}</div></div>`
}
function term(d){
 const day=E.sprintDay(d)
 if(!day)return `<p class="muted">这一天不在期末冲刺计划内。</p>`
 const rest=day.kind==='rest',exam=day.kind==='exam'
 const tasks=rest||exam?[]:E.sprintEffectiveTasks(s,d)
 const movedOut=rest||exam?[]:E.sprintMovedOut(s,d)
 const focus=day.focus&&day.focus!==day.theme?`<p class="sprint-focus">今日重点：${esc(day.focus)}</p>`:''
 const note=`<p class="sprint-note">${esc(day.note||'')}</p>${day.exercise?`<p class="muted">运动：${esc(day.exercise)}</p>`:''}`
 let body=''
 if(rest||exam){
  body=`${focus}${note}${exam&&day.examNotes&&day.examNotes.length?`<ul class="sprint-examNotes">${day.examNotes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`:''}`
 }else{
  const cards=tasks.map(t=>sprintTaskCard(t,Boolean(s.tasks[t.id]))).join('')
  const outCards=movedOut.length?`<div class="sprint-movedOut"><h4>已顺延到以后（${movedOut.length} 项）</h4>${movedOut.map(movedOutCard).join('')}</div>`:''
  body=`${focus}${note}${progressPanel(d)}<div class="tasks sprint-tasks">${cards||'<p class="muted">今天没有待完成任务。</p>'}</div>${outCards}`
 }
 return `<div class="head wrap"><h3>${A.localDate(d)} · ${esc(day.phase)}</h3><small>${esc(day.theme)}${rest||exam?'':' · 计划 '+day.plannedMinutes+' 分钟'}</small></div>${body}`
}
function language(day,k){
 const subject=W.subjects[k],i=E.days(day,first()),english=k==='english',practices=W.practices.filter(p=>p.subject===k)
 const cycle=english?[0,2,1,3,4,5,0]:[1,2,4,3,5,0,2]
 const n=cycle[(new Date(day).getUTCDay()+6)%7]
 const material=english?['Welcome Unit · 自我介绍与校园活动','Unit 1 · 选课和建议','Unit 2 · 旅行计划与安排','Unit 3 前半 · 运动与健康','Unit 3 后半 · 观点和比较','复测课内错词和长句，检查新增义项','旧卡优先，从 3600 词中挑未掌握词'][Math.min(6,Math.floor(i/2))]:'从课内篇目选一段 · '+W.rotation[(new Date(day).getUTCDay()+6)%7].cn
 return `<article class="language"><div class="head"><h3>${subject.title} · 每日 30 分钟</h3><small>${english?'8 + 10 + 7 + 5':'10 + 12 + 5 + 3'}</small></div>
 <h4>${esc(material)}</h4><p>${esc(subject.baseline)}</p>
 ${window.ZX_LANG[k].map(([name,min,detail])=>`<div class="lang-step"><b>${min} 分</b><span><strong>${esc(name)}</strong><p>${esc(detail)}</p></span></div>`).join('')}
 <details><summary>学习材料、方法与达标标准</summary>
 <p>${subject.materials.map(esc).join('，')}。可以用学校当天同类作业替换。</p>
 ${subject.methods.map(m=>`<b>${esc(m.title)}</b><p>${m.flow.map(esc).join(' → ')}</p>`).join('')}
 <ul>${subject.checks.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>
 <div class="example"><b>每日短练 · 选做一题</b>
 ${practices.map((_,j)=>{
  const x=practices[(n+j)%practices.length],id=day+'_'+x.id
  return `<details><summary>${j?'':'今日推荐 · '}${esc(x.title)}</summary><p>${esc(x.text)}</p>
  ${x.script?`<details><summary>展开朗读脚本</summary><p>${esc(x.script)}</p></details>`:''}
  <textarea data-journal="${id}" rows="3" maxlength="1500" aria-label="短练作答" placeholder="先独立写答案，输入后自动保存。">${esc(s.journal[id])}</textarea>
  <details><summary>参考答案与自评要点</summary><p>${esc(x.answer)}</p><ul>${x.check.map(y=>`<li>${esc(y)}</li>`).join('')}</ul>
  <label class="self"><input type="checkbox" data-task="${id}" data-key="tried" ${s.tried[id]?'checked':''}> 已对照要点订正</label></details></details>`
 }).join('')}</div></article>`
}
function winter(d){
 const info=W.planForDate(d,s)
 return `<h3>${A.localDate(d)} · ${esc(info.title)}</h3><p>${esc(info.summary)}</p><p class="rule">${esc(info.outcome)}</p>
 <div class="tasks">${winterTasks(d).map(t=>checkbox('winter',t.id,(t.optional?'选做 · ':'')+esc(t.label),t.detail,t.min,t.id.endsWith('_cn')||t.id.endsWith('_en')?btn('lang','方法',t.id.endsWith('_cn')?'chinese':'english','text'):'')).join('')}</div>
 <div class="winter-desc"><h3>语文和英语每天怎么学</h3><p>前两天以休息为主，周日可以补做，返校后根据校内作业缩短练习。平日两科各 30 分钟，下面的短练可替换成教材对应段落。</p>
 <p>英语先复测 Welcome Unit 至 Unit 3 前半，再完成 Unit 3 后半。课内与 3600 词按词头合并，一张卡补充不同义项。隔 1、3、7 天复测，十个词只会六个或更少时，新词量减半。</p></div>
 <div class="language-grid"><div id="chinese">${language(d,'chinese')}</div><div id="english">${language(d,'english')}</div></div>`
}
function plan(){
 const d=selected(),today=E.today(),todayDay=E.sprintDay(today)
 const subtitle=isWinter()?`寒假与返校 · 考试 ${s.examDate} 至 ${s.examEnd} · 返校 ${s.returnDate}`:`以《期末冲刺执行板》为准 · ${(E.sprint&&E.sprint.meta&&E.sprint.meta.period)||'2026.12.30—2027.01.20'} · 12/31—1/2 休整 · 1/18—1/20 考试`
 return `<section class="card plan-head"><div class="head wrap"><div><h2>我的学习计划</h2><p class="muted">${esc(subtitle)}</p></div>
 <div class="actions">${btn('settings','调整日期和时长')}${btn('focus',icon('clock')+'番茄专注钟','','primary')}</div></div>
 <div class="sprint-links"><a href="#/materials/board">期末冲刺执行板（详版）</a><a href="#/materials/start">开始这里</a><a href="#/materials/math">数学_第五章冲刺包</a><a href="#/materials/language">语文英语学习方法</a>${todayDay?`<span class="sprint-todayHint">今天 ${esc(todayDay.phase)} · ${esc(todayDay.theme)}</span>`:''}</div>
 <div class="head wrap"><div class="switcher">${btn('planTab','期末冲刺','term',isWinter()?'':'active')}${btn('planTab','语英寒假与返校','winter',isWinter()?'active':'')}</div>
 <div class="actions"><span class="points" id="planPoints">${E.points(s)} 积分</span>${btn('todayPlan','回到今天','','text')}</div></div>
 ${phaseRanges()}</section>
 <section class="card stack sm calendar">${calendar()}<small>点击日期查看当天任务。打卡、自报进度和顺延都保存在本机；期末冲刺计划以《期末冲刺执行板》为准。</small></section>
 <section id="dayTasks" class="card stack sm">${isWinter()?winter(d):term(d)}
 <label class="journal">今天还有哪一步不确定？<textarea data-journal="${d}" rows="3" maxlength="1500" placeholder="留给明天的一句话，输入后自动保存。">${esc(s.journal[d])}</textarea></label></section>`
}
const task=id=>E.term(s,selected()).find(x=>x.sub.id===id)
Object.assign(actions,{
 settings,saveSettings,planTab:v=>{ui.day='';ui.tab=v;go('plan',false)},
 todayPlan:()=>{ui.tab=E.today()>s.examEnd?'winter':'term';ui.day='';go('plan')},
 span:n=>{s.winterDays=Number(n);go('plan',false)},
 day:d=>{ui.day=d;go('plan',false);reach('.calendar')},
 sprintPostpone:id=>{const d=selected(),res=E.sprintSmartPostpone(s,d,[id]);if(!res.length){toast('后面没有学习日可顺延');return}persist();toast('已顺延到 '+res[0].to.slice(5));go('plan',false)},
 sprintPostponeAll:d=>{const date=d||selected(),ids=E.sprintEffectiveTasks(s,date).filter(t=>!s.tasks[t.id]).map(t=>t.id);if(!ids.length){toast('今天没有未完成任务');return}const res=E.sprintSmartPostpone(s,date,ids);if(!res.length){toast('后面没有学习日可顺延');return}persist();toast('已顺延 '+res.length+' 项到以后');go('plan',false)},
 sprintRestore:id=>{if(E.sprintRestore(s,id)){persist();toast('已恢复到原计划日');go('plan',false)}},
 sprintSetPct:v=>{const d=selected();s.sprintProgress=s.sprintProgress||{};if(v==='auto')delete s.sprintProgress[d];else s.sprintProgress[d]=Math.max(0,Math.min(100,Number(v)||0));persist();go('plan',false)},
 studyTask:id=>{const t=task(id);A.courseTo(t.c.id,'lesson',t.c.lessons.indexOf(t.l))},
 taskType:id=>{const t=task(id);A.filterTo(t.c.id,t.l.qtype)},
 openReview:id=>A.courseTo(task(id).c.id,'review'),
 lang:k=>reach('#'+k)
})
document.addEventListener('input',ev=>{
 const el=ev.target
 if(el.id==='sprintReported'){
  const date=el.dataset.date
  s.sprintProgress=s.sprintProgress||{}
  s.sprintProgress[date]=Math.max(0,Math.min(100,Number(el.value)||0));persist()
  const out=document.getElementById('sprintPctOut');if(out)out.textContent=el.value+'%'
  const bar=document.querySelector('#sprintProgress .sprint-bar i');if(bar)bar.style.width=el.value+'%'
  const bt=document.querySelector('#sprintProgress .sprint-bar span');if(bt)bt.textContent=el.value+'%'
  return
 }
 const key=el.dataset.journal
 if(key){s.journal[key]=el.value;persist()}
})
document.addEventListener('change',ev=>{
 const el=ev.target,{key,task}=el.dataset
 if(!task)return
 s[key][task]=el.checked;persist()
 el.closest('.task')?.classList.toggle('checked',el.checked)
 if(key!=='tried'){
  const pts=$('#planPoints');if(pts)pts.textContent=E.points(s)+' 积分'
  const html=calendar();const days=$('.days');if(days)days.outerHTML=html.slice(html.indexOf('<div class="days">'))
  if(key==='tasks'&&!isWinter()){const p=$('#sprintProgress');if(p)p.outerHTML=progressPanel(selected())}
  toast(el.checked?'已打卡':'已取消这项打卡')
 }else toast(el.checked?'已记录本次订正':'已取消订正标记')
})
pages.plan=plan
})
