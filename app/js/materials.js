window.ZXModules.push(function materials(A) {
  'use strict';
  const { esc, pages, actions } = A;
  let tab = 'guide';
  const TABS = [
    { id: 'guide', label: '新手与修改教程', hint: '第一次怎么用 · 怎么改计划/档案 · FAQ', kind: 'guide' },
    { id: 'custom', label: '自定义知识点', hint: '导入/导出笔记 · 加入今日计划', kind: 'custom' },
    { id: 'language', label: '语文英语学习方法', hint: '每日背默读写 · 三行回想细则', kind: 'iframe', src: 'materials/chinese_english.html' },
    { id: 'math', label: '数学精练知识包', hint: '公式清单 · 方法例题 · 短测解析', kind: 'iframe', src: 'materials/math.html' },
    { id: 'board', label: '期末复习执行参考', hint: '打卡方法 · 复盘模板 · 错题五问', kind: 'iframe', src: 'materials/execution.html' },
    { id: 'sprint', label: '冲刺复习任务模板', hint: '22天复习重点与知识点清单', kind: 'sprint' },
  ];
  window.ZXMaterialsUI = {
    setTab(id) { if (TABS.some(x => x.id === id)) { tab = id; A.ui._matTab = id; } },
    getTab() { return A.ui._matTab || tab; }
  };
  function current() {
    const cur = A.ui._matTab || tab;
    return TABS.find((item) => item.id === cur) || TABS[0];
  }
  pages.materials = function materialsPage() {
    const active = current();
    let bodyHtml = '';
    if (active.kind === 'guide') bodyHtml = window.ZXPublicExtras ? window.ZXPublicExtras.renderGuide(A) : '';
    else if (active.kind === 'custom') bodyHtml = window.ZXPublicExtras ? window.ZXPublicExtras.renderCustom(A) : '';
    else if (active.kind === 'sprint') bodyHtml = window.ZXPublicExtras ? window.ZXPublicExtras.renderSprintRef(A) : '';
    else bodyHtml = `<div class="mat-frameWrap" style="border:1px solid #dce8e5;border-radius:14px;overflow:hidden;background:#fff"><iframe class="mat-frame" id="matFrame" title="${esc(active.label)}" src="${esc(active.src)}" style="width:100%;min-height:72vh;border:0;display:block"></iframe></div>`;
    return `<section class="mat-page">
      <div class="mat-head" style="margin-bottom:14px">
        <div>
          <h2 style="margin:0">学习资料与自定义知识库</h2>
          <p class="muted" style="margin:4px 0 0">全部内容内置离线可用：新手教程、修改指南、语文英语细则、数学精练包，以及你自己的导入导出知识点。</p>
        </div>
        <span class="mat-chip" style="background:#e8f5f1;color:#167969;padding:5px 10px;border-radius:8px;font-size:12px">学习之路 · 全国公开版</span>
      </div>
      <div class="mat-tabs" role="tablist" aria-label="学习资料" style="display:flex;gap:9px;flex-wrap:wrap;margin-bottom:16px">
        ${TABS.map((item) => `<button type="button" role="tab" aria-selected="${(A.ui._matTab||tab) === item.id}" class="btn ${((A.ui._matTab||tab) === item.id) ? 'primary' : 'outline'}" style="min-height:48px;padding:8px 13px;flex-direction:column;align-items:flex-start;gap:2px" data-act="materialTab" data-val="${item.id}"><b>${esc(item.label)}</b><small style="font-size:11px;font-weight:400;opacity:.85">${esc(item.hint)}</small></button>`).join('')}
      </div>
      ${bodyHtml}
    </section>`;
  };
  Object.assign(actions, {
    materialTab(id) {
      if (!TABS.some((item) => item.id === id)) return;
      tab = id; A.ui._matTab = id;
      A.render();
    },
  });
});
