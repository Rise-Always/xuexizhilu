/* 学习之路 · 全国公开版 —— 个性化自动每日计划生成与调整引擎 */
(function () {
  'use strict';

  var NAMES = {
    chinese: '语文',
    math: '数学',
    english: '英语',
    physics: '物理',
    chemistry: '化学',
    biology: '生物',
    history: '历史',
    geography: '地理',
    politics: '政治'
  };
  var BUILTIN_IDS = ['math', 'physics', 'chemistry', 'geography'];
  var LANG_IDS = ['chinese', 'english'];
  var STAGE_LABELS = { sync: '同步学新课', preview: '课前预习', review: '查漏补缺', sprint: '高考冲刺' };
  var KIND_LABELS = {
    lesson: '同步新课',
    prep: '课前预习',
    review: '复习巩固',
    practice: '刷题练习',
    lang: '语言微任务',
    custom: '自定义',
    paper: '纸质自学'
  };
  var WEEK_NAMES = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  var SUBJECT_TONES = {
    chinese: { c: '#9a5b13', b: '#fff4df' },
    math: { c: 'rgb(22,121,105)', b: '#e6f4f0' },
    english: { c: '#2456a6', b: '#eaf1ff' },
    physics: { c: '#6a3fb5', b: '#f2ecfd' },
    chemistry: { c: '#a63b64', b: '#fdeef4' },
    biology: { c: '#1e7a4d', b: '#e9f8ef' },
    history: { c: '#8a5a2b', b: '#f8efe4' },
    geography: { c: 'rgb(22,113,138)', b: '#e6f6fa' },
    politics: { c: '#a23b32', b: '#fdecea' },
    wrong: { c: '#a15c0a', b: '#fff3dc' }
  };
  var EXTRA_TONES = [
    { c: '#3b5b8c', b: '#edf3fb' },
    { c: '#7a4d8c', b: '#f5eef9' },
    { c: '#2f6b55', b: '#eaf6f1' },
    { c: '#8a5a2b', b: '#f8efe4' }
  ];

  var CN_MICRO = [
    {
      title: '语文：古诗文默写 + 文言实词巩固',
      detail: '先合书默写 1 篇课内古诗文重点句，再对照课本用红笔订正错字；整理 10 个文言实词（一词多义/词类活用），每个写 1 个例句；最后用“观点+文本依据+分析”的模板口述 1 道阅读主观题。'
    },
    {
      title: '语文：古诗文默写 + 阅读主观题模板',
      detail: '默写课内古诗文名句并自改，整理易错字 5 个；做 1 道现代文阅读主观题，按“审题—定位—概括—分点作答”模板写答案，再对照参考答案补要点。'
    },
    {
      title: '语文：古诗文默写 + 文言实词/阅读主观题模板',
      detail: '合书默写本周要求背诵的古诗文重点句并订正；遮住释义自测 10 个文言实词，标记易混词；精读 1 段文言文并口头翻译，再用主观题模板完成 1 道阅读题。'
    }
  ];
  var CN_EXTRA = [
    {
      title: '语文：现代文阅读限时训练',
      detail: '限时完成 1 篇现代文阅读，先圈题干关键词，再回原文定位并分点作答；对答案后用红笔补全遗漏要点，总结 1 条答题模板。'
    },
    {
      title: '语文：文言文阅读精练',
      detail: '精读 1 段课外文言文，先结合注释口头翻译，再完成 3 道理解题；把不懂的实词和句式整理到笔记本。'
    },
    {
      title: '语文：作文素材积累与片段仿写',
      detail: '整理 2 条可迁移的作文素材（人物/事件+适用主题），仿写 1 个议论段：观点句+事例+分析句，限时完成。'
    }
  ];
  var EN_MICRO = [
    {
      title: '英语：高频词 30 个双向遮挡自测 + 阅读定位训练',
      detail: '准备 30 个高频词：先遮中文说英文、再遮英文说中文各测 1 遍，标记 5 个以内易忘词；做 1 篇阅读理解定位训练，先圈题干关键词，再回原文找同义替换并标出每题的定位句。'
    },
    {
      title: '英语：高频词 30 个双向遮挡自测 + 长难句拆分',
      detail: '高频词 30 个双向遮挡自测，遮中文说英文、遮英文说中文各 1 遍并标记易忘词；从阅读中挑 2 个长难句，划出主干（主谓宾）和修饰成分，再口头翻译。'
    },
    {
      title: '英语：高频词 30 个双向遮挡自测 + 阅读定位训练',
      detail: '用遮挡法自测 30 个高频词（中英双向），把仍记不牢的词写进错词本；完成 1 篇阅读定位训练：先读题干圈关键词，再回原文定位同义替换并标出依据句。'
    }
  ];
  var EN_EXTRA = [
    {
      title: '英语：阅读理解限时训练',
      detail: '限时完成 2 篇阅读理解，每篇先读题干再带着问题定位原文；对答案后整理同义替换和干扰项类型。'
    },
    {
      title: '英语：完形填空与错题整理',
      detail: '限时完成 1 篇完形填空，先通读抓主旨再逐空判断；对答案后把错题按词义辨析、固定搭配、上下文逻辑分类整理。'
    },
    {
      title: '英语：语法填空与长难句拆解',
      detail: '完成 1 篇语法填空并订正，挑 2 个长难句划主干、标从句；把易错语法点写成 3 条提醒。'
    }
  ];

  var uiState = { addOpenDate: '' };
  var currentA = null;
  var eventsBound = false;
  var styleInjected = false;

  function hasOwn(o, k) {
    return Object.prototype.hasOwnProperty.call(o, k);
  }

  function isObj(x) {
    return x !== null && typeof x === 'object' && !Array.isArray(x);
  }

  function toInt(x, fallback) {
    var n = Number(x);
    return Number.isFinite(n) ? Math.round(n) : fallback;
  }

  function clampNum(x, min, max, fallback) {
    var n = Number(x);
    if (!Number.isFinite(n)) n = fallback;
    n = Math.round(n);
    return Math.max(min, Math.min(max, n));
  }

  function escHtml(A, value) {
    if (A && typeof A.esc === 'function') return A.esc(value == null ? '' : String(value));
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function toast(A, msg) {
    if (A && typeof A.toast === 'function') {
      try { A.toast(msg); } catch (e) { /* ignore */ }
    }
  }

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function isValidDateStr(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    var d = new Date(s + 'T12:00:00');
    if (Number.isNaN(d.getTime())) return false;
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) === s;
  }

  function addDate(A, dateStr, n) {
    try {
      if (A && A.E && typeof A.E.add === 'function') {
        var res = A.E.add(n, dateStr);
        if (isValidDateStr(res)) return res;
      }
    } catch (e) { /* fallback below */ }
    var d = new Date(dateStr + 'T12:00:00');
    d.setDate(d.getDate() + n);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function daysBetween(A, a, b) {
    try {
      if (A && A.E && typeof A.E.days === 'function') return A.E.days(a, b);
    } catch (e) { /* fallback below */ }
    return Math.round((Date.parse(a + 'T12:00:00') - Date.parse(b + 'T12:00:00')) / 86400000);
  }

  function todayOf(A) {
    try {
      if (A && A.E && typeof A.E.today === 'function') return A.E.today();
    } catch (e) { /* ignore */ }
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function weekdayOf(dateStr) {
    return new Date(dateStr + 'T12:00:00').getDay();
  }

  function weekdayLabel(dateStr) {
    return WEEK_NAMES[weekdayOf(dateStr)] || '';
  }

  function shortDate(dateStr) {
    if (!isValidDateStr(dateStr)) return '';
    return Number(dateStr.slice(5, 7)) + '月' + Number(dateStr.slice(8, 10)) + '日';
  }

  function resolveSubject(raw, profile) {
    var key = raw == null ? '' : String(raw).trim();
    if (NAMES[key]) return { id: key, name: NAMES[key], custom: false };
    var byName = Object.keys(NAMES).find(function (k) { return NAMES[k] === key; });
    if (byName) return { id: byName, name: NAMES[byName], custom: false };
    if (!key) {
      var first = profile && Array.isArray(profile.allSubjects) && profile.allSubjects.length ? profile.allSubjects[0] : 'math';
      return resolveSubject(first, profile);
    }
    return { id: key, name: key, custom: true };
  }

  function canonicalTaskSubject(raw) {
    var key = raw == null ? '' : String(raw).trim();
    if (NAMES[key]) return key;
    var byName = Object.keys(NAMES).find(function (k) { return NAMES[k] === key; });
    return byName || key;
  }

  function subjectTone(subject) {
    var key = canonicalTaskSubject(subject);
    if (SUBJECT_TONES[key]) return SUBJECT_TONES[key];
    var h = 0;
    for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) | 0;
    return EXTRA_TONES[Math.abs(h) % EXTRA_TONES.length];
  }

  function tokenOf(str) {
    var s = String(str == null ? '' : str);
    var h = 0;
    for (var i = 0; i < s.length; i++) {
      h = ((h << 5) - h) + s.charCodeAt(i);
      h |= 0;
    }
    var safe = s.replace(/[^a-zA-Z0-9]/g, '').slice(0, 8);
    return (safe || 's') + '_' + (Math.abs(h) >>> 0).toString(36);
  }

  function normalizeSchedule(p) {
    var sched = isObj(p.schedule) ? p.schedule : {};
    var schoolDays = Array.isArray(sched.schoolDays)
      ? sched.schoolDays.map(function (n) { return Number(n); }).filter(function (n) { return Number.isInteger(n) && n >= 0 && n <= 6; })
      : [1, 2, 3, 4, 5];
    var uniq = [];
    schoolDays.forEach(function (n) { if (uniq.indexOf(n) < 0) uniq.push(n); });
    return {
      schoolDays: uniq,
      hasPhoneAtSchool: !!sched.hasPhoneAtSchool,
      weekdayMinutes: clampNum(sched.weekdayMinutes, 30, 240, 60),
      weekendMinutes: clampNum(sched.weekendMinutes, 30, 360, 120),
      schoolPaperMinutes: clampNum(sched.schoolPaperMinutes, 20, 120, 40),
      focusCount: clampNum(sched.focusCount, 1, 5, 3)
    };
  }

  function normalizeProfile(A, rawProfile) {
    var p = isObj(rawProfile) ? rawProfile : {};
    if (!isObj(p.schedule)) p.schedule = {};
    if (!Array.isArray(p.weakSubjects)) p.weakSubjects = [];
    if (!Array.isArray(p.customSubjects)) p.customSubjects = [];
    if (!isObj(p.progress)) p.progress = {};
    if (!isObj(p.scores)) p.scores = {};
    var rawList = Array.isArray(p.allSubjects) && p.allSubjects.length ? p.allSubjects.slice() : [];
    if (!rawList.length) {
      rawList = ['chinese', 'math', 'english'];
      if (p.firstSubject) rawList.push(p.firstSubject);
      if (Array.isArray(p.electives)) rawList = rawList.concat(p.electives);
      rawList = rawList.concat(p.customSubjects);
    }
    var seen = {};
    var list = [];
    rawList.forEach(function (item) {
      if (item == null || item === '') return;
      var sub = resolveSubject(item, p);
      if (!sub.id || seen[sub.id]) return;
      seen[sub.id] = true;
      list.push(sub.id);
    });
    if (!list.length) list = ['chinese', 'math', 'english'];
    p.allSubjects = list;
    if (typeof p.grade !== 'string' || !p.grade) p.grade = '高一';
    if (typeof p.stageMode !== 'string' || !STAGE_LABELS[p.stageMode]) p.stageMode = 'sync';
    if (typeof p.goal !== 'string' || !p.goal) p.goal = '稳步提分';
    if (typeof p.goalNote !== 'string') p.goalNote = '';
    if (typeof p.textbook !== 'string' || !p.textbook) p.textbook = '人教版';
    if (typeof p.nickname !== 'string') p.nickname = '';
    var sched = normalizeSchedule(p);
    p.schedule = {
      schoolDays: sched.schoolDays,
      hasPhoneAtSchool: sched.hasPhoneAtSchool,
      weekdayMinutes: sched.weekdayMinutes,
      weekendMinutes: sched.weekendMinutes,
      schoolPaperMinutes: sched.schoolPaperMinutes,
      focusCount: sched.focusCount
    };
    if (!isValidDateStr(p.examDate)) {
      var base = todayOf(A);
      p.examDate = addDate(A, base, 45);
    }
    return p;
  }

  function getWeakSet(profile) {
    var set = {};
    (Array.isArray(profile.weakSubjects) ? profile.weakSubjects : []).forEach(function (raw) {
      var r = resolveSubject(raw, profile);
      set[r.id] = true;
      set[r.name] = true;
    });
    return set;
  }

  function getProgress(profile, id, name) {
    var prog = isObj(profile.progress) ? profile.progress : {};
    var src = prog[id];
    if (!isObj(src) && name && isObj(prog[name])) src = prog[name];
    src = isObj(src) ? src : {};
    return {
      chapterId: typeof src.chapterId === 'string' ? src.chapterId : '',
      lessonIndex: Number.isFinite(Number(src.lessonIndex)) ? Math.max(0, Math.floor(Number(src.lessonIndex))) : 0,
      note: typeof src.note === 'string' ? src.note.trim() : ''
    };
  }

  function chapterLessonCount(ch) {
    return ch && Array.isArray(ch.lessons) && ch.lessons.length ? ch.lessons.length : 1;
  }

  function flattenUnits(subjObj) {
    var arr = [];
    (subjObj && Array.isArray(subjObj.chapters) ? subjObj.chapters : []).forEach(function (ch, ci) {
      var lessons = ch && Array.isArray(ch.lessons) && ch.lessons.length ? ch.lessons : [{ name: ch && ch.title ? ch.title : '本章内容' }];
      lessons.forEach(function (l, li) {
        arr.push({ ch: ch, chIdx: ci, lesson: l || { name: '' }, li: li });
      });
    });
    return arr;
  }

  function buildProfileCtx(A, p) {
    var E = A && A.E ? A.E : {};
    var engineSubjects = Array.isArray(E.subjects) ? E.subjects : [];
    var weakSet = getWeakSet(p);
    var isSprintGrade = p.grade === '高三' || p.stageMode === 'sprint';
    var list = [];
    var byId = {};
    (p.allSubjects || []).forEach(function (id, index) {
      var resolved = resolveSubject(id, p);
      var sid = resolved.id;
      var subjObj = null;
      for (var i = 0; i < engineSubjects.length; i++) {
        if (engineSubjects[i] && engineSubjects[i].id === sid) { subjObj = engineSubjects[i]; break; }
      }
      var progress = getProgress(p, sid, resolved.name);
      var hasReal = false;
      if (subjObj && progress.chapterId && Array.isArray(subjObj.chapters)) {
        hasReal = subjObj.chapters.some(function (ch) { return ch && ch.id === progress.chapterId; });
      }
      var weak = !!weakSet[sid] || !!weakSet[resolved.name];
      var prio = 10;
      if (weak) prio += 100;
      if (subjObj) {
        prio += 25;
        if (hasReal) prio += 40;
      }
      if (LANG_IDS.indexOf(sid) >= 0) prio += 18;
      if (isSprintGrade && weak) prio += 20;
      var desc = {
        id: sid,
        name: resolved.name || NAMES[sid] || sid,
        rawName: resolved.name || sid,
        index: index,
        builtin: !!subjObj,
        subjObj: subjObj,
        units: subjObj ? flattenUnits(subjObj) : [],
        progress: progress,
        hasReal: hasReal,
        weak: weak,
        prio: prio,
        lang: LANG_IDS.indexOf(sid) >= 0
      };
      list.push(desc);
      byId[sid] = desc;
    });
    return { subjects: list, byId: byId, weakSet: weakSet };
  }

  function dayMode(p, dateStr) {
    var sched = normalizeSchedule(p);
    var wd = weekdayOf(dateStr);
    var isSchool = sched.schoolDays.indexOf(wd) >= 0;
    if (isSchool && !sched.hasPhoneAtSchool) {
      return {
        kind: 'paper',
        minutes: sched.schoolPaperMinutes,
        weekday: wd,
        isSchool: true,
        hasPhone: false
      };
    }
    var weekend = !isSchool;
    return {
      kind: 'digital',
      minutes: isSchool ? sched.weekdayMinutes : sched.weekendMinutes,
      weekday: wd,
      isSchool: isSchool,
      hasPhone: isSchool ? true : sched.hasPhoneAtSchool,
      weekend: weekend
    };
  }

  function safeDayMode(A, dateStr) {
    var p = normalizeProfile(A, (A && A.s && A.s.pubProfile) || {});
    return dayMode(p, dateStr);
  }

  function getDueCount(A) {
    try {
      if (A && A.E && typeof A.E.due === 'function' && A.s) {
        var arr = A.E.due(A.s);
        return Array.isArray(arr) ? arr.length : 0;
      }
    } catch (e) { /* ignore */ }
    return 0;
  }

  function sumMinutes(tasks) {
    var total = 0;
    (Array.isArray(tasks) ? tasks : []).forEach(function (t) {
      if (!t) return;
      var m = Number(t.minutes);
      if (Number.isFinite(m) && m > 0) total += Math.round(m);
    });
    return total;
  }

  function ensurePlan(A) {
    if (!A || !A.s) return null;
    if (!isObj(A.s.pubPlan)) A.s.pubPlan = { updatedAt: new Date().toISOString(), days: {} };
    if (!isObj(A.s.pubPlan.days)) A.s.pubPlan.days = {};
    return A.s.pubPlan;
  }

  function ensureMeta(A) {
    if (!A || !A.s) return {};
    if (!isObj(A.s.pubPlanMeta)) A.s.pubPlanMeta = {};
    return A.s.pubPlanMeta;
  }

  function getDayPlan(A, dateStr) {
    if (!A || !A.s || !isObj(A.s.pubPlan) || !isObj(A.s.pubPlan.days)) return null;
    if (typeof dateStr !== 'string') return null;
    var day = A.s.pubPlan.days[dateStr];
    return day && typeof day === 'object' ? day : null;
  }

  function recalcDay(day) {
    if (!day || typeof day !== 'object') return;
    if (!Array.isArray(day.tasks)) day.tasks = [];
    day.minutes = sumMinutes(day.tasks);
  }

  function saveRender(A) {
    if (!A) return;
    try {
      if (A.s && isObj(A.s.pubPlan)) A.s.pubPlan.updatedAt = new Date().toISOString();
      if (typeof A.persist === 'function') A.persist();
    } catch (e) { /* ignore */ }
    try {
      if (typeof A.render === 'function') A.render();
    } catch (e) { /* ignore */ }
  }

  function persistOnly(A) {
    if (!A) return;
    try {
      if (A.s && isObj(A.s.pubPlan)) A.s.pubPlan.updatedAt = new Date().toISOString();
      if (typeof A.persist === 'function') A.persist();
    } catch (e) { /* ignore */ }
  }

  /* ---------- 进度游标与排程内容 ---------- */

  function startUnitIndex(desc) {
    var subjObj = desc.subjObj;
    if (!subjObj || !Array.isArray(subjObj.chapters) || !subjObj.chapters.length) return 0;
    var prog = desc.progress || {};
    var ci = -1;
    for (var i = 0; i < subjObj.chapters.length; i++) {
      if (subjObj.chapters[i] && subjObj.chapters[i].id === prog.chapterId) { ci = i; break; }
    }
    if (ci < 0) ci = 0;
    var prefix = 0;
    for (var j = 0; j < ci; j++) prefix += chapterLessonCount(subjObj.chapters[j]);
    var ch = subjObj.chapters[ci];
    var count = chapterLessonCount(ch);
    var li = Number.isFinite(Number(prog.lessonIndex)) ? Math.floor(Number(prog.lessonIndex)) : 0;
    li = Math.max(0, Math.min(count - 1, li));
    var units = desc.units && desc.units.length ? desc.units : flattenUnits(subjObj);
    var idx = prefix + li;
    if (idx < 0) idx = 0;
    if (idx >= units.length) idx = Math.max(0, units.length - 1);
    return idx;
  }

  function unitForSubject(desc, sessionCount) {
    var subjObj = desc.subjObj;
    if (!subjObj) return null;
    var units = desc.units && desc.units.length ? desc.units : (desc.units = flattenUnits(subjObj));
    if (!units.length) return null;
    var start = startUnitIndex(desc);
    var total = units.length;
    var raw = start + Math.max(0, sessionCount || 0);
    var wrapped = ((raw % total) + total) % total;
    var cycles = Math.floor(raw / total);
    return { unit: units[wrapped], cycles: cycles, total: total, start: start, raw: raw };
  }

  function chapterRefOf(u) {
    var ch = u.ch || {};
    var book = ch.book ? (ch.book + ' ') : '';
    var chNo = (u.chIdx || 0) + 1;
    return book + '第' + chNo + '章《' + (ch.title || '未命名章节') + '》';
  }

  function lessonNameOf(u) {
    return u.lesson && u.lesson.name ? u.lesson.name : (u.ch && u.ch.title ? u.ch.title : '本节内容');
  }

  function lessonRefOf(u) {
    return '第' + ((u.li || 0) + 1) + '课时《' + lessonNameOf(u) + '》';
  }

  function textbookOf(ch, p) {
    return (ch && ch.textbook) || (p && p.textbook) || '人教版';
  }

  function makeTaskId(dateStr, modeKind, subjectId, ordinal, kindTag) {
    return 'pp_' + dateStr + '_' + modeKind + '_' + tokenOf(subjectId) + '_' + ordinal + '_' + kindTag;
  }

  function paperDetailBuiltin(subjName, ch, u, p, variant) {
    var textbook = textbookOf(ch, p);
    var ref = '《' + subjName + '》' + textbook + ' ' + chapterRefOf(u) + lessonRefOf(u);
    var writePart;
    var testPart;
    if (variant === 1) {
      writePart = '上方合书默写本节核心公式/概念 3 条并红笔自改，中间独立完成课本例题与课后基础题 5 道，右侧写出卡壳步骤';
      testPart = '合书默写公式并用 3 道课后题限时自测，对照课本订正后把仍不会的题带回学校问老师';
    } else if (variant === 2) {
      writePart = '把本节错题/易错点抄成“题干+错因+正确思路”三栏，再独立重做 3 道同类变式题';
      testPart = '遮住答案重做错题，能独立讲清思路才算过关，回校后把订正结果补进错题本';
    } else {
      var stage = normalizeStage(p.stageMode);
      if (p.grade === '高三' || stage === 'sprint') {
        writePart = '限时完成对应章节高考真题 5 道（只抄题干或剪贴），写出关键步骤和每题失分点';
        testPart = '对照答案订正，统计正确率并把错因写回活页纸，回来后把仍错的题录入错题本';
      } else if (stage === 'preview') {
        writePart = '通读教材本节并圈出黑体概念，抄下 2 个疑问，尝试课本例题第 1 题';
        testPart = '合书复述本节知识框架，用 3 个自问自答检验预习效果，上课重点听疑问处';
      } else if (stage === 'review') {
        writePart = '合书画出本节/本章知识框架，抄写易错点 3 条，重做 3 道旧错题';
        testPart = '对照课本补全框架，用 2 道变式题限时自测并订正';
      } else {
        writePart = '上方抄写本节核心概念/公式 3 条，中间独立完成课本例题与基础题 5 道，右侧用红笔标出卡壳步骤';
        testPart = '合书默写公式/概念，用 3 道课后题限时自测并订正，回来后把错题录入错题本';
      }
    }
    return '教材：' + ref + '。准备活页纸：' + writePart + '。回来后自测：' + testPart + '。';
  }

  function normalizeStage(stage) {
    return STAGE_LABELS[stage] ? stage : 'sync';
  }

  function makeLanguageTask(p, dateStr, mode, sub, ordinal, dayIndex) {
    var isCn = sub.id === 'chinese';
    var paper = mode.kind === 'paper';
    var tmpl;
    if (paper) {
      if (ordinal === 0) {
        tmpl = isCn
          ? {
              title: '语文：古诗文默写 + 文言实词（纸上完成）',
              detail: '教材：按学校现行语文教材当前单元与要求背诵篇目。准备活页纸：上半页合书默写古诗文重点句并红笔订正，下半页整理 10 个文言实词义项并各写 1 个例句，再口述 1 道阅读主观题的答题模板。回来后自测：对照课本自改默写，随机抽 5 个实词复述义项。'
            }
          : {
              title: '英语：高频词 30 个默写自测 + 阅读定位（纸上完成）',
              detail: '教材：按学校现行英语教材当前单元单词表。准备活页纸：左栏写 30 个英文词自测中文，右栏写易错词并造句；完成 1 篇阅读，在原文划出每题定位句和同义替换。回来后自测：遮住中文复测 30 词，核对阅读答案并整理错题。'
            };
      } else {
        tmpl = isCn
          ? {
              title: '语文：现代文阅读/作文片段（纸上完成）',
              detail: '教材：按学校现行语文教材当前单元。准备活页纸：限时完成 1 篇现代文阅读并分点作答，再写 1 个 120 字左右的议论段；用红笔标出遗漏要点。回来后自测：对照参考答案补全答题要点，积累 2 条作文素材。'
            }
          : {
              title: '英语：完形/语法填空限时练习（纸上完成）',
              detail: '教材：按学校现行英语教材当前单元语法与词汇。准备活页纸：限时完成 1 篇完形填空或语法填空，圈出上下文线索并写出 2 个长难句的主干。回来后自测：核对答案，整理易错词和固定搭配各 5 条。'
            };
      }
    } else if (ordinal === 0) {
      var micro = isCn ? CN_MICRO : EN_MICRO;
      tmpl = micro[Math.abs(dayIndex + (isCn ? 0 : 1)) % micro.length];
    } else {
      var extra = isCn ? CN_EXTRA : EN_EXTRA;
      tmpl = extra[Math.abs(dayIndex + ordinal - 1) % extra.length];
    }
    var kind = paper ? 'paper' : (ordinal === 0 ? 'lang' : 'practice');
    return {
      id: makeTaskId(dateStr, mode.kind, sub.id, ordinal, paper ? 'langpaper' : (ordinal === 0 ? 'lang' : 'langx')),
      subject: sub.id,
      subjectName: sub.name,
      kind: kind,
      cid: '',
      title: tmpl.title,
      detail: tmpl.detail,
      minutes: 15,
      done: false,
      locked: false,
      custom: false,
      action: ''
    };
  }

  function makeOtherTask(p, dateStr, mode, sub, ordinal) {
    var note = sub.progress && sub.progress.note ? sub.progress.note.trim() : '';
    var paper = mode.kind === 'paper';
    if (paper) {
      var ptitle = note
        ? sub.name + '：' + note + ' · 纸上梳理知识框架+课后题'
        : sub.name + '：按学校当前进度梳理 1 节知识框架+做 8 道题（纸上完成）';
      var pdetail = '教材：按学校现行' + sub.name + '教材/教辅当前进度' + (note ? '（' + note + '）' : '') +
        '。准备活页纸：先合书用三行写出这一节的核心框架、关键概念和 1 个易错点，再翻书补全；完成 8 道同步题并标注不会的步骤。回来后自测：对照课本检查框架，把错题重做一遍并整理进错题本。';
      return {
        id: makeTaskId(dateStr, mode.kind, sub.id, ordinal, 'otherpaper'),
        subject: sub.id,
        subjectName: sub.name,
        kind: 'paper',
        cid: '',
        title: ptitle,
        detail: pdetail,
        minutes: 15,
        done: false,
        locked: false,
        custom: false,
        action: ''
      };
    }
    var title;
    var detail;
    var kind;
    if (ordinal === 0) {
      kind = 'review';
      title = note
        ? sub.name + '：' + note + ' · 合书三行回想+课后10题'
        : sub.name + '：按学校当前进度梳理 1 节知识框架+做 8 道题';
      detail = note
        ? '按你填写的进度「' + note + '」学习：先合书用三行写出这一节的核心概念、知识框架和易错点，再翻书补全；接着完成课本课后 10 题（或学校同步练习 10 题），对答案后把错题按错因标注。'
        : '打开学校当前进度对应的课本/教辅：先合书用三行主动回想梳理 1 节知识框架，再翻书补全；完成 8 道同步题并订正，把不会的题标记出来第二天先回看。';
    } else {
      kind = 'practice';
      title = note
        ? sub.name + '：' + note + ' · 限时刷题与错题订正'
        : sub.name + '：按学校当前进度限时练习 10 题+错题订正';
      detail = '围绕「' + (note || '学校当前进度') + '」先合书回顾知识框架，再限时完成 8~10 道同步题；对答案后用红笔标出错因，把典型错题整理进错题本，并用一句话写下下次如何避免。';
    }
    return {
      id: makeTaskId(dateStr, mode.kind, sub.id, ordinal, kind),
      subject: sub.id,
      subjectName: sub.name,
      kind: kind,
      cid: '',
      title: title,
      detail: detail,
      minutes: 15,
      done: false,
      locked: false,
      custom: false,
      action: ''
    };
  }

  function makeBuiltinTask(p, dateStr, mode, sub, ordinal, dayIndex, ctx) {
    var sessions = ctx && ctx.sessions && ctx.sessions[sub.id] ? ctx.sessions[sub.id] : 0;
    var unitInfo = unitForSubject(sub, sessions);
    var stage0 = normalizeStage(p.stageMode);
    var isSprint = stage0 === 'sprint' || p.grade === '高三';
    var finishedCycle = !!(unitInfo && !isSprint && unitInfo.cycles > 0);
    var stage = isSprint ? 'sprint' : (finishedCycle ? 'review' : stage0);
    var paper = mode.kind === 'paper';
    var subjObj = sub.subjObj;
    var chId = '';
    if (subjObj && sub.progress && sub.progress.chapterId) {
      if (subjObj.chapters && subjObj.chapters.some(function (c) { return c && c.id === sub.progress.chapterId; })) {
        chId = sub.progress.chapterId;
      }
    }
    if (!unitInfo) {
      var fbTitle = sub.name + (chId && sub.progress.chapterId ? ' · 第 ' + sub.progress.chapterId + ' 章' : '') + (paper ? ' · 纸上同步练习' : ' · 同步练习与错题订正');
      return {
        id: makeTaskId(dateStr, mode.kind, sub.id, ordinal, paper ? 'fbf' + 'paper' : 'practice'),
        subject: sub.id,
        subjectName: sub.name,
        kind: paper ? 'paper' : 'practice',
        cid: chId,
        title: fbTitle,
        detail: paper
          ? '教材：按学校现行' + sub.name + '教材当前章节。准备活页纸：合书梳理核心概念与公式，独立完成课本例题和课后题 5 道并标出卡壳处。回来后自测：对照答案订正，再用 2 道同类题检验。'
          : '先合书回顾本节核心概念/公式，再完成对应章节练习 5~8 道并订正错题，把卡壳点标出来第二天先回看。',
        minutes: 15,
        done: false,
        locked: false,
        custom: false,
        action: paper ? '' : 'bank'
      };
    }
    var u = unitInfo.unit;
    var ch = u.ch || {};
    var chRef = chapterRefOf(u);
    var lessonName = lessonNameOf(u);
    var lessonRef = lessonRefOf(u);
    var cid = ch.id || chId;
    var kind;
    var action;
    var title;
    var detail;
    if (paper) {
      var stageWord = stage === 'preview' ? '纸上预习+疑问' : stage === 'review' ? '纸上复习+错题' : stage === 'sprint' ? '纸上真题+错因' : '纸上自学+课后题';
      var extraWord = ['', ' · 课后题巩固', ' · 错题回炉自测', ' · 公式默写与变式'][ordinal <= 3 ? ordinal : 3];
      title = sub.name + ' · ' + chRef + lessonRef + '（' + (ordinal === 0 ? stageWord : '纸上练习' + extraWord) + '）';
      detail = paperDetailBuiltin(sub.name, ch, u, p, ordinal === 0 ? 0 : (ordinal === 1 ? 1 : 2));
      kind = 'paper';
      action = '';
      return {
        id: makeTaskId(dateStr, mode.kind, sub.id, ordinal, 'paper'),
        subject: sub.id,
        subjectName: sub.name,
        kind: kind,
        cid: cid,
        title: title,
        detail: detail,
        minutes: 15,
        done: false,
        locked: false,
        custom: false,
        action: action
      };
    }
    if (stage === 'sync') {
      if (ordinal === 0) {
        kind = 'lesson';
        action = 'lesson';
        title = sub.name + ' · ' + chRef + lessonRef + '｜新课精学+当堂短练';
        detail = '【同步新课】先用 3 分钟合书回想上节课要点，再精读「' + lessonName + '」课本黑体字与例题，跟着课程完成本节讲解；学完立即合书复述核心公式/概念，并独立完成 3~5 道当堂短练后订正。卡壳处标上问号，第二天先回看。';
      } else {
        kind = 'practice';
        action = 'bank';
        var variants = ['基础巩固', '限时小测', '错题订正', '综合应用'];
        var v = variants[(ordinal - 1) % variants.length];
        title = sub.name + ' · ' + chRef + lessonRef + '｜' + v;
        detail = '【当堂练习】针对「' + (ch.title || '本章') + '」' + lessonRef + '，先合书写下关键步骤，再限时完成章节题库 5~8 道题；对答案后用“错因五问”订正，并用一句话总结易错点。';
      }
    } else if (stage === 'preview') {
      if (ordinal === 0) {
        kind = 'prep';
        action = 'lesson';
        title = sub.name + ' · 预习 ' + chRef + lessonRef + '｜课前预习+尝试下节课';
        detail = '【课前预习】通读教材「' + lessonName + '」，圈出黑体概念和看不懂的推导，完成课前预习小测；把 2 个疑问写在笔记本上，再尝试下节课的例题，带着问题去听课。';
      } else if (ordinal === 1) {
        kind = 'lesson';
        action = 'lesson';
        title = sub.name + ' · 跟学 ' + chRef + lessonRef + '｜下节课+当堂短练';
        detail = '【下节课跟学】带着预习时的疑问学习「' + lessonName + '」，暂停跟做例题，学完合书复述本节知识框架并完成 3~5 道短练。';
      } else {
        kind = 'practice';
        action = 'bank';
        title = sub.name + ' · ' + chRef + lessonRef + '｜预习检测与练习';
        detail = '【预习检测】先合书回顾本节概念与例题方法，再完成 5~8 道基础题检验预习效果；错题订正后把仍不懂的点写下来，上课重点听。';
      }
    } else if (stage === 'review') {
      if (ordinal === 0) {
        kind = 'review';
        action = 'lesson';
        title = sub.name + ' · 查漏补缺 ' + chRef + lessonRef + '｜合书回想+错题+练习';
        detail = '【查漏补缺】合书用三行主动回想「' + (ch.title || '本章') + '」' + lessonRef + '：①核心概念/公式 ②典型例题方法 ③易错点；再回看课本补全卡壳处，重做本章错题，最后完成对应章节练习 5 道。';
      } else {
        kind = 'practice';
        action = 'bank';
        var rv = ['章节限时练习与错题订正', '变式训练与易错点回看', '综合应用与限时小测'][(ordinal - 1) % 3];
        title = sub.name + ' · ' + chRef + '｜' + rv;
        detail = '【章节练习】先复习「' + (ch.title || '本章') + '」' + lessonRef + ' 的笔记，再限时完成章节题库 6~10 道题；对答案后把错题按错因分类，能独立讲清思路才算过关。';
      }
    } else {
      if (ordinal === 0) {
        kind = 'practice';
        action = 'bank';
        title = sub.name + ' · 高考冲刺 ' + chRef + lessonRef + '｜真题精练';
        detail = '【高考冲刺】先合书回忆「' + (ch.title || '本章') + '」' + lessonRef + ' 的核心公式与方法，再限时完成对应章节高考真题/变式 5~8 道；错题标出失分点，写一句“下次怎么避免”。';
      } else if (ordinal % 2 === 1) {
        kind = 'practice';
        action = 'types';
        title = sub.name + ' · 高考题型突破 ' + chRef + '｜题型归纳';
        detail = '【题型突破】打开题型库，挑「' + (ch.title || '本章') + '」相关高考真题，按题型归纳通法：先独立做 1 道典型题，再对照解析整理步骤模板，最后做 1 道同类变式检验。';
      } else {
        kind = 'practice';
        action = 'bank';
        title = sub.name + ' · 高考冲刺 ' + chRef + '｜限时套题+错题回炉';
        detail = '【限时套题】限时完成「' + (ch.title || '本章') + '」专题 8 道题，训练答题节奏；对答案后统计正确率，把错题按“概念/计算/审题/方法”分类并回炉重做。';
      }
    }
    return {
      id: makeTaskId(dateStr, mode.kind, sub.id, ordinal, kind + '_' + ordinal),
      subject: sub.id,
      subjectName: sub.name,
      kind: kind,
      cid: cid,
      title: title,
      detail: detail,
      minutes: 15,
      done: false,
      locked: false,
      custom: false,
      action: action
    };
  }

  function makeSubjectTask(A, p, dateStr, mode, sub, ordinal, dayIndex, ctx) {
    var task;
    if (sub.lang) {
      task = makeLanguageTask(p, dateStr, mode, sub, ordinal, dayIndex);
    } else if (sub.builtin) {
      task = makeBuiltinTask(p, dateStr, mode, sub, ordinal, dayIndex, ctx);
    } else {
      task = makeOtherTask(p, dateStr, mode, sub, ordinal);
    }
    if (!isObj(task)) task = {};
    if (!task.id) task.id = makeTaskId(dateStr, mode.kind, sub.id, ordinal, 'task');
    if (task.done !== true) task.done = false;
    if (task.locked !== true) task.locked = false;
    task.custom = false;
    if (typeof task.cid !== 'string') task.cid = '';
    if (typeof task.action !== 'string') task.action = '';
    if (!task.subject) task.subject = sub.id;
    if (!task.subjectName) task.subjectName = sub.name;
    if (typeof task.title !== 'string') task.title = sub.name + '学习任务';
    if (typeof task.detail !== 'string') task.detail = '';
    if (!Number.isFinite(Number(task.minutes))) task.minutes = 15;
    return task;
  }

  function makeWrongTask(A, dateStr, mode) {
    var paper = mode.kind === 'paper';
    return {
      id: 'pw_' + dateStr,
      subject: 'wrong',
      subjectName: '错题回炉',
      kind: paper ? 'paper' : 'review',
      cid: '',
      title: paper ? '错题回炉 · 纸上重做最近 3 道错题（15分钟）' : '错题回炉 · 今日到期错题重做（15分钟）',
      detail: paper
        ? '把错题本/试卷里最近 3 道错题只抄题目到活页纸，独立重做并写出错因与正确思路；回来后用手机在错题本里核对并标记复习结果。'
        : '打开错题本，先只看题目独立重做今日到期的错题，再核对思路与答案；每道错题用一句话写清错因和下次避免方法，仍不熟的标记继续回炉。',
      minutes: 15,
      done: false,
      locked: false,
      custom: false,
      action: 'wrong'
    };
  }

  function pickFocusSubjects(p, pctx, ctx, dayIndex, reserved) {
    var reservedSet = {};
    (reserved || []).forEach(function (t) {
      if (!t || !t.subject || t.subject === 'wrong') return;
      reservedSet[canonicalTaskSubject(t.subject)] = true;
    });
    var scored = pctx.subjects.map(function (sub) {
      var last = ctx && ctx.lastScheduled && typeof ctx.lastScheduled[sub.id] === 'number' ? ctx.lastScheduled[sub.id] : -1;
      var idle = Math.max(0, dayIndex - last);
      var score = sub.prio + idle * 18;
      if (reservedSet[sub.id]) score += 60;
      return { sub: sub, score: score, idx: sub.index };
    });
    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.idx - b.idx;
    });
    return scored.map(function (x) { return x.sub; });
  }

  function findInheritTask(oldTasks, task) {
    if (!Array.isArray(oldTasks) || !oldTasks.length) return null;
    for (var i = 0; i < oldTasks.length; i++) {
      var o = oldTasks[i];
      if (!o || typeof o !== 'object') continue;
      if (o.custom) continue;
      if (o.id === task.id) return o;
      if (o.subject === task.subject && o.title === task.title) return o;
    }
    return null;
  }

  function sumSlot(slots, key) {
    var total = 0;
    slots.forEach(function (s) { total += s[key]; });
    return total;
  }

  function buildDay(A, p, pctx, dateStr, dayIndex, ctx, opts) {
    opts = opts || {};
    var mode = dayMode(p, dateStr);
    var target = mode.minutes;
    var reserved = Array.isArray(opts.reserved) ? opts.reserved.filter(function (t) { return t && typeof t === 'object'; }).map(function (t) { return Object.assign({}, t); }) : [];
    reserved.forEach(function (t) {
      t.minutes = clampNum(t.minutes, 5, 180, 20);
      if (typeof t.done !== 'boolean') t.done = !!t.done;
      if (typeof t.locked !== 'boolean') t.locked = !!t.locked;
      if (typeof t.custom !== 'boolean') t.custom = !!t.custom;
      if (typeof t.cid !== 'string') t.cid = '';
      if (typeof t.action !== 'string') t.action = '';
      if (typeof t.title !== 'string') t.title = '学习任务';
      if (typeof t.detail !== 'string') t.detail = '';
      if (typeof t.subject !== 'string') t.subject = 'custom';
      if (typeof t.subjectName !== 'string') t.subjectName = NAMES[t.subject] || t.subject || '自定义';
      if (typeof t.kind !== 'string') t.kind = 'custom';
      if (typeof t.id !== 'string' || !t.id) t.id = 'pt_' + dateStr + '_' + tokenOf(t.subject + t.title) + '_' + reserved.length;
    });
    var dueCount = typeof opts.dueCount === 'number' ? opts.dueCount : getDueCount(A);
    var hasWrongReserved = reserved.some(function (t) {
      return t && (t.action === 'wrong' || (typeof t.id === 'string' && t.id.indexOf('pw_') === 0));
    });
    var wrongTask = null;
    if (dueCount > 0 && !hasWrongReserved) wrongTask = makeWrongTask(A, dateStr, mode);
    var reservedMinutes = sumMinutes(reserved);
    var fixedMinutes = reservedMinutes + (wrongTask ? wrongTask.minutes : 0);
    var newTasks = [];

    if (fixedMinutes < target - 10) {
      var goalNew = Math.max(15, target - fixedMinutes);
      var highNew = target + 10 - fixedMinutes;
      var focusList = pickFocusSubjects(p, pctx, ctx, dayIndex, reserved);
      if (focusList.length) {
        var focusCap = normalizeSchedule(p).focusCount;
        var previewPairs = mode.kind === 'digital' && normalizeStage(p.stageMode) === 'preview' && p.grade !== '高三' && highNew >= 30;
        var maxSubjects;
        if (previewPairs) {
          maxSubjects = Math.max(1, Math.min(focusList.length, focusCap, Math.floor(goalNew / 30)));
        } else {
          maxSubjects = Math.max(1, Math.min(focusList.length, focusCap, Math.floor(goalNew / 15)));
        }
        var chosen = focusList.slice(0, maxSubjects);
        var slots = [];
        chosen.forEach(function (sub) {
          if (previewPairs && !sub.lang) {
            slots.push({ sub: sub, min: 15, max: 30, cur: 15 });
            slots.push({ sub: sub, min: 15, max: 40, cur: 15 });
          } else {
            var firstMax = LANG_IDS.indexOf(sub.id) >= 0 ? 20 : 40;
            slots.push({ sub: sub, min: 15, max: firstMax, cur: 15 });
          }
        });
        var guard = 0;
        while (sumSlot(slots, 'max') < goalNew && sumSlot(slots, 'min') + 15 <= highNew && guard < 80) {
          var sub2 = chosen[slots.length % chosen.length];
          var extraMax = LANG_IDS.indexOf(sub2.id) >= 0 ? 20 : 40;
          slots.push({ sub: sub2, min: 15, max: extraMax, cur: 15 });
          guard++;
        }
        var minS = sumSlot(slots, 'min');
        var maxS = sumSlot(slots, 'max');
        var S = Math.min(Math.max(goalNew, minS), maxS, highNew);
        var rem = Math.max(0, S - minS);
        var loops = 0;
        while (rem > 0 && loops < 10000) {
          var progressed = false;
          for (var i = 0; i < slots.length && rem > 0; i++) {
            var sl = slots[i];
            if (sl.cur < sl.max) { sl.cur++; rem--; progressed = true; }
          }
          loops++;
          if (!progressed) break;
        }
        var reservedCountBySub = {};
        reserved.forEach(function (t) {
          if (!t || !t.subject || t.subject === 'wrong') return;
          var sid = canonicalTaskSubject(t.subject);
          reservedCountBySub[sid] = (reservedCountBySub[sid] || 0) + 1;
        });
        var slotsBySub = {};
        slots.forEach(function (sl) {
          var key = sl.sub.id;
          if (!slotsBySub[key]) slotsBySub[key] = [];
          slotsBySub[key].push(sl);
        });
        var inheritOld = Array.isArray(opts.inheritOld) ? opts.inheritOld : [];
        chosen.forEach(function (sub) {
          var arr = slotsBySub[sub.id] || [];
          var baseOrd = reservedCountBySub[sub.id] || 0;
          arr.forEach(function (sl, idx) {
            var ordinal = baseOrd + idx;
            var task = makeSubjectTask(A, p, dateStr, mode, sub, ordinal, dayIndex, ctx);
            task.minutes = sl.cur;
            task.done = false;
            task.locked = false;
            task.custom = false;
            var old = findInheritTask(inheritOld, task);
            if (old) {
              task.done = !!old.done;
              task.locked = !!old.locked;
            }
            newTasks.push(task);
          });
        });
      }
    }
    var finalTasks = reserved.concat(newTasks);
    if (wrongTask) finalTasks.push(wrongTask);
    return {
      date: dateStr,
      kind: mode.kind,
      minutes: sumMinutes(finalTasks),
      tasks: finalTasks
    };
  }

  function advanceCtx(ctx, day, pctx, dayIndex) {
    if (!ctx || !day || !pctx || !pctx.byId) return;
    var seen = {};
    (day.tasks || []).forEach(function (t) {
      if (!t || !t.subject || t.subject === 'wrong') return;
      var sid = canonicalTaskSubject(t.subject);
      var sub = pctx.byId[sid];
      if (!sub || seen[sid]) return;
      seen[sid] = true;
      if (!isObj(ctx.lastScheduled)) ctx.lastScheduled = {};
      ctx.lastScheduled[sid] = dayIndex;
      if (sub.builtin) {
        if (!isObj(ctx.sessions)) ctx.sessions = {};
        ctx.sessions[sid] = (ctx.sessions[sid] || 0) + 1;
      }
    });
  }

  function deriveBefore(A, p, beforeDate) {
    var sessions = {};
    var lastScheduled = {};
    var lastDate = {};
    var days = A && A.s && isObj(A.s.pubPlan) && isObj(A.s.pubPlan.days) ? A.s.pubPlan.days : null;
    if (days) {
      Object.keys(days).forEach(function (date) {
        if (!isValidDateStr(date) || date >= beforeDate) return;
        var day = days[date];
        if (!day || !Array.isArray(day.tasks)) return;
        var seen = {};
        day.tasks.forEach(function (t) {
          if (!t || !t.subject || t.subject === 'wrong') return;
          var sid = canonicalTaskSubject(t.subject);
          if (!p.allSubjects || p.allSubjects.indexOf(sid) < 0) return;
          if (seen[sid]) return;
          seen[sid] = true;
          if (!lastDate[sid] || date > lastDate[sid]) lastDate[sid] = date;
        });
        Object.keys(seen).forEach(function (sid) {
          if (BUILTIN_IDS.indexOf(sid) >= 0) sessions[sid] = (sessions[sid] || 0) + 1;
        });
      });
    }
    Object.keys(lastDate).forEach(function (sid) {
      var diff = -1;
      try { diff = daysBetween(A, lastDate[sid], beforeDate); } catch (e) { diff = -1; }
      if (!Number.isFinite(diff) || diff > -1) diff = -1;
      lastScheduled[sid] = diff;
    });
    return { sessions: sessions, lastScheduled: lastScheduled };
  }

  function generate(A, profile, opts) {
    opts = opts || {};
    if (!A || !A.s) return null;
    var p = normalizeProfile(A, profile || A.s.pubProfile || {});
    A.s.pubProfile = p;
    var oldPlan = isObj(A.s.pubPlan) ? A.s.pubPlan : null;
    var oldDays = oldPlan && isObj(oldPlan.days) ? oldPlan.days : {};
    var today = todayOf(A);
    var pctx = buildProfileCtx(A, p);
    var initial = { sessions: {}, lastScheduled: {} };
    if (opts.continueFromPrevious) {
      initial = deriveBefore(A, p, today);
    }
    var ctx = {
      sessions: Object.assign({}, initial.sessions || {}),
      lastScheduled: Object.assign({}, initial.lastScheduled || {}),
      dayIndex: 0
    };
    var newDays = {};
    if (opts.keepHistory !== false) {
      Object.keys(oldDays).forEach(function (d) {
        if (d < today && oldDays[d] && typeof oldDays[d] === 'object') newDays[d] = oldDays[d];
      });
    }
    var dueCount = getDueCount(A);
    for (var d = 0; d < 14; d++) {
      var date = addDate(A, today, d);
      var oldDay = oldDays[date];
      var oldTasks = oldDay && Array.isArray(oldDay.tasks) ? oldDay.tasks : [];
      var reserved = oldTasks.filter(function (t) {
        return t && typeof t === 'object' && (t.locked || t.custom);
      });
      var dayPlan = buildDay(A, p, pctx, date, d, ctx, {
        reserved: reserved,
        inheritOld: oldTasks,
        dueCount: dueCount
      });
      newDays[date] = dayPlan;
      advanceCtx(ctx, dayPlan, pctx, d);
      ctx.dayIndex = d;
    }
    var plan = {
      updatedAt: new Date().toISOString(),
      days: newDays
    };
    A.s.pubPlan = plan;
    var meta = ensureMeta(A);
    meta.anchorDate = opts.continueFromPrevious && isValidDateStr(meta.anchorDate) ? meta.anchorDate : today;
    meta.lastGeneratedAt = plan.updatedAt;
    meta.horizon = 14;
    meta.sessions = Object.assign({}, ctx.sessions);
    meta.lastScheduled = Object.assign({}, ctx.lastScheduled);
    if (!isValidDateStr(meta.planDate) || meta.planDate < addDate(A, today, -1) || meta.planDate > addDate(A, today, 13)) {
      meta.planDate = today;
    }
    persistOnly(A);
    return plan;
  }

  function regenerateToday(A, opts) {
    opts = opts || {};
    if (!A || !A.s) return null;
    var profile = opts.profile || A.s.pubProfile;
    if (!profile) {
      toast(A, '请先填写学习档案，再生成今日计划');
      return null;
    }
    var p = normalizeProfile(A, profile);
    A.s.pubProfile = p;
    var plan = ensurePlan(A);
    if (!plan) return null;
    var today = todayOf(A);
    var pctx = buildProfileCtx(A, p);
    var before = deriveBefore(A, p, today);
    var ctx = { sessions: before.sessions || {}, lastScheduled: before.lastScheduled || {}, dayIndex: 0 };
    var oldDay = plan.days[today] || null;
    var oldTasks = oldDay && Array.isArray(oldDay.tasks) ? oldDay.tasks : [];
    var reserved = oldTasks.filter(function (t) {
      return t && typeof t === 'object' && (t.done || t.locked || t.custom);
    });
    var dayPlan = buildDay(A, p, pctx, today, 0, ctx, {
      reserved: reserved,
      inheritOld: oldTasks,
      dueCount: getDueCount(A)
    });
    plan.days[today] = dayPlan;
    plan.updatedAt = new Date().toISOString();
    var meta = ensureMeta(A);
    meta.lastRegeneratedAt = plan.updatedAt;
    persistOnly(A);
    return plan;
  }

  function regenerateFuture(A, profile) {
    return generate(A, profile || (A && A.s && A.s.pubProfile), {});
  }

  /* ---------- 交互修改接口 ---------- */

  function findTask(A, date, id) {
    var day = getDayPlan(A, date);
    if (!day || !Array.isArray(day.tasks)) return null;
    for (var i = 0; i < day.tasks.length; i++) {
      var t = day.tasks[i];
      if (t && t.id === id) return { day: day, task: t, index: i };
    }
    return null;
  }

  function toggleTask(A, date, id) {
    var hit = findTask(A, date, id);
    if (!hit) return null;
    hit.task.done = !hit.task.done;
    recalcDay(hit.day);
    saveRender(A);
    return hit.task;
  }

  function deleteTask(A, date, id) {
    var hit = findTask(A, date, id);
    if (!hit) return null;
    var removed = hit.day.tasks.splice(hit.index, 1)[0];
    recalcDay(hit.day);
    saveRender(A);
    return removed || null;
  }

  function moveToTomorrow(A, date, id) {
    var hit = findTask(A, date, id);
    if (!hit || !isValidDateStr(date)) return null;
    var plan = ensurePlan(A);
    if (!plan) return null;
    var targetDate = addDate(A, date, 1);
    var sourceDay = hit.day;
    var moved = sourceDay.tasks.splice(hit.index, 1)[0];
    recalcDay(sourceDay);
    var targetDay = plan.days[targetDate];
    if (!targetDay || typeof targetDay !== 'object') {
      var mode = safeDayMode(A, targetDate);
      targetDay = { date: targetDate, kind: mode.kind, minutes: 0, tasks: [] };
      plan.days[targetDate] = targetDay;
    }
    if (!Array.isArray(targetDay.tasks)) targetDay.tasks = [];
    if (targetDay.tasks.some(function (t) { return t && t.id === moved.id; })) {
      moved.id = moved.id + '_mv' + Date.now().toString(36);
    }
    targetDay.tasks.push(moved);
    recalcDay(targetDay);
    var targetPlanMinutes = safeDayMode(A, targetDate).minutes;
    var total = targetDay.minutes;
    if (total > targetPlanMinutes) {
      toast(A, '已移到明天（明天合计 ' + total + ' 分钟，略超建议目标 ' + targetPlanMinutes + ' 分钟，可点 -5 调整或删除其他任务）');
    } else {
      toast(A, '已移到明天（明天合计 ' + total + ' 分钟）');
    }
    saveRender(A);
    return moved;
  }

  function addCustomTask(A, date, data) {
    data = data || {};
    if (!A || !A.s || !isValidDateStr(date)) return null;
    var title = String(data.title == null ? '' : data.title).trim();
    if (!title) {
      toast(A, '任务名不能为空');
      return null;
    }
    var plan = ensurePlan(A);
    if (!plan) return null;
    var day = plan.days[date];
    if (!day || typeof day !== 'object') {
      var mode = safeDayMode(A, date);
      day = { date: date, kind: mode.kind, minutes: 0, tasks: [] };
      plan.days[date] = day;
    }
    if (!Array.isArray(day.tasks)) day.tasks = [];
    var minutes = clampNum(data.minutes, 5, 180, 20);
    var rawSubject = data.subject == null || data.subject === '' ? 'custom' : String(data.subject).trim();
    var resolved = rawSubject === 'custom' || rawSubject === 'other'
      ? { id: 'custom', name: resolvedFallbackName(data, rawSubject) }
      : resolveSubject(rawSubject, A.s.pubProfile || {});
    var subjectId = resolved.id || 'custom';
    var subjectName = data.subjectName != null && String(data.subjectName).trim()
      ? String(data.subjectName).trim().slice(0, 30)
      : (resolved.name || NAMES[subjectId] || subjectId || '自定义');
    var baseId = 'pc_' + date + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
    var finalId = baseId;
    var n = 1;
    while (day.tasks.some(function (t) { return t && t.id === finalId; })) {
      finalId = baseId + '_' + n;
      n++;
    }
    var task = {
      id: finalId,
      subject: subjectId,
      subjectName: subjectName,
      kind: 'custom',
      cid: '',
      title: title.slice(0, 200),
      detail: data.detail != null && String(data.detail).trim()
        ? String(data.detail).trim().slice(0, 500)
        : '自定义学习任务：按计划完成后打勾，可随时修改分钟数、锁定、移到明天或删除。',
      minutes: minutes,
      done: false,
      locked: false,
      custom: true,
      action: ''
    };
    day.tasks.push(task);
    recalcDay(day);
    plan.updatedAt = new Date().toISOString();
    saveRender(A);
    return task;
  }

  function resolvedFallbackName(data, rawSubject) {
    if (data && data.subjectName != null && String(data.subjectName).trim()) return String(data.subjectName).trim();
    return rawSubject === 'other' ? '自定义' : '自定义';
  }

  function editMinutes(A, date, id, minutes) {
    var hit = findTask(A, date, id);
    if (!hit) return null;
    var m = Number(minutes);
    if (!Number.isFinite(m)) return null;
    hit.task.minutes = clampNum(m, 5, 180, 20);
    recalcDay(hit.day);
    saveRender(A);
    return hit.task;
  }

  function toggleLock(A, date, id) {
    var hit = findTask(A, date, id);
    if (!hit) return null;
    hit.task.locked = !hit.task.locked;
    if (A.s && isObj(A.s.pubPlan)) A.s.pubPlan.updatedAt = new Date().toISOString();
    saveRender(A);
    return hit.task;
  }

  /* ---------- 样式与打印 ---------- */

  function ensureStyle() {
    if (styleInjected || typeof document === 'undefined' || !document.createElement) return;
    if (document.getElementById('pplan-style')) { styleInjected = true; return; }
    var css = '';
    css += '#pubPrintArea{display:none;}';
    css += '.pplan{--pp-green:rgb(22,121,105);--pp-dark:#0f5d50;--pp-soft:#e8f5f1;--pp-orange:#f59e0b;--pp-ink:#1f2d2a;--pp-line:#dce8e3;color:var(--pp-ink);font-size:14px;line-height:1.55;display:flex;flex-direction:column;gap:14px;max-width:1080px;margin:0 auto;width:100%;box-sizing:border-box;}';
    css += '.pplan *{box-sizing:border-box;}';
    css += '.pplan .pp-card{background:#fff;border:1px solid var(--pp-line);border-radius:14px;padding:16px;box-shadow:0 2px 10px rgba(15,93,80,.04);}';
    css += '.pplan h1,.pplan h2,.pplan h3,.pplan p{margin:0;}';
    css += '.pplan .pp-hero{background:linear-gradient(135deg,#eef9f5 0%,#ffffff 62%,#fff8e8 100%);border:1px solid var(--pp-line);border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:12px;}';
    css += '.pplan .pp-eyebrow{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--pp-dark);background:var(--pp-soft);border-radius:999px;padding:3px 10px;width:max-content;max-width:100%;}';
    css += '.pplan h1{font-size:20px;line-height:1.35;color:var(--pp-dark);font-weight:800;word-break:break-word;}';
    css += '.pplan .pp-sub{color:#42534f;font-size:13px;word-break:break-word;}';
    css += '.pplan .pp-chips{display:flex;flex-wrap:wrap;gap:6px;}';
    css += '.pplan .pp-chip{display:inline-flex;align-items:center;gap:4px;font-size:12px;color:#3d4f4b;background:#fff;border:1px solid var(--pp-line);border-radius:999px;padding:4px 9px;max-width:100%;word-break:break-word;}';
    css += '.pplan .pp-toolbar{display:flex;flex-wrap:wrap;gap:8px;}';
    css += '.pplan button{font:inherit;font-size:13px;line-height:1.3;cursor:pointer;min-height:40px;border-radius:10px;border:1px solid var(--pp-line);background:#fff;color:var(--pp-ink);padding:8px 12px;display:inline-flex;align-items:center;justify-content:center;gap:4px;text-align:center;word-break:break-word;touch-action:manipulation;}';
    css += '.pplan button:disabled{opacity:.45;cursor:not-allowed;}';
    css += '.pplan button:active{transform:translateY(1px);}';
    css += '.pplan .pp-primary{background:var(--pp-green);border-color:var(--pp-green);color:#fff;font-weight:700;}';
    css += '.pplan .pp-soft{background:var(--pp-soft);border-color:#c5e6de;color:var(--pp-dark);font-weight:600;}';
    css += '.pplan .pp-warn{background:#fff8e8;border-color:#f3d18a;color:#7a4b05;font-weight:600;}';
    css += '.pplan .pp-orange{background:var(--pp-orange);border-color:var(--pp-orange);color:#3d2600;font-weight:700;}';
    css += '.pplan .pp-datebar{display:flex;flex-direction:column;gap:8px;}';
    css += '.pplan .pp-date-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}';
    css += '.pplan .pp-date-head strong{font-size:14px;color:var(--pp-dark);}';
    css += '.pplan select,.pplan input{font:inherit;font-size:15px;min-height:40px;border:1px solid var(--pp-line);border-radius:10px;padding:6px 10px;background:#fff;color:var(--pp-ink);width:100%;max-width:100%;}';
    css += '.pplan select:focus,.pplan input:focus,.pplan button:focus-visible{outline:2px solid #7ac7b7;outline-offset:1px;}';
    css += '.pplan .pp-date-select{max-width:220px;width:auto;flex:1 1 170px;}';
    css += '.pplan .pp-dates{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 8px;-webkit-overflow-scrolling:touch;scrollbar-width:thin;}';
    css += '.pplan .pp-date-pill{flex:0 0 auto;min-width:70px;min-height:62px;flex-direction:column;gap:1px;padding:6px 8px;border-radius:12px;background:#fff;}';
    css += '.pplan .pp-date-pill .pp-pill-top{font-size:12px;font-weight:700;color:var(--pp-dark);}';
    css += '.pplan .pp-date-pill .pp-pill-md{font-size:12px;color:#4d5f5a;}';
    css += '.pplan .pp-date-pill .pp-pill-tag{font-size:11px;color:#6b7c77;}';
    css += '.pplan .pp-date-pill.is-today{border-color:#f3c56d;}';
    css += '.pplan .pp-date-pill.is-selected{background:var(--pp-green);border-color:var(--pp-green);box-shadow:0 3px 10px rgba(22,121,105,.22);}';
    css += '.pplan .pp-date-pill.is-selected .pp-pill-top,.pplan .pp-date-pill.is-selected .pp-pill-md,.pplan .pp-date-pill.is-selected .pp-pill-tag{color:#fff;}';
    css += '.pplan .pp-detail-card{display:flex;flex-direction:column;gap:10px;}';
    css += '.pplan .pp-progress-row{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap;}';
    css += '.pplan .pp-progress-row strong{font-size:15px;color:var(--pp-dark);}';
    css += '.pplan .pp-progress-row span{font-size:12px;color:#4c5e59;}';
    css += '.pplan .pp-bar{height:10px;border-radius:999px;background:#edf4f1;overflow:hidden;}';
    css += '.pplan .pp-bar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,rgb(22,121,105),#4fb39f);transition:width .25s ease;}';
    css += '.pplan .pp-daymeta{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:12px;color:#52635f;}';
    css += '.pplan .pp-tag{display:inline-flex;align-items:center;border-radius:999px;padding:2px 8px;font-size:11px;font-weight:700;background:#eef4f2;color:#3f5550;border:1px solid #d7e6e1;}';
    css += '.pplan .pp-tag.paper{background:#fff5df;color:#8a4b05;border-color:#f2d49a;}';
    css += '.pplan .pp-tag.digital{background:#e9f7f3;color:var(--pp-dark);border-color:#c3e4dc;}';
    css += '.pplan .pp-tag.lock{background:#fff1e6;color:#9a4a08;border-color:#f3c9a4;}';
    css += '.pplan .pp-tag.custom{background:#eef3ff;color:#2d4f95;border-color:#cfdcf8;}';
    css += '.pplan .pp-paper-note{background:#fff8e8;border:1px solid #f1d18e;border-radius:12px;padding:10px 12px;font-size:12.5px;color:#714505;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;}';
    css += '.pplan .pp-honest{font-size:12px;color:#586964;background:#f5faf8;border-left:3px solid #a9d8cd;border-radius:6px;padding:7px 10px;}';
    css += '.pplan .pp-addform{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:end;}';
    css += '.pplan .pp-addform .pp-field{display:flex;flex-direction:column;gap:4px;min-width:0;}';
    css += '.pplan .pp-addform label{font-size:12px;font-weight:700;color:#40524e;}';
    css += '.pplan .pp-addform .pp-field-title{grid-column:1 / -1;}';
    css += '.pplan .pp-addform .pp-form-actions{grid-column:1 / -1;display:flex;flex-wrap:wrap;gap:8px;align-items:center;}';
    css += '.pplan .pp-form-err{color:#b3261e;font-size:12px;min-height:16px;flex:1 1 100%;}';
    css += '.pplan .pp-task-list{display:flex;flex-direction:column;gap:10px;}';
    css += '.pplan .pp-task{display:grid;grid-template-columns:40px minmax(0,1fr);gap:10px;align-items:start;background:#fff;border:1px solid var(--pp-line);border-radius:14px;padding:12px;}';
    css += '.pplan .pp-task.is-done{background:#f3faf7;border-color:#c7e5dc;}';
    css += '.pplan .pp-task.is-locked{border-color:#efc48c;}';
    css += '.pplan .pp-check{width:40px;height:40px;min-height:40px;padding:0;border-radius:10px;border:2px solid #9fcfc3;background:#fff;font-size:20px;font-weight:800;color:#fff;flex:0 0 40px;}';
    css += '.pplan .pp-check[aria-checked="true"]{background:var(--pp-green);border-color:var(--pp-green);}';
    css += '.pplan .pp-task-body{min-width:0;display:flex;flex-direction:column;gap:6px;}';
    css += '.pplan .pp-task-top{display:flex;flex-wrap:wrap;gap:6px;align-items:center;}';
    css += '.pplan .pp-badge{display:inline-flex;align-items:center;border-radius:999px;padding:2px 9px;font-size:12px;font-weight:800;line-height:1.5;}';
    css += '.pplan .pp-task-title{font-size:15px;line-height:1.45;font-weight:700;word-break:break-word;}';
    css += '.pplan .pp-task.is-done .pp-task-title{text-decoration:line-through;color:#6d7f7a;}';
    css += '.pplan .pp-detail{font-size:12.5px;line-height:1.6;color:#4e615c;background:#f6faf8;border-left:3px solid #b5ddd3;border-radius:6px;padding:6px 8px;word-break:break-word;}';
    css += '.pplan .pp-task.is-done .pp-detail{color:#7a8b86;}';
    css += '.pplan .pp-task-foot{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;}';
    css += '.pplan .pp-minutes{display:inline-flex;align-items:center;gap:5px;}';
    css += '.pplan .pp-minutes button{min-width:40px;padding:4px 8px;font-weight:700;}';
    css += '.pplan .pp-minutes strong{min-width:28px;text-align:center;font-size:15px;color:var(--pp-dark);}';
    css += '.pplan .pp-minutes span{font-size:12px;color:#5d6e69;}';
    css += '.pplan .pp-task-actions{display:flex;flex-wrap:wrap;gap:6px;align-items:center;}';
    css += '.pplan .pp-task-actions button{padding:6px 9px;font-size:12px;}';
    css += '.pplan .pp-task-actions .pp-go{background:var(--pp-green);border-color:var(--pp-green);color:#fff;font-weight:700;}';
    css += '.pplan .pp-task-actions .pp-lock-on{background:#fff1e6;border-color:#edbf95;color:#8d4307;font-weight:700;}';
    css += '.pplan .pp-task-actions .pp-del{color:#9d2f27;border-color:#efc9c4;}';
    css += '.pplan .pp-empty{padding:18px 12px;text-align:center;color:#52635f;display:flex;flex-direction:column;gap:10px;align-items:center;}';
    css += '.pplan .pp-empty .pp-toolbar{justify-content:center;}';
    css += '.pplan .pp-footnote{font-size:12px;color:#63746f;}';
    css += '@media (max-width:560px){.pplan h1{font-size:18px;}.pplan .pp-card{padding:12px;}.pplan .pp-task{padding:10px;gap:8px;}.pplan .pp-addform{grid-template-columns:1fr;}.pplan .pp-date-pill{min-width:64px;}.pplan button{padding:8px 10px;}.pplan .pp-toolbar button{flex:1 1 46%;}}';
    css += '@media print{ body *{visibility:hidden;} #pubPrintArea,#pubPrintArea *{visibility:visible;} #pubPrintArea{position:absolute;left:0;top:0;width:100%;} }';
    css += '@page{size:A4;margin:12mm;}';
    css += '@media print{#pubPrintArea{display:block !important;background:#fff;color:#111;font-size:12pt;line-height:1.6;padding:0;margin:0;}#pubPrintArea .pprint-head{border-bottom:2px solid #111;padding-bottom:6px;margin-bottom:10px;}#pubPrintArea .pprint-head h1{font-size:18pt;margin:0 0 4px 0;}#pubPrintArea .pprint-meta{font-size:10.5pt;color:#333;}#pubPrintArea .pprint-day{margin:12px 0 14px 0;padding:10px 12px;border:1.5px solid #222;border-radius:6px;page-break-inside:avoid;}#pubPrintArea .pprint-day-head{font-size:13pt;font-weight:700;border-bottom:1px solid #666;padding-bottom:4px;margin-bottom:6px;}#pubPrintArea .pprint-task{margin:8px 0;padding:6px 0;border-top:1px dashed #999;}#pubPrintArea .pprint-task:first-of-type{border-top:0;}#pubPrintArea .pprint-check{display:inline-block;width:12px;height:12px;border:1.5px solid #111;margin-right:6px;vertical-align:-1px;}#pubPrintArea .pprint-title{font-weight:700;}#pubPrintArea .pprint-min{font-size:10.5pt;color:#333;}#pubPrintArea .pprint-detail{font-size:10.5pt;color:#333;margin-top:3px;}#pubPrintArea .pprint-know{background:#f3f3f3;padding:6px 8px;margin-top:8px;border-left:3px solid #333;font-size:10.5pt;}#pubPrintArea .pprint-know strong{display:block;margin-bottom:2px;}#pubPrintArea .pprint-know ul{margin:2px 0 0 18px;padding:0;}#pubPrintArea .pprint-know li{margin:1px 0;}#pubPrintArea .pprint-page-break{page-break-after:always;}#pubPrintArea .pprint-empty{padding:18px;border:1px dashed #666;text-align:center;}#pubPrintArea .pprint-foot{margin-top:10px;font-size:10.5pt;color:#333;border-top:1px solid #999;padding-top:6px;}}';
    var style = document.createElement('style');
    style.id = 'pplan-style';
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
    styleInjected = true;
  }

  function ensurePrintArea() {
    if (typeof document === 'undefined' || !document.body) return null;
    var el = document.getElementById('pubPrintArea');
    if (!el) {
      el = document.createElement('div');
      el.id = 'pubPrintArea';
      document.body.appendChild(el);
    }
    return el;
  }

  function knowledgeBlocksForDay(A, p, day) {
    var E = A && A.E ? A.E : {};
    var blocks = [];
    var seen = {};
    (day && Array.isArray(day.tasks) ? day.tasks : []).forEach(function (t) {
      if (!t) return;
      var key = t.cid ? ('cid:' + t.cid + ':' + t.subject) : ('sub:' + t.subject);
      if (seen[key]) return;
      seen[key] = true;
      var block = { head: '', items: [] };
      if (t.cid && isObj(E.byChapter) && E.byChapter[t.cid]) {
        var ch = E.byChapter[t.cid];
        var subj = null;
        if (Array.isArray(E.subjects)) {
          for (var i = 0; i < E.subjects.length; i++) {
            if (E.subjects[i] && E.subjects[i].id === ch.subject) { subj = E.subjects[i]; break; }
          }
        }
        var subjName = NAMES[ch.subject] || t.subjectName || '学科';
        var chNo = subj && Array.isArray(subj.chapters) ? subj.chapters.indexOf(ch) + 1 : '';
        var items = [];
        (Array.isArray(ch.lessons) ? ch.lessons : []).forEach(function (l) {
          if (l && l.name) items.push(l.name);
        });
        if (!items.length) items.push(ch.title || '本章核心内容');
        if (items.length > 16) items = items.slice(0, 16);
        block.head = subjName + ' · ' + (ch.book ? ch.book + ' ' : '') + (chNo ? '第' + chNo + '章 ' : '') + '《' + (ch.title || '') + '》';
        block.items = items;
      } else if (t.action === 'wrong' || t.subject === 'wrong') {
        block.head = '错题回炉清单';
        block.items = ['抄下原题与自己的错解', '写出正确思路与关键步骤', '用一句话写出错因', '标注下次如何避免'];
      } else if (t.subject === 'chinese') {
        block.head = '语文 · 每日微任务清单';
        block.items = ['古诗文默写并红笔订正', '文言实词 10 个（义项+例句）', '阅读主观题答题模板：观点+文本依据+分析'];
      } else if (t.subject === 'english') {
        block.head = '英语 · 每日微任务清单';
        block.items = ['高频词 30 个双向遮挡自测', '阅读定位：圈题干关键词→回原文找同义替换', '错词与长难句整理'];
      } else {
        var prog = p.progress && isObj(p.progress[t.subject]) ? p.progress[t.subject] : {};
        var note = typeof prog.note === 'string' ? prog.note.trim() : '';
        block.head = (t.subjectName || NAMES[t.subject] || '自定义科目') + ' · 自定义进度科目（按你填的课本进度安排）';
        block.items = note
          ? [note, '合书三行主动回想知识框架', '完成 8~10 道同步题并订正错题']
          : ['按学校当前进度梳理 1 节知识框架', '完成 8 道同步题并订正错题', '整理错题与易错点'];
      }
      blocks.push(block);
    });
    return blocks;
  }

  function printDayBlock(A, p, dateStr, day) {
    var esc = function (x) { return escHtml(A, x); };
    var html = '';
    html += '<div class="pprint-day">';
    html += '<div class="pprint-day-head">' + esc(dateStr) + ' ' + esc(weekdayLabel(dateStr)) + ' · ' +
      (day.kind === 'paper' ? '在校纸质自学（无手机）' : '学习任务') +
      ' · 计划约 ' + esc(day.minutes) + ' 分钟</div>';
    var tasks = Array.isArray(day.tasks) ? day.tasks : [];
    if (!tasks.length) {
      html += '<div class="pprint-empty">这一天暂无任务。</div>';
    } else {
      tasks.forEach(function (t) {
        if (!t) return;
        html += '<div class="pprint-task">';
        html += '<div><span class="pprint-check"></span><span class="pprint-title">' + esc(t.title) + '</span> <span class="pprint-min">（' + esc(t.minutes) + ' 分钟）</span></div>';
        if (t.detail) html += '<div class="pprint-detail">' + esc(t.detail) + '</div>';
        html += '</div>';
      });
      var blocks = knowledgeBlocksForDay(A, p, day);
      if (blocks.length) {
        html += '<div class="pprint-know"><strong>对应章节知识点清单</strong>';
        blocks.forEach(function (b) {
          html += '<div><b>' + esc(b.head) + '</b><ul>' + b.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') + '</ul></div>';
        });
        html += '</div>';
      }
    }
    html += '<div class="pprint-foot">自我检测：□ 全部完成　□ 有疑问已标记　□ 回来自测并订正</div>';
    html += '</div>';
    return html;
  }

  function weekRange(A, today) {
    var d = new Date(today + 'T12:00:00');
    var dow = d.getDay();
    var monOffset = dow === 0 ? -6 : 1 - dow;
    var start = addDate(A, today, monOffset);
    var end = addDate(A, start, 6);
    return { start: start, end: end };
  }

  function buildPrintHTML(A, mode, dateStr) {
    var p = normalizeProfile(A, A && A.s ? A.s.pubProfile || {} : {});
    var today = todayOf(A);
    var esc = function (x) { return escHtml(A, x); };
    var title;
    var metaLine;
    var dayItems = [];
    var fallbackNote = '';
    if (mode === 'day') {
      var dd = isValidDateStr(dateStr) ? dateStr : today;
      title = '学习之路 · 今日学习打印单';
      metaLine = '日期：' + dd + ' ' + weekdayLabel(dd) + ' · ' + (p.grade || '') + ' · 目标：' + (p.goal || '') + (p.goalNote ? '（' + p.goalNote + '）' : '');
      var day = getDayPlan(A, dd);
      if (day) dayItems.push({ date: dd, day: day });
    } else {
      title = '学习之路 · 本周 A4 在校纸质学习包';
      var wr = weekRange(A, today);
      var wk = [];
      for (var i = 0; i < 7; i++) {
        var dstr = addDate(A, wr.start, i);
        var dplan = getDayPlan(A, dstr);
        if (dplan && dplan.kind === 'paper' && Array.isArray(dplan.tasks) && dplan.tasks.length) {
          wk.push({ date: dstr, day: dplan });
        }
      }
      if (wk.length) {
        dayItems = wk;
        metaLine = '本周：' + wr.start + ' 至 ' + wr.end + ' · ' + (p.grade || '') + ' · 在校无手机日纸质自学包（A4 打印）';
      } else {
        var allPaper = [];
        var plan = A && A.s && isObj(A.s.pubPlan) && isObj(A.s.pubPlan.days) ? A.s.pubPlan.days : {};
        Object.keys(plan).sort().forEach(function (date) {
          var pd = plan[date];
          if (pd && pd.kind === 'paper' && Array.isArray(pd.tasks) && pd.tasks.length) allPaper.push({ date: date, day: pd });
        });
        if (allPaper.length) {
          dayItems = allPaper.slice(0, 7);
          metaLine = '本周没有在校无手机日，已列出接下来的纸质自学日（A4 打印）';
          fallbackNote = '提示：当前作息设置下，本周没有在校无手机日，以下为纸质任务参考。';
        } else {
          var td = getDayPlan(A, today);
          if (td) {
            dayItems.push({ date: today, day: td });
            fallbackNote = '提示：本周没有在校纸质任务，以下为今日学习任务，也可作为纸质清单使用。';
          }
          metaLine = '日期：' + today + ' ' + weekdayLabel(today) + ' · ' + (p.grade || '') + ' · ' + (p.goal || '');
        }
      }
    }
    var subjectsText = (p.allSubjects || []).map(function (id) { return resolveSubject(id, p).name; }).join('、');
    var html = '<div class="pprint-page">';
    html += '<div class="pprint-head"><h1>' + esc(title) + '</h1>';
    html += '<div class="pprint-meta">' + esc(metaLine) + '</div>';
    html += '<div class="pprint-meta">姓名：____________　年级：' + esc(p.grade || '') + '　科目：' + esc(subjectsText) + '</div>';
    if (fallbackNote) html += '<div class="pprint-meta">' + esc(fallbackNote) + '</div>';
    html += '</div>';
    if (!dayItems.length) {
      html += '<div class="pprint-empty">暂无计划任务，请先在计划页生成今日计划。</div>';
    } else {
      dayItems.forEach(function (item) {
        html += printDayBlock(A, p, item.date, item.day);
      });
    }
    html += '</div>';
    return html;
  }

  function doPrint(A, mode, dateStr) {
    ensureStyle();
    var area = ensurePrintArea();
    if (!area) {
      toast(A, '当前环境无法打印，请使用浏览器菜单打印');
      return;
    }
    try {
      area.innerHTML = buildPrintHTML(A, mode, dateStr);
    } catch (e) {
      toast(A, '生成打印内容失败，请稍后重试');
      return;
    }
    var run = function () {
      try {
        if (typeof window.print === 'function') window.print();
        else toast(A, '当前环境不支持直接打印，请使用浏览器菜单打印');
      } catch (err) {
        toast(A, '无法调起打印，请使用浏览器菜单打印');
      }
    };
    setTimeout(run, 60);
  }

  /* ---------- 页面渲染 ---------- */

  function scheduleSummaryText(p) {
    var sched = normalizeSchedule(p);
    var parts = [];
    var dayNames = sched.schoolDays.map(function (n) { return WEEK_NAMES[n]; }).join('、');
    if (dayNames) {
      parts.push('在校日：' + dayNames + '（' + (sched.hasPhoneAtSchool
        ? '可碰手机 · 每天约 ' + sched.weekdayMinutes + ' 分钟'
        : '无手机 · 纸质自学约 ' + sched.schoolPaperMinutes + ' 分钟') + '）');
    } else {
      parts.push('未设置在校日，每天按可碰手机/周末模式安排');
    }
    parts.push('非在校日约 ' + sched.weekendMinutes + ' 分钟');
    parts.push('每天主攻 ' + sched.focusCount + ' 科');
    return parts.join(' · ');
  }

  function renderEmptyProfile(A) {
    var title = '我的专属每日计划（按你的目标、年级和真实进度自动排）';
    var html = '<div class="pplan">';
    html += '<section class="pp-card pp-empty">';
    html += '<h1>' + escHtml(A, title) + '</h1>';
    html += '<p>还没有填写学习档案。告诉我你的年级、选科、各科真实进度和作息，我会自动生成每天专属计划：在校无手机日自动排纸上自学任务（可打印 A4），周末/可碰手机日排课程与刷题，并按真实进度往后推进。</p>';
    html += '<div class="pp-toolbar">';
    html += '<button type="button" class="pp-primary" data-pplan="openWizard">填写学习档案，生成我的计划</button>';
    html += '<button type="button" class="pp-soft" data-pplan="profile">查看/修改我的档案</button>';
    html += '</div>';
    html += '</section>';
    html += '</div>';
    return html;
  }

  function renderDateBar(A, p, today, selected, days) {
    var esc = function (x) { return escHtml(A, x); };
    var items = [{ date: addDate(A, today, -1), top: '昨天', isToday: false }];
    for (var i = 0; i < 14; i++) {
      var d = addDate(A, today, i);
      items.push({ date: d, top: i === 0 ? '今天' : (i === 1 ? '明天' : weekdayLabel(d)), isToday: i === 0 });
    }
    var pills = items.map(function (it) {
      var day = days[it.date];
      var tagText = '未排';
      if (day) {
        var n = Array.isArray(day.tasks) ? day.tasks.length : 0;
        var doneN = Array.isArray(day.tasks) ? day.tasks.filter(function (t) { return t && t.done; }).length : 0;
        tagText = (day.kind === 'paper' ? '纸质' : '数字') + (n ? ' ' + doneN + '/' + n : '');
      }
      var cls = 'pp-date-pill' + (it.date === selected ? ' is-selected' : '') + (it.isToday ? ' is-today' : '');
      return '<button type="button" class="' + cls + '" data-pplan="selectDate" data-date="' + esc(it.date) + '" aria-pressed="' + (it.date === selected ? 'true' : 'false') + '">' +
        '<span class="pp-pill-top">' + esc(it.top) + '</span>' +
        '<span class="pp-pill-md">' + esc(shortDate(it.date)) + '</span>' +
        '<span class="pp-pill-tag">' + esc(tagText) + '</span>' +
        '</button>';
    }).join('');
    var options = items.map(function (it) {
      var day = days[it.date];
      var suffix = day ? ('（' + (day.kind === 'paper' ? '纸质' : '数字') + ' ' + (Array.isArray(day.tasks) ? day.tasks.length : 0) + ' 项）') : '（未排）';
      return '<option value="' + esc(it.date) + '"' + (it.date === selected ? ' selected' : '') + '>' + esc(it.top + ' · ' + shortDate(it.date) + ' ' + weekdayLabel(it.date) + suffix) + '</option>';
    }).join('');
    var html = '<section class="pp-card pp-datebar">';
    html += '<div class="pp-date-head"><strong>选择日期</strong>';
    html += '<select class="pp-date-select" data-pplan-change="selectDate" aria-label="选择计划日期">' + options + '</select></div>';
    html += '<div class="pp-dates">' + pills + '</div>';
    html += '</section>';
    return html;
  }

  function renderAddForm(A, pctx, selected) {
    var esc = function (x) { return escHtml(A, x); };
    var options = pctx.subjects.map(function (sub) {
      return '<option value="' + esc(sub.id) + '">' + esc(sub.name + (sub.builtin ? '' : '（自定义进度科目）')) + '</option>';
    }).join('');
    options += '<option value="custom">其他 / 自定义科目</option>';
    var html = '<section class="pp-card">';
    html += '<div class="pp-addform" id="ppAddForm">';
    html += '<div class="pp-field"><label for="ppAddSubject">科目</label><select id="ppAddSubject">' + options + '</select></div>';
    html += '<div class="pp-field"><label for="ppAddMinutes">分钟数（5~180）</label><input id="ppAddMinutes" type="number" min="5" max="180" step="5" value="25" inputmode="numeric"></div>';
    html += '<div class="pp-field pp-field-title"><label for="ppAddTitle">任务名（必填）</label><input id="ppAddTitle" type="text" maxlength="100" placeholder="例如：整理数学第3章错题 / 背诵英语 Unit 2 单词" required></div>';
    html += '<div class="pp-form-actions">';
    html += '<button type="button" class="pp-primary" data-pplan="addSubmit" data-date="' + esc(selected) + '">确认添加</button>';
    html += '<button type="button" class="pp-outline" data-pplan="toggleAdd" data-date="' + esc(selected) + '">取消</button>';
    html += '<span class="pp-form-err" id="ppAddError" role="alert"></span>';
    html += '</div></div></section>';
    return html;
  }

  function renderTaskCard(A, dateStr, day, t) {
    if (!t) return '';
    var esc = function (x) { return escHtml(A, x); };
    var done = !!t.done;
    var locked = !!t.locked;
    var custom = !!t.custom;
    var subjectName = t.subjectName || resolveSubject(t.subject, A.s.pubProfile || {}).name || '学习';
    var tone = subjectTone(t.subject || subjectName);
    var kindLabel = KIND_LABELS[t.kind] || (t.kind === 'paper' ? '纸质自学' : '学习任务');
    var minutes = Number.isFinite(Number(t.minutes)) ? Math.round(Number(t.minutes)) : 0;
    var isPaperDay = day && day.kind === 'paper';
    var isPaperTask = t.kind === 'paper' || isPaperDay;
    var html = '<article class="pp-task' + (done ? ' is-done' : '') + (locked ? ' is-locked' : '') + '" data-task-id="' + esc(t.id) + '">';
    html += '<button type="button" class="pp-check" role="checkbox" aria-checked="' + (done ? 'true' : 'false') + '" aria-label="' + (done ? '标记为未完成' : '标记为已完成') + '" data-pplan="toggle" data-date="' + esc(dateStr) + '" data-id="' + esc(t.id) + '">' + (done ? '✓' : '') + '</button>';
    html += '<div class="pp-task-body">';
    html += '<div class="pp-task-top">';
    html += '<span class="pp-badge" style="color:' + tone.c + ';background:' + tone.b + ';">' + esc(subjectName) + '</span>';
    html += '<span class="pp-tag">' + esc(kindLabel) + '</span>';
    if (isPaperTask && t.kind !== 'paper') html += '<span class="pp-tag paper">纸质日</span>';
    if (custom) html += '<span class="pp-tag custom">自定义</span>';
    if (locked) html += '<span class="pp-tag lock">已锁定</span>';
    html += '</div>';
    html += '<h3 class="pp-task-title">' + esc(t.title || '学习任务') + '</h3>';
    if (t.detail) html += '<p class="pp-detail">' + esc(t.detail) + '</p>';
    html += '<div class="pp-task-foot">';
    html += '<div class="pp-minutes">';
    html += '<button type="button" data-pplan="minus5" data-date="' + esc(dateStr) + '" data-id="' + esc(t.id) + '" aria-label="减少5分钟" title="减少5分钟">-5</button>';
    html += '<strong>' + esc(minutes) + '</strong><span>分钟</span>';
    html += '<button type="button" data-pplan="plus5" data-date="' + esc(dateStr) + '" data-id="' + esc(t.id) + '" aria-label="增加5分钟" title="增加5分钟">+5</button>';
    html += '</div>';
    html += '<div class="pp-task-actions">';
    var canGo = !isPaperTask && t.action && (t.cid || t.action === 'wrong' || t.action === 'types');
    if (canGo) {
      var goLabel = t.action === 'bank' ? '去刷题' : (t.action === 'wrong' ? '去回炉' : '去学习');
      html += '<button type="button" class="pp-go" data-pplan="goTask" data-date="' + esc(dateStr) + '" data-id="' + esc(t.id) + '">' + goLabel + '</button>';
    }
    html += '<button type="button" data-pplan="moveTomorrow" data-date="' + esc(dateStr) + '" data-id="' + esc(t.id) + '">移到明天</button>';
    html += '<button type="button" class="' + (locked ? 'pp-lock-on' : '') + '" data-pplan="lock" data-date="' + esc(dateStr) + '" data-id="' + esc(t.id) + '">' + (locked ? '解锁' : '锁定') + '</button>';
    html += '<button type="button" class="pp-del" data-pplan="delete" data-date="' + esc(dateStr) + '" data-id="' + esc(t.id) + '">删除</button>';
    html += '</div>';
    html += '</div>';
    html += '</div>';
    html += '</article>';
    return html;
  }

  function renderPlanHTML(A) {
    ensureStyle();
    var esc = function (x) { return escHtml(A, x); };
    if (!A || !A.s) {
      return '<div class="pplan"><section class="pp-card pp-empty"><h1>我的专属每日计划（按你的目标、年级和真实进度自动排）</h1><p>学习数据尚未准备好，请稍后刷新页面。</p></section></div>';
    }
    var profile = A.s.pubProfile;
    if (!profile) return renderEmptyProfile(A);
    if (!profile.onboarded) {
      var hasAnyPlan = isObj(A.s.pubPlan) && isObj(A.s.pubPlan.days) && Object.keys(A.s.pubPlan.days).length > 0;
      if (!hasAnyPlan) return renderEmptyProfile(A);
    }
    var p = normalizeProfile(A, profile);
    A.s.pubProfile = p;
    var pctx = buildProfileCtx(A, p);
    var today = todayOf(A);
    var meta = ensureMeta(A);
    var minDate = addDate(A, today, -1);
    var maxDate = addDate(A, today, 13);
    var selected = typeof meta.planDate === 'string' && isValidDateStr(meta.planDate) ? meta.planDate : today;
    if (selected < minDate || selected > maxDate) selected = today;
    var plan = A.s.pubPlan && isObj(A.s.pubPlan) && isObj(A.s.pubPlan.days) ? A.s.pubPlan : null;
    var days = plan ? plan.days : {};
    var day = days[selected] || null;
    var isToday = selected === today;
    var titleText = '我的专属每日计划（按你的目标、年级和真实进度自动排）';
    var stageLabel = STAGE_LABELS[p.stageMode] || '同步学新课';
    var subjectNames = pctx.subjects.map(function (s) { return s.name; }).join('、');
    var weakNames = (Array.isArray(p.weakSubjects) ? p.weakSubjects : []).map(function (w) { return resolveSubject(w, p).name; }).join('、');
    var examLeft = null;
    if (isValidDateStr(p.examDate)) examLeft = daysBetween(A, p.examDate, today);
    var examLine = examLeft == null
      ? ''
      : (examLeft >= 0 ? '距 ' + p.examDate + ' 大考还有 ' + examLeft + ' 天' : '大考日期 ' + p.examDate + ' 已过，可点“修改我的档案进度”更新目标日期');

    var tasks = day && Array.isArray(day.tasks) ? day.tasks : [];
    var totalCount = tasks.length;
    var doneCount = tasks.filter(function (t) { return t && t.done; }).length;
    var totalMin = sumMinutes(tasks);
    var doneMin = sumMinutes(tasks.filter(function (t) { return t && t.done; }));
    var pct = totalMin > 0 ? Math.round(doneMin * 100 / totalMin) : (totalCount > 0 ? Math.round(doneCount * 100 / totalCount) : 0);
    var modeForDay = day ? { kind: day.kind } : dayMode(p, selected);
    var isPaperDay = modeForDay.kind === 'paper';
    var kindTag = isPaperDay
      ? '在校纸质自学日（无手机）'
      : (function () {
          var sched = normalizeSchedule(p);
          var wd = weekdayOf(selected);
          if (sched.schoolDays.indexOf(wd) >= 0) return '在校日 · 可碰手机';
          return '非在校日/周末 · 可碰手机';
        })();

    var html = '<div class="pplan">';

    html += '<section class="pp-hero">';
    html += '<div><span class="pp-eyebrow">学习之路 · 全国公开版 · 专属计划</span>';
    html += '<h1>' + esc(titleText) + '</h1>';
    html += '<p class="pp-sub" style="margin-top:6px;">' + esc(p.grade) + ' · ' + esc(stageLabel) + ' · 目标：' + esc(p.goal) +
      (p.goalNote ? '（' + esc(p.goalNote) + '）' : '') +
      (examLine ? ' · ' + esc(examLine) : '') + '</p></div>';
    html += '<div class="pp-chips">';
    if (subjectNames) html += '<span class="pp-chip">科目：' + esc(subjectNames) + '</span>';
    if (weakNames) html += '<span class="pp-chip">薄弱科优先：' + esc(weakNames) + '</span>';
    html += '<span class="pp-chip">' + esc(scheduleSummaryText(p)) + '</span>';
    html += '</div>';
    html += '<div class="pp-toolbar">';
    html += '<button type="button" class="pp-primary" data-pplan="regenToday">重新生成今日计划</button><button type="button" class="pp-outline" data-act="focus" title="打开悬浮番茄专注钟">🍅 番茄钟专注</button>';
    html += '<button type="button" class="pp-soft" data-pplan="toggleAdd" data-date="' + esc(selected) + '" aria-expanded="' + (uiState.addOpenDate === selected ? 'true' : 'false') + '">添加自定义任务</button>';
    html += '<button type="button" class="pp-outline" data-pplan="printDay" data-date="' + esc(selected) + '">打印今日纸质学习包</button>';
    html += '<button type="button" class="pp-warn" data-pplan="printWeek">打印本周 A4 在校纸质学习包</button>';
    html += '<button type="button" class="pp-outline" data-pplan="profile">修改我的档案进度</button>';
    html += '</div>';
    html += '</section>';

    html += renderDateBar(A, p, today, selected, days);

    html += '<section class="pp-card pp-detail-card">';
    html += '<div class="pp-progress-row"><strong>' + (isToday ? '今日' : '当日') + '完成进度 · ' + doneCount + ' / ' + totalCount + ' 项</strong>';
    html += '<span>已完成 ' + doneMin + ' 分钟 / 总分钟 ' + totalMin + ' 分钟（' + pct + '%）</span></div>';
    html += '<div class="pp-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%;"></i></div>';
    html += '<div class="pp-daymeta">';
    html += '<span class="pp-tag ' + (isPaperDay ? 'paper' : 'digital') + '">' + esc(shortDate(selected) + ' ' + weekdayLabel(selected) + ' · ' + kindTag) + '</span>';
    if (isPaperDay) {
      html += '<span>只排纸质任务：用活页纸完成并打勾，回家后可打印本周纸质学习包补做与自测。</span>';
    } else {
      html += '<span>数字任务：单科 15~40 分钟，总时长按你的可用分钟数自动控制在目标 ±10 分钟内。</span>';
    }
    html += '</div>';
    if (isPaperDay) {
      html += '<div class="pp-paper-note"><span>今天是在校无手机日：按纸质任务逐项打勾，不需要打开网页课程。</span>' +
        '<button type="button" class="pp-warn" data-pplan="printWeek">打印本周 A4 在校纸质学习包</button></div>';
    }
    var nonBuiltinNames = pctx.subjects.filter(function (s) { return !s.builtin; }).map(function (s) { return s.name; });
    if (nonBuiltinNames.length) {
      html += '<p class="pp-honest">' + esc(nonBuiltinNames.join('、')) + ' 为自定义进度科目（按你填的课本进度安排）：语文/英语安排每日微任务，其他选科按学校当前进度梳理框架、刷题和订正错题。</p>';
    }
    html += '</section>';

    if (uiState.addOpenDate === selected) {
      html += renderAddForm(A, pctx, selected);
    }

    if (!day) {
      html += '<section class="pp-card pp-empty">';
      html += '<h2 style="font-size:16px;color:#0f5d50;">' + esc(shortDate(selected) + ' ' + weekdayLabel(selected)) + ' 暂无计划</h2>';
      html += '<p>' + (isToday ? '今天还没有生成计划，点下面按钮即可按你的档案自动生成。' : '这一天还没有排计划，可以先回到今天，或生成今日计划后再查看。') + '</p>';
      html += '<div class="pp-toolbar">';
      if (isToday) html += '<button type="button" class="pp-primary" data-pplan="regenToday">生成今日计划</button>';
      else html += '<button type="button" class="pp-soft" data-pplan="selectDate" data-date="' + esc(today) + '">回到今天</button>';
      html += '<button type="button" class="pp-outline" data-pplan="toggleAdd" data-date="' + esc(selected) + '">添加自定义任务</button>';
      html += '</div></section>';
    } else if (!tasks.length) {
      html += '<section class="pp-card pp-empty">';
      html += '<h2 style="font-size:16px;color:#0f5d50;">这一天暂时没有任务</h2>';
      html += '<p>可以添加自定义任务，或重新生成今日计划。</p>';
      html += '<div class="pp-toolbar">';
      html += '<button type="button" class="pp-primary" data-pplan="regenToday">重新生成今日计划</button>';
      html += '<button type="button" class="pp-soft" data-pplan="toggleAdd" data-date="' + esc(selected) + '">添加自定义任务</button>';
      html += '</div></section>';
    } else {
      html += '<section class="pp-card"><div class="pp-task-list">';
      tasks.forEach(function (t) {
        html += renderTaskCard(A, selected, day, t);
      });
      html += '</div></section>';
    }

    html += '<p class="pp-footnote">提示：计划按你的真实进度往后自动推进；点「锁定」的任务在重新生成时保持不动；完成的打卡和修改会立即保存在本机。' +
      (getDueCount(A) > 0 ? ' 错题本有到期错题，今天已自动加入 15 分钟错题回炉。' : '') + '</p>';
    html += '</div>';
    return html;
  }

  /* ---------- 事件委托 ---------- */

  function openProfileCenter(A) {
    try {
      if (A && A.actions && typeof A.actions.pubOpenProfile === 'function') { A.actions.pubOpenProfile(); return; }
      if (window.ZXPublicOnboarding && typeof window.ZXPublicOnboarding.openProfileCenter === 'function') {
        window.ZXPublicOnboarding.openProfileCenter(A);
        return;
      }
      openWizardPanel(A, true);
    } catch (e) {
      toast(A, '打开档案失败，请稍后重试');
    }
  }

  function openWizardPanel(A, isEdit) {
    try {
      if (window.ZXPublicOnboarding && typeof window.ZXPublicOnboarding.openWizard === 'function') {
        window.ZXPublicOnboarding.openWizard(A, !!isEdit);
        return;
      }
      if (A && A.actions) {
        if (isEdit && typeof A.actions.pubEditWizard === 'function') { A.actions.pubEditWizard(); return; }
        if (!isEdit && typeof A.actions.pubOpenWizard === 'function') { A.actions.pubOpenWizard(); return; }
        if (typeof A.actions.pubOpenProfile === 'function') { A.actions.pubOpenProfile(); return; }
      }
      if (window.ZXPublicOnboarding && typeof window.ZXPublicOnboarding.openProfileCenter === 'function') {
        window.ZXPublicOnboarding.openProfileCenter(A);
        return;
      }
      toast(A, '档案向导模块正在加载，请稍后再试');
    } catch (e) {
      toast(A, '打开档案向导失败，请刷新页面重试');
    }
  }

  function selectDate(A, date) {
    if (!A || !isValidDateStr(date)) return;
    var meta = ensureMeta(A);
    meta.planDate = date;
    uiState.addOpenDate = '';
    persistOnly(A);
    try { if (typeof A.render === 'function') A.render(); } catch (e) { /* ignore */ }
  }

  function submitAddTask(A, el) {
    var date = el && el.dataset ? el.dataset.date : '';
    var titleEl = document.getElementById('ppAddTitle');
    var subjectEl = document.getElementById('ppAddSubject');
    var minutesEl = document.getElementById('ppAddMinutes');
    var errEl = document.getElementById('ppAddError');
    var title = titleEl ? String(titleEl.value || '').trim() : '';
    if (!title) {
      if (errEl) errEl.textContent = '请填写任务名（不能为空）';
      if (titleEl) { try { titleEl.focus(); } catch (e) { /* ignore */ } }
      return;
    }
    var minutes = minutesEl ? Number(minutesEl.value) : 25;
    if (!Number.isFinite(minutes)) minutes = 25;
    minutes = Math.max(5, Math.min(180, Math.round(minutes)));
    var subject = subjectEl ? subjectEl.value : 'custom';
    var subjectName = '自定义';
    if (subject && subject !== 'custom' && subject !== 'other') {
      var p = A && A.s ? A.s.pubProfile || {} : {};
      subjectName = resolveSubject(subject, p).name;
    }
    if (errEl) errEl.textContent = '';
    uiState.addOpenDate = '';
    var task = addCustomTask(A, date, { subject: subject, subjectName: subjectName, title: title, minutes: minutes });
    if (!task && errEl) errEl.textContent = '添加失败，请检查任务名和日期';
  }

  function goTask(A, date, id) {
    var hit = findTask(A, date, id);
    if (!hit) return;
    var t = hit.task;
    if (!t.action) return;
    try {
      if (t.action === 'wrong') {
        if (typeof A.go === 'function') A.go('wrong');
        return;
      }
      if (t.action === 'types') {
        if (typeof A.go === 'function') A.go('types');
        return;
      }
      if (t.cid && typeof A.courseTo === 'function') {
        var tab = t.action === 'bank' ? 'bank' : (t.kind === 'prep' ? 'prep' : 'lesson');
        A.courseTo(t.cid, tab);
        return;
      }
      if (typeof A.go === 'function') A.go(t.action || 'courses');
    } catch (e) {
      toast(A, '暂时无法跳转，请从底部导航进入对应页面');
    }
  }

  function handleDelegatedAction(act, el) {
    var A = currentA;
    if (!A || !el) return;
    var date = el.dataset ? el.dataset.date || '' : '';
    var id = el.dataset ? el.dataset.id || '' : '';
    if (act === 'selectDate') {
      selectDate(A, date);
      return;
    }
    if (act === 'regenToday') {
      var regenResult = regenerateToday(A);
      if (regenResult) toast(A, '已重新生成今日计划（已保留已完成和锁定的任务）');
      try { if (typeof A.render === 'function') A.render(); } catch (e) { /* ignore */ }
      return;
    }
    if (act === 'toggleAdd') {
      var targetDate = isValidDateStr(date) ? date : todayOf(A);
      uiState.addOpenDate = uiState.addOpenDate === targetDate ? '' : targetDate;
      try { if (typeof A.render === 'function') A.render(); } catch (e) { /* ignore */ }
      if (uiState.addOpenDate) {
        setTimeout(function () {
          var input = document.getElementById('ppAddTitle'); if (input && (!document.activeElement || document.activeElement === document.body)) { try { input.focus(); } catch (e) { /* ignore */ } }
        }, 30);
      }
      return;
    }
    if (act === 'addSubmit') {
      submitAddTask(A, el);
      return;
    }
    if (act === 'toggle') {
      var t1 = toggleTask(A, date, id);
      if (t1) toast(A, t1.done ? '已完成这项任务' : '已取消完成');
      return;
    }
    if (act === 'delete') {
      var removed = deleteTask(A, date, id);
      if (removed) toast(A, '已删除任务');
      return;
    }
    if (act === 'moveTomorrow') {
      moveToTomorrow(A, date, id);
      return;
    }
    if (act === 'lock') {
      var t2 = toggleLock(A, date, id);
      if (t2) toast(A, t2.locked ? '已锁定：重新生成不会改动这项' : '已解锁这项任务');
      return;
    }
    if (act === 'minus5' || act === 'plus5') {
      var hit = findTask(A, date, id);
      if (!hit) return;
      var next = (Number(hit.task.minutes) || 0) + (act === 'plus5' ? 5 : -5);
      editMinutes(A, date, id, next);
      return;
    }
    if (act === 'goTask') {
      goTask(A, date, id);
      return;
    }
    if (act === 'printWeek') {
      doPrint(A, 'week', '');
      return;
    }
    if (act === 'printDay') {
      doPrint(A, 'day', date || todayOf(A));
      return;
    }
    if (act === 'profile') {
      openProfileCenter(A);
      return;
    }
    if (act === 'openWizard') {
      openWizardPanel(A, false);
      return;
    }
  }

  function bindGlobalEvents() {
    if (eventsBound || typeof document === 'undefined' || !document.addEventListener) return;
    eventsBound = true;
    document.addEventListener('click', function (e) {
      var target = e.target && typeof e.target.closest === 'function' ? e.target.closest('[data-pplan]') : null;
      if (!target) return;
      if (target.disabled) return;
      var act = target.getAttribute('data-pplan');
      if (!act) return;
      e.preventDefault();
      handleDelegatedAction(act, target);
    });
    document.addEventListener('change', function (e) {
      var target = e.target;
      if (!target || typeof target.closest !== 'function') return;
      var el = target.closest('[data-pplan-change]');
      if (!el) return;
      var act = el.getAttribute('data-pplan-change');
      if (act === 'selectDate') {
        selectDate(currentA, el.value);
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' || e.isComposing) return;
      var target = e.target;
      if (!target || !target.id) return;
      if (target.id === 'ppAddTitle' || target.id === 'ppAddMinutes' || target.id === 'ppAddSubject') {
        e.preventDefault();
        var confirmBtn = document.querySelector('[data-pplan="addSubmit"]');
        if (confirmBtn) confirmBtn.click();
      }
    });
  }

  bindGlobalEvents();

  window.ZXPublicPlanner = {
    getDayPlan: getDayPlan,
    generate: generate,
    regenerateToday: regenerateToday,
    regenerateFuture: regenerateFuture,
    toggleTask: toggleTask,
    deleteTask: deleteTask,
    moveToTomorrow: moveToTomorrow,
    addCustomTask: addCustomTask,
    editMinutes: editMinutes,
    toggleLock: toggleLock,
    renderPlanHTML: renderPlanHTML
  };

  window.ZXModules = window.ZXModules || [];
  window.ZXModules.push(function (A) {
    currentA = A;
    ensureStyle();
    try {
      if (A && A.s && A.s.pubProfile && A.s.pubProfile.onboarded) {
        var today = todayOf(A);
        var hasToday = !!getDayPlan(A, today);
        if (!hasToday) {
          try {
            generate(A, A.s.pubProfile, { continueFromPrevious: true });
          } catch (e1) {
            try { generate(A, A.s.pubProfile, {}); } catch (e2) { /* ignore */ }
          }
        }
      }
    } catch (e) { /* ignore init generation errors */ }
    try {
      if (A && A.pages) {
        var origPlan = A.pages.plan;
        void origPlan;
        var wrappedPlan = function () {
          var card = '';
          try {
            if (window.ZXPublicOnboarding && typeof window.ZXPublicOnboarding.renderSummaryCard === 'function') {
              card = window.ZXPublicOnboarding.renderSummaryCard(A) || '';
            }
          } catch (e) { card = ''; }
          try {
            return card + renderPlanHTML(A);
          } catch (err) {
            return card + '<div class="pplan"><section class="pp-card pp-empty"><p>计划页面暂时无法显示，请点击“重新生成今日计划”或刷新页面重试。</p></section></div>';
          }
        };
        A.pages.plan = wrappedPlan;
        setTimeout(function () {
          try {
            if (A.pages && A.pages.plan !== wrappedPlan) {
              A.pages.plan = wrappedPlan;
              if (A.ui && A.ui.view === 'plan' && typeof A.render === 'function') A.render();
            }
          } catch (e) { /* ignore */ }
        }, 0);
      }
    } catch (e) { /* ignore wrap errors */ }
  });
})();
