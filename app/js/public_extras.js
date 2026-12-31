(function(root){
'use strict';
const SUBJECT_NAMES = {chinese:'语文',math:'数学',english:'英语',physics:'物理',chemistry:'化学',biology:'生物',history:'历史',geography:'地理',politics:'政治',custom:'自定义'};
function escHtml(A, s){ return A.esc(s==null?'':String(s)); }
function uid(){ return 'note_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2,7); }

// 内置兜底教程（即使 WorkBuddy 数据尚未合并也完整可用；接入 WorkBuddy 数据后优先展示完整版）
const FALLBACK_SECTIONS = [
  { id:'fb-start', title:'新手三步上手：第一次用怎么开始？', summary:'3 分钟填好你的个人学习档案，软件会自动按你的真实进度排计划。', steps:[
    '第一步：第一次打开软件会自动弹出「新手学习档案向导」。依次填：年级和当前阶段 → 选科组合与薄弱科目 → 每科目前学到哪一章（真实进度）和目标 → 每天可用分钟、在校能否用手机。点「生成我的专属每日计划」。',
    '第二步：回到首页，最上方就是你的「专属档案卡」和「今日计划」。点「看今日计划」进入计划页，做完一项点左边的圆圈打勾。想换章节点顶部「同步课程」。',
    '第三步：做题答错会自动进「错题本」，隔天会提醒你回炉。专注学习时点右上角「开始专注」打开番茄钟。想快速试用也可点向导右上角「先随便逛逛」。'
  ], tips:['分数那一栏是选填，不填也能生成计划；填了只存在你自己手机里，不会上传。'] },
  { id:'fb-plan', title:'怎么修改每日计划（加任务、减任务、改时间、顺延）', summary:'自动生成的计划只是起点，永远可以由你做主。', steps:[
    '打开底部或左侧导航的「学习计划」页。',
    '修改单条任务：点任务卡片上的「完成」圆圈打卡；点「+5分 / -5分」增减时长；点「锁定」后重新生成计划不会动这条任务。',
    '删除或顺延：点「移到明天」把今天做不完的任务顺延；点「删除」移除不需要的任务。',
    '加自己的任务：点上方「添加自定义任务」，选科目、写任务名（比如「背英语选修三 Unit2 单词」）、填分钟数，点确认添加。',
    '全部重排：改完档案或真实进度后点「重新生成今日计划」，软件会保留你已完成和已锁定的任务，重新排剩下的时间。'
  ], tips:['用横向日期胶囊可以查看未来 14 天的计划。'] },
  { id:'fb-progress', title:'学到新地方了：怎么改真实进度、目标和选科', summary:'建议每天或每周更新一次进度，计划会越排越准。', steps:[
    '点首页顶部「专属档案卡」上的「查看/改档案」（或计划页的「修改我的档案进度」）。',
    '只想快速改进度：点「快速更新今天学到的进度」，选择某科现在学到的章和第几节，或直接在文本框写课本进度（如「选必一 第3章」），保存即可。',
    '想改目标、选科、年级、考试日期、每天可用分钟：点「修改档案重答向导」，系统会预填你原来的答案，改完保存重新生成计划。'
  ], tips:['保存档案时，软件的考试倒计时和你的课程首页也会同步更新到你设置的日期和章节。'] },
  { id:'fb-school', title:'住校不能用手机：在校纸质 A4 模式怎么用', summary:'在校日自动排纸上任务，回家自动排软件任务。', steps:[
    '在档案向导第 4 步填好「在校日」（默认周一到周五）和「在校是否能用手机」（住校选“不能”），填「在校纸质自学分钟」。',
    '周一到周五在计划页会自动显示「在校纸质自学日」任务，写明用哪本教材哪一章、在活页纸上做什么题、回来怎么自测。',
    '周末（不属于在校日的星期）自动切回软件内课程和真题刷题任务。',
    '点计划页的「打印纸质学习包」按钮，可以只打印干净的任务清单，带去学校用。'
  ], tips:['如果你通校每天都能用手机，把「在校是否能用手机」设为“能”即可。'] },
  { id:'fb-custom', title:'怎么导入 / 导出自己的知识点（任何科目、任何教材版本都行）', summary:'支持在资料页建立你自己的知识点库并导出备份。', steps:[
    '打开「学习资料」页，点上方「自定义知识点」标签。',
    '手动添加：选科目（也能输自定义科目名）、填章节/册别、标题和知识点正文（公式、易错点、笔记都行），点「保存知识点」。',
    '批量导入：点「导入知识点文件」选择 .json 或 .txt 文件；或把文字直接粘贴到导入框点「解析并导入文本」。系统会自动识别软件导出的 JSON，也能把纯文本按段落自动拆成一条条知识点。',
    '导出带走：点「导出 JSON（可再导入）」或「导出纯文本」，也可以点「复制全部文字」直接发给自己。',
    '把某条知识点排进今天：点该条笔记上的「加入今日计划」，它会立刻作为一条自定义学习任务出现在今天的计划页里。'
  ], tips:['不同教材版本（人教、北师大、苏教、外研等）章节顺序不同，自定义知识点不受内置教材目录限制，最灵活。'] },
  { id:'fb-backup', title:'换手机 / 换电脑怎么迁移记录（三年数据不丢）', summary:'所有数据只存在你自己的设备上，完全离线不上传。', steps:[
    '在旧设备打开「使用说明」页，点「导出备份」，会生成一个完整 JSON 备份文件（包含你的档案、每日计划、打卡、错题、自定义知识点）。',
    '把这个 JSON 文件发到新设备（微信文件传输助手、数据线、网盘均可）。',
    '在新设备打开「使用说明」→「导入备份」，选择 JSON 文件或粘贴完整文字，核对信息无误后点确认恢复。',
    '平时软件自带主记录 + 3 份滚动快照保护，主记录异常时会自动尝试从最近快照恢复。'
  ], tips:['卸载软件或清除浏览器数据前，一定要先导出备份 JSON！'] }
];

function getSections(){
  const t = root.ZX_PUBLIC_TUTORIALS;
  const wb = (t && Array.isArray(t.sections)) ? t.sections : [];
  // Merge fallback sections if WorkBuddy list is shorter or misses custom import detail
  return wb.length ? wb : FALLBACK_SECTIONS;
}

function renderSectionCard(A, sec, idx){
  const steps = Array.isArray(sec.steps) ? sec.steps : [];
  const tips = Array.isArray(sec.tips) ? sec.tips : [];
  const faq = Array.isArray(sec.faq) ? sec.faq : [];
  return `<details class="pub-guide-card" ${idx<2?'open':''} style="background:#fff;border:1px solid #dce8e5;border-radius:14px;margin-bottom:12px;padding:0;overflow:hidden">
    <summary style="cursor:pointer;padding:15px 18px;font-weight:700;font-size:16px;color:#163c39;background:${idx<2?'#eef8f4':'#f6faf9'};list-style:none;display:flex;justify-content:space-between;align-items:center;gap:10px">
      <span>${escHtml(A, sec.title || ('教程 '+(idx+1)))}</span><span style="font-size:12px;color:#167969;flex:none">展开/收起</span>
    </summary>
    <div style="padding:14px 18px;border-top:1px solid #edf3f0">
      ${sec.summary?`<p style="color:#4b6663;margin:0 0 10px;font-size:14px">${escHtml(A, sec.summary)}</p>`:''}
      ${steps.length?`<ol style="margin:0;padding-left:22px;line-height:1.85">${steps.map(s=>`<li style="margin-bottom:7px">${escHtml(A, s)}</li>`).join('')}</ol>`:''}
      ${tips.length?`<div style="margin-top:10px;background:#fff8eb;border-left:3px solid #f59e0b;padding:9px 12px;border-radius:6px;font-size:13px;color:#6b4c13">${tips.map(t=>`<div style="margin:3px 0">提示：${escHtml(A, t)}</div>`).join('')}</div>`:''}
      ${faq.map((it,i)=>`<details style="margin-top:9px;border:1px solid #e5efeb;border-radius:10px;padding:9px 12px"><summary style="font-weight:650;color:#167969">Q${i+1}：${escHtml(A, it.q||'')}</summary><p style="margin:7px 0 0;color:#334b47;line-height:1.75">${escHtml(A, it.a||'')}</p></details>`).join('')}
    </div>
  </details>`;
}

function renderGuide(A){
  const secs = getSections();
  return `<div class="pub-guide-wrap">
    <div style="background:linear-gradient(135deg,#115e52,#167969);color:#fff;border-radius:16px;padding:20px 22px;margin-bottom:16px">
      <div style="font-size:12px;opacity:.85;letter-spacing:1px">新手说明书 · 怎么改一看就会</div>
      <h2 style="margin:6px 0 8px;color:#fff;font-size:21px">怎么使用《学习之路》& 怎么修改一切</h2>
      <p style="margin:0;font-size:14px;opacity:.92">点下面任意主题展开详细步骤。所有设置（档案、进度、计划、知识点、备份）都可以在软件里自己改，不需要找作者。</p>
      <div class="actions" style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap">
        <button type="button" class="btn primary" data-act="pubOpenProfile" style="background:#fff;color:#0f5d50">我的档案与进度设置</button>
        <button type="button" class="btn outline" data-act="pubGoCustomTab" style="background:transparent;color:#fff;border-color:#ffffff80">去导入/导出知识点</button>
        <button type="button" class="btn outline" data-act="pubOpenWizard" style="background:transparent;color:#fff;border-color:#ffffff80">重答新手档案向导</button>
      </div>
    </div>
    ${secs.map((s,i)=>renderSectionCard(A,s,i)).join('')}
  </div>`;
}

function renderCustom(A){
  const notes = Array.isArray(A.s.pubCustomNotes) ? A.s.pubCustomNotes : [];
  const kw = ((A.ui._pubNoteKw)||'').toLowerCase();
  const list = kw ? notes.filter(n => (n.title+' '+n.content+' '+n.subjectName+' '+n.book).toLowerCase().includes(kw)) : notes;
  const subOptions = Object.entries(SUBJECT_NAMES).map(([id,nm])=>`<option value="${id}">${nm}</option>`).join('');
  return `<div class="pub-custom-wrap">
    <section class="card" style="margin-bottom:16px">
      <div class="head" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
        <div><h2 style="margin:0">我的自定义知识点库</h2><p class="muted" style="margin:4px 0 0">共 ${notes.length} 条 · 支持任意科目与教材版本，可导入导出、可加入今日计划</p></div>
        <div class="actions" style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn primary" data-pnote="export-json">导出 JSON</button>
          <button type="button" class="btn outline" data-pnote="export-txt">导出纯文本</button>
          <button type="button" class="btn outline" data-pnote="copy-all">复制全部文字</button>
        </div>
      </div>
      <div style="background:#f4faf8;border:1px solid #d7ebe4;border-radius:12px;padding:14px;margin-top:14px">
        <h3 style="margin:0 0 10px;font-size:16px">＋ 添加一条知识点</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px">
          <label style="font-size:13px;color:#4b6663">科目<select id="pnoteSubj">${subOptions}</select></label>
          <label style="font-size:13px;color:#4b6663">章节/册别（选填）<input id="pnoteBook" placeholder="例：选择性必修二 第1章"></label>
        </div>
        <label style="display:block;font-size:13px;color:#4b6663;margin-top:9px">知识点标题<input id="pnoteTitle" placeholder="例：电磁感应楞次定律的判断口诀与步骤" maxlength="80"></label>
        <label style="display:block;font-size:13px;color:#4b6663;margin-top:9px">知识点内容 / 公式 / 易错点<textarea id="pnoteContent" rows="4" placeholder="在这里写下你的笔记内容……（支持多行）"></textarea></label>
        <div class="actions" style="margin-top:10px;display:flex;gap:10px">
          <button type="button" class="btn primary" data-pnote="add">保存知识点</button>
          <span id="pnoteMsg" style="color:#167969;font-size:13px;align-self:center"></span>
        </div>
      </div>
      <details style="margin-top:14px;background:#fbfaf5;border:1px solid #efe6d2;border-radius:12px;padding:12px 14px">
        <summary style="cursor:pointer;font-weight:700;color:#7c5a19">批量导入知识点（支持本软件 JSON 或普通 .txt 文本 / 直接粘贴文字）</summary>
        <div style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap;align-items:center">
          <input type="file" id="pnoteFile" accept=".json,.txt,text/plain,application/json" style="width:auto;max-width:100%">
          <label style="font-size:13px">默认归入科目：<select id="pnoteImportSubj" style="display:inline-block;width:auto">${subOptions}</select></label>
        </div>
        <textarea id="pnoteImportText" rows="4" placeholder="也可以直接把知识点文字粘贴到这里（按空行或序号分段），点下方按钮导入。JSON 格式也可以直接粘贴。" style="margin-top:10px"></textarea>
        <button type="button" class="btn primary" data-pnote="import-text" style="margin-top:8px">解析并导入文字/JSON</button>
      </details>
      <div style="margin-top:14px">
        <input id="pnoteSearch" placeholder="搜索我的知识点（标题、正文、章节关键词）…" value="${escHtml(A, A.ui._pubNoteKw||'')}" style="max-width:420px">
      </div>
    </section>
    <div>
      ${list.length ? list.slice().reverse().map(n=>`<article class="card" style="margin-bottom:12px">
        <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;flex-wrap:wrap">
          <div>
            <span style="display:inline-block;background:#e8f5f1;color:#167969;border-radius:6px;padding:2px 8px;font-size:12px;font-weight:650;margin-right:6px">${escHtml(A, n.subjectName||SUBJECT_NAMES[n.subject]||'自定义')}</span>
            ${n.book?`<span style="font-size:12px;color:#597371">${escHtml(A, n.book)}</span>`:''}
            <h3 style="margin:6px 0 4px;font-size:17px">${escHtml(A, n.title)}</h3>
          </div>
          <span style="font-size:12px;color:#7a908d">${escHtml(A, (n.updatedAt||'').slice(0,10))}</span>
        </div>
        <div style="white-space:pre-wrap;line-height:1.8;color:#243b37;background:#f8fbf9;border-radius:9px;padding:11px 13px;margin:8px 0 12px;font-size:14px">${escHtml(A, n.content)}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn primary" data-pnote="to-plan" data-nid="${escHtml(A,n.id)}">加入今日计划</button>
          <button type="button" class="btn outline" data-pnote="copy-one" data-nid="${escHtml(A,n.id)}">复制本条</button>
          <button type="button" class="btn danger" data-pnote="del" data-nid="${escHtml(A,n.id)}" style="background:#fff0ef;border:1px solid #f2c7c3">删除</button>
        </div>
      </article>`).join('') : `<div class="card" style="text-align:center;padding:36px 20px;color:#597371"><p>还没有${kw?'匹配的':''}自定义知识点。</p><p style="font-size:13px">你可以把自己的课堂笔记、别的教材版本的章节重点、老师发的提纲写进来，软件会自动把它们排进你的每日学习计划。</p></div>`}
    </div>
  </div>`;
}

function notesToPlain(list){
  return list.map((n,i)=>`【${i+1}】${n.subjectName||''} ${n.book?('｜'+n.book):''}｜${n.title}\n${n.content}`).join('\n\n----------------\n\n');
}
function saveDownload(A, content, filename, mime){
  // Android native shell support or standard Blob download
  try{
    if(typeof window.ZXAndroid?.saveBackupAs === 'function'){ window.ZXAndroid.saveBackupAs(content, filename || 'xuexizhilu-export.txt', mime || 'text/plain;charset=utf-8'); A.toast('已导出文件：' + (filename || '文件') + '（保存在下载目录）'); return; }
    if(typeof window.ZXAndroid?.saveBackup === 'function'){ window.ZXAndroid.saveBackup(content); A.toast('已导出文件（Android 保存在下载目录）'); return; }
  }catch(_){}
  try{
    const blob = new Blob([content], {type: mime || 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(()=>{ try{URL.revokeObjectURL(url); a.remove();}catch(_){}}, 1500);
    A.toast('已生成下载文件：' + filename);
  }catch(e){
    A.popup('请复制保存', `<p>当前环境不支持直接下载，请全选下方文字复制保存：</p><textarea rows="10" style="width:100%">${escHtml(A,content)}</textarea>`);
  }
}
function copyText(text, cb){
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(cb, ()=>fallbackCopy(text,cb)); }
  else fallbackCopy(text,cb);
}
function fallbackCopy(text, cb){
  try{
    const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); ta.remove(); cb && cb();
  }catch(_){ cb && cb(); }
}
function parseImport(raw, defaultSubj){
  raw = String(raw||'').trim();
  if(!raw) return [];
  const subjId = defaultSubj || 'custom';
  const subjName = SUBJECT_NAMES[subjId] || '自定义';
  // Try JSON first
  if(raw[0]==='{' || raw[0]==='['){
    try{
      const obj = JSON.parse(raw);
      let arr = Array.isArray(obj) ? obj : (Array.isArray(obj.notes) ? obj.notes : (Array.isArray(obj.items) ? obj.items : (Array.isArray(obj.knowledge) ? obj.knowledge : null)));
      if(arr){
        const out = [];
        arr.forEach(item=>{
          if(typeof item === 'string' && item.trim()) out.push({id:uid(),subject:subjId,subjectName:subjName,book:'',title:item.trim().slice(0,40),content:item.trim(),tags:[],updatedAt:new Date().toISOString()});
          else if(item && typeof item==='object'){
            const title = String(item.title || item.name || item.point || item.q || '').slice(0,80);
            const content = String(item.content || item.text || item.body || item.a || item.analysis || '');
            if(title || content) out.push({id:uid(),subject:item.subject||subjId,subjectName:SUBJECT_NAMES[item.subject]||item.subjectName||subjName,book:String(item.book||item.chapter||''),title:title||content.slice(0,36),content:content||title,tags:[],updatedAt:new Date().toISOString()});
          }
        });
        if(out.length) return out;
      }
    }catch(_){}
  }
  // Plain text split by blank lines or separator or numbered lines
  const blocks = raw.split(/\n\s*\n|^\s*-{5,}\s*$/m).map(b=>b.trim()).filter(Boolean);
  return blocks.slice(0,500).map(b=>{
    const lines = b.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
    let title = lines[0].replace(/^【\d+】|^\d+[\.、)]\s*/, '').slice(0,60);
    let content = b;
    return {id:uid(),subject:subjId,subjectName:subjName,book:'',title:title||b.slice(0,30),content,tags:[],updatedAt:new Date().toISOString()};
  });
}

function renderSprintRef(A){
  const sp = root.ZX_SPRINT_PLAN;
  if(!sp || !Array.isArray(sp.days)) return `<div class="card"><p>冲刺参考模板暂未加载。</p></div>`;
  const days = sp.days.filter(d=>Array.isArray(d.tasks) && d.tasks.length>0);
  return `<div>
    <section class="card" style="margin-bottom:14px;background:#f4faf8">
      <h2 style="margin:0 0 6px">期末冲刺复习模板（知识点完整保留 · 通用脱敏版）</h2>
      <p class="muted" style="margin:0;line-height:1.7">这是原版的期末冲刺复习任务与知识点清单（日期为原模板示例日期，仅供你查看和参考复习重点）。你的每日自动计划请使用「学习计划」页按你个人档案生成的计划。点下面任意一天查看当天具体复习的知识点与任务细节。</p>
    </section>
    ${days.map((d,idx)=>`<details class="card" style="margin-bottom:10px" ${idx===0?'open':''}>
      <summary style="cursor:pointer;font-weight:700;font-size:15px">${escHtml(A, d.dateLabel||d.date)} · ${escHtml(A, d.phase||'')} · ${escHtml(A, d.theme||d.focus||'')} <span style="font-weight:400;color:#597371;font-size:13px">（${d.tasks.length} 项）</span></summary>
      <div style="margin-top:12px">${d.tasks.map((t,i)=>`<div style="border-top:1px solid #edf3f0;padding:10px 0">
        <div style="font-weight:650;color:#167969">${i+1}. [${escHtml(A,t.subjectName||'')} · ${escHtml(A,String(t.minutes||0))}分钟] ${escHtml(A,t.title||'')}</div>
        <div style="font-size:13px;color:#334b47;margin-top:4px;line-height:1.8;white-space:pre-wrap">${escHtml(A,t.detail||'')}</div>
      </div>`).join('')}</div>
    </details>`).join('')}
  </div>`;
}

function initExtras(A){
  if(!Array.isArray(A.s.pubCustomNotes)) A.s.pubCustomNotes = [];
  A.actions.pubGoCustomTab = function(){
    if(window.ZXMaterialsUI) window.ZXMaterialsUI.setTab('custom');
    A.go('materials');
  };
  A.actions.pubGoGuideTab = function(){
    if(window.ZXMaterialsUI) window.ZXMaterialsUI.setTab('guide');
    A.go('materials');
  };

  document.addEventListener('click', function(ev){
    const b = ev.target.closest('[data-pnote]');
    if(!b) return;
    const act = b.getAttribute('data-pnote');
    const notes = A.s.pubCustomNotes;
    if(act === 'add'){
      const subEl = document.getElementById('pnoteSubj');
      const bookEl = document.getElementById('pnoteBook');
      const tEl = document.getElementById('pnoteTitle');
      const cEl = document.getElementById('pnoteContent');
      const title = (tEl?.value||'').trim(), content = (cEl?.value||'').trim();
      if(!title || !content){ A.toast('请填写知识点标题和内容'); return; }
      const sid = subEl?.value || 'custom';
      notes.push({id:uid(), subject:sid, subjectName:SUBJECT_NAMES[sid]||'自定义', book:(bookEl?.value||'').trim(), title, content, tags:[], updatedAt:new Date().toISOString()});
      A.persist(); A.render(); A.toast('知识点已保存');
    }else if(act === 'del'){
      const id = b.getAttribute('data-nid');
      A.s.pubCustomNotes = notes.filter(n=>n.id!==id);
      A.persist(); A.render(); A.toast('已删除该条知识点');
    }else if(act === 'to-plan'){
      const id = b.getAttribute('data-nid');
      const n = notes.find(x=>x.id===id);
      if(!n) return;
      if(window.ZXPublicPlanner?.addCustomTask){
        window.ZXPublicPlanner.addCustomTask(A, A.E.today(), {subject:n.subject, subjectName:n.subjectName, title:'复习知识点：'+n.title, detail:n.content.slice(0,200), minutes:15});
        A.toast('已加入今日计划！去「学习计划」查看');
      }else{
        A.toast('计划模块加载中，请稍后再试');
      }
    }else if(act === 'copy-one'){
      const n = notes.find(x=>x.id===b.getAttribute('data-nid'));
      if(n) copyText(n.title+'\n'+n.content, ()=>A.toast('已复制本条知识点'));
    }else if(act === 'copy-all'){
      if(!notes.length){ A.toast('还没有知识点可复制'); return; }
      copyText(notesToPlain(notes), ()=>A.toast('已复制全部 '+notes.length+' 条知识点'));
    }else if(act === 'export-json'){
      if(!notes.length){ A.toast('还没有知识点可导出'); return; }
      saveDownload(A, JSON.stringify({type:'zx-public-notes', version:1, exportedAt:new Date().toISOString(), notes}, null, 2), '学习之路-自定义知识点-'+A.E.today()+'.json', 'application/json;charset=utf-8');
    }else if(act === 'export-txt'){
      if(!notes.length){ A.toast('还没有知识点可导出'); return; }
      saveDownload(A, notesToPlain(notes), '学习之路-自定义知识点-'+A.E.today()+'.txt', 'text/plain;charset=utf-8');
    }else if(act === 'import-text'){
      const txt = document.getElementById('pnoteImportText')?.value || '';
      const sub = document.getElementById('pnoteImportSubj')?.value || 'custom';
      const imported = parseImport(txt, sub);
      if(!imported.length){ A.toast('没有解析到可导入的内容'); return; }
      A.s.pubCustomNotes = notes.concat(imported);
      A.persist(); A.render(); A.toast('成功导入 '+imported.length+' 条知识点！');
    }
  });

  document.addEventListener('change', function(ev){
    if(ev.target && ev.target.id === 'pnoteFile'){
      const f = ev.target.files && ev.target.files[0];
      if(!f) return;
      const sub = document.getElementById('pnoteImportSubj')?.value || 'custom';
      const reader = new FileReader();
      reader.onload = function(){
        const imported = parseImport(String(reader.result||''), sub);
        if(imported.length){
          A.s.pubCustomNotes = (A.s.pubCustomNotes||[]).concat(imported);
          A.persist(); A.render(); A.toast('文件导入成功：'+imported.length+' 条知识点');
        }else A.toast('文件里没有识别到有效知识点');
      };
      reader.readAsText(f, 'utf-8');
    }
  });
  let searchTimer = null;
  document.addEventListener('input', function(ev){
    if(ev.target && ev.target.id === 'pnoteSearch'){
      A.ui._pubNoteKw = ev.target.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(()=>{
        const pos = window.scrollY;
        A.render();
        const el = document.getElementById('pnoteSearch');
        if(el){ el.focus(); try{el.setSelectionRange(el.value.length,el.value.length);}catch(_){} }
        window.scrollTo(0,pos);
      }, 220);
    }
  });
}

root.ZXPublicExtras = { initExtras, renderGuide, renderCustom, renderSprintRef };
root.ZXModules = root.ZXModules || [];
root.ZXModules.push(function(A){ initExtras(A); });
})(window);
