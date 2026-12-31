
window.ZXModules.push(function support(A){
'use strict'
const {E,$,s,ui,esc,icon,btn,toast,persist,render,popup,close,actions,pages}=A
let candidate=null
const exportData=()=>JSON.stringify({app:'学习之路',version:1,created:E.today(),state:s})
function backup(importing){
 candidate=null
 popup(importing?'导入学习数据备份':'导出学习数据备份',$('#backupTemplate').innerHTML)
 if(!importing)$('#backupText').value=exportData()
 const el=$('#backupText')
 if(importing){el.focus();$('#modalContent .actions').hidden=true}
}
function displayError(x){
 const el=$('#backupError')
 if(el)el.textContent=x
 else toast(x)
}
function preview(raw){
 try{
  if(raw.length>5400000)throw Error()
  const data=JSON.parse(raw.replace(/^\uFEFF/,'').trim())
  if(!['学习之路','知学领航'].includes(data.app)||data.version!==1||!E.validDate(data.created))throw Error()
  candidate=E.validate(data.state)
  const n=Object.values(candidate.daily).reduce((a,d)=>a+d.done,0)
  popup('核对要恢复的备份',`<div class="stack sm"><p>导出于 ${esc(data.created)}，包含 ${n} 次作答、${Object.keys(candidate.wrong).length} 道错题和 ${Object.keys(candidate.progress).length} 项课程进度。</p>
  <div class="warning">确定后将替换本机学习记录，正在运行的专注钟也会重置。为防止丢失，可先将当前数据另存一份。</div><div class="actions">${btn('download','先备份本机数据')}${btn('applyImport','确认替换并恢复','','primary')}${btn('close','取消','','text')}</div><p id="backupError" class="error"></p></div>`)
 }catch{candidate=null;displayError('无法导入。请使用学习之路导出的完整 JSON 文件或文字，原学习记录已保留。')}
}
function download(){
 const raw=exportData(),name='学习之路-'+E.today()+'.json'
 if(typeof window.ZXAndroid?.saveBackup==='function'){window.ZXAndroid.saveBackup(raw);return}
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([raw],{type:'application/json;charset=utf-8'}))
 a.download=name;a.href=url;document.body.appendChild(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(url),20000)
 const e=$('#backupError');if(e){e.className='muted small';e.textContent='已请求下载。若设备没有下载提示，可使用复制备份文字。'}
}
async function copy(){
 const el=$('#backupText');el.value=exportData();el.focus();el.select()
 let ok=false
 try{await navigator.clipboard.writeText(el.value);ok=true}catch{try{ok=document.execCommand('copy')}catch{}}
 const e=$('#backupError')
 if(e){e.className=ok?'good-text':'muted';e.textContent=ok?'完整备份已复制。请粘贴到自己的文档并保存。':'文字已选中，请长按复制或使用 Ctrl+C。'}
}
document.addEventListener('change',ev=>{
 if(ev.target.id!=='filePick')return
 const file=ev.target.files[0];ev.target.value=''
 if(!file)return
 if(file.size>6500000)return displayError('文件过大，请选择本应用导出的 JSON。')
 const reader=new FileReader()
 reader.onload=()=>{if($('#filePick')===ev.target)preview(String(reader.result))}
 reader.onerror=()=>displayError('文件读取失败，可以改用文字恢复。')
 reader.readAsText(file,'utf-8')
})
function manual(){
 const template=document.createElement('div')
 template.innerHTML=$('#manualTemplate').innerHTML
 $('.manual-sections',template).innerHTML=`<section class="card"><h2>五步学完一个知识点</h2>
 <ol class="guide">${['选科目和章节，对照学习目标做预习自测。','在慢讲室看问题、听讲解，遮住答案动笔，再做随堂练习。','看章节知识网络，给自己的掌握度打星。','去题库精练，或生成十题自测卷，做完交卷。','把错因写清楚，到期先重做，最后翻卡自评。'].map((x,i)=>`<li><b>0${i+1}</b><span>${x}</span></li>`).join('')}</ol></section>
 ${window.ZX_MANUAL.map(x=>`<details class="card help"><summary>${esc(x.title)}</summary><p>${esc(x.summary)}</p><ul>${x.steps.map(y=>`<li>${esc(y)}</li>`).join('')}</ul></details>`).join('')}`
 return template.innerHTML
}
function updateTop(status,time){
 const top=$('#focusTop')
 top.classList.toggle('running',status==='专注中')
 $('span',top).textContent=status==='专注中'?time:status==='已暂停'?'已暂停':'开始专注'
 top.title=status+' '+time
}
function fallback(el,opts){
 let minutes=25,remaining=minutes*60000,interval=null,end=0
 el.innerHTML=`<div class="stack sm"><div class="actions">${[15,25,45].map(m=>btn('setTime',m+' 分',m,'soft')).join('')}</div>
 <label>自定时长（分钟）<input type="number" id="customMinutes" min="1" max="180" value="25"></label>${btn('setTime','设定')}
 <strong id="ticker"></strong><div class="actions">${btn('run','开始','','primary')}${btn('restart','重置')}</div><small class="zxw-pomo-stat"></small></div>`
 function paint(){
  const v=Math.ceil(remaining/1000),time=String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0')
  $('#ticker').textContent=time
  $('[data-act="run"]').textContent=interval?'暂停':'开始'
  updateTop(interval?'专注中':remaining&&remaining<minutes*60000?'已暂停':'待开始',time)
  $('.zxw-pomo-stat').textContent='今日累计专注 '+(s.records[E.today()]||0)+' 分钟'
 }
 function stop(){clearInterval(interval);interval=null}
 function tick(){remaining=Math.max(0,end-Date.now());if(!remaining){stop();opts.onComplete(minutes)}paint()}
 function start(){if(interval)return;if(!remaining)remaining=minutes*60000;end=Date.now()+remaining;interval=setInterval(tick,250);tick()}
 function pause(){if(!interval)return;stop();tick()}
 function reset(){stop();remaining=minutes*60000;paint()}
 actions.setTime=v=>{minutes=Math.max(1,Math.min(180,Math.round(Number(v||$('#customMinutes').value)||25)));$('#customMinutes').value=minutes;reset()}
 actions.run=()=>interval?pause():start();actions.restart=reset;paint()
 return {start,pause,reset,destroy:()=>{stop();el.replaceChildren()}}
}
function focus(){
 const dock=$('#clockDock')
 dock.hidden=!dock.hidden
 if(dock.hidden)return
 A.clock(()=>{
  const el=$('#pomo'),opts={minutes:25,initialTotal:s.records[E.today()]||0,onComplete:minutes=>{
   const d=E.today();s.records[d]=(s.records[d]||0)+minutes;persist()
   const stat=$('.zxw-pomo-stat');if(stat)stat.textContent='今日累计专注 '+s.records[d]+' 分钟'
   if(ui.view==='home')render()
   toast('专注完成，已记录 '+minutes+' 分钟')
  }}
  if(typeof window.ZXWidgets?.mountPomodoro!=='function')return fallback(el,opts)
  const control=window.ZXWidgets.mountPomodoro(el,opts)
  const obs=new MutationObserver(()=>updateTop($('.zxw-pomo-badge',el).textContent,$('.zxw-time',el).textContent))
  obs.observe(el,{subtree:true,characterData:true,childList:true})
  return {...control,destroy(){obs.disconnect();control.destroy();updateTop('待开始','25:00')}}
 })
 $('.zxw-pomo-stat').textContent='今日累计专注 '+(s.records[E.today()]||0)+' 分钟'
}
Object.assign(actions,{
 backup:()=>backup(false),restore:()=>backup(true),download,copy,
 paste:()=>preview($('#backupText').value),file:()=>$('#filePick').click(),
 applyImport:()=>{if(candidate)try{A.replaceState(candidate);candidate=null}catch(err){displayError(err.message)}},
 focus,minimize:()=>$('#clockDock').hidden=true
})
pages.manual=manual
})
