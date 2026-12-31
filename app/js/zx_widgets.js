/*
 * 知学领航 · 即插即用 UI 小组件库（纯原生 JS，无第三方依赖 / 无外部资源 / 无 fetch）
 * 挂载：window.ZXWidgets（兼容 CommonJS module.exports）
 * 组件：
 *   1. mountPomodoro(el, opts)   -> { start(), pause(), reset(), destroy() }
 *   2. mountHeatmap(el, opts)    -> { update(records), destroy() }
 *   3. mountReviewCard(el, opts) -> { setItems(items), destroy() }
 */
(function (rootScope) {
  'use strict';

  var STYLE_ID = 'zxw-shared-styles';
  var SHARED_CSS = [
    '.zxw-root, .zxw-root * { box-sizing: border-box; }',
    '.zxw-root {',
    '  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;',
    '  color: #1f3330; background: #ffffff; border: 1px solid #e3efeb; border-radius: 16px;',
    '  padding: 18px; box-shadow: 0 4px 18px rgba(14, 124, 107, 0.06);',
    '  max-width: 100%; line-height: 1.5; -webkit-tap-highlight-color: transparent;',
    '}',
    '.zxw-root button { font-family: inherit; cursor: pointer; border: none; background: none;',
    '  transition: background-color .18s ease, color .18s ease, border-color .18s ease, transform .12s ease, box-shadow .18s ease; }',
    '.zxw-root button:active { transform: translateY(1px); }',
    '.zxw-root button:focus-visible, .zxw-root input:focus-visible { outline: 2px solid rgba(14, 124, 107, .35); outline-offset: 2px; }',
    '.zxw-root input { font-family: inherit; }',

    /* ---------- 番茄钟 ---------- */
    '.zxw-pomo-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 14px; }',
    '.zxw-pomo-title { font-size: 15px; font-weight: 600; color: #1f3330; }',
    '.zxw-pomo-badge { font-size: 12px; font-weight: 600; padding: 2px 10px; border-radius: 999px; background: #eef6f4; color: #5b7770; transition: all .2s ease; }',
    '.zxw-presets { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px; margin-bottom: 14px; }',
    '.zxw-chip { border: 1px solid #d7e8e3; background: #f6faf9; color: #45655e; border-radius: 999px;',
    '  padding: 5px 12px; font-size: 13px; font-weight: 500; line-height: 1.4; }',
    '.zxw-chip:hover { border-color: #9fd3c8; color: #0e7c6b; }',
    '.zxw-chip.zxw-active { font-weight: 600; background: #eef8f5; }',
    '.zxw-custom { display: inline-flex; align-items: center; gap: 4px; }',
    '.zxw-input { width: 66px; border: 1px solid #d7e8e3; border-radius: 999px; padding: 5px 8px;',
    '  font-size: 13px; color: #1f3330; background: #fff; text-align: center; }',
    '.zxw-input::placeholder { color: #8ba39d; }',
    '.zxw-ring-wrap { position: relative; width: 208px; max-width: 72vw; aspect-ratio: 1 / 1; margin: 2px auto 16px; }',
    '.zxw-ring-svg { width: 100%; height: 100%; display: block; }',
    '.zxw-ring-track { stroke: #eaf3f0; }',
    '.zxw-ring-fg { transition: stroke-dashoffset .22s linear; }',
    '.zxw-ring-center { position: absolute; top: 0; left: 0; right: 0; bottom: 0; display: flex;',
    '  flex-direction: column; align-items: center; justify-content: center; pointer-events: none; }',
    '.zxw-time { font-size: 42px; font-weight: 700; letter-spacing: 1px; font-variant-numeric: tabular-nums; color: #1f3330; line-height: 1.1; }',
    '.zxw-time-sub { margin-top: 6px; font-size: 12px; color: #7a938d; }',
    '.zxw-actions { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }',
    '.zxw-btn { border-radius: 12px; padding: 9px 24px; font-size: 14px; font-weight: 600; border: 1px solid transparent; min-width: 100px; }',
    '.zxw-btn-primary { color: #ffffff; box-shadow: 0 4px 12px rgba(14, 124, 107, .2); }',
    '.zxw-btn-primary:hover { filter: brightness(1.06); }',
    '.zxw-btn-ghost { background: #f3f7f6; color: #45655e; border-color: #e1ece8; }',
    '.zxw-btn-ghost:hover { background: #e8f2ef; color: #0e7c6b; }',
    '.zxw-pomo-stat { margin-top: 14px; text-align: center; font-size: 12px; color: #6c8780; }',

    /* ---------- 热力日历 ---------- */
    '.zxw-hm-head { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }',
    '.zxw-hm-title { font-size: 15px; font-weight: 600; color: #1f3330; }',
    '.zxw-hm-legend { display: inline-flex; align-items: center; gap: 3px; font-size: 11px; color: #6c8780; }',
    '.zxw-hm-lg { display: inline-block; width: 11px; height: 11px; border-radius: 3px; }',
    '.zxw-hm-lgtxt { margin: 0 3px; }',
    '.zxw-hm-scroll { overflow-x: auto; max-width: 100%; padding-bottom: 4px; }',
    '.zxw-hm-body { display: inline-flex; align-items: flex-start; gap: 6px; }',
    '.zxw-hm-days { display: grid; grid-template-rows: repeat(7, 13px); gap: 3px; width: 14px; flex: none;',
    '  font-size: 10px; line-height: 13px; color: #7a938d; text-align: left; }',
    '.zxw-hm-grid { display: grid; grid-template-rows: repeat(7, 13px); grid-auto-flow: column;',
    '  grid-auto-columns: 13px; gap: 3px; }',
    '.zxw-hm-cell { width: 13px; height: 13px; border-radius: 3px; background: #edf2f0;',
    '  cursor: pointer; transition: transform .12s ease, box-shadow .12s ease; }',
    '.zxw-hm-cell:hover { transform: scale(1.15); }',
    '.zxw-hm-cell.zxw-today { box-shadow: 0 0 0 1.5px #0e7c6b; }',
    '.zxw-hm-cell.zxw-future { visibility: hidden; cursor: default; pointer-events: none; }',
    '.zxw-hm-foot { margin-top: 12px; padding-top: 10px; border-top: 1px dashed #e6f0ed; font-size: 12px; color: #5b7770; }',

    /* ---------- 错题回炉闪卡 ---------- */
    '.zxw-rv-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }',
    '.zxw-rv-title { font-size: 15px; font-weight: 600; color: #1f3330; }',
    '.zxw-rv-count { font-size: 12px; font-weight: 600; color: #0e7c6b; background: #eef8f5; padding: 2px 10px; border-radius: 999px; }',
    '.zxw-rv-bar { margin-top: 10px; margin-bottom: 14px; height: 6px; background: #edf4f2; border-radius: 999px; overflow: hidden; }',
    '.zxw-rv-bar-fill { height: 100%; width: 0%; background: linear-gradient(90deg, #34a68b, #0e7c6b); border-radius: 999px; transition: width .28s ease; }',
    '.zxw-rv-card { background: #f8fbfa; border: 1px solid #e6f1ee; border-radius: 12px; padding: 14px; transition: all .2s ease; }',
    '.zxw-rv-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }',
    '.zxw-subject { display: inline-block; font-size: 12px; font-weight: 600; padding: 2px 10px; border-radius: 999px; line-height: 1.5; }',
    '.zxw-chapter { display: inline-block; font-size: 12px; color: #5b7770; background: #eaf3f0; padding: 2px 8px; border-radius: 6px; }',
    '.zxw-stars { margin-left: auto; font-size: 14px; letter-spacing: 1px; white-space: nowrap; line-height: 1; }',
    '.zxw-star-on { color: #f59e0b; }',
    '.zxw-star-off { color: #d5e0dc; }',
    '.zxw-stem { font-size: 15px; line-height: 1.65; color: #1f3330; word-break: break-word; overflow-wrap: anywhere; white-space: pre-wrap; margin-bottom: 16px; }',
    '.zxw-rv-actions { display: flex; gap: 12px; }',
    '.zxw-rv-btn { flex: 1 1 0; min-width: 0; border-radius: 10px; padding: 10px 12px; font-size: 14px; font-weight: 600; }',
    '.zxw-rv-again { border: 1.5px solid #fdba74; color: #ea580c; background: #fff8f1; }',
    '.zxw-rv-again:hover { background: #ffedd5; border-color: #fb923c; }',
    '.zxw-rv-mastered { border: 1.5px solid #16a34a; color: #ffffff; background: #16a34a; }',
    '.zxw-rv-mastered:hover { background: #15803d; border-color: #15803d; }',
    '.zxw-rv-state { background: #f8fbfa; border: 1px dashed #cfe6df; border-radius: 12px; padding: 28px 14px;',
    '  text-align: center; color: #45655e; }',
    '.zxw-rv-state-badge { width: 44px; height: 44px; margin: 0 auto 12px; border-radius: 50%; background: #e6f6f1;',
    '  color: #0e7c6b; font-size: 24px; font-weight: 700; line-height: 44px; }',
    '.zxw-rv-state-txt { font-size: 15px; font-weight: 600; color: #2b4a43; word-break: break-word; }',
    '.zxw-rv-state-sub { margin-top: 6px; font-size: 12px; color: #7a938d; }',

    '@media (max-width: 420px) {',
    '  .zxw-root { padding: 14px; border-radius: 14px; }',
    '  .zxw-time { font-size: 38px; }',
    '  .zxw-btn { min-width: 92px; padding: 9px 18px; }',
    '  .zxw-rv-actions { gap: 10px; }',
    '  .zxw-stem { font-size: 14px; }',
    '}'
  ].join('\n');

  function ensureStyles() {
    if (typeof document === 'undefined') return;
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.type = 'text/css';
    style.appendChild(document.createTextNode(SHARED_CSS));
    (document.head || document.documentElement).appendChild(style);
  }

  function resolveEl(el) {
    if (typeof document === 'undefined') return null;
    if (typeof el === 'string') return document.getElementById(el);
    if (el && el.nodeType === 1) return el;
    return null;
  }

  function escapeHtml(value) {
    var s = value === null || value === undefined ? '' : String(value);
    return s.replace(/[&<>"']/g, function (ch) {
      switch (ch) {
        case '&': return '&amp;';
        case '<': return '&lt;';
        case '>': return '&gt;';
        case '"': return '&quot;';
        default: return '&#39;';
      }
    });
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function formatDateKey(d) {
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function safeCall(fn, args) {
    if (typeof fn !== 'function') return;
    try {
      fn.apply(null, args);
    } catch (err) {
      if (typeof setTimeout === 'function') {
        setTimeout(function () { throw err; }, 0);
      }
    }
  }

  function warnNoTarget(name) {
    if (typeof console !== 'undefined' && console.warn) {
      console.warn('[ZXWidgets] ' + name + ': 未找到有效的挂载元素 el');
    }
  }

  /* =====================================================================
   * 1. 番茄专注钟 mountPomodoro
   * ===================================================================== */
  function mountPomodoro(el, opts) {
    var target = resolveEl(el);
    var noopApi = { start: function () {}, pause: function () {}, reset: function () {}, destroy: function () {} };
    if (!target) {
      warnNoTarget('mountPomodoro');
      return noopApi;
    }
    ensureStyles();
    opts = opts || {};

    var accent = (typeof opts.accent === 'string' && opts.accent.trim()) ? opts.accent.trim() : '#0e7c6b';
    var initialMinutes = Number(opts.minutes);
    if (!isFinite(initialMinutes) || initialMinutes <= 0) initialMinutes = 25;

    var destroyed = false;
    var running = false;
    var currentMinutes = initialMinutes;
    var totalMs = currentMinutes * 60000;
    var remainingMs = totalMs;
    var endAt = 0;
    var timerId = null;
    var todayMinutes = Number(opts.initialTotal || 0);
    var lastShownSec = -1;

    var RADIUS = 88;
    var CIRCUMFERENCE = 2 * Math.PI * RADIUS;

    target.innerHTML = '';

    var card = document.createElement('div');
    card.className = 'zxw-root zxw-pomo';
    card.innerHTML =
      '<div class="zxw-pomo-head">' +
        '<div class="zxw-pomo-title">番茄专注钟</div>' +
        '<div class="zxw-pomo-badge">待开始</div>' +
      '</div>' +
      '<div class="zxw-presets">' +
        '<button type="button" class="zxw-chip zxw-preset" data-min="15">15分钟</button>' +
        '<button type="button" class="zxw-chip zxw-preset" data-min="25">25分钟</button>' +
        '<button type="button" class="zxw-chip zxw-preset" data-min="45">45分钟</button>' +
        '<div class="zxw-custom">' +
          '<input type="number" class="zxw-input" min="1" max="180" step="1" placeholder="自定义" aria-label="自定义专注分钟">' +
          '<button type="button" class="zxw-chip zxw-apply">设定</button>' +
        '</div>' +
      '</div>' +
      '<div class="zxw-ring-wrap">' +
        '<svg class="zxw-ring-svg" viewBox="0 0 200 200" aria-hidden="true">' +
          '<circle class="zxw-ring-track" cx="100" cy="100" r="' + RADIUS + '" fill="none" stroke-width="10"></circle>' +
          '<circle class="zxw-ring-fg" cx="100" cy="100" r="' + RADIUS + '" fill="none" stroke-width="10" stroke-linecap="round" transform="rotate(-90 100 100)" stroke-dasharray="' + CIRCUMFERENCE + '" stroke-dashoffset="0"></circle>' +
        '</svg>' +
        '<div class="zxw-ring-center">' +
          '<div class="zxw-time">25:00</div>' +
          '<div class="zxw-time-sub">专注当下 · 保持节奏</div>' +
        '</div>' +
      '</div>' +
      '<div class="zxw-actions">' +
        '<button type="button" class="zxw-btn zxw-btn-primary zxw-toggle">开始</button>' +
        '<button type="button" class="zxw-btn zxw-btn-ghost zxw-reset">重置</button>' +
      '</div>' +
      '<div class="zxw-pomo-stat">今日累计专注 0 分钟</div>';
    target.appendChild(card);

    var badgeEl = card.querySelector('.zxw-pomo-badge');
    card.querySelector('.zxw-pomo-stat').textContent='今日累计专注 '+todayMinutes+' 分钟';
    var presetBtns = card.querySelectorAll('.zxw-preset');
    var inputEl = card.querySelector('.zxw-input');
    var applyBtn = card.querySelector('.zxw-apply');
    var ringFgEl = card.querySelector('.zxw-ring-fg');
    var timeEl = card.querySelector('.zxw-time');
    var toggleBtn = card.querySelector('.zxw-toggle');
    var resetBtn = card.querySelector('.zxw-reset');
    var statEl = card.querySelector('.zxw-pomo-stat');

    ringFgEl.style.stroke = accent;
    ringFgEl.style.strokeDasharray = String(CIRCUMFERENCE);
    toggleBtn.style.backgroundColor = accent;

    function clearTimer() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function renderPresetState() {
      for (var i = 0; i < presetBtns.length; i++) {
        var btn = presetBtns[i];
        var m = Number(btn.getAttribute('data-min'));
        if (m === currentMinutes) {
          btn.className = 'zxw-chip zxw-preset zxw-active';
          btn.style.color = accent;
          btn.style.borderColor = accent;
        } else {
          btn.className = 'zxw-chip zxw-preset';
          btn.style.color = '';
          btn.style.borderColor = '';
        }
      }
    }

    function renderClock(forceText) {
      var secs = Math.max(0, Math.ceil(remainingMs / 1000));
      if (forceText || secs !== lastShownSec) {
        lastShownSec = secs;
        timeEl.textContent = pad2(Math.floor(secs / 60)) + ':' + pad2(secs % 60);
      }
      var ratio = totalMs > 0 ? Math.max(0, Math.min(1, remainingMs / totalMs)) : 0;
      ringFgEl.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - ratio));
    }

    function renderStatus() {
      toggleBtn.textContent = running ? '暂停' : '开始';
      if (running) {
        badgeEl.textContent = '专注中';
        badgeEl.style.color = accent;
        badgeEl.style.backgroundColor = '#e6f5f1';
      } else if (remainingMs <= 0) {
        badgeEl.textContent = '已完成';
        badgeEl.style.color = accent;
        badgeEl.style.backgroundColor = '#e6f5f1';
      } else if (remainingMs < totalMs) {
        badgeEl.textContent = '已暂停';
        badgeEl.style.color = '#b45309';
        badgeEl.style.backgroundColor = '#fef3c7';
      } else {
        badgeEl.textContent = '待开始';
        badgeEl.style.color = '';
        badgeEl.style.backgroundColor = '';
      }
    }

    function playBeep() {
      try {
        var AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        var ctx = new AudioCtx();
        var notes = [880, 1108.73];
        for (var i = 0; i < notes.length; i++) {
          var osc = ctx.createOscillator();
          var gain = ctx.createGain();
          var t0 = ctx.currentTime + i * 0.22;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(notes[i], t0);
          gain.gain.setValueAtTime(0.0001, t0);
          gain.gain.exponentialRampToValueAtTime(0.18, t0 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.2);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t0);
          osc.stop(t0 + 0.22);
        }
        setTimeout(function () {
          try { ctx.close(); } catch (ignore) {}
        }, 800);
      } catch (ignore) {}
    }

    function completeSession() {
      if (destroyed) return;
      clearTimer();
      running = false;
      remainingMs = 0;
      todayMinutes += currentMinutes;
      statEl.textContent = '今日累计专注 ' + todayMinutes + ' 分钟';
      renderClock(true);
      renderStatus();
      playBeep();
      safeCall(opts.onComplete, [currentMinutes]);
    }

    function tick() {
      if (destroyed || !running) return;
      remainingMs = Math.max(0, endAt - Date.now());
      renderClock(false);
      if (remainingMs <= 0) {
        completeSession();
      }
    }

    function start() {
      if (destroyed || running) return;
      if (remainingMs <= 0) remainingMs = totalMs;
      endAt = Date.now() + remainingMs;
      running = true;
      clearTimer();
      timerId = setInterval(tick, 200);
      renderStatus();
      tick();
    }

    function pause() {
      if (destroyed || !running) return;
      remainingMs = Math.max(0, endAt - Date.now());
      running = false;
      clearTimer();
      renderClock(true);
      renderStatus();
    }

    function reset() {
      if (destroyed) return;
      clearTimer();
      running = false;
      remainingMs = totalMs;
      renderClock(true);
      renderStatus();
    }

    function setMinutes(minutes) {
      var m = Number(minutes);
      if (!isFinite(m) || m <= 0) return;
      m = Math.min(180, Math.max(1, Math.round(m)));
      clearTimer();
      running = false;
      currentMinutes = m;
      totalMs = m * 60000;
      remainingMs = totalMs;
      lastShownSec = -1;
      renderPresetState();
      renderClock(true);
      renderStatus();
    }

    function applyCustom() {
      if (destroyed) return;
      var raw = inputEl.value;
      if (!raw || !raw.trim()) {
        inputEl.value = '';
        return;
      }
      var m = Number(raw);
      if (isFinite(m) && m > 0) {
        setMinutes(m);
        inputEl.value = String(currentMinutes);
      } else {
        inputEl.value = '';
      }
    }

    toggleBtn.addEventListener('click', function () {
      if (running) pause(); else start();
    });
    resetBtn.addEventListener('click', reset);
    applyBtn.addEventListener('click', applyCustom);
    inputEl.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.keyCode === 13) {
        ev.preventDefault();
        applyCustom();
      }
    });
    for (var i = 0; i < presetBtns.length; i++) {
      presetBtns[i].addEventListener('click', function (ev) {
        var m = Number(ev.currentTarget.getAttribute('data-min'));
        inputEl.value = '';
        setMinutes(m);
      });
    }

    renderPresetState();
    renderClock(true);
    renderStatus();

    return {
      start: start,
      pause: pause,
      reset: reset,
      destroy: function () {
        if (destroyed) return;
        destroyed = true;
        running = false;
        clearTimer();
        target.innerHTML = '';
      }
    };
  }

  /* =====================================================================
   * 2. 学习热力日历 mountHeatmap
   * ===================================================================== */
  function mountHeatmap(el, opts) {
    var target = resolveEl(el);
    var noopApi = { update: function () {}, destroy: function () {} };
    if (!target) {
      warnNoTarget('mountHeatmap');
      return noopApi;
    }
    ensureStyles();
    opts = opts || {};

    var LEVEL_COLORS = ['#b7e4d8', '#6fcbb6', '#34a68b', '#0e7c6b'];
    var EMPTY_COLOR = '#edf2f0';
    var destroyed = false;

    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var todayKey = formatDateKey(today);
    var mondayIndex = (today.getDay() + 6) % 7; // 周一=0 ... 周日=6
    var thisMonday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - mondayIndex);
    var startDate = new Date(thisMonday.getFullYear(), thisMonday.getMonth(), thisMonday.getDate() - 15 * 7);

    var dayNames = ['一', '', '三', '', '五', '', '日'];
    var daysHtml = '';
    for (var d = 0; d < 7; d++) {
      daysHtml += '<span>' + dayNames[d] + '</span>';
    }

    var legendHtml = '';
    for (var l = 0; l < LEVEL_COLORS.length; l++) {
      legendHtml += '<span class="zxw-hm-lg" style="background:' + LEVEL_COLORS[l] + '"></span>';
    }

    target.innerHTML = '';
    var card = document.createElement('div');
    card.className = 'zxw-root zxw-heatmap';
    card.innerHTML =
      '<div class="zxw-hm-head">' +
        '<div class="zxw-hm-title"></div>' +
        '<div class="zxw-hm-legend">' +
          '<span class="zxw-hm-lgtxt">少</span>' + legendHtml + '<span class="zxw-hm-lgtxt">多</span>' +
        '</div>' +
      '</div>' +
      '<div class="zxw-hm-scroll">' +
        '<div class="zxw-hm-body">' +
          '<div class="zxw-hm-days">' + daysHtml + '</div>' +
          '<div class="zxw-hm-grid"></div>' +
        '</div>' +
      '</div>' +
      '<div class="zxw-hm-foot"></div>';
    target.appendChild(card);

    var titleEl = card.querySelector('.zxw-hm-title');
    var gridEl = card.querySelector('.zxw-hm-grid');
    var footEl = card.querySelector('.zxw-hm-foot');

    titleEl.textContent = (typeof opts.title === 'string' && opts.title.trim()) ? opts.title : '学习热力打卡';

    // 预先构建 16 列（周）× 7 行（周一至周日）共 112 个格子，后续 update 只更新属性不重排 DOM
    var cellsMeta = [];
    var cellsFrag = document.createDocumentFragment();
    for (var col = 0; col < 16; col++) {
      for (var row = 0; row < 7; row++) {
        var offset = col * 7 + row;
        var cellDate = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + offset);
        var dateStr = formatDateKey(cellDate);
        var isFuture = cellDate.getTime() > today.getTime();
        var cellEl = document.createElement('div');
        var cls = 'zxw-hm-cell';
        if (dateStr === todayKey) cls += ' zxw-today';
        if (isFuture) cls += ' zxw-future';
        cellEl.className = cls;
        cellEl.setAttribute('data-date', dateStr);
        cellsFrag.appendChild(cellEl);
        cellsMeta.push({ el: cellEl, dateStr: dateStr, isFuture: isFuture });
      }
    }
    gridEl.appendChild(cellsFrag);

    var currentRecords = {};

    function numericValue(records, dateStr) {
      if (!records) return 0;
      var v = Number(records[dateStr]);
      return isFinite(v) && v > 0 ? v : 0;
    }

    function renderData(records) {
      currentRecords = (records && typeof records === 'object') ? records : {};
      var maxVal = 0;
      var i, meta, v;
      for (i = 0; i < cellsMeta.length; i++) {
        meta = cellsMeta[i];
        if (meta.isFuture) continue;
        v = numericValue(currentRecords, meta.dateStr);
        if (v > maxVal) maxVal = v;
      }
      if (maxVal <= 0) maxVal = 1;

      var activeDays = 0;
      var totalSum = 0;
      for (i = 0; i < cellsMeta.length; i++) {
        meta = cellsMeta[i];
        if (meta.isFuture) {
          meta.el.title = '';
          continue;
        }
        v = numericValue(currentRecords, meta.dateStr);
        var color = EMPTY_COLOR;
        if (v > 0) {
          activeDays += 1;
          totalSum += v;
          var ratio = v / maxVal;
          if (ratio <= 0.25) color = LEVEL_COLORS[0];
          else if (ratio <= 0.5) color = LEVEL_COLORS[1];
          else if (ratio <= 0.75) color = LEVEL_COLORS[2];
          else color = LEVEL_COLORS[3];
        }
        meta.el.style.backgroundColor = color;
        meta.el.title = meta.dateStr + ' · 学习活跃值 ' + v;
        meta.el.setAttribute('data-value', String(v));
      }
      footEl.textContent = '近16周累计活跃 ' + activeDays + ' 天 · 活跃值 ' + totalSum;
    }

    gridEl.addEventListener('click', function (ev) {
      var node = ev.target;
      while (node && node !== gridEl) {
        if (node.className && typeof node.className === 'string' && node.className.indexOf('zxw-hm-cell') !== -1) {
          break;
        }
        node = node.parentNode;
      }
      if (!node || node === gridEl) return;
      if (node.className.indexOf('zxw-future') !== -1) return;
      var dateStr = node.getAttribute('data-date');
      var val = Number(node.getAttribute('data-value')) || 0;
      safeCall(opts.onSelect, [dateStr, val]);
    });

    renderData(opts.records);

    return {
      update: function (records) {
        if (destroyed) return;
        renderData(records);
      },
      destroy: function () {
        if (destroyed) return;
        destroyed = true;
        target.innerHTML = '';
      }
    };
  }

  /* =====================================================================
   * 3. 错题回炉闪卡 mountReviewCard
   * ===================================================================== */
  function mountReviewCard(el, opts) {
    var target = resolveEl(el);
    var noopApi = { setItems: function () {}, destroy: function () {} };
    if (!target) {
      warnNoTarget('mountReviewCard');
      return noopApi;
    }
    ensureStyles();
    opts = opts || {};

    var SUBJECT_COLORS = {
      '数学': { bg: '#dbeafe', fg: '#1d4ed8' },
      '物理': { bg: '#ede9fe', fg: '#6d28d9' },
      '化学': { bg: '#ffedd5', fg: '#c2410c' },
      '地理': { bg: '#dcfce7', fg: '#15803d' }
    };
    var DEFAULT_SUBJECT_COLOR = { bg: '#e6f5f2', fg: '#0e7c6b' };

    var queue = Array.isArray(opts.items) ? opts.items.slice() : [];
    var totalCount = queue.length;
    var destroyed = false;

    target.innerHTML = '';
    var card = document.createElement('div');
    card.className = 'zxw-root zxw-review';
    card.innerHTML =
      '<div class="zxw-rv-head">' +
        '<div class="zxw-rv-title"></div>' +
        '<div class="zxw-rv-count"></div>' +
      '</div>' +
      '<div class="zxw-rv-bar"><div class="zxw-rv-bar-fill"></div></div>' +
      '<div class="zxw-rv-body"></div>';
    target.appendChild(card);

    var titleEl = card.querySelector('.zxw-rv-title');
    var countEl = card.querySelector('.zxw-rv-count');
    var barFillEl = card.querySelector('.zxw-rv-bar-fill');
    var bodyEl = card.querySelector('.zxw-rv-body');

    titleEl.textContent = (typeof opts.title === 'string' && opts.title.trim()) ? opts.title : '今日错题回炉';

    function renderProgress() {
      countEl.textContent = '剩余 ' + queue.length + ' / ' + totalCount + ' 题';
      var percent = totalCount > 0 ? ((totalCount - queue.length) / totalCount) * 100 : 100;
      barFillEl.style.width = percent + '%';
    }

    function buildStars(difficulty) {
      var d = Number(difficulty);
      if (!isFinite(d) || d < 0) d = 0;
      d = Math.min(5, Math.round(d));
      var html = '<span class="zxw-stars" title="难度 ' + d + '">';
      for (var i = 0; i < 3; i++) {
        html += i < d ? '<span class="zxw-star-on">★</span>' : '<span class="zxw-star-off">★</span>';
      }
      return html + '</span>';
    }

    function renderBody() {
      if (queue.length > 0) {
        var item = queue[0] || {};
        var subject = item.subject ? String(item.subject) : '其他';
        var palette = SUBJECT_COLORS[subject] || DEFAULT_SUBJECT_COLOR;
        var chapterHtml = item.chapter
          ? '<span class="zxw-chapter">' + escapeHtml(item.chapter) + '</span>'
          : '';
        bodyEl.innerHTML =
          '<div class="zxw-rv-card">' +
            '<div class="zxw-rv-meta">' +
              '<span class="zxw-subject" style="background-color:' + palette.bg + ';color:' + palette.fg + '">' + escapeHtml(subject) + '</span>' +
              chapterHtml +
              buildStars(item.difficulty) +
            '</div>' +
            '<div class="zxw-stem">' + escapeHtml(item.stem) + '</div>' +
            '<div class="zxw-rv-actions">' +
              '<button type="button" class="zxw-rv-btn zxw-rv-again" data-action="again">还没掌握</button>' +
              '<button type="button" class="zxw-rv-btn zxw-rv-mastered" data-action="mastered">已掌握</button>' +
            '</div>' +
          '</div>';
      } else if (totalCount === 0) {
        bodyEl.innerHTML =
          '<div class="zxw-rv-state zxw-rv-empty">' +
            '<div class="zxw-rv-state-badge">✓</div>' +
            '<div class="zxw-rv-state-txt">今天没有到期错题</div>' +
            '<div class="zxw-rv-state-sub">新错题会在第二天提醒你重做</div>' +
          '</div>';
      } else {
        bodyEl.innerHTML =
          '<div class="zxw-rv-state zxw-rv-done">' +
            '<div class="zxw-rv-state-badge">✓</div>' +
            '<div class="zxw-rv-state-txt">今日错题回炉已完成！太棒了 🎉</div>' +
            '<div class="zxw-rv-state-sub">共完成 ' + totalCount + ' 道错题复习</div>' +
          '</div>';
      }
    }

    bodyEl.addEventListener('click', function (ev) {
      var node = ev.target;
      while (node && node !== bodyEl) {
        if (node.getAttribute && node.getAttribute('data-action')) break;
        node = node.parentNode;
      }
      if (!node || node === bodyEl || queue.length === 0) return;
      var action = node.getAttribute('data-action');
      if (action !== 'mastered' && action !== 'again') return;
      var current = queue.shift();
      var id = current ? current.id : undefined;
      renderProgress();
      renderBody();
      safeCall(opts.onAction, [id, action]);
    });

    renderProgress();
    renderBody();

    return {
      setItems: function (items) {
        if (destroyed) return;
        queue = Array.isArray(items) ? items.slice() : [];
        totalCount = queue.length;
        renderProgress();
        renderBody();
      },
      destroy: function () {
        if (destroyed) return;
        destroyed = true;
        target.innerHTML = '';
      }
    };
  }

  var ZXWidgets = {
    mountPomodoro: mountPomodoro,
    mountHeatmap: mountHeatmap,
    mountReviewCard: mountReviewCard
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ZXWidgets;
  }
  if (typeof window !== 'undefined') {
    window.ZXWidgets = ZXWidgets;
  } else if (rootScope) {
    rootScope.ZXWidgets = ZXWidgets;
  }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
