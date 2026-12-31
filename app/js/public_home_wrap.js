(function(root){
'use strict';
root.ZXModules = root.ZXModules || [];
// 此模块在 index.html 中最后加载，因此 ZXModules 回调最后执行，包装好的 home 包含 hub_router 的全部输出
root.ZXModules.push(function(A){
  const E = A.E, s = A.s;
  let lastSyncedCid = null;

  function syncFromProfile(initial, skipSave){
    const p = s.pubProfile;
    if(!p || !p.onboarded) return;
    if(p.examDate && E.validDate(p.examDate)){
      if(s.examDate !== p.examDate){
        s.examDate = p.examDate;
        s.examEnd = E.add(2, p.examDate);
        s.returnDate = E.add(3, p.examDate);
        A.persist();
      }
    }
    // 只从学生实际选考的内置科目中挑首页主课；优先薄弱科目，其次非起始章进度，再按数学→地理→化学→物理顺序
    const builtInPref = ['math','geography','chemistry','physics'];
    const allSubs = (Array.isArray(p.allSubjects) && p.allSubjects.length) ? p.allSubjects : Array.from(new Set(['chinese','math','english', p.firstSubject || ''].concat(Array.isArray(p.electives)?p.electives:[]).filter(Boolean)));
    const allowed = builtInPref.filter(x => !allSubs || allSubs.includes(x));
    if(!allowed.length) return;
    const order = [];
    (p.weakSubjects||[]).forEach(x=>{ if(allowed.includes(x) && !order.includes(x)) order.push(x); });
    allowed.forEach(x=>{ if(!order.includes(x)) order.push(x); });
    let chosen = null;
    // First pass: non-m1 chapters among chosen subjects
    for(const sid of order){
      const pr = p.progress && p.progress[sid];
      if(pr && pr.chapterId && pr.chapterId !== 'm1' && E.byChapter[pr.chapterId]){ chosen = {cid:pr.chapterId, li:pr.lessonIndex||0}; break; }
    }
    // Second pass: first allowed subject progress or default first chapter of that subject
    if(!chosen){
      for(const sid of order){
        const pr = p.progress && p.progress[sid];
        if(pr && pr.chapterId && E.byChapter[pr.chapterId]){ chosen = {cid:pr.chapterId, li:pr.lessonIndex||0}; break; }
        if(E.byChapter && root.ZX_COURSE && Array.isArray(root.ZX_COURSE.subjects)){
          const sb = root.ZX_COURSE.subjects.find(x=>x.id===sid);
          const ch0 = sb && sb.chapters && sb.chapters[0];
          if(ch0){ chosen = {cid:ch0.id, li:0}; break; }
        }
      }
    }
    // Current chapter's subject check (id prefix)
    const curCh = E.byChapter[s.courseChapter];
    const curSubj = curCh && curCh.subject;
    const curUnselected = curSubj && allSubs && !allSubs.includes(curSubj);
    if(chosen && E.byChapter[chosen.cid]){
      const c = E.byChapter[chosen.cid];
      if(initial || curUnselected || (lastSyncedCid !== chosen.cid && s.courseChapter === 'm1')){
        s.courseSubject = c.subject;
        s.courseChapter = chosen.cid;
        s.courseTab = 'lesson';
        s.lessonIndex = Math.max(0, Math.min(chosen.li || 0, (c.lessons||[]).length-1));
        lastSyncedCid = chosen.cid;
        if(!skipSave) A.persist();
      }
    }
  }

  syncFromProfile(true);

  let lastProfileSig = '';
  function profileSig(){
    const p = s.pubProfile || {};
    try{ return JSON.stringify([p.allSubjects, p.firstSubject, p.electives, p.weakSubjects, p.progress, p.grade, p.examDate]); }catch(e){ return String(Date.now()); }
  }
  lastProfileSig = profileSig();

  const origPersist = A.persist;
  A.persist = function(){
    const p = s.pubProfile;
    if(p && p.onboarded && p.examDate && E.validDate(p.examDate) && s.examDate !== p.examDate){
      s.examDate = p.examDate; s.examEnd = E.add(2, p.examDate); s.returnDate = E.add(3, p.examDate);
    }
    const sig = profileSig();
    const sigChanged = sig !== lastProfileSig;
    const r = origPersist.apply(this, arguments);
    lastProfileSig = sig;
    if(sigChanged && p && p.onboarded){
      try{ syncFromProfile(false, true); origPersist.apply(this, arguments); }catch(e){}
    }
    return r;
  };

  const origHome = A.pages.home;
  A.pages.home = function(){
    try{ if(s.pubProfile && s.pubProfile.onboarded) syncFromProfile(false, true); }catch(e){}
    let html = origHome ? origHome() : '';
    let top = '';
    if(root.ZXPublicOnboarding && typeof root.ZXPublicOnboarding.renderSummaryCard === 'function'){
      try{ top += root.ZXPublicOnboarding.renderSummaryCard(A); }catch(e){ console.error('summaryCard error', e); }
    }
    // 新手三步上手引导卡（完成向导后默认展示，用户点“收起”后不再显示）
    const meta = s.pubPlanMeta || (s.pubPlanMeta = {});
    if(s.pubProfile && s.pubProfile.onboarded && !meta.hideStarterGuide){
      top += `<section class="card" style="margin-bottom:16px;border:1px solid #bfe6da;background:linear-gradient(135deg,#f2fbf8,#ffffff)">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <h2 style="margin:0;font-size:17px;color:#0f5d50">新手三步上手（看完就会用）</h2>
          <button type="button" class="btn text" data-pwrap="hide-starter" style="font-size:12px;color:#597371">知道了，收起</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-top:12px">
          <button type="button" data-pwrap="go-plan" style="text-align:left;background:#fff;border:1px solid #d7ebe4;border-radius:12px;padding:13px;cursor:pointer">
            <div style="color:#167969;font-weight:800;font-size:14px">① 跟着今日计划打卡</div>
            <div style="font-size:13px;color:#4b6663;margin-top:4px">软件已按你的进度自动排好任务，做完点圆圈打勾，可自由增删改。</div>
          </button>
          <button type="button" data-pwrap="go-course" style="text-align:left;background:#fff;border:1px solid #d7ebe4;border-radius:12px;padding:13px;cursor:pointer">
            <div style="color:#167969;font-weight:800;font-size:14px">② 按四步闭环学课程</div>
            <div style="font-size:13px;color:#4b6663;margin-top:4px">每章按「课前预习 → 慢讲课堂 → 遮住回想 → 章节练习」走一遍最扎实。</div>
          </button>
          <button type="button" data-pwrap="go-manual" style="text-align:left;background:#fff;border:1px solid #d7ebe4;border-radius:12px;padding:13px;cursor:pointer">
            <div style="color:#167969;font-weight:800;font-size:14px">③ 学会怎么改设置</div>
            <div style="font-size:13px;color:#4b6663;margin-top:4px">改进度、改计划、导入知识点、换设备备份，图文教程一步步教你。</div>
          </button>
        </div>
      </section>`;
    }
    return `<div style="max-width:1180px;margin:0 auto">${top}</div>` + html;
  };

  // 使用说明书页：在原说明书顶部插入「新手与修改图文教程」直达入口
  const origManual = A.pages.manual;
  A.pages.manual = function(){
    let html = origManual ? origManual() : '';
    const guideEntry = `<section class="card" style="margin-bottom:16px;background:#f2fbf8;border:1px solid #c9eadf">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
        <div><h2 style="margin:0;font-size:18px">不知道某个功能怎么改？看图文教程</h2>
        <p class="muted" style="margin:4px 0 0;font-size:13px">第一次怎么用、怎么改每日计划、怎么改真实进度、怎么导入导出知识点、换手机怎么迁移备份——全部一步步写清楚了。</p></div>
        <button type="button" class="btn primary" data-pwrap="open-guide">打开图文修改教程</button>
      </div>
    </section>`;
    // Also append full collapsible tutorials directly below manual for people who scroll
    let fullGuide = '';
    if(window.ZXPublicExtras){
      try{ fullGuide = `<details style="margin-top:18px"><summary style="cursor:pointer;font-weight:700;padding:10px 0;color:#167969">展开查看完整新手与修改教程全文</summary>${window.ZXPublicExtras.renderGuide(A)}</details>`; }catch(_){}
    }
    return guideEntry + html + fullGuide;
  };

  document.addEventListener('click', function(ev){
    const b = ev.target.closest('[data-pwrap]');
    if(!b) return;
    const act = b.getAttribute('data-pwrap');
    if(act === 'hide-starter'){ s.pubPlanMeta = s.pubPlanMeta || {}; s.pubPlanMeta.hideStarterGuide = true; A.persist(); A.render(); }
    else if(act === 'go-plan'){ A.go('plan'); }
    else if(act === 'go-course'){ A.go('courses'); }
    else if(act === 'go-manual' || act === 'open-guide'){ A.go('manual'); if(act==='open-guide'){ if(window.ZXMaterialsUI) window.ZXMaterialsUI.setTab('guide'); setTimeout(()=>A.go('materials'), 30); } }
  });
});
})(window);
