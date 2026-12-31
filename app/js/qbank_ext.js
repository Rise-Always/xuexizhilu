/* 《学习之路》全国公开版 · 题型库扩展：全国高考真题（新高考口径精筛）
 * 挂载方式：在 js/app.js 之前以经典 <script> 引入，通过 window.ZXModules.push 注册。
 * 说明：本模块只读取本地题库数据，不联网、不写 app/ 目录；在原有题型库页面下方追加专区。
 */
(function () {
  'use strict';

  var PER_PAGE = 8;
  var RANDOM_COUNT = 10;
  var RANDOM_MINUTES = 15;
  var APP = null;
  var eventsBound = false;
  var qMap = {};

  var st = {
    subject: '',
    type: '',
    year: '',
    paper: '',
    book: '',
    keyword: '',
    page: 1,
    expanded: {},
    reveal: {},
    picks: {},
    drafts: {},
    results: {},
    random: null
  };

  var SUBJECT_LABELS = {
    math: '数学', physics: '物理', chemistry: '化学', geography: '地理',
    chinese: '语文', english: '英语', biology: '生物', history: '历史', politics: '政治'
  };
  var SUBJECT_ORDER = ['math', 'physics', 'chemistry', 'geography', 'chinese', 'english', 'biology', 'history', 'politics'];
  var TYPE_LABELS = { single: '单选', multi: '多选', blank: '填空', calc: '计算/解答题', judge: '判断' };
  var BASE_TYPE_OPTIONS = [['single', '单选'], ['multi', '多选'], ['blank', '填空'], ['calc', '计算/解答题']];
  var BOOK_ORDER = ['必修第一册', '必修第二册', '必修第三册', '选择性必修第一册', '选择性必修第二册', '选择性必修第三册', '高考综合复习'];
  var BOOK_REQUIRED = {
    '必修第一册': 1, '必修第二册': 1, '选择性必修第一册': 1,
    '选择性必修第二册': 1, '选择性必修第三册': 1, '高考综合复习': 1
  };
  var SCOPE_TO_BOOK = {
    '必修一': '必修第一册', '必修二': '必修第二册', '必修三': '必修第三册',
    '选必一': '选择性必修第一册', '选必二': '选择性必修第二册', '选必三': '选择性必修第三册',
    '高三复习': '高考综合复习', '高考拓展': '高考综合复习', '高三总复习': '高考综合复习', '高考综合复习': '高考综合复习'
  };
  var PAPER_ORDER = [
    '全国Ⅰ/新课标Ⅰ', '全国Ⅱ/新课标Ⅱ', '全国Ⅲ/新课标Ⅲ',
    '全国甲卷', '全国乙卷', '新课标全国卷', '全国卷', '新高考卷',
    '北京卷', '天津卷', '上海卷', '浙江卷', '山东卷', '江苏卷', '广东卷', '河北卷',
    '湖南卷', '湖北卷', '河南卷', '四川卷', '云南卷', '贵州卷', '陕晋青宁卷',
    '重庆卷', '辽宁卷', '吉林卷', '黑龙江卷', '安徽卷', '福建卷', '江西卷', '广西卷',
    '海南卷', '山西卷', '陕西卷', '甘肃卷', '宁夏卷', '新疆卷', '内蒙古卷', '其他'
  ];

  var CSS_TEXT = [
    '.nqb-ext{margin-top:28px;color:#1f2d2a;scroll-margin-top:70px}',
    '.nqb-ext *{box-sizing:border-box}',
    '.nqb-hero{background:linear-gradient(135deg,#e8f5f1,#f8fcfb);border:1px solid #cfe6df;border-radius:14px;padding:16px;margin-bottom:14px}',
    '.nqb-hero h2{margin:0 0 8px;font-size:20px;line-height:1.35;color:#0f5d50;font-weight:800}',
    '.nqb-hero p{margin:0 0 10px;font-size:14px;line-height:1.75;color:#334155}',
    '.nqb-hero b{color:#0f5d50}',
    '.nqb-hero-meta{font-size:12px;color:#47605b;line-height:1.6;margin-bottom:10px}',
    '.nqb-filters{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#f7fbfa;border:1px solid #dce8e3;border-radius:12px;padding:10px;margin-bottom:12px;scroll-margin-top:70px}',
    '.nqb-filters select,.nqb-filters input{font-family:inherit;font-size:14px;min-height:40px;padding:8px 10px;border:1px solid #c5d9d2;border-radius:10px;background:#fff;color:#1f2d2a;max-width:100%;min-width:0}',
    '.nqb-filters select{flex:0 1 auto;max-width:100%}',
    '.nqb-filters select:focus,.nqb-filters input:focus,.nqb-btn:focus,.nqb-input:focus,.nqb-textarea:focus{outline:2px solid #99cfc4;outline-offset:1px}',
    '.nqb-search{flex:1 1 200px}',
    '.nqb-btn{font-family:inherit;font-size:14px;min-height:40px;padding:8px 14px;border-radius:10px;border:1px solid #b8d8cf;background:#fff;color:#0f5d50;font-weight:600;cursor:pointer;line-height:1.35;touch-action:manipulation}',
    '.nqb-btn:active{transform:translateY(1px)}',
    '.nqb-btn.primary{background:#167969;border-color:#167969;color:#fff}',
    '.nqb-btn.ok{background:#f0fdf4;border-color:#86efac;color:#15803d}',
    '.nqb-btn.bad{background:#fef2f2;border-color:#fca5a5;color:#b91c1c}',
    '.nqb-btn[disabled]{opacity:.5;cursor:not-allowed}',
    '.nqb-random-btn{background:#fff7e6;border-color:#f5c26b;color:#9a5b00;font-weight:700}',
    '.nqb-listhead{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;justify-content:space-between;font-size:13px;color:#47605b;margin:0 0 10px;line-height:1.6}',
    '.nqb-listhead b{color:#0f5d50}',
    '.nqb-listtip{font-size:12px;color:#64748b}',
    '#nqbList{scroll-margin-top:70px}',
    '.nqb-cards{display:flex;flex-direction:column;gap:12px}',
    '.nqb-card{background:#fff;border:1px solid #dce8e3;border-radius:14px;padding:14px;box-shadow:0 1px 3px rgba(15,93,80,.04);overflow-wrap:anywhere;word-break:break-word}',
    '.nqb-meta{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:10px}',
    '.nqb-badge{display:inline-block;font-size:12px;line-height:1.4;padding:3px 8px;border-radius:7px;font-weight:600;color:#0f5d50;background:#e8f5f1;border:1px solid #d3eae4;max-width:100%;overflow-wrap:anywhere}',
    '.nqb-badge.nqb-type-single{color:#1d4ed8;background:#eff6ff;border-color:#bfdbfe}',
    '.nqb-badge.nqb-type-multi{color:#6d28d9;background:#f5f3ff;border-color:#ddd6fe}',
    '.nqb-badge.nqb-type-blank{color:#0369a1;background:#e0f2fe;border-color:#bae6fd}',
    '.nqb-badge.nqb-type-calc{color:#b45309;background:#fffbeb;border-color:#fde68a}',
    '.nqb-badge.nqb-src{color:#334155;background:#f8fafc;border-color:#e2e8f0}',
    '.nqb-status{margin-left:auto;font-size:12px;color:#64748b;font-weight:600}',
    '.nqb-status.ok{color:#15803d}',
    '.nqb-status.bad{color:#b91c1c}',
    '.nqb-stem{font-size:15px;line-height:1.85;color:#1f2d2a;overflow-wrap:anywhere;overflow-x:auto;overflow-y:hidden;max-width:100%}',
    '.nqb-stem .katex-display,.nqb-opt .katex-display,.nqb-fb .katex-display,.nqb-stem .katex-display>.katex{overflow-x:auto;overflow-y:hidden;max-width:100%}',
    '.nqb-opt span{min-width:0;overflow-wrap:anywhere}',
    '.nqb-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}',
    '.nqb-panel{margin-top:12px;border-top:1px dashed #dce8e3;padding-top:12px}',
    '.nqb-options{display:flex;flex-direction:column;gap:8px;margin-bottom:10px}',
    '.nqb-opt{display:flex;align-items:flex-start;gap:8px;width:100%;text-align:left;font-family:inherit;font-size:14px;line-height:1.65;color:#1f2d2a;background:#fff;border:1px solid #cbd5e1;border-radius:10px;padding:10px 12px;min-height:44px;cursor:pointer;overflow-wrap:anywhere;max-width:100%}',
    'div.nqb-opt{cursor:default}',
    '.nqb-opt b{color:#167969;flex-shrink:0}',
    '.nqb-opt.picked{border-color:#167969;background:#e8f5f1}',
    '.nqb-opt.selected{border-color:#22c55e;background:#f0fdf4}',
    '.nqb-opt.correct{border-color:#22c55e;background:#f0fdf4}',
    '.nqb-opt.wrong{border-color:#ef4444;background:#fef2f2}',
    '.nqb-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
    '.nqb-input{flex:1 1 180px;min-width:0;width:100%;font-family:inherit;font-size:15px;min-height:42px;padding:9px 11px;border:1px solid #c5d9d2;border-radius:10px;background:#fff;color:#1f2d2a}',
    '.nqb-textarea{width:100%;max-width:100%;font-family:inherit;font-size:14px;line-height:1.65;padding:9px 11px;border:1px solid #c5d9d2;border-radius:10px;background:#fff;color:#1f2d2a;resize:vertical}',
    '.nqb-calcbox{margin-bottom:8px}',
    '.nqb-hint{font-size:12px;color:#64748b;line-height:1.6;margin-bottom:6px}',
    '.nqb-fb{margin-top:12px;background:#f8fcfb;border:1px solid #d6ebe5;border-radius:12px;padding:12px;font-size:13px;line-height:1.8;color:#334155;overflow-wrap:anywhere;overflow-x:auto;max-width:100%}',
    '.nqb-fb-title{font-weight:700;font-size:14px;margin-bottom:4px}',
    '.nqb-fb-title.ok{color:#15803d}',
    '.nqb-fb-title.bad{color:#b91c1c}',
    '.nqb-ans{margin-bottom:6px}',
    '.nqb-analysis{margin-top:6px}',
    '.nqb-analysis > div{margin-top:4px}',
    '.nqb-sync{font-size:12px;color:#64748b;margin-bottom:6px}',
    '.nqb-empty{padding:22px 14px;text-align:center;color:#64748b;font-size:14px;background:#fff;border:1px dashed #cbd5e1;border-radius:12px;line-height:1.8}',
    '.nqb-pager{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px;margin-top:14px}',
    '.nqb-pagetext{font-size:13px;color:#47605b}',
    '.nqb-random{margin:0 0 14px;background:#fffaf0;border:1px solid #fde3b3;border-radius:14px;padding:14px;scroll-margin-top:70px}',
    '.nqb-random-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-bottom:8px}',
    '.nqb-random-head > div:first-child{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:15px;color:#7c4a03}',
    '.nqb-runtime{font-size:13px;color:#9a5b00;background:#fff;border:1px solid #fde3b3;border-radius:8px;padding:3px 8px}',
    '.nqb-random-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
    '.nqb-random-actions > span{font-size:13px;color:#7c4a03}',
    '.nqb-random-tip{font-size:12px;color:#8a6a3a;line-height:1.7;margin-bottom:10px}',
    '@media (max-width:520px){',
    '.nqb-hero h2{font-size:18px}',
    '.nqb-filters select{flex:1 1 140px}',
    '.nqb-search{flex:1 1 100%}',
    '.nqb-actions .nqb-btn{flex:1 1 130px}',
    '.nqb-listhead{display:block}',
    '.nqb-listtip{margin-top:2px}',
    '.nqb-status{margin-left:0}',
    '.nqb-random-head > div:first-child{width:100%}',
    '}'
  ].join('');

  function ensureStyle() {
    try {
      if (document.getElementById('nqbStyle')) return;
      var el = document.createElement('style');
      el.id = 'nqbStyle';
      el.textContent = CSS_TEXT;
      (document.head || document.documentElement).appendChild(el);
    } catch (e) {}
  }

  function esc(s) {
    var A = APP;
    if (A && typeof A.esc === 'function') {
      try { return A.esc(s); } catch (e) {}
    }
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function richText(x) {
    var s = String(x == null ? '' : x);
    if (window.ZXMath && typeof window.ZXMath.rich === 'function') {
      try { return window.ZXMath.rich(s); } catch (e) {}
    }
    return esc(s).replace(/\n/g, '<br>');
  }

  function getEngine() {
    if (APP && APP.E) return APP.E;
    return window.ZXEngine || null;
  }

  function toast(msg) {
    if (APP && typeof APP.toast === 'function') {
      try { APP.toast(msg); return; } catch (e) {}
    }
  }

  function hasOwn(obj, key) {
    return !!obj && Object.prototype.hasOwnProperty.call(obj, key);
  }

  function hashStr(str) {
    var h = 5381;
    for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
    return Math.abs(h).toString(36);
  }

  function qKey(q) {
    if (!q) return '';
    if (q.id != null && q.id !== '') return String(q.id);
    return 'q_' + hashStr(String(q.question || '') + '|' + String(q.subject || '') + '|' + String(q.year || '') + '|' + String(q.paper || ''));
  }

  function registerQ(q) {
    if (!q) return '';
    var key = qKey(q);
    if (key) qMap[key] = q;
    return key;
  }

  function findQ(key) {
    if (!key) return null;
    if (qMap[key]) return qMap[key];
    var pool = getPool();
    for (var i = 0; i < pool.length; i++) {
      if (qKey(pool[i]) === key) {
        qMap[key] = pool[i];
        return pool[i];
      }
    }
    if (st.random && st.random.qs) {
      for (var j = 0; j < st.random.qs.length; j++) {
        if (qKey(st.random.qs[j]) === key) {
          qMap[key] = st.random.qs[j];
          return st.random.qs[j];
        }
      }
    }
    return null;
  }

  function getPool() {
    var E = getEngine();
    var sources = [];
    if (Array.isArray(window.ZX_EXAM_BANK)) sources.push(window.ZX_EXAM_BANK);
    if (Array.isArray(window.ZX_GAOKAO_CALC_BANK)) sources.push(window.ZX_GAOKAO_CALC_BANK);
    if (E && Array.isArray(E.bank)) sources.push(E.bank);
    if (E && Array.isArray(E.calcBank)) sources.push(E.calcBank);
    if (Array.isArray(window.ZX_PUBLIC_EXTRA_BANK)) sources.push(window.ZX_PUBLIC_EXTRA_BANK);
    var seen = {};
    var out = [];
    for (var s = 0; s < sources.length; s++) {
      var arr = sources[s];
      if (!arr) continue;
      for (var i = 0; i < arr.length; i++) {
        var q = arr[i];
        if (!q || typeof q !== 'object') continue;
        if (q.question == null || String(q.question).replace(/\s+/g, '') === '') continue;
        var key = qKey(q);
        if (!key || seen[key]) continue;
        seen[key] = 1;
        out.push(q);
      }
    }
    return out;
  }

  function subjectLabel(s) {
    var key = String(s == null ? '' : s);
    return SUBJECT_LABELS[key] || key || '综合';
  }

  function typeLabel(q) {
    var t = String(q && q.type != null ? q.type : '');
    if (t === 'single') return '单选';
    if (t === 'multi') return '多选';
    if (t === 'blank') return '填空';
    if (t === 'calc') return (q && q.qcat) ? String(q.qcat) : '计算题';
    if (t === 'judge') return '判断';
    return t || '题目';
  }

  function typeTone(q) {
    var t = String(q && q.type != null ? q.type : '');
    if (t === 'single' || t === 'multi' || t === 'blank' || t === 'calc') return t;
    return 'calc';
  }

  function normBook(x) {
    var s = String(x == null ? '' : x).replace(/\s+/g, '');
    if (!s) return '';
    if (/选(?:择性)?必修|选必/.test(s)) {
      if (/[一1]|第一/.test(s)) return '选择性必修第一册';
      if (/[二2]|第二/.test(s)) return '选择性必修第二册';
      if (/[三3]|第三/.test(s)) return '选择性必修第三册';
      if (/[一1]/.test(s)) return '选择性必修第一册';
    }
    if (/必修/.test(s)) {
      if (/[一1]|第一/.test(s)) return '必修第一册';
      if (/[二2]|第二/.test(s)) return '必修第二册';
      if (/[三3]|第三/.test(s)) return '必修第三册';
    }
    if (/高三|高考|复习|拓展|综合/.test(s)) return '高考综合复习';
    return '';
  }

  function bookLabel(b) {
    if (b === '必修第一册') return '必修第一册（必修一）';
    if (b === '必修第二册') return '必修第二册（必修二）';
    if (b === '必修第三册') return '必修第三册（必修三）';
    return String(b || '');
  }

  function deriveBook(q) {
    if (!q) return '';
    var b = normBook(q.book || q.textbook || '');
    if (b) return b;
    var E = getEngine();
    if (q.cid && E && E.byChapter && E.byChapter[q.cid]) {
      b = normBook(E.byChapter[q.cid].book || '');
      if (b) return b;
    }
    var sc = String(q.scope || '').replace(/\s+/g, '');
    if (sc && SCOPE_TO_BOOK[sc]) return SCOPE_TO_BOOK[sc];
    b = normBook(sc);
    if (b) return b;
    if (q.chapter && E && Array.isArray(E.chapters)) {
      for (var i = 0; i < E.chapters.length; i++) {
        if (E.chapters[i] && String(E.chapters[i].title || '') === String(q.chapter)) {
          b = normBook(E.chapters[i].book || '');
          if (b) return b;
        }
      }
    }
    return '';
  }

  function romanLevel(s) {
    if (/Ⅲ|III|三卷|3卷/.test(s)) return 3;
    if (/Ⅱ|II|二卷|2卷/.test(s)) return 2;
    if (/Ⅰ|I|一卷|1卷/.test(s)) return 1;
    return 0;
  }

  function paperCategory(q) {
    var raw = String((q && q.paper) || '').trim();
    var src = String((q && q.source) || '').trim();
    var text = (raw + ' ' + src).trim();
    if (!text) return '其他';
    if (/陕晋青宁/.test(text)) return '陕晋青宁卷';
    var provs = ['北京', '天津', '上海', '浙江', '山东', '江苏', '广东', '河北', '湖南', '湖北', '河南', '四川', '云南', '贵州', '重庆', '辽宁', '吉林', '黑龙江', '安徽', '福建', '江西', '广西', '海南', '山西', '陕西', '甘肃', '宁夏', '新疆', '内蒙古'];
    for (var i = 0; i < provs.length; i++) {
      var p = provs[i];
      if (text.indexOf(p + '卷') !== -1 || text.indexOf(p + '高考') !== -1 || new RegExp(p + '(?:春季|秋季)?卷').test(text)) return p + '卷';
    }
    if (/甲/.test(text)) return '全国甲卷';
    if (/乙/.test(text)) return '全国乙卷';
    if (/新课标/.test(text)) {
      var lv1 = romanLevel(text);
      if (lv1 === 1) return '全国Ⅰ/新课标Ⅰ';
      if (lv1 === 2) return '全国Ⅱ/新课标Ⅱ';
      if (lv1 === 3) return '全国Ⅲ/新课标Ⅲ';
      return '新课标全国卷';
    }
    if (/新高考/.test(text)) {
      var lv2 = romanLevel(text);
      if (lv2 === 1) return '全国Ⅰ/新课标Ⅰ';
      if (lv2 === 2) return '全国Ⅱ/新课标Ⅱ';
      return '新高考卷';
    }
    if (/全国/.test(text)) {
      var lv3 = romanLevel(text);
      if (lv3 === 1) return '全国Ⅰ/新课标Ⅰ';
      if (lv3 === 2) return '全国Ⅱ/新课标Ⅱ';
      if (lv3 === 3) return '全国Ⅲ/新课标Ⅲ';
      return '全国卷';
    }
    var clean = raw.replace(/^\s*(?:19|20)\d{2}\s*年?\s*/, '').replace(/^\s*\d{4}\s*/, '').trim();
    return clean || '其他';
  }

  function collectYears(pool) {
    var map = {};
    for (var i = 0; i < pool.length; i++) {
      var y = parseInt(pool[i] && pool[i].year, 10);
      if (y > 0) map[y] = 1;
    }
    return Object.keys(map).map(function (x) { return Number(x); }).sort(function (a, b) { return b - a; });
  }

  function collectSubjectOptions(pool) {
    var count = {};
    for (var i = 0; i < pool.length; i++) {
      var s = String((pool[i] && pool[i].subject) || '');
      if (s) count[s] = (count[s] || 0) + 1;
    }
    var keys = Object.keys(count);
    keys.sort(function (a, b) {
      var ia = SUBJECT_ORDER.indexOf(a);
      var ib = SUBJECT_ORDER.indexOf(b);
      if (ia === -1 && ib === -1) return a.localeCompare(b);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
    var opts = [];
    for (var j = 0; j < keys.length; j++) {
      opts.push([keys[j], subjectLabel(keys[j]) + '（' + count[keys[j]] + '）']);
    }
    return opts;
  }

  function collectTypeOptions(pool) {
    var count = {};
    for (var i = 0; i < pool.length; i++) {
      var t = String((pool[i] && pool[i].type) || '');
      if (t) count[t] = (count[t] || 0) + 1;
    }
    var opts = [];
    var used = {};
    for (var b = 0; b < BASE_TYPE_OPTIONS.length; b++) {
      var pair = BASE_TYPE_OPTIONS[b];
      used[pair[0]] = 1;
      opts.push([pair[0], pair[1] + '（' + (count[pair[0]] || 0) + '）']);
    }
    var keys = Object.keys(count);
    for (var k = 0; k < keys.length; k++) {
      if (!used[keys[k]]) opts.push([keys[k], (TYPE_LABELS[keys[k]] || keys[k]) + '（' + count[keys[k]] + '）']);
    }
    return opts;
  }

  function collectPaperOptions(pool) {
    var count = {};
    for (var i = 0; i < pool.length; i++) {
      var c = paperCategory(pool[i]);
      count[c] = (count[c] || 0) + 1;
    }
    var opts = [];
    var used = {};
    for (var p = 0; p < PAPER_ORDER.length; p++) {
      var cat = PAPER_ORDER[p];
      if (count[cat]) {
        opts.push([cat, cat + '（' + count[cat] + '）']);
        used[cat] = 1;
      }
    }
    var keys = Object.keys(count);
    keys.sort();
    for (var k = 0; k < keys.length; k++) {
      if (!used[keys[k]]) opts.push([keys[k], keys[k] + '（' + count[keys[k]] + '）']);
    }
    return opts;
  }

  function collectBookOptions(pool) {
    var count = {};
    for (var i = 0; i < pool.length; i++) {
      var b = deriveBook(pool[i]);
      if (b) count[b] = (count[b] || 0) + 1;
    }
    var opts = [];
    for (var j = 0; j < BOOK_ORDER.length; j++) {
      var key = BOOK_ORDER[j];
      var n = count[key] || 0;
      if (BOOK_REQUIRED[key] || n > 0) opts.push([key, bookLabel(key) + '（' + n + '）']);
    }
    return opts;
  }

  function normText(s) {
    return String(s == null ? '' : s).toLowerCase().replace(/\s+/g, '');
  }

  function matchesKeyword(q, kw) {
    var k = normText(kw);
    if (!k) return true;
    var hay = [
      q.question, q.qtype, q.qcat, q.point, q.topic, q.chapter,
      q.source, q.paper, q.categoryTag, q.type, typeLabel(q), subjectLabel(q.subject)
    ].join(' ');
    return normText(hay).indexOf(k) !== -1;
  }

  function compareQ(a, b) {
    var ya = parseInt(a && a.year, 10) || 0;
    var yb = parseInt(b && b.year, 10) || 0;
    if (yb !== ya) return yb - ya;
    var na = parseInt(a && a.number, 10) || 0;
    var nb = parseInt(b && b.number, 10) || 0;
    if (na !== nb) return na - nb;
    return String((a && a.id) || '').localeCompare(String((b && b.id) || ''));
  }

  function getFiltered(pool) {
    pool = pool || getPool();
    var out = [];
    for (var i = 0; i < pool.length; i++) {
      var q = pool[i];
      if (!q) continue;
      if (st.subject && String(q.subject || '') !== st.subject) continue;
      if (st.type && String(q.type || '') !== st.type) continue;
      if (st.year && String(q.year == null ? '' : q.year) !== st.year) continue;
      if (st.paper && paperCategory(q) !== st.paper) continue;
      if (st.book) {
        var b = deriveBook(q);
        if (b && b !== st.book) continue;
      }
      if (st.keyword && !matchesKeyword(q, st.keyword)) continue;
      out.push(q);
    }
    out.sort(compareQ);
    return out;
  }

  function selectHTML(key, allLabel, options, current) {
    var html = '<select data-nqb="filter" data-nqb-key="' + key + '" aria-label="' + esc(allLabel) + '">';
    html += '<option value=""' + (!current ? ' selected' : '') + '>' + esc(allLabel) + '</option>';
    for (var i = 0; i < options.length; i++) {
      var val = String(options[i][0]);
      var label = String(options[i][1]);
      html += '<option value="' + esc(val) + '"' + (String(current) === val ? ' selected' : '') + '>' + esc(label) + '</option>';
    }
    html += '</select>';
    return html;
  }

  function heroHTML(pool) {
    var years = collectYears(pool);
    var subs = {};
    for (var i = 0; i < pool.length; i++) {
      var s = String((pool[i] && pool[i].subject) || '');
      if (s) subs[s] = 1;
    }
    var subCount = Object.keys(subs).length;
    var yearText = years.length ? (years[years.length - 1] + '–' + years[0]) : '历年';
    return '<div class="nqb-hero">' +
      '<h2>全国高考真题 · 按新高考要求精筛</h2>' +
      '<p>题目选自历年高考全国Ⅰ/Ⅱ卷、新课标Ⅰ/Ⅱ卷、全国甲/乙卷及各省新高考真题，已剔除<b>三视图、线性规划、程序框图、极坐标与参数方程、定积分</b>等新高考不考的老题型。</p>' +
      '<div class="nqb-hero-meta">共收录 <b>' + pool.length + '</b> 道真题 · 覆盖 ' + subCount + ' 个科目 · 年份 ' + esc(yearText) + ' · 支持单选/多选/填空/计算题在线作答与解析</div>' +
      '<button type="button" class="nqb-btn primary" data-nqb="scroll-ext">↓ 进入筛选与刷题</button>' +
      '</div>';
  }

  function filterBarHTML(pool) {
    var years = collectYears(pool);
    var yearOpts = [];
    for (var i = 0; i < years.length; i++) yearOpts.push([String(years[i]), String(years[i]) + '年']);
    var html = '<div class="nqb-filters" id="nqbFilter">';
    html += selectHTML('subject', '全部科目', collectSubjectOptions(pool), st.subject);
    html += selectHTML('type', '全部题型', collectTypeOptions(pool), st.type);
    html += selectHTML('year', '全部年份', yearOpts, st.year);
    html += selectHTML('paper', '全部卷别', collectPaperOptions(pool), st.paper);
    html += selectHTML('book', '全部册别', collectBookOptions(pool), st.book);
    html += '<input type="search" class="nqb-search" data-nqb="search" value="' + esc(st.keyword) + '" placeholder="搜索题干或题型关键词，如：函数、圆锥曲线、离子方程式" aria-label="搜索题目关键词" autocomplete="off">';
    html += '<button type="button" class="nqb-btn nqb-random-btn" data-nqb="random-start">随机抽 ' + RANDOM_COUNT + ' 题限时自测</button>';
    html += '<button type="button" class="nqb-btn" data-nqb="reset">重置筛选</button>';
    html += '</div>';
    return html;
  }

  function formatAnswer(q) {
    var a = q && q.answer;
    if (Array.isArray(a)) return a.join('、');
    if (a == null || a === '') return '略';
    return String(a);
  }

  function buildSourceLabel(q) {
    var parts = [];
    if (q.year != null && q.year !== '') parts.push(String(q.year));
    var paper = q.paper != null ? String(q.paper).trim() : '';
    if (paper) paper = paper.replace(/^\s*((?:19|20)\d{2})\s*年?\s*/, '').trim();
    if (paper) parts.push(paper);
    else if (q.source != null && String(q.source).trim() !== '') parts.push(String(q.source).trim());
    if (q.number != null && q.number !== '') parts.push('第' + q.number + '题');
    if (!parts.length && q.source) parts.push(String(q.source));
    return parts.join(' · ');
  }

  function normLite(s) {
    s = String(s == null ? '' : s);
    try { if (s.normalize) s = s.normalize('NFKC'); } catch (e) {}
    return s.replace(/[−﹣–—]/g, '-').replace(/\s+/g, '').toLowerCase();
  }

  function parseNumberLite(s) {
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/[+-]?(?:\d+(?:\.\d*)?|\.\d+))?$/.test(s)) return NaN;
    var parts = s.split('/');
    var a = Number(parts[0]);
    var b = parts.length > 1 ? Number(parts[1]) : 1;
    return b ? a / b : NaN;
  }

  function normLetters(s) {
    var str = String(s == null ? '' : s).toUpperCase();
    var out = '';
    for (var i = 0; i < str.length; i++) {
      var ch = str.charAt(i);
      if (ch >= 'A' && ch <= 'H' && out.indexOf(ch) === -1) out += ch;
    }
    return out.split('').sort().join('');
  }

  function localCorrect(q, input) {
    var x = normLite(input);
    if (!x) return false;
    var t = String(q && q.type != null ? q.type : '');
    if (t === 'multi') {
      var my = normLetters(input);
      var real = normLetters(q && q.answer);
      return my !== '' && my === real;
    }
    var vals = [q && q.answer].concat(Array.isArray(q && q.aliases) ? q.aliases : []).map(normLite);
    if (vals.indexOf(x) !== -1) return true;
    if (t === 'blank') {
      var nx = parseNumberLite(x);
      if (isFinite(nx)) {
        for (var i = 0; i < vals.length; i++) {
          var nv = parseNumberLite(vals[i]);
          if (isFinite(nv) && Math.abs(nx - nv) < 1e-10) return true;
        }
      }
    }
    return false;
  }

  function judgeAnswer(q, input) {
    var E = getEngine();
    var t = String(q && q.type != null ? q.type : '');
    if (t === 'multi') {
      var my = normLetters(input);
      var real = normLetters(q && q.answer);
      var ok;
      if (E && typeof E.correct === 'function') {
        try {
          var qq = {};
          for (var k in q) if (Object.prototype.hasOwnProperty.call(q, k)) qq[k] = q[k];
          qq.answer = real;
          ok = !!E.correct(qq, my);
        } catch (e) {
          ok = my !== '' && my === real;
        }
      } else {
        ok = my !== '' && my === real;
      }
      return { ok: !!ok, input: my, forced: !!ok };
    }
    if (E && typeof E.correct === 'function') {
      try {
        return { ok: !!E.correct(q, input), input: String(input == null ? '' : input), forced: undefined };
      } catch (e) {}
    }
    return { ok: localCorrect(q, input), input: String(input == null ? '' : input), forced: undefined };
  }

  function recordGrade(q, input, ok, opts) {
    var A = APP;
    if (!A || !A.E || !A.s) return { recorded: false };
    var id = q && q.id != null ? String(q.id) : '';
    if (!id) return { recorded: false };
    var E = A.E;
    var canonical = null;
    try {
      if (E.byId && hasOwn(E.byId, id)) canonical = E.byId[id];
    } catch (e) {}
    if (!canonical) return { recorded: false };
    try {
      var forced = (opts && typeof opts.forced === 'boolean') ? opts.forced : undefined;
      var text = String(input == null ? '' : input).slice(0, 300);
      if (typeof E.grade === 'function') {
        if (forced === undefined) E.grade(A.s, canonical, text);
        else E.grade(A.s, canonical, text, forced);
      }
      if (typeof A.persist === 'function') A.persist();
      return { recorded: true };
    } catch (e) {
      return { recorded: false };
    }
  }

  function getMultiPicks(key) {
    if (hasOwn(st.picks, key)) {
      var v = st.picks[key];
      if (Array.isArray(v)) return v.slice();
      if (typeof v === 'string') return v ? v.split('') : [];
      return [];
    }
    var r = st.results[key];
    if (r && r.my) return normLetters(r.my).split('');
    return [];
  }

  function selfEvalRowHTML(q, key) {
    return '<div class="nqb-row">' +
      '<button type="button" class="nqb-btn ok" data-nqb="self-eval" data-nqb-qid="' + esc(key) + '" data-nqb-val="1">我做对了</button>' +
      '<button type="button" class="nqb-btn bad" data-nqb="self-eval" data-nqb-qid="' + esc(key) + '" data-nqb-val="0">我做错了</button>' +
      '</div>';
  }

  function singlePanelHTML(q, key, r) {
    var opts = Array.isArray(q.options) ? q.options : [];
    if (!opts.length) {
      return '<div class="nqb-hint">本题未提供选项，可查看参考答案后自评。</div>' + selfEvalRowHTML(q, key);
    }
    var letters = 'ABCDEFGH';
    var real = normLetters(q.answer);
    var my = r ? String(r.my || '') : String(st.picks[key] || '');
    var html = '<div class="nqb-options">';
    for (var i = 0; i < opts.length; i++) {
      var L = letters.charAt(i) || String(i + 1);
      var cls = 'nqb-opt';
      if (r) {
        if (real.indexOf(L) !== -1) cls += ' correct';
        if (my === L && !r.ok) cls += ' wrong';
      } else if (my === L) {
        cls += ' picked';
      }
      html += '<button type="button" class="' + cls + '" data-nqb="pick-single" data-nqb-qid="' + esc(key) + '" data-nqb-pick="' + L + '"><b>' + L + '.</b> <span>' + richText(opts[i]) + '</span></button>';
    }
    html += '</div><div class="nqb-hint">点击选项立即判分并显示解析，可重新选择重做。</div>';
    return html;
  }

  function multiPanelHTML(q, key, r) {
    var opts = Array.isArray(q.options) ? q.options : [];
    var letters = 'ABCDEFGH';
    var picks = getMultiPicks(key);
    var real = normLetters(q.answer);
    var html = '<div class="nqb-options">';
    for (var i = 0; i < opts.length; i++) {
      var L = letters.charAt(i) || String(i + 1);
      var selected = picks.indexOf(L) !== -1;
      var cls = 'nqb-opt';
      if (r) {
        if (real.indexOf(L) !== -1) cls += ' correct';
        if (selected && real.indexOf(L) === -1) cls += ' wrong';
      } else if (selected) {
        cls += ' picked';
      }
      html += '<button type="button" class="' + cls + '" data-nqb="toggle-multi" data-nqb-qid="' + esc(key) + '" data-nqb-pick="' + L + '"><b>' + L + '.</b> <span>' + richText(opts[i]) + '</span></button>';
    }
    html += '</div><div class="nqb-row"><button type="button" class="nqb-btn primary" data-nqb="submit-multi" data-nqb-qid="' + esc(key) + '">提交多选答案</button><span class="nqb-hint">可多选，选好后点提交判分</span></div>';
    return html;
  }

  function blankPanelHTML(q, key, r) {
    var val = hasOwn(st.drafts, key) ? String(st.drafts[key] == null ? '' : st.drafts[key]) : '';
    return '<div class="nqb-row">' +
      '<input type="text" class="nqb-input" data-nqb="blank-input" data-nqb-qid="' + esc(key) + '" value="' + esc(val) + '" placeholder="写出你的答案，再点提交判分" autocomplete="off">' +
      '<button type="button" class="nqb-btn primary" data-nqb="submit-blank" data-nqb-qid="' + esc(key) + '">提交答案</button>' +
      '</div><div class="nqb-hint">填空题请写出最简结果；含公式的答案可提交后对照参考答案核对。</div>';
  }

  function calcPanelHTML(q, key, r) {
    var draft = hasOwn(st.drafts, key) ? String(st.drafts[key] == null ? '' : st.drafts[key]) : '';
    var html = '';
    if (Array.isArray(q.options) && q.options.length) {
      var letters = 'ABCDEFGH';
      html += '<div class="nqb-hint">参考选项：</div><div class="nqb-options">';
      for (var i = 0; i < q.options.length; i++) {
        var L = letters.charAt(i) || String(i + 1);
        html += '<div class="nqb-opt"><b>' + L + '.</b><span>' + richText(q.options[i]) + '</span></div>';
      }
      html += '</div>';
    }
    html += '<div class="nqb-calcbox"><div class="nqb-hint">先在草稿区写下关键公式、代入步骤或得分点，再对照参考答案与解析自评：</div>' +
      '<textarea class="nqb-textarea" rows="3" data-nqb="calc-draft" data-nqb-qid="' + esc(key) + '" placeholder="写出关键公式、代入步骤或得分点…">' + esc(draft) + '</textarea></div>' +
      selfEvalRowHTML(q, key) +
      '<div class="nqb-hint">自评结果会同步到可收录的错题本；建议先独立写完整过程再看解析。</div>';
    return html;
  }

  function answerPanelHTML(q, key, r) {
    var t = String(q && q.type != null ? q.type : '');
    if (t === 'single') return singlePanelHTML(q, key, r);
    if (t === 'multi') return multiPanelHTML(q, key, r);
    if (t === 'blank') return blankPanelHTML(q, key, r);
    return calcPanelHTML(q, key, r);
  }

  function metaHTML(q) {
    var key = qKey(q);
    var r = st.results[key];
    var status = r ? (r.ok ? '<span class="nqb-status ok">✓ 已答对</span>' : '<span class="nqb-status bad">✗ 已答错</span>') : '<span class="nqb-status">未作答</span>';
    var parts = [];
parts.push('<span class="nqb-badge nqb-type-' + typeTone(q) + '">' + esc(typeLabel(q)) + '</span>' + (q && q.categoryTag ? '<span style="font-size:11px;padding:2px 6px;border-radius:4px;margin-left:4px;' + (q.categoryTag==='高考真题' ? 'background:#e8f5f1;color:#167969' : 'background:#fff4e0;color:#b45309') + '">' + esc(q.categoryTag) + '</span>' : '') + '');
    var src = buildSourceLabel(q);
    if (src) parts.push('<span class="nqb-badge nqb-src">' + esc(src) + '</span>');
    parts.push('<span class="nqb-badge">' + esc(subjectLabel(q.subject)) + '</span>');
    var b = deriveBook(q);
    if (b) parts.push('<span class="nqb-badge">' + esc(bookLabel(b)) + '</span>');
    var tag = q.qtype || q.point || q.topic || '';
    if (tag) parts.push('<span class="nqb-badge">' + esc(String(tag)) + '</span>');
    parts.push(status);
    return '<div class="nqb-meta">' + parts.join('') + '</div>';
  }

  function feedbackHTML(q, key, r) {
    var html = '<div class="nqb-fb">';
    if (r) {
      var isCalc = String(q && q.type != null ? q.type : '') === 'calc';
      if (isCalc) {
        html += '<div class="nqb-fb-title ' + (r.ok ? 'ok' : 'bad') + '">' + (r.ok ? '✓ 自评：已掌握' : '✗ 自评：需重练') + '</div>';
      } else {
        html += '<div class="nqb-fb-title ' + (r.ok ? 'ok' : 'bad') + '">' + (r.ok ? '✓ 回答正确！' : '✗ 回答错误' + (r.my ? '（你的答案：' + esc(r.my) + '）' : '')) + '</div>';
      }
      html += '<div class="nqb-sync">' + (r.recorded ? (r.ok ? '已记录到学习档案' : '已自动收录到错题本') : '扩展题库题目仅在本页判分') + '</div>';
    }
    html += '<div class="nqb-ans"><b>参考答案：</b>' + richText(formatAnswer(q)) + '</div>';
    if (q && q.analysis) html += '<div class="nqb-analysis"><b>解析：</b><div>' + richText(q.analysis) + '</div></div>';
    html += '</div>';
    return html;
  }

  function cardHTML(q) {
    var key = registerQ(q);
    var r = st.results[key];
    var expanded = !!st.expanded[key];
    var reveal = hasOwn(st.reveal, key) ? !!st.reveal[key] : !!r;
    var html = '<article class="nqb-card" data-nqb-card="' + esc(key) + '">';
    html += metaHTML(q);
    html += '<div class="nqb-stem">' + richText(q.question) + '</div>';
    html += '<div class="nqb-actions">';
    html += '<button type="button" class="nqb-btn' + (expanded ? ' primary' : '') + '" data-nqb="toggle-expand" data-nqb-qid="' + esc(key) + '">' + (expanded ? '收起作答' : '展开作答') + '</button>';
    html += '<button type="button" class="nqb-btn" data-nqb="toggle-answer" data-nqb-qid="' + esc(key) + '">' + (reveal ? '收起答案与解析' : '查看答案与解析') + '</button>';
    html += '</div>';
    if (expanded) html += '<div class="nqb-panel">' + answerPanelHTML(q, key, r) + '</div>';
    if (reveal) html += feedbackHTML(q, key, r);
    html += '</article>';
    return html;
  }

  function listAreaHTML(pool) {
    pool = pool || getPool();
    var list = getFiltered(pool);
    var total = list.length;
    var maxPage = Math.max(1, Math.ceil(total / PER_PAGE));
    if (st.page > maxPage) st.page = maxPage;
    if (st.page < 1) st.page = 1;
    var start = (st.page - 1) * PER_PAGE;
    var pageQs = list.slice(start, start + PER_PAGE);
    var head = '<div class="nqb-listhead"><div>共 <b>' + total + '</b> 道题' +
      (total !== pool.length ? '（题库共 ' + pool.length + ' 道）' : '') +
      ' · 第 ' + st.page + ' / ' + maxPage + ' 页</div>' +
      '<div class="nqb-listtip">每页 ' + PER_PAGE + ' 题 · 点击「展开作答」在线判分</div></div>';
    var cards = '';
    if (pageQs.length) {
      for (var i = 0; i < pageQs.length; i++) cards += cardHTML(pageQs[i]);
    } else {
      cards = '<div class="nqb-empty">当前筛选或搜索条件下暂无题目，请调整筛选条件或清空搜索关键词。</div>';
    }
    var pager = '<div class="nqb-pager">' +
      '<button type="button" class="nqb-btn" data-nqb="page" data-nqb-dir="-1"' + (st.page <= 1 ? ' disabled' : '') + '>上一页</button>' +
      '<span class="nqb-pagetext">第 ' + st.page + ' / ' + maxPage + ' 页 · 共 ' + total + ' 道题</span>' +
      '<button type="button" class="nqb-btn" data-nqb="page" data-nqb-dir="1"' + (st.page >= maxPage ? ' disabled' : '') + '>下一页</button>' +
      '</div>';
    return head + '<div class="nqb-cards">' + cards + '</div>' + pager;
  }

  function renderQuizList(container, list) {
    ensureStyle();
    var el = container;
    if (typeof el === 'string') {
      var id = el.charAt(0) === '#' ? el.slice(1) : el;
      el = document.getElementById(id);
    }
    if (!el) return null;
    var arr = Array.isArray(list) ? list : [];
    if (!arr.length) {
      el.innerHTML = '<div class="nqb-empty">暂无可显示的题目。</div>';
      return el;
    }
    var html = '<div class="nqb-cards">';
    for (var i = 0; i < arr.length; i++) {
      if (arr[i]) html += cardHTML(arr[i]);
    }
    html += '</div>';
    el.innerHTML = html;
    return el;
  }

  function redrawListOnly() {
    var el = document.getElementById('nqbList');
    if (el) el.innerHTML = listAreaHTML(getPool());
  }

  function refreshCards(key) {
    if (!key) return;
    var q = findQ(key);
    if (!q) return;
    var nodes = document.querySelectorAll('[data-nqb-card]');
    var matches = [];
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].getAttribute('data-nqb-card') === key) matches.push(nodes[i]);
    }
    for (var j = 0; j < matches.length; j++) {
      if (matches[j].parentNode) matches[j].outerHTML = cardHTML(q);
    }
  }

  function scrollToEl(el) {
    if (!el || !el.scrollIntoView) return;
    try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {
      try { el.scrollIntoView(true); } catch (e2) {}
    }
  }

  function applyResult(q, input, ok, opts) {
    var key = qKey(q);
    var rec = recordGrade(q, input, ok, opts);
    var text = String(input == null ? '' : input).slice(0, 300);
    st.results[key] = { ok: !!ok, my: text, recorded: !!rec.recorded, ts: Date.now() };
    st.reveal[key] = true;
    refreshCards(key);
    updateRandomSummary();
  }

  function judgeAndApply(q, input) {
    var j = judgeAnswer(q, input);
    applyResult(q, j.input, j.ok, j.forced === undefined ? null : { forced: j.forced });
  }

  function formatTime(sec) {
    sec = Math.max(0, Math.floor(sec));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function clearRandomTimer(r) {
    r = r || st.random;
    if (r && r.timer) {
      try { clearInterval(r.timer); } catch (e) {}
      r.timer = null;
    }
  }

  function randomSummaryText() {
    var r = st.random;
    if (!r || !r.qs) return '';
    var answered = 0;
    var right = 0;
    for (var i = 0; i < r.qs.length; i++) {
      var res = st.results[qKey(r.qs[i])];
      if (res) {
        answered++;
        if (res.ok) right++;
      }
    }
    return (r.finished ? '已交卷：' : '进度：') + '已作答 ' + answered + '/' + r.qs.length + ' · 答对 ' + right + ' 题';
  }

  function updateRandomSummary() {
    var el = document.getElementById('nqbRandSummary');
    if (el) el.textContent = randomSummaryText();
  }

  function randomHTML() {
    var r = st.random;
    if (!r || !r.qs || !r.qs.length) return '';
    var left = r.finished ? 0 : Math.max(0, Math.ceil((r.endAt - Date.now()) / 1000));
    var cards = '';
    for (var i = 0; i < r.qs.length; i++) cards += cardHTML(r.qs[i]);
    var html = '<div class="nqb-random" id="nqbRandomBox">' +
      '<div class="nqb-random-head"><div><b>随机抽 ' + r.qs.length + ' 题限时自测</b>' +
      '<span class="nqb-runtime">剩余 <b id="nqbTimer">' + (r.finished ? '时间到' : formatTime(left)) + '</b></span></div>' +
      '<div class="nqb-random-actions"><span id="nqbRandSummary">' + esc(randomSummaryText()) + '</span>' +
      '<button type="button" class="nqb-btn primary" data-nqb="random-submit"' + (r.finished ? ' disabled' : '') + '>' + (r.finished ? '已交卷' : '交卷') + '</button>' +
      '<button type="button" class="nqb-btn" data-nqb="random-close">收起限时自测</button></div></div>' +
      '<div class="nqb-random-tip">建议限时 ' + RANDOM_MINUTES + ' 分钟独立完成；计算题可先写草稿，再对照解析自评。可同步的题目会自动记入错题本。</div>' +
      '<div class="nqb-cards">' + cards + '</div></div>';
    return html;
  }

  function tickRandom() {
    var r = st.random;
    if (!r) {
      clearRandomTimer(r);
      return;
    }
    if (r.finished) {
      clearRandomTimer(r);
      return;
    }
    var left = Math.ceil((r.endAt - Date.now()) / 1000);
    if (left <= 0) {
      finishRandom(false);
      toast('限时时间到，已自动交卷');
      return;
    }
    var el = document.getElementById('nqbTimer');
    if (el) el.textContent = formatTime(left);
  }

  function finishRandom(manual) {
    var r = st.random;
    if (!r) return;
    r.finished = true;
    clearRandomTimer(r);
    var timerEl = document.getElementById('nqbTimer');
    if (timerEl) timerEl.textContent = '时间到';
    updateRandomSummary();
    var box = document.getElementById('nqbRandomBox');
    if (box) {
      var btn = box.querySelector('[data-nqb="random-submit"]');
      if (btn) {
        btn.textContent = '已交卷';
        btn.disabled = true;
      }
    }
    if (manual) toast('已交卷，可对照解析逐题订正');
  }

  function closeRandom() {
    if (st.random) clearRandomTimer(st.random);
    st.random = null;
    var box = document.getElementById('nqbRandom');
    if (box) box.innerHTML = '';
  }

  function startRandomCalc() {
    ensureStyle();
    var pool = getFiltered(getPool());
    if (!pool.length) {
      toast('当前筛选条件下没有题目，调整筛选后再试');
      return;
    }
    var copy = pool.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    var picked = copy.slice(0, Math.min(RANDOM_COUNT, copy.length));
    if (st.random) clearRandomTimer(st.random);
    for (var p = 0; p < picked.length; p++) {
      var k = qKey(picked[p]);
      delete st.results[k];
      delete st.reveal[k];
      delete st.picks[k];
      delete st.drafts[k];
      st.expanded[k] = true;
    }
    st.random = {
      qs: picked,
      endAt: Date.now() + RANDOM_MINUTES * 60 * 1000,
      finished: false,
      timer: null
    };
    st.random.timer = setInterval(tickRandom, 1000);
    var box = document.getElementById('nqbRandom');
    if (box) box.innerHTML = randomHTML();
    var listEl = document.getElementById('nqbList');
    if (listEl) listEl.innerHTML = listAreaHTML(getPool());
    scrollToEl(document.getElementById('nqbRandomBox') || box);
  }

  function renderExtBlocks() {
    ensureStyle();
    var pool = getPool();
    return '<div class="nqb-ext" id="nqbSection">' +
      heroHTML(pool) +
      filterBarHTML(pool) +
      '<div id="nqbRandom">' + randomHTML() + '</div>' +
      '<div id="nqbList">' + listAreaHTML(pool) + '</div>' +
      '</div>';
  }

  function submitBlankFromInput(inputEl, knownKey) {
    if (!inputEl) return;
    var card = inputEl.closest ? inputEl.closest('[data-nqb-card]') : null;
    var key = knownKey || (card && card.getAttribute ? card.getAttribute('data-nqb-card') : '') || (inputEl.getAttribute ? inputEl.getAttribute('data-nqb-qid') : '') || '';
    var q = findQ(key);
    if (!q) return;
    var val = String(inputEl.value || '');
    if (!val.replace(/\s+/g, '')) {
      toast('请先填写答案再提交');
      return;
    }
    st.drafts[key] = val;
    judgeAndApply(q, val);
  }

  function onClick(e) {
    if (!e || !e.target || !e.target.closest) return;
    var el = e.target.closest('[data-nqb]');
    if (!el || el.disabled) return;
    var act = el.getAttribute('data-nqb');
    if (!act || act === 'filter' || act === 'search' || act === 'blank-input' || act === 'calc-draft') return;

    if (act === 'scroll-ext') {
      scrollToEl(document.getElementById('nqbFilter') || document.getElementById('nqbList'));
      return;
    }
    if (act === 'reset') {
      st.subject = '';
      st.type = '';
      st.year = '';
      st.paper = '';
      st.book = '';
      st.keyword = '';
      st.page = 1;
      var sec = document.getElementById('nqbSection');
      if (sec) {
        var sels = sec.querySelectorAll('select[data-nqb="filter"]');
        for (var i = 0; i < sels.length; i++) sels[i].value = '';
        var si = sec.querySelector('input[data-nqb="search"]');
        if (si) si.value = '';
      }
      redrawListOnly();
      return;
    }
    if (act === 'random-start') {
      startRandomCalc();
      return;
    }
    if (act === 'random-submit') {
      finishRandom(true);
      return;
    }
    if (act === 'random-close') {
      closeRandom();
      return;
    }
    if (act === 'page') {
      var dir = parseInt(el.getAttribute('data-nqb-dir') || '0', 10) || 0;
      if (!dir) return;
      st.page = Math.max(1, st.page + dir);
      redrawListOnly();
      scrollToEl(document.getElementById('nqbList'));
      return;
    }

    var key = el.getAttribute('data-nqb-qid') || '';
    if (!key) return;
    if (act === 'toggle-expand') {
      st.expanded[key] = !st.expanded[key];
      refreshCards(key);
      return;
    }
    if (act === 'toggle-answer') {
      var curReveal = hasOwn(st.reveal, key) ? !!st.reveal[key] : !!st.results[key];
      st.reveal[key] = !curReveal;
      refreshCards(key);
      return;
    }
    var q = findQ(key);
    if (!q) return;
    if (act === 'pick-single') {
      var pick = el.getAttribute('data-nqb-pick') || '';
      if (!pick) return;
      st.picks[key] = pick;
      judgeAndApply(q, pick);
      return;
    }
    if (act === 'toggle-multi') {
      var pickM = el.getAttribute('data-nqb-pick') || '';
      if (!pickM) return;
      var cur = getMultiPicks(key);
      var idx = cur.indexOf(pickM);
      if (idx >= 0) cur.splice(idx, 1); else cur.push(pickM);
      cur.sort();
      st.picks[key] = cur.join('');
      refreshCards(key);
      return;
    }
    if (act === 'submit-multi') {
      var picks = getMultiPicks(key);
      if (!picks.length) {
        toast('请先选择选项再提交');
        return;
      }
      var myM = picks.slice().sort().join('');
      st.picks[key] = myM;
      judgeAndApply(q, myM);
      return;
    }
    if (act === 'submit-blank') {
      var card = el.closest ? el.closest('[data-nqb-card]') : null;
      var inputEl = card ? card.querySelector('[data-nqb="blank-input"]') : null;
      if (inputEl) {
        submitBlankFromInput(inputEl, key);
      } else {
        var val = String(st.drafts[key] || '');
        if (!val.replace(/\s+/g, '')) {
          toast('请先填写答案再提交');
          return;
        }
        judgeAndApply(q, val);
      }
      return;
    }
    if (act === 'self-eval') {
      var ok = el.getAttribute('data-nqb-val') === '1';
      var cardC = el.closest ? el.closest('[data-nqb-card]') : null;
      var ta = cardC ? cardC.querySelector('[data-nqb="calc-draft"]') : null;
      var draft = ta ? String(ta.value || '') : String(st.drafts[key] || '');
      st.drafts[key] = draft;
      applyResult(q, draft, ok, { forced: ok });
      return;
    }
  }

  function onChange(e) {
    var t = e && e.target;
    if (!t || !t.getAttribute) return;
    if (t.getAttribute('data-nqb') !== 'filter') return;
    var key = t.getAttribute('data-nqb-key') || '';
    if (key !== 'subject' && key !== 'type' && key !== 'year' && key !== 'paper' && key !== 'book') return;
    st[key] = String(t.value || '');
    st.page = 1;
    redrawListOnly();
  }

  function onInput(e) {
    var t = e && e.target;
    if (!t || !t.getAttribute) return;
    var act = t.getAttribute('data-nqb');
    if (!act) return;
    if (act === 'search') {
      st.keyword = String(t.value || '');
      st.page = 1;
      redrawListOnly();
      return;
    }
    if (act === 'blank-input' || act === 'calc-draft') {
      var key = t.getAttribute('data-nqb-qid') || '';
      if (key) st.drafts[key] = String(t.value || '');
    }
  }

  function onKeydown(e) {
    if (!e || e.key !== 'Enter' || e.isComposing) return;
    var t = e.target;
    if (!t || !t.getAttribute) return;
    if (t.getAttribute('data-nqb') !== 'blank-input') return;
    var card = t.closest ? t.closest('[data-nqb-card]') : null;
    var btn = card ? card.querySelector('[data-nqb="submit-blank"]') : null;
    if (btn) {
      if (e.preventDefault) e.preventDefault();
      btn.click();
    }
  }

  function bindEvents() {
    if (eventsBound) return;
    eventsBound = true;
    document.addEventListener('click', onClick);
    document.addEventListener('change', onChange);
    document.addEventListener('input', onInput);
    document.addEventListener('keydown', onKeydown);
  }

  function initModule(A) {
    if (!A || !A.pages) return;
    APP = A;
    try { window.__zxPublicQBankApp = A; } catch (e) {}
    ensureStyle();
    var orig = A.pages.types;
    if (!(typeof orig === 'function' && orig.__nqbWrapped)) {
      var wrapper = function () {
        var base = '';
        if (typeof orig === 'function') {
          try { base = orig.apply(this, arguments) || ''; } catch (e) { base = ''; }
        }
        try { return base + renderExtBlocks(); } catch (e) { return base; }
      };
      wrapper.__nqbWrapped = true;
      A.pages.types = wrapper;
    }
    bindEvents();
    window.ZXPublicQBank = {
      renderExtBlocks: renderExtBlocks,
      renderQuizList: renderQuizList,
      startRandomCalc: startRandomCalc
    };
  }

  window.ZXPublicQBank = {
    renderExtBlocks: renderExtBlocks,
    renderQuizList: renderQuizList,
    startRandomCalc: startRandomCalc
  };
  window.ZXModules = window.ZXModules || [];
  window.ZXModules.push(initModule);
  bindEvents();
})();