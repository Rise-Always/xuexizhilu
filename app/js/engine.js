(function(root){
'use strict';
const subjects=root.ZX_COURSE.subjects;
const chapters=subjects.flatMap(s=>s.chapters);
const names=Object.fromEntries(subjects.map(s=>[s.id,s.name]));
const byChapter=Object.fromEntries(chapters.map(c=>[c.id,c]));
const reasons=['未标注','概念不清','审题失误','计算错误','方法不会','粗心大意'];
const levels=['未掌握','复习中','已掌握'],gaps=[1,2,4,7,15,30];
const types={single:'单选',multi:'多选',judge:'判断',blank:'填空',calc:'解答'};
const key='xuexizhilu_public_v1';
// 2026-12-30—2027-01-20 冲刺日历中的法定休息日（与《期末冲刺执行板》一致）。
const REST_DAYS=[];
// 数学 m5 的“解三角形”属于必修第二册衔接内容，只作选学，不进入每日计划。
const isOptionalLesson=(ch,l)=>false;
const sprint=root.ZX_SPRINT_PLAN||null;
const sprintDays=sprint&&Array.isArray(sprint.days)?sprint.days:[];
const sprintDayMap=Object.fromEntries(sprintDays.map(d=>[d.date,d]));
const sprintTaskMap=Object.fromEntries(sprintDays.flatMap(d=>d.tasks.map(t=>[t.id,{task:t,date:d.date}])));
const norm=x=>String(x??'').normalize('NFKC').replace(/[−﹣–]/g,'-').replace(/\s+/g,'').toLowerCase();
function merge(list){
 const seen=new Set(),stems=new Set(),result=[];
 for(const q of list){
  if(!q||!q.id||!q.question||seen.has(q.id)||stems.has(norm(q.question)))continue;
  const isExam=Boolean(q.examType);
  const byCid=q.cid&&byChapter[q.cid]&&byChapter[q.cid].subject===q.subject?byChapter[q.cid]:null;
  const ch=byCid||(!isExam?chapters.find(c=>c.subject===q.subject&&c.title===q.chapter):null)||(!isExam&&q.subject==='physics'&&/匀变速直线运动的研究/.test(q.chapter||'')?byChapter.p2:null);
  if(!ch&&!isExam)continue;
  seen.add(q.id);stems.add(norm(q.question));result.push(ch?{...q,cid:ch.id,chapter:ch.title}:{...q});
 }
 return result;
}
const courseBank=merge([...(root.ZX_CORE_BANK||[]),...((root.ZX_EXTRA_DATA&&root.ZX_EXTRA_DATA.questions)||[])]);
const extraArr=(root.ZX_PUBLIC_EXTRA_BANK||[]).map(q=>({qcat:q.qcat||'',qtype:q.qtype||q.qcat||'综合真题',...q}));
const bank=merge([...(root.ZX_EXAM_BANK||[]),...extraArr.filter(q=>q.type!=='calc')]);
const calcBank=merge([...(root.ZX_GAOKAO_CALC_BANK||[]),...extraArr.filter(q=>q.type==='calc')].map(q=>({...q,examType:q.examType||'高考'})));
const byId=Object.fromEntries([...courseBank,...bank,...calcBank].map(q=>[q.id,q]));
function number(x){
 if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/[+-]?(?:\d+(?:\.\d*)?|\.\d+))?$/.test(x))return NaN;
 const [a,b='1']=x.split('/');return Number(b)?Number(a)/Number(b):NaN;
}
function correct(q,raw){
 const x=norm(raw);if(!x)return false;
 const vals=[q.answer,...(q.aliases||[])].map(norm);
 if(vals.includes(x))return true;
 if(q.type!=='blank')return false;
 if(q.answer==='√3/3'&&['1/√3','sqrt(3)/3','1/sqrt(3)','√(3)/3','√3÷3'].includes(x))return true;
 if(q.answer==='红褐'&&x==='红褐色')return true;
 const n=number(x);return Number.isFinite(n)&&vals.some(v=>Math.abs(number(v)-n)<1e-10);
}
function today(){
 const d=new Date();return [d.getFullYear(),('0'+(d.getMonth()+1)).slice(-2),('0'+d.getDate()).slice(-2)].join('-');
}
const days=(a,b)=>Math.round((Date.parse(a)-Date.parse(b))/86400000);
const add=(n,d=today())=>new Date(Date.parse(d)+86400000*n).toISOString().slice(0,10);
const validDate=x=>typeof x==='string'&&/^(?:19|20|21)\d\d-\d\d-\d\d$/.test(x)&&Number.isFinite(Date.parse(x))&&add(0,x)===x;
const owns=(o,id)=>Object.prototype.hasOwnProperty.call(o,id);
const isMap=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const count=x=>Number.isSafeInteger(x)&&x>=0;
function ensure(ok){if(!ok)throw Error('备份内容不完整或格式有误，原记录已保留')}
function validDates(x){
 return [x.examDate,x.examEnd,x.returnDate,x.planStart].every(validDate)&&x.examDate<=x.examEnd&&days(x.examEnd,x.examDate)<=90&&x.returnDate<='2199-12-25'&&Math.abs(days(x.returnDate,x.examEnd))<=400&&Math.abs(days(x.examDate,x.planStart))<=1095&&Number.isInteger(x.dailyMinutes)&&x.dailyMinutes>=10&&x.dailyMinutes<=600;
}
function fresh(){
 return {answers:{},wrong:{},records:{},progress:{},stars:{},tasks:{},notes:{},favorites:{},winter:{},daily:{},tried:{},journal:{},scores:{},drafts:{},bankFilters:{},reviewFilters:{},queue:null,position:0,planDay:'',planStart:today(),examDate:add(45),examEnd:add(47),returnDate:add(48),dailyMinutes:60,pubProfile:null,pubPlan:null,pubPlanMeta:{},pubCustomNotes:[],lessonIndex:0,courseSubject:'math',courseChapter:'m1',courseTab:'prep',winterDays:14,sprintProgress:{},sprintMoves:{}};
}
function validate(raw){
 ensure(isMap(raw)&&isMap(raw.answers)&&isMap(raw.wrong)&&isMap(raw.progress)&&isMap(raw.records));
 const x=fresh();
 for(const k of Object.keys(x)){
  if(!owns(raw,k))continue;
  if(isMap(x[k])){ensure(isMap(raw[k]));for(const id of Object.keys(raw[k]))ensure(/^[\w.\-]+$/.test(id)&&!(id in Object.prototype))}
  x[k]=raw[k];
 }
 ensure(validDates(x)&&[14,21].includes(x.winterDays)&&['lesson','prep','review'].includes(x.courseTab));
 ensure(typeof x.courseChapter==='string'&&owns(byChapter,x.courseChapter)&&byChapter[x.courseChapter].subject===x.courseSubject&&count(x.lessonIndex)&&x.lessonIndex<byChapter[x.courseChapter].lessons.length);
 for(const [id,v] of Object.entries(x.drafts))ensure(owns(byId,id)&&typeof v==='string'&&v.length<=300);
 for(const k of ['bankFilters','reviewFilters'])for(const v of Object.values(x[k]))ensure(typeof v==='string'&&v.length<=200);
 // 旧版题库筛选（按教材章节/同步题型）迁移：题型不在高考真题库中时，整组条件重置，避免题库练习显示为空。
 if(x.bankFilters){
  if(x.bankFilters.cid&&(!owns(byChapter,x.bankFilters.cid)||(x.bankFilters.subject&&byChapter[x.bankFilters.cid].subject!==x.bankFilters.subject)))delete x.bankFilters.cid;
  if(x.bankFilters.qtype&&!bank.some(q=>(!x.bankFilters.subject||q.subject===x.bankFilters.subject)&&(q.qtype===x.bankFilters.qtype||(Array.isArray(q.chapterQtypes)&&q.chapterQtypes.includes(x.bankFilters.qtype)))))x.bankFilters={};
 }
 ensure(typeof x.planDay==='string'&&(!x.planDay||validDate(x.planDay)));
 if(x.queue!==null){
  const z=x.queue;ensure(isMap(z)&&Array.isArray(z.ids)&&z.ids.length>0&&z.ids.length<=Object.keys(byId).length&&new Set(z.ids).size===z.ids.length&&z.ids.every(id=>typeof id==='string'&&owns(byId,id))&&['exercise','test','retry'].includes(z.mode)&&isMap(z.results)&&isMap(z.drafts)&&count(x.position)&&x.position<z.ids.length&&typeof z.finished==='boolean');
  const num=Object.keys(z.results).length;
  ensure(!z.finished||num===z.ids.length);
  if(z.mode==='test')ensure(z.ids.length===10&&(z.finished||num===0)&&z.ids.every(id=>byId[id]&&byId[id].subject===byId[z.ids[0]].subject));
  for(const [id,v] of Object.entries(z.drafts))ensure(z.ids.includes(id)&&typeof v==='string'&&v.length<=300);
  for(const [id,v] of Object.entries(z.results)){
   ensure(z.ids.includes(id)&&isMap(v)&&validDate(v.date)&&typeof v.correct==='boolean'&&typeof v.myAnswer==='string'&&count(v.serial));
   ensure(z.drafts[id]===v.myAnswer&&isMap(x.answers[id])&&isMap(x.daily[v.date]));
   if(v.before!==null){
    const w=v.before;ensure(isMap(w)&&w.id===id&&levels.includes(w.status)&&reasons.includes(w.reason)&&count(w.reviewStage)&&w.reviewStage<=5&&count(w.wrongCount)&&typeof w.wrongAnswer==='string'&&validDate(w.addedAt)&&(w.status==='已掌握'||validDate(w.nextReviewDate))&&(!w.lastReviewDate||validDate(w.lastReviewDate)));
    v.before={...byId[id],status:w.status,reason:w.reason,reviewStage:w.reviewStage,wrongAnswer:w.wrongAnswer,wrongCount:w.wrongCount,addedAt:w.addedAt,nextReviewDate:w.status==='已掌握'?'':w.nextReviewDate,lastReviewDate:w.lastReviewDate||''};
   }
  }
 }
 for(const [id,w] of Object.entries(x.wrong)){
  ensure(owns(byId,id)&&isMap(w)&&levels.includes(w.status)&&reasons.includes(w.reason)&&count(w.reviewStage)&&w.reviewStage<=5&&count(w.wrongCount)&&typeof w.wrongAnswer==='string'&&validDate(w.addedAt)&&(w.status==='已掌握'||validDate(w.nextReviewDate))&&(!w.lastReviewDate||validDate(w.lastReviewDate)));
  x.wrong[id]={...byId[id],status:w.status,reason:w.reason,reviewStage:w.reviewStage,wrongAnswer:w.wrongAnswer,wrongCount:w.wrongCount,addedAt:w.addedAt,nextReviewDate:w.status==='已掌握'?'':w.nextReviewDate,lastReviewDate:w.lastReviewDate||''};
 }
 for(const [id,a] of Object.entries(x.answers))ensure(owns(byId,id)&&isMap(a)&&typeof a.myAnswer==='string'&&typeof a.correct==='boolean'&&validDate(a.date)&&count(a.attempts??1)&&count(a.hits??0)&&count(a.serial??0)&&a.hits<=a.attempts);
 for(const [d,a] of Object.entries(x.daily))ensure(validDate(d)&&isMap(a)&&[a.done,a.right,a.reviews].every(count)&&a.right<=a.done);
 for(const [d,v] of Object.entries(x.records))ensure(validDate(d)&&count(v));
 for(const id of Object.keys(x.stars))ensure(owns(byChapter,id)&&[1,2,3,4,5].includes(x.stars[id]));
 for(const v of [...Object.values(x.notes),...Object.values(x.journal)])ensure(typeof v==='string');
 for(const [id,v] of Object.entries(x.progress))ensure(owns(byChapter,id.split('_')[0])&&typeof v==='string'&&validDate(v.slice(0,10)));
 for(const k of ['favorites','notes'])for(const id of Object.keys(x[k]))ensure(owns(k==='favorites'?byId:byChapter,id));
 for(const id of Object.keys(x.journal))ensure(validDate(id.slice(0,10)));
 for(const k of ['tasks','winter','tried'])for(const id of Object.keys(x[k]))ensure(validDate(id.slice(0,10)));
 for(const id of Object.keys(x.scores)){const a=x.scores[id];ensure(owns(byChapter,id)&&isMap(a)&&count(a.right)&&count(a.total)&&a.right<=a.total&&validDate(a.date))}
 for(const k of ['tasks','winter','favorites','tried'])for(const v of Object.values(x[k]))ensure(typeof v==='boolean');
 if(sprint){
  for(const [d,v] of Object.entries(x.sprintProgress))ensure(validDate(d)&&Number.isInteger(v)&&v>=0&&v<=100);
  for(const [id,to] of Object.entries(x.sprintMoves)){
   const info=sprintTaskMap[id];
   ensure(info&&validDate(to)&&to>info.date&&sprintDayMap[to]&&sprintDayMap[to].kind==='study');
  }
 }
 ensure(x.pubProfile===null||isMap(x.pubProfile))&&ensure(x.pubPlan===null||isMap(x.pubPlan))&&ensure(isMap(x.pubPlanMeta))&&ensure(Array.isArray(x.pubCustomNotes)&&x.pubCustomNotes.length<=20000);
 x.pubCustomNotes=x.pubCustomNotes.filter(n=>n&&typeof n==='object'&&typeof n.title==='string').slice(0,20000);
 return x;
}
function load(){
 const tryRaw=raw=>{if(!raw)return null;try{return validate(JSON.parse(raw))}catch(e){return null}};
 try{
  const mainRaw=localStorage.getItem(key);
  const mainS=tryRaw(mainRaw);
  if(mainS)return mainS;
  // 主记录缺失或校验失败：依次尝试最近快照恢复（三年打卡错题数据不丢）
  for(let i=1;i<=3;i++){
   const cand=tryRaw(localStorage.getItem(key+'_snap'+i));
   if(cand){
    try{localStorage.setItem(key,JSON.stringify(cand))}catch(_){}
    return cand;
   }
  }
  // 主记录原本存在但彻底无法恢复时返回 null（交由宿主提示，不静默覆盖）；原本无记录则正常初始化
  return mainRaw?null:fresh();
 }catch(e){return null}
}
function tally(s,d=today()){return s.daily[d]||(s.daily[d]={done:0,right:0,reviews:0})}
function wrong(s,q,my,manual=false){
 const old=s.wrong[q.id];
 s.wrong[q.id]={...q,wrongAnswer:my,wrongCount:(old?.wrongCount||0)+(manual?0:1),status:levels[0],reason:old?.reason||reasons[0],addedAt:old?.addedAt||today(),lastReviewDate:old?today():'',nextReviewDate:add(1),reviewStage:0};
}
function review(w,ok){
 if(!ok){w.reviewStage=0;w.status=levels[0];w.nextReviewDate=add(1)}
 else if(w.reviewStage===5){w.status=levels[2];w.nextReviewDate=''}
 else {w.reviewStage++;w.nextReviewDate=add(gaps[w.reviewStage]);w.status=levels[1]}
 w.lastReviewDate=today();
}
function grade(s,q,input,forced,prev){
 const date=prev?.date||today(),d=tally(s,date),id=q.id,ok=forced??correct(q,input);
 if(prev){
  ensure(s.answers[id]?.serial===prev.serial&&d.done>0&&d.right>=Number(prev.correct)&&d.done-d.right>=Number(!prev.correct));
  if(ok===prev.correct)return prev;
  d.right-=Number(prev.correct);
  if(prev.before)s.wrong[id]={...prev.before,reason:s.wrong[id]?.reason||prev.before.reason};else delete s.wrong[id];
 }else d.done++;
 const before=s.wrong[id]?{...s.wrong[id]}:null;
 d.right+=Number(ok);
 const old=s.answers[id];
 const a={date,myAnswer:input,correct:ok,serial:(old?.serial||0)+1,attempts:(old?.attempts||0)+Number(!prev),hits:(old?.hits||0)+Number(ok)-Number(prev?.correct||false)};
 s.answers[id]=a;
 if(!ok)wrong(s,q,input);
 else if(before&&before.status!==levels[2])review(s.wrong[id],true);
 return {...a,before};
}
const due=s=>Object.values(s.wrong).filter(w=>w.status!==levels[2]&&w.nextReviewDate<=today()).sort((a,b)=>a.nextReviewDate.localeCompare(b.nextReviewDate));
function activity(s){
 const r=Object.fromEntries(Object.keys(s.records).filter(k=>s.records[k]>0).map(k=>[k,1])),inc=(date,n=1)=>{if(validDate(date))r[date]=(r[date]||0)+n};
 for(const [d,v] of Object.entries(s.daily))inc(d,v.done+v.reviews);
 for(const k of ['tasks','winter','tried'])for(const [id,on] of Object.entries(s[k]))if(on)inc(id.slice(0,10));
 for(const v of Object.values(s.progress))inc(v.slice(0,10));
 return r;
}
const points=s=>['tasks','winter'].reduce((n,k)=>n+Object.values(s[k]).filter(Boolean).length*10,0);
function stats(s){
 const t=today(),v=s.daily[t]||{done:0,right:0,reviews:0},r=activity(s);
 let streak=0;for(let i=r[t]?0:1;r[add(-i)];i++)streak++;
 return {...v,minutes:s.records[t]||0,rate:v.done?Math.round(v.right*100/v.done):0,wrong:Object.keys(s.wrong).length,due:due(s).length,streak,points:points(s)};
}
function phase(s,date){
 if(date>=s.examDate)return 3;
 const span=Math.max(1,days(s.examDate,s.planStart)),n=Math.max(0,days(date,s.planStart));
 if(span<=3)return Math.max(0,3-days(s.examDate,date));
 return days(s.examDate,date)===1?2:n<Math.ceil(span*.4)?0:n<Math.min(span-1,Math.max(Math.ceil(span*.4)+1,Math.ceil(span*.75)))?1:2;
}
function dayKind(s,date){
 if(date<s.planStart||date>s.examEnd)return 'outside';
 if(REST_DAYS.includes(date))return 'rest';
 if(date>=s.examDate)return 'exam';
 return 'study';
}
function studyDayIndex(s,date){
 let n=0;
 for(let d=s.planStart;d<date;d=add(1,d))if(dayKind(s,d)==='study')n++;
 return Math.max(0,n);
}
function unitsFor(sub){
 const units=[];
 for(const c of sub.chapters)for(let i=0;i<c.lessons.length;i++){const l=c.lessons[i];if(!isOptionalLesson(c,l))units.push({c,l,i});}
 return units;
}
function firstPendingIndex(units,s,asOf){
 for(let j=0;j<units.length;j++){
  const u=units[j],t=s.progress[u.c.id+'_lesson_'+u.i];
  if(!t||(asOf&&String(t).slice(0,10)>asOf))return j;
 }
 return units.length;
}
function sprintDay(date){return sprintDayMap[date]||null;}
function sprintDates(){return sprintDays.map(d=>d.date);}
function sprintTaskInfo(id){return sprintTaskMap[id]||null;}
function sprintEffectiveTasks(s,date){
 const day=sprintDayMap[date];if(!day)return [];
 const moves=(s&&s.sprintMoves)||{};
 const out=day.tasks.filter(t=>!moves[t.id]||moves[t.id]===date).map(t=>({...t,origin:date,moved:false}));
 for(const [id,to] of Object.entries(moves)){
  if(to!==date)continue;
  const info=sprintTaskMap[id];if(!info||info.date===date)continue;
  if(day.tasks.some(t=>t.id===id))continue;
  out.push({...info.task,origin:info.date,moved:true});
 }
 return out.sort((a,b)=>(a.moved!==b.moved?(a.moved?-1:1):(a.origin===b.origin?a.index-b.index:a.origin.localeCompare(b.origin))));
}
function sprintMovedOut(s,date){
 const day=sprintDayMap[date];if(!day)return [];
 const moves=(s&&s.sprintMoves)||{};
 return day.tasks.map(t=>({...t,origin:date,target:moves[t.id]})).filter(t=>t.target&&t.target!==date);
}
function sprintTaskLink(t){
 if(!t)return '#/plan';
 if(t.subject==='math')return '#/materials/math';
 if(t.subject==='orient')return '#/materials/start';
 if(t.subject==='language')return '#/materials/language';
 return '#/plan';
}
function sprintStats(s,date){
 const day=sprintDayMap[date];
 if(!day)return {day:null,total:0,done:0,totalMin:0,doneMin:0,autoPct:0,reported:null,pct:0,movedIn:0,movedOut:0,tasks:[]};
 const tasks=sprintEffectiveTasks(s,date);
 const done=tasks.filter(t=>s.tasks&&s.tasks[t.id]);
 const totalMin=tasks.reduce((n,t)=>n+t.minutes,0);
 const doneMin=done.reduce((n,t)=>n+t.minutes,0);
 const autoPct=totalMin?Math.round(doneMin*100/totalMin):0;
 const rep=s.sprintProgress&&Object.prototype.hasOwnProperty.call(s.sprintProgress,date)?s.sprintProgress[date]:null;
 return {day,total:tasks.length,done:done.length,totalMin,doneMin,autoPct,reported:rep,pct:rep==null?autoPct:rep,movedIn:tasks.filter(t=>t.moved).length,movedOut:sprintMovedOut(s,date).length,tasks};
}
function sprintSmartPostpone(s,fromDate,ids,cap=60){
 const targetDays=sprintDays.filter(d=>d.date>fromDate&&d.kind==='study');
 if(!targetDays.length)return [];
 const moves=s.sprintMoves||(s.sprintMoves={});
 const effective=new Set(sprintEffectiveTasks(s,fromDate).map(t=>t.id));
 const chosen=Array.from(new Set(ids)).filter(id=>effective.has(id)&&sprintTaskMap[id]);
 for(const id of chosen)delete moves[id];
 const used={};
 for(const [id,to] of Object.entries(moves)){const info=sprintTaskMap[id];if(info)used[to]=(used[to]||0)+info.task.minutes;}
 const results=[];
 for(const id of chosen){
  const info=sprintTaskMap[id];if(!info)continue;
  const mins=info.task.minutes;
  let target=targetDays.find(d=>(used[d.date]||0)+mins<=cap);
  if(!target)target=targetDays.slice().sort((a,b)=>((used[a.date]||0)-(used[b.date]||0))||a.date.localeCompare(b.date))[0];
  moves[id]=target.date;used[target.date]=(used[target.date]||0)+mins;
  results.push({id,to:target.date,minutes:mins});
 }
 if(!Object.keys(moves).length)delete s.sprintMoves;
 return results;
}
function sprintRestore(s,id){
 if(!s.sprintMoves||!s.sprintMoves[id])return false;
 delete s.sprintMoves[id];
 if(!Object.keys(s.sprintMoves).length)delete s.sprintMoves;
 return true;
}
function term(s,date){
 if(dayKind(s,date)!=='study')return [];
 const todayStr=today(),todayIdx=studyDayIndex(s,todayStr),p=phase(s,date);
 return subjects.map((sub,k)=>{
  const units=unitsFor(sub);
  if(!units.length)return null;
  // 过去日期按当日已完成情况还原；今天和未来从“第一个尚未学会的课时”起，按学习日顺序排。
  let i;
  if(date<todayStr)i=firstPendingIndex(units,s,date);
  else i=firstPendingIndex(units,s,null)+studyDayIndex(s,date)-todayIdx;
  i=((i%units.length)+units.length)%units.length;
  const u=units[i];
  if(!u)return null;
  const c=u.c,l=u.l;
  const min=Math.floor(s.dailyMinutes/4)+Number((k+Math.abs(studyDayIndex(s,date)))%4<s.dailyMinutes%4);
  const text=['合书回忆「'+l.name+'」，再用课内题检查。','独立尝试「'+l.qtype+'」，写出关键条件。','重做本科错题，再限时完成章节自测。','翻看易错提醒，准备文具，按学校考场安排休息。'][p];
  return {id:date+'_'+sub.id+'_'+c.id+'_'+p,c,l,min,text,sub,p};
 }).filter(Boolean);
}
root.ZXEngine={chapters,byChapter,subjects,names,reasons,levels,gaps,types,bank,courseBank,calcBank,byId,merge,correct,today,days,add,validDate,validDates,fresh,key,load,validate,grade,wrong,review,due,activity,stats,points,phase,term,tally,norm,restDays:REST_DAYS,isOptionalLesson,dayKind,studyDayIndex,unitsFor,firstPendingIndex,sprint,sprintDay,sprintDates,sprintTaskInfo,sprintEffectiveTasks,sprintMovedOut,sprintTaskLink,sprintStats,sprintSmartPostpone,sprintRestore};
})(window);
