(function(){
'use strict';

/* ============================================================
 * 《学习之路》全国公开版 · 开局引导向导 + 个人档案中心
 * 模块：ds_onboarding.js
 * 导出：window.ZXPublicOnboarding = { openWizard, openProfileCenter, getProfile, ensureProfile, renderSummaryCard }
 * 数据：全部挂在 A.s.pubProfile / A.s.pubPlan 上，随 A.persist() 保存
 * ============================================================ */

var appA = null;
var overlayEl = null;
var state = null;
var docBound = false;

var BUILTINS = ['math', 'physics', 'chemistry', 'geography'];
var SUBJECT_NAMES = { chinese: '语文', math: '数学', english: '英语', physics: '物理', chemistry: '化学', biology: '生物', history: '历史', geography: '地理', politics: '政治' };
var SUBJECT_SHORT = { chinese: '语', math: '数', english: '英', physics: '物', chemistry: '化', biology: '生', history: '史', geography: '地', politics: '政' };
var GRADES = ['高一', '高二', '高三'];
var STAGE_MODES = [
  { v: 'sync', t: '同步新课', d: '跟着学校课堂进度走' },
  { v: 'preview', t: '课前预习', d: '提前学，带着问题听课' },
  { v: 'review', t: '查漏补缺', d: '回头补薄弱章节' },
  { v: 'sprint', t: '高考冲刺', d: '高频考点与限时训练' }
];
var REGIONS = ['全国新高考Ⅰ卷', '全国新高考Ⅱ卷', '全国甲卷', '北京卷', '上海卷', '天津卷', '浙江卷', '其他'];
var TEXTBOOKS = ['人教A版', '人教B版', '人教版', '北师大版', '苏教版', '鲁科版', '外研版', '其他'];
var FIRST_SUBJECTS = ['physics', 'history'];
var ELECTIVE_POOL = ['physics', 'chemistry', 'biology', 'history', 'geography', 'politics'];
var GOALS = [
  { v: '夯实基础', d: '补齐基础，跟紧课堂' },
  { v: '稳步提分', d: '稳中有进，薄弱科优先' },
  { v: '冲刺重点', d: '主攻重点，提升得分率' },
  { v: '冲击名校', d: '冲刺高分，严格限时训练' }
];
var GOAL_VALUES = ['夯实基础', '稳步提分', '冲刺重点', '冲击名校'];
var WEEK_DAYS = [
  { v: 1, t: '周一' }, { v: 2, t: '周二' }, { v: 3, t: '周三' }, { v: 4, t: '周四' },
  { v: 5, t: '周五' }, { v: 6, t: '周六' }, { v: 0, t: '周日' }
];
var WEEK_NAMES = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

/* ---------------- 基础工具 ---------------- */

function escapeHtml(x) {
  return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function esc(x) {
  if (appA && typeof appA.esc === 'function') {
    try { return appA.esc(x); } catch (e) { /* 回退到内置转义 */ }
  }
  return escapeHtml(x);
}

function resolveA(A) {
  if (A && A.s) { appA = A; return A; }
  if (appA) return appA;
  if (window.ZXApp && window.ZXApp.s) { appA = window.ZXApp; return appA; }
  if (window.A && window.A.s) { appA = window.A; return appA; }
  return null;
}

function uniqueStrings(list) {
  var out = [], i, seen = {};
  if (!Array.isArray(list)) return out;
  for (i = 0; i < list.length; i++) {
    var v = list[i];
    if (v == null) continue;
    v = String(v).trim();
    if (!v || seen[v]) continue;
    seen[v] = true;
    out.push(v);
  }
  return out;
}

function clampInt(v, min, max, def) {
  var n = Number(v);
  if (!isFinite(n)) return def;
  n = Math.round(n);
  if (n < min) n = min;
  if (n > max) n = max;
  return n;
}

function pad2(n) { return (n < 10 ? '0' : '') + n; }

function todayStr(A) {
  try {
    if (A && A.E && typeof A.E.today === 'function') {
      var t = A.E.today();
      if (typeof t === 'string' && t) return t;
    }
  } catch (e) { /* ignore */ }
  var d = new Date();
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
}

function isValidDate(x) {
  if (typeof x !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(x)) return false;
  var d = new Date(x + 'T00:00:00Z');
  if (!isFinite(d.getTime())) return false;
  return d.toISOString().slice(0, 10) === x;
}

function addDays(A, n, base) {
  if (!isValidDate(base)) base = todayStr(A);
  try {
    if (A && A.E && typeof A.E.add === 'function') {
      var r = A.E.add(n, base);
      if (isValidDate(r)) return r;
    }
  } catch (e) { /* ignore */ }
  var d = new Date(base + 'T00:00:00Z');
  if (!isFinite(d.getTime())) return base;
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function defaultExamDate(A) { return addDays(A, 45, todayStr(A)); }

function daysBetween(a, b) {
  var da = Date.parse(a + 'T00:00:00Z');
  var db = Date.parse(b + 'T00:00:00Z');
  if (!isFinite(da) || !isFinite(db)) return 0;
  return Math.round((db - da) / 86400000);
}

function weekdayOf(dateStr) {
  var d = new Date(dateStr + 'T12:00:00');
  return isNaN(d.getTime()) ? new Date().getDay() : d.getDay();
}

function weekdayName(i) {
  return WEEK_NAMES[i] || WEEK_NAMES[0];
}

function countdownInfo(A, dateStr) {
  var today = todayStr(A);
  if (!isValidDate(dateStr)) {
    return { days: null, short: '未设置考试日期', long: '尚未设置下一次大考日期' };
  }
  var diff = daysBetween(today, dateStr);
  if (diff > 0) {
    return { days: diff, short: '还有 ' + diff + ' 天', long: '距下次大考还有 ' + diff + ' 天（' + dateStr + '）' };
  }
  if (diff === 0) {
    return { days: 0, short: '就是今天', long: '今天就是大考日（' + dateStr + '），保持节奏、正常复习' };
  }
  return { days: diff, short: '已过 ' + Math.abs(diff) + ' 天', long: '大考日期已过 ' + Math.abs(diff) + ' 天（' + dateStr + '），建议在档案中更新' };
}

function subjectName(A, id) {
  if (id == null || id === '') return '';
  var key = String(id);
  try {
    if (A && A.E && A.E.names && A.E.names[key]) return String(A.E.names[key]);
  } catch (e) { /* ignore */ }
  if (SUBJECT_NAMES[key]) return SUBJECT_NAMES[key];
  return key;
}

function subjectShort(A, id) {
  if (id == null || id === '') return '';
  var key = String(id);
  if (SUBJECT_SHORT[key]) return SUBJECT_SHORT[key];
  return subjectName(A, id).slice(0, 1);
}

function trackShortName(A, p) {
  if (!p) return '未选科';
  var mode = p.trackMode === '3+3' ? '3+3' : '3+1+2';
  var list = [];
  if (mode === '3+1+2' && p.firstSubject && list.indexOf(p.firstSubject) < 0) list.push(p.firstSubject);
  var els = Array.isArray(p.electives) ? p.electives : [];
  ELECTIVE_POOL.forEach(function (id) {
    if (els.indexOf(id) >= 0 && list.indexOf(id) < 0) list.push(id);
  });
  if (!list.length) return '未选科';
  return list.map(function (id) { return subjectShort(A, id); }).join('');
}

function trackText(A, p) {
  var mode = p.trackMode === '3+3' ? '3+3' : '3+1+2';
  var s = mode + ' 模式';
  if (mode === '3+1+2') {
    s += ' · 首选' + (p.firstSubject ? subjectName(A, p.firstSubject) : '未选');
  }
  var els = (Array.isArray(p.electives) ? p.electives : []).map(function (id) { return subjectName(A, id); });
  s += ' · 再选' + (els.length ? els.join('、') : '未选');
  var all = (Array.isArray(p.allSubjects) ? p.allSubjects : []).map(function (id) { return subjectName(A, id); });
  if (all.length) s += '（共 ' + all.length + ' 科：' + all.join('、') + '）';
  return s;
}

function goalText(p) {
  var g = p && p.goal ? p.goal : '未设置';
  if (p && p.goalNote) g += '（' + p.goalNote + '）';
  return g;
}

function weakText(A, p) {
  var list = (p && Array.isArray(p.weakSubjects) ? p.weakSubjects : []).map(function (id) { return subjectName(A, id); });
  return list.length ? list.join('、') : '暂无';
}

/* ---------------- 作息与进度工具 ---------------- */

function defaultSchedule() {
  return {
    schoolDays: [1, 2, 3, 4, 5],
    hasPhoneAtSchool: false,
    weekdayMinutes: 60,
    weekendMinutes: 120,
    schoolPaperMinutes: 40,
    focusCount: 3
  };
}

function sanitizeSchedule(s) {
  s = s && typeof s === 'object' ? s : {};
  var days = [];
  if (Array.isArray(s.schoolDays)) {
    s.schoolDays.forEach(function (d) {
      var n = Number(d);
      if (isFinite(n) && n >= 0 && n <= 6 && Math.floor(n) === n && days.indexOf(n) < 0) days.push(n);
    });
    days.sort(function (a, b) { return a - b; });
  } else {
    days = [1, 2, 3, 4, 5];
  }
  return {
    schoolDays: days,
    hasPhoneAtSchool: !!s.hasPhoneAtSchool,
    weekdayMinutes: clampInt(s.weekdayMinutes, 30, 240, 60),
    weekendMinutes: clampInt(s.weekendMinutes, 30, 360, 120),
    schoolPaperMinutes: clampInt(s.schoolPaperMinutes, 20, 120, 40),
    focusCount: clampInt(s.focusCount, 1, 5, 3)
  };
}

function scheduleSummary(p) {
  var s = sanitizeSchedule(p && p.schedule);
  var sd = s.schoolDays.length
    ? s.schoolDays.map(function (d) { return WEEK_NAMES[d]; }).join('、')
    : '未设置（每天按非在校日安排）';
  return '在校日：' + sd +
    '；在校可用手机：' + (s.hasPhoneAtSchool ? '是' : '否') +
    '；能碰手机日 ' + s.weekdayMinutes + ' 分钟/天' +
    '；周末/非在校日 ' + s.weekendMinutes + ' 分钟/天' +
    '；在校无手机日纸质自学 ' + s.schoolPaperMinutes + ' 分钟/天' +
    '；每天主科 ' + s.focusCount + ' 门。';
}

function subjectChapters(A, subId) {
  try {
    var list = A && A.E && Array.isArray(A.E.subjects) ? A.E.subjects : [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === subId) {
        return Array.isArray(list[i].chapters) ? list[i].chapters : [];
      }
    }
  } catch (e) { /* ignore */ }
  return [];
}

function findChapter(chs, id) {
  if (!Array.isArray(chs) || !id) return null;
  for (var i = 0; i < chs.length; i++) {
    if (chs[i] && chs[i].id === id) return chs[i];
  }
  return null;
}

function firstChapterId(A, subId) {
  var chs = subjectChapters(A, subId);
  return chs.length && chs[0] ? String(chs[0].id || '') : '';
}

function isBuiltinSubject(id) { return BUILTINS.indexOf(id) >= 0; }

function isBuiltinWithChapters(A, subId) {
  return isBuiltinSubject(subId) && subjectChapters(A, subId).length > 0;
}

function clampLessonIndex(ch, idx) {
  var lessons = ch && Array.isArray(ch.lessons) ? ch.lessons : [];
  if (!lessons.length) return 0;
  var n = Number(idx);
  if (!isFinite(n)) n = 0;
  n = Math.floor(n);
  if (n < 0) n = 0;
  if (n >= lessons.length) n = lessons.length - 1;
  return n;
}

function chapterBook(ch) {
  if (ch && typeof ch.book === 'string' && ch.book.trim()) return ch.book.trim();
  var t = String((ch && ch.title) || '');
  if (/空间向量|直线和圆|圆锥曲线/.test(t)) return '选择性必修第一册';
  if (/导数|数列/.test(t)) return '选择性必修第二册';
  if (/计数原理|随机变量|成对数据/.test(t)) return '选择性必修第三册';
  if (/解三角形/.test(t)) return '必修第二册';
  if (ch && typeof ch.grade === 'string') {
    if (/高二/.test(ch.grade)) return '选择性必修第一册';
    if (/高三/.test(ch.grade)) return '高三总复习';
  }
  return '必修第一册';
}

function normalizeProgressEntry(A, subId, raw, builtin) {
  raw = raw && typeof raw === 'object' ? raw : {};
  var note = String(raw.note || '').trim().slice(0, 60);
  if (builtin) {
    var chs = subjectChapters(A, subId);
    if (!chs.length) return { chapterId: '', lessonIndex: 0, note: note };
    var ch = findChapter(chs, raw.chapterId) || chs[0];
    return {
      chapterId: String(ch.id || ''),
      lessonIndex: clampLessonIndex(ch, raw.lessonIndex),
      note: note
    };
  }
  return { chapterId: '', lessonIndex: 0, note: note };
}

function sanitizeScore(v) {
  if (v == null) return '';
  var s = String(v).trim();
  if (!s) return '';
  if (!/^\d{1,4}(\.\d{1,2})?$/.test(s)) return '';
  return s;
}

function chapterOptionsGrouped(A, chs, selectedId) {
  var groups = [], map = {}, i;
  for (i = 0; i < chs.length; i++) {
    var ch = chs[i];
    if (!ch) continue;
    var book = chapterBook(ch);
    if (!map[book]) { map[book] = []; groups.push(book); }
    map[book].push(ch);
  }
  return groups.map(function (book) {
    var opts = map[book].map(function (ch) {
      var title = ch.title || ch.id || '';
      return '<option value="' + esc(ch.id) + '"' + (ch.id === selectedId ? ' selected' : '') + '>' + esc(title) + '</option>';
    }).join('');
    return '<optgroup label="' + esc(book) + '">' + opts + '</optgroup>';
  }).join('');
}

function lessonOptions(ch, selectedIndex) {
  var lessons = ch && Array.isArray(ch.lessons) ? ch.lessons : [];
  if (!lessons.length) return '<option value="0">本章暂无细分课时（按整章学习）</option>';
  var idx = clampLessonIndex(ch, selectedIndex);
  return lessons.map(function (l, i) {
    var nm = (l && (l.name || l.title)) || ('第' + (i + 1) + '课时');
    return '<option value="' + i + '"' + (i === idx ? ' selected' : '') + '>第' + (i + 1) + '节 · ' + esc(nm) + '</option>';
  }).join('');
}

/* ---------------- 草稿与档案对象 ---------------- */

function deriveAllSubjects(trackMode, firstSubject, electives, customSubjects) {
  var all = ['chinese', 'math', 'english'];
  var els = Array.isArray(electives) ? electives : [];
  if (trackMode === '3+1+2' && firstSubject && all.indexOf(firstSubject) < 0) all.push(firstSubject);
  ELECTIVE_POOL.forEach(function (id) {
    if (els.indexOf(id) >= 0 && all.indexOf(id) < 0) all.push(id);
  });
  (Array.isArray(customSubjects) ? customSubjects : []).forEach(function (n) {
    if (n && all.indexOf(n) < 0) all.push(n);
  });
  return all;
}

function requiredElectives(trackMode) { return trackMode === '3+3' ? 3 : 2; }

function rebuildSubjectLists(A, d) {
  d.trackMode = d.trackMode === '3+3' ? '3+3' : '3+1+2';
  d.electives = ELECTIVE_POOL.filter(function (id) {
    return Array.isArray(d.electives) && d.electives.indexOf(id) >= 0;
  });
  if (d.trackMode === '3+1+2') {
    d.electives = d.electives.filter(function (id) { return FIRST_SUBJECTS.indexOf(id) < 0; });
    if (FIRST_SUBJECTS.indexOf(d.firstSubject) < 0) d.firstSubject = 'physics';
  } else {
    d.firstSubject = '';
  }
  d.customSubjects = uniqueStrings(d.customSubjects || []).slice(0, 4);
  d.allSubjects = deriveAllSubjects(d.trackMode, d.firstSubject, d.electives, d.customSubjects);
  d.weakSubjects = uniqueStrings(d.weakSubjects || []).filter(function (id) {
    return d.allSubjects.indexOf(id) >= 0;
  });
  if (!d.scores || typeof d.scores !== 'object') d.scores = {};
  if (!d.progress || typeof d.progress !== 'object') d.progress = {};
  var keys = [];
  d.allSubjects.concat(BUILTINS).forEach(function (id) {
    if (keys.indexOf(id) < 0) keys.push(id);
  });
  keys.forEach(function (id) {
    if (typeof d.scores[id] !== 'string') {
      d.scores[id] = d.scores[id] == null ? '' : String(d.scores[id]);
    }
    if (isBuiltinWithChapters(A, id)) {
      d.progress[id] = normalizeProgressEntry(A, id, d.progress[id], true);
    } else {
      var old = d.progress[id] || {};
      d.progress[id] = { chapterId: '', lessonIndex: 0, note: String(old.note || '') };
    }
  });
}

function freshDraft(A) {
  var d = {
    nickname: '',
    grade: '高一',
    stageMode: 'sync',
    examRegion: REGIONS[0],
    examDate: defaultExamDate(A),
    textbook: '人教版',
    trackMode: '3+1+2',
    firstSubject: 'physics',
    electives: ['chemistry', 'biology'],
    customSubjects: [],
    allSubjects: [],
    weakSubjects: [],
    goal: '稳步提分',
    goalNote: '',
    scores: {},
    progress: {},
    schedule: defaultSchedule(),
    _customInput: ''
  };
  rebuildSubjectLists(A, d);
  return d;
}

function draftFromProfile(A, p) {
  var d = freshDraft(A);
  if (!p || typeof p !== 'object') return d;
  d.nickname = String(p.nickname || '');
  d.grade = GRADES.indexOf(p.grade) >= 0 ? p.grade : d.grade;
  d.stageMode = STAGE_MODES.some(function (m) { return m.v === p.stageMode; }) ? p.stageMode : d.stageMode;
  d.examRegion = REGIONS.indexOf(p.examRegion) >= 0 ? p.examRegion : d.examRegion;
  d.examDate = isValidDate(p.examDate) ? p.examDate : d.examDate;
  d.textbook = TEXTBOOKS.indexOf(p.textbook) >= 0 ? p.textbook : d.textbook;
  d.trackMode = p.trackMode === '3+3' ? '3+3' : '3+1+2';
  d.firstSubject = d.trackMode === '3+3' ? '' : (FIRST_SUBJECTS.indexOf(p.firstSubject) >= 0 ? p.firstSubject : 'physics');
  d.electives = Array.isArray(p.electives) ? p.electives.slice() : [];
  if (d.trackMode === '3+1+2') d.electives = d.electives.filter(function (id) { return id !== d.firstSubject; }).slice(0, 2);
  else d.electives = d.electives.slice(0, 3);
  d.customSubjects = Array.isArray(p.customSubjects) ? p.customSubjects.slice() : [];
  if (Array.isArray(p.allSubjects)) {
    p.allSubjects.forEach(function (id) {
      if (!SUBJECT_NAMES[id] && d.customSubjects.indexOf(id) < 0) d.customSubjects.push(id);
    });
  }
  d.goal = GOAL_VALUES.indexOf(p.goal) >= 0 ? p.goal : d.goal;
  d.goalNote = String(p.goalNote || '');
  d.weakSubjects = Array.isArray(p.weakSubjects) ? p.weakSubjects.slice() : [];
  if (p.scores && typeof p.scores === 'object') {
    Object.keys(p.scores).forEach(function (k) {
      d.scores[k] = p.scores[k] == null ? '' : String(p.scores[k]);
    });
  }
  if (p.progress && typeof p.progress === 'object') {
    Object.keys(p.progress).forEach(function (k) {
      var v = p.progress[k] || {};
      d.progress[k] = { chapterId: String(v.chapterId || ''), lessonIndex: Number(v.lessonIndex) || 0, note: String(v.note || '') };
    });
  }
  d.schedule = sanitizeSchedule(p.schedule);
  rebuildSubjectLists(A, d);
  return d;
}

function buildProfileFromDraft(A, d, onboarded) {
  var trackMode = d.trackMode === '3+3' ? '3+3' : '3+1+2';
  var firstSubject = '';
  var electives = [];
  if (trackMode === '3+1+2') {
    firstSubject = FIRST_SUBJECTS.indexOf(d.firstSubject) >= 0 ? d.firstSubject : 'physics';
    electives = ELECTIVE_POOL.filter(function (id) {
      return Array.isArray(d.electives) && d.electives.indexOf(id) >= 0 && id !== firstSubject;
    }).slice(0, 2);
  } else {
    electives = ELECTIVE_POOL.filter(function (id) {
      return Array.isArray(d.electives) && d.electives.indexOf(id) >= 0;
    }).slice(0, 3);
  }
  var customSubjects = uniqueStrings(d.customSubjects || []).map(function (n) {
    return String(n).trim().slice(0, 12);
  }).filter(Boolean).slice(0, 4);
  var allSubjects = deriveAllSubjects(trackMode, firstSubject, electives, customSubjects);
  var weakSubjects = uniqueStrings(d.weakSubjects || []).filter(function (id) {
    return allSubjects.indexOf(id) >= 0;
  });
  var keyList = [];
  allSubjects.concat(BUILTINS).forEach(function (id) {
    if (keyList.indexOf(id) < 0) keyList.push(id);
  });
  var scores = {};
  var progress = {};
  keyList.forEach(function (id) {
    scores[id] = sanitizeScore(d.scores && d.scores[id]);
    var raw = d.progress && d.progress[id];
    if (isBuiltinWithChapters(A, id)) {
      progress[id] = normalizeProgressEntry(A, id, raw, true);
    } else {
      progress[id] = { chapterId: '', lessonIndex: 0, note: String(raw && raw.note || '').trim().slice(0, 60) };
    }
  });
  return {
    onboarded: !!onboarded,
    nickname: String(d.nickname || '').trim().slice(0, 12),
    grade: GRADES.indexOf(d.grade) >= 0 ? d.grade : '高一',
    stageMode: STAGE_MODES.some(function (m) { return m.v === d.stageMode; }) ? d.stageMode : 'sync',
    examRegion: REGIONS.indexOf(d.examRegion) >= 0 ? d.examRegion : REGIONS[0],
    trackMode: trackMode,
    firstSubject: firstSubject,
    electives: electives,
    allSubjects: allSubjects,
    customSubjects: customSubjects,
    textbook: TEXTBOOKS.indexOf(d.textbook) >= 0 ? d.textbook : '人教版',
    goal: GOAL_VALUES.indexOf(d.goal) >= 0 ? d.goal : '稳步提分',
    goalNote: String(d.goalNote || '').trim().slice(0, 60),
    examDate: isValidDate(d.examDate) ? d.examDate : defaultExamDate(A),
    weakSubjects: weakSubjects,
    scores: scores,
    progress: progress,
    schedule: sanitizeSchedule(d.schedule)
  };
}

function getProfile(A) {
  A = resolveA(A);
  if (!A || !A.s) return null;
  return A.s.pubProfile || null;
}

function ensureProfile(A) {
  A = resolveA(A);
  if (!A || !A.s) return null;
  if (A.s.pubProfile && typeof A.s.pubProfile === 'object') return A.s.pubProfile;
  var p = buildProfileFromDraft(A, freshDraft(A), false);
  A.s.pubProfile = p;
  if (typeof A.persist === 'function') {
    try { A.persist(); } catch (e) { /* ignore */ }
  }
  return p;
}

function getProfileSubjects(A, p) {
  var all = Array.isArray(p && p.allSubjects) ? p.allSubjects.slice() : [];
  var custom = Array.isArray(p && p.customSubjects) ? p.customSubjects : [];
  if (!all.length) {
    var tm = p && p.trackMode === '3+3' ? '3+3' : '3+1+2';
    all = deriveAllSubjects(tm, tm === '3+1+2' ? (p.firstSubject || 'physics') : '', Array.isArray(p.electives) ? p.electives : [], custom);
  }
  custom.forEach(function (n) { if (all.indexOf(n) < 0) all.push(n); });
  return all;
}

function progressSummary(A, p, sub) {
  var raw = (p && p.progress && p.progress[sub]) || {};
  if (isBuiltinWithChapters(A, sub)) {
    var chs = subjectChapters(A, sub);
    var ch = findChapter(chs, raw.chapterId);
    if (!ch) return '未设置进度（将从第一章开始）';
    var lessons = Array.isArray(ch.lessons) ? ch.lessons : [];
    var li = clampLessonIndex(ch, raw.lessonIndex);
    var ln = lessons[li] ? (lessons[li].name || lessons[li].title || '') : '';
    var text = chapterBook(ch) + ' · ' + (ch.title || ch.id);
    if (lessons.length) text += ' · 第' + (li + 1) + '节' + (ln ? ' ' + ln : '');
    if (raw.note) text += '（' + raw.note + '）';
    return text;
  }
  return raw.note ? String(raw.note) : '未填写（按通用学习任务安排）';
}

/* ---------------- 计划器衔接 ---------------- */

function recalcPlan(A, profile, mode) {
  var P = window.ZXPublicPlanner;
  if (!P) return false;
  var tried = false;
  if (mode === 'edit') {
    if (typeof P.regenerateFuture === 'function') {
      try { P.regenerateFuture(A, profile); return true; } catch (e) { tried = true; }
    }
    if (typeof P.generate === 'function') {
      try { P.generate(A, profile, { preserveTodayDone: true }); return true; } catch (e) { tried = true; }
    }
  } else if (mode === 'quick') {
    if (typeof P.generate === 'function') {
      try { P.generate(A, profile, { preserveTodayDone: true }); return true; } catch (e) { tried = true; }
    }
    if (typeof P.regenerateFuture === 'function') {
      try { P.regenerateFuture(A, profile); return true; } catch (e) { tried = true; }
    }
  } else {
    if (typeof P.generate === 'function') {
      try { P.generate(A, profile); return true; } catch (e) { tried = true; }
    }
    if (typeof P.regenerateFuture === 'function') {
      try { P.regenerateFuture(A, profile); return true; } catch (e) { tried = true; }
    }
  }
  if (tried && window.console && console.warn) console.warn('ZXPublicPlanner 调用失败，已保留当前档案与计划。');
  return false;
}

/* ---------------- 样式 ---------------- */

var CSS_TEXT = `
.zxp-mask{position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;background:rgba(10,42,36,.6);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;overflow:auto;-webkit-overflow-scrolling:touch;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;color:rgb(31,45,42);}
.zxp-wizard{width:100%;max-width:760px;max-height:94vh;background:#fff;border-radius:18px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 70px rgba(6,32,27,.34);box-sizing:border-box;text-align:left;}
.zxp-wizard *,.zxp-pc *,.zxp-card *{box-sizing:border-box;}
.zxp-head{padding:18px 22px 14px;background:linear-gradient(135deg,rgb(232,245,241),#fff 78%);border-bottom:1px solid rgb(220,232,227);flex:0 0 auto;}
.zxp-head-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;}
.zxp-kicker{font-size:12px;color:rgb(15,93,80);font-weight:700;letter-spacing:.5px;margin-bottom:4px;}
.zxp-title{margin:0;font-size:20px;line-height:1.35;color:rgb(15,93,80);font-weight:800;}
.zxp-progress{margin-top:12px;}
.zxp-bar{height:8px;border-radius:999px;background:rgb(232,245,241);overflow:hidden;}
.zxp-bar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,rgb(22,121,105),rgb(245,158,11));transition:width .25s ease;}
.zxp-progress-meta{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:6px;font-size:12px;color:rgb(91,113,108);font-weight:600;}
.zxp-body{flex:1 1 auto;overflow-y:auto;padding:18px 22px;display:flex;flex-direction:column;gap:14px;-webkit-overflow-scrolling:touch;min-height:0;}
.zxp-section{display:flex;flex-direction:column;gap:14px;}
.zxp-h3{margin:0;font-size:17px;line-height:1.4;color:rgb(31,45,42);font-weight:800;}
.zxp-h4{margin:6px 0 0;font-size:14px;color:rgb(15,93,80);font-weight:800;}
.zxp-muted{margin:0;font-size:12.5px;line-height:1.7;color:rgb(91,113,108);font-weight:500;}
.zxp-block{display:flex;flex-direction:column;gap:8px;}
.zxp-label{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:13px;font-weight:700;color:rgb(71,91,85);}
.zxp-count{font-size:12px;font-weight:700;padding:2px 8px;border-radius:999px;background:rgb(255,241,240);color:rgb(180,35,24);}
.zxp-count.is-ok{background:rgb(232,245,241);color:rgb(15,93,80);}
.zxp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;}
.zxp-grid-2{grid-template-columns:repeat(auto-fit,minmax(160px,1fr));}
.zxp-grid-3{grid-template-columns:repeat(3,minmax(0,1fr));}
.zxp-opt{position:relative;appearance:none;-webkit-appearance:none;width:100%;min-height:52px;padding:10px 26px 10px 12px;border:1.5px solid rgb(220,232,227);border-radius:12px;background:#fff;color:rgb(31,45,42);font:inherit;text-align:left;display:flex;flex-direction:column;gap:3px;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:border-color .15s,background .15s;}
.zxp-opt b{font-size:15px;font-weight:700;line-height:1.35;}
.zxp-opt small{font-size:12px;line-height:1.4;color:rgb(91,113,108);font-weight:500;}
.zxp-opt.is-on{border-color:rgb(22,121,105);background:rgb(232,245,241);box-shadow:0 0 0 1px rgb(22,121,105);}
.zxp-opt.is-on b{color:rgb(15,93,80);}
.zxp-opt.is-on::after{content:"✓";position:absolute;right:10px;top:9px;font-size:13px;font-weight:800;color:rgb(22,121,105);}
.zxp-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;align-items:start;}
.zxp-row-2{grid-template-columns:repeat(auto-fit,minmax(180px,1fr));}
.zxp-row-3{grid-template-columns:repeat(auto-fit,minmax(160px,1fr));}
.zxp-field{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:rgb(71,91,85);min-width:0;}
.zxp-input{display:block;width:100%;max-width:100%;min-width:0;height:42px;border:1px solid rgb(207,226,220);border-radius:10px;padding:0 12px;font-size:15px;line-height:1.4;color:rgb(31,45,42);background:#fff;box-sizing:border-box;font-family:inherit;outline:none;-webkit-appearance:none;appearance:none;}
select.zxp-input{padding-right:26px;}
.zxp-input:focus{border-color:rgb(22,121,105);box-shadow:0 0 0 3px rgba(22,121,105,.16);}
.zxp-chips{display:flex;flex-wrap:wrap;gap:8px;}
.zxp-chip{appearance:none;-webkit-appearance:none;border:1.5px solid rgb(220,232,227);background:#fff;color:rgb(31,45,42);font:inherit;font-size:14px;font-weight:600;min-height:40px;padding:7px 14px;border-radius:999px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:5px;line-height:1.3;-webkit-tap-highlight-color:transparent;transition:background .15s,border-color .15s;}.zxp-chip:not(.is-on):not(.is-weak):hover,.zxp-chip:not(.is-on):not(.is-weak):focus,.zxp-chip:not(.is-on):not(.is-weak):focus-visible{background:#e6f5f0 !important;color:#0f5c4d !important;border-color:#1f8a73 !important;}.zxp-chip.is-on:not(.is-weak):hover,.zxp-chip.is-on:not(.is-weak):focus,.zxp-chip.is-on:not(.is-weak):focus-visible{background:rgb(22,121,105) !important;color:#ffffff !important;border-color:rgb(22,121,105) !important;}.zxp-chip-static,.zxp-chip-static:hover,.zxp-chip-static:focus{background:rgb(247,251,250) !important;color:rgb(31,45,42) !important;}
.zxp-chip.is-on{background:rgb(22,121,105);border-color:rgb(22,121,105);color:#fff;}
.zxp-chip-static{background:rgb(247,251,250);border-color:rgb(220,232,227);cursor:default;font-weight:600;}
.zxp-chip.is-weak{border-color:rgb(245,158,11);background:rgb(255,251,235);color:rgb(146,64,14);}
.zxp-inline{display:flex;gap:8px;align-items:stretch;flex-wrap:wrap;}
.zxp-inline .zxp-input{flex:1 1 180px;}
.zxp-inline .zxp-btn{flex:0 0 auto;}
.zxp-tag{display:inline-flex;align-items:center;font-size:11.5px;line-height:1.35;padding:3px 8px;border-radius:999px;background:rgb(232,245,241);color:rgb(15,93,80);font-weight:700;}
.zxp-tag.is-orange{background:rgb(255,247,230);color:rgb(146,64,14);}
.zxp-subj-list{display:flex;flex-direction:column;gap:10px;}
.zxp-subj-card{border:1px solid rgb(220,232,227);border-radius:14px;padding:14px;background:#fff;display:flex;flex-direction:column;gap:10px;}
.zxp-subj-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;}
.zxp-subj-title{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:15px;min-width:0;}
.zxp-subj-title b{font-size:15px;color:rgb(31,45,42);}
.zxp-subj-body{min-width:0;}
.zxp-score-field{display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:600;color:rgb(91,113,108);width:140px;max-width:100%;flex:0 1 140px;}
.zxp-score-input{height:38px;width:100%;}
.zxp-guess-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;}
.zxp-explain{background:rgb(232,245,241);border:1px solid rgb(185,221,212);color:rgb(15,93,80);padding:10px 12px;border-radius:10px;font-size:13px;line-height:1.7;font-weight:600;}
.zxp-preview{border:1px solid rgb(220,232,227);border-radius:14px;padding:14px;background:rgb(248,251,250);display:flex;flex-direction:column;gap:10px;}
.zxp-preview-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:14px;}
.zxp-preview-line{font-size:13px;color:rgb(71,91,85);display:flex;flex-wrap:wrap;gap:6px;align-items:center;}
.zxp-info-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;}
.zxp-info{background:#fff;border:1px solid rgb(227,238,234);border-radius:10px;padding:9px 11px;display:flex;flex-direction:column;gap:3px;min-width:0;}
.zxp-info span{font-size:11.5px;color:rgb(91,113,108);font-weight:600;}
.zxp-info b{font-size:13.5px;color:rgb(31,45,42);line-height:1.5;word-break:break-word;overflow-wrap:anywhere;font-weight:700;}
.zxp-error{background:rgb(255,241,240);border:1px solid rgb(243,183,177);color:rgb(180,35,24);border-radius:10px;padding:10px 12px;font-size:13.5px;line-height:1.6;font-weight:700;}
.zxp-notice{background:rgb(232,245,241);border:1px solid rgb(185,221,212);color:rgb(15,93,80);border-radius:10px;padding:10px 12px;font-size:13px;line-height:1.6;font-weight:600;}
.zxp-switch-field{display:flex;align-items:center;gap:10px;border:1px solid rgb(220,232,227);border-radius:12px;padding:9px 12px;min-height:42px;font-size:13px;font-weight:600;color:rgb(31,45,42);background:rgb(248,251,250);cursor:pointer;}
.zxp-switch-field input{width:18px;height:18px;flex:0 0 auto;accent-color:rgb(22,121,105);margin:0;}
.zxp-switch-field span{display:flex;flex-direction:column;gap:2px;min-width:0;}
.zxp-switch-field small{font-size:11.5px;color:rgb(91,113,108);font-weight:500;}
.zxp-foot{flex:0 0 auto;padding:12px 22px;border-top:1px solid rgb(220,232,227);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:#fff;}
.zxp-foot-hint{flex:1 1 200px;min-width:0;font-size:12px;line-height:1.5;color:rgb(91,113,108);}
.zxp-foot-btns{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;flex:0 0 auto;}
.zxp-btn{appearance:none;-webkit-appearance:none;border:1px solid rgb(207,226,220);background:#fff;color:rgb(31,45,42);font:inherit;font-size:14px;font-weight:700;min-height:42px;padding:9px 16px;border-radius:12px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;line-height:1.3;text-align:center;box-sizing:border-box;-webkit-tap-highlight-color:transparent;transition:background .15s,border-color .15s,transform .1s;}
.zxp-btn:active{transform:scale(.98);}
.zxp-btn:disabled{opacity:.45;cursor:not-allowed;transform:none;}
.zxp-btn-primary{background:rgb(22,121,105);border-color:rgb(22,121,105);color:#fff;}
.zxp-btn-primary:hover{background:rgb(15,93,80);border-color:rgb(15,93,80);}
.zxp-btn-accent{background:rgb(245,158,11);border-color:rgb(245,158,11);color:#fff;}
.zxp-btn-accent:hover{background:rgb(217,119,6);border-color:rgb(217,119,6);}
.zxp-btn-soft{background:rgb(232,245,241);border-color:rgb(185,221,212);color:rgb(15,93,80);}
.zxp-btn-ghost{background:transparent;border-color:transparent;color:rgb(75,95,90);}
.zxp-btn-danger{background:rgb(190,45,35);border-color:rgb(190,45,35);color:#fff;}
.zxp-btn:focus-visible,.zxp-opt:focus-visible,.zxp-chip:focus-visible,.zxp-input:focus-visible{outline:2px solid rgb(22,121,105);outline-offset:2px;}
.zxp-skip{flex:0 0 auto;}
.zxp-card{background:#fff;border:1px solid rgb(220,232,227);border-radius:14px;color:rgb(31,45,42);}
.zxp-summary{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:14px 16px;margin:0 0 14px;box-shadow:0 2px 10px rgba(15,93,80,.05);font-family:inherit;}
.zxp-summary-main{flex:1 1 240px;min-width:0;display:flex;flex-direction:column;gap:8px;}
.zxp-summary-title{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:15px;font-weight:700;line-height:1.5;word-break:break-word;overflow-wrap:anywhere;}
.zxp-summary-dot{width:9px;height:9px;border-radius:50%;background:rgb(22,121,105);display:inline-block;flex:0 0 auto;}
.zxp-summary-meta{display:flex;flex-wrap:wrap;gap:8px;font-size:13px;font-weight:600;line-height:1.5;}
.zxp-summary-count{color:rgb(146,64,14);background:rgb(255,247,230);border:1px solid rgb(253,230,138);padding:3px 9px;border-radius:999px;}
.zxp-summary-plan{color:rgb(15,93,80);background:rgb(232,245,241);border:1px solid rgb(185,221,212);padding:3px 9px;border-radius:999px;}
.zxp-summary-actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;flex:0 1 auto;}
.zxp-pc{display:flex;flex-direction:column;gap:12px;font-family:inherit;color:rgb(31,45,42);}
.zxp-pc p{margin:0;font-size:13.5px;line-height:1.7;}
.zxp-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px;}
.zxp-actions .zxp-btn{flex:1 1 auto;min-width:140px;}
.zxp-prog-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;}
.zxp-prog-list li{display:flex;gap:8px;flex-wrap:wrap;align-items:baseline;font-size:13px;padding:9px 11px;border:1px solid rgb(220,232,227);border-radius:10px;background:rgb(248,251,250);line-height:1.6;}
.zxp-prog-list b{flex:0 0 auto;color:rgb(15,93,80);min-width:44px;}
.zxp-prog-list span{flex:1 1 160px;min-width:0;word-break:break-word;overflow-wrap:anywhere;color:rgb(47,66,60);}
.zxp-sched{background:rgb(232,245,241);border-radius:10px;padding:10px 12px;font-size:13px;line-height:1.7;color:rgb(15,93,80);word-break:break-word;overflow-wrap:anywhere;}
.zxp-qp-list{display:flex;flex-direction:column;gap:10px;}
.zxp-qp-row{display:flex;flex-direction:column;gap:8px;padding:11px 12px;border:1px solid rgb(220,232,227);border-radius:12px;background:rgb(248,251,250);}
.zxp-qp-name{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:14px;}
.zxp-qp-ctrl{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;}
.zxp-qp-ctrl .zxp-input{height:40px;}
@media (max-width:560px){
  .zxp-mask{padding:0;align-items:stretch;}
  .zxp-wizard{max-width:none;max-height:none;height:100%;border-radius:0;}
  .zxp-head{padding:14px 16px 12px;}
  .zxp-body{padding:14px 16px;}
  .zxp-foot{padding:10px 16px 14px;}
  .zxp-title{font-size:18px;}
  .zxp-skip{width:100%;}
  .zxp-foot-hint{display:none;}
  .zxp-foot-btns{width:100%;}
  .zxp-foot-btns .zxp-btn{flex:1 1 auto;min-width:110px;}
  .zxp-summary{padding:12px;}
  .zxp-summary-actions{width:100%;justify-content:stretch;}
  .zxp-summary-actions .zxp-btn{flex:1 1 40%;min-width:0;}
  .zxp-actions .zxp-btn{min-width:0;flex:1 1 40%;}
}
@media (max-width:340px){
  .zxp-grid-3{grid-template-columns:1fr;}
}
`;

function ensureStyle() {
  if (typeof document === 'undefined') return;
  if (document.getElementById('zxp-style')) return;
  var st = document.createElement('style');
  st.id = 'zxp-style';
  st.textContent = CSS_TEXT;
  (document.head || document.documentElement).appendChild(st);
}

/* ---------------- 引导向导 ---------------- */

function openWizard(A, isEdit) {
  A = resolveA(A);
  if (!A || !A.s || typeof document === 'undefined' || !document.body) return;
  ensureStyle();
  if (overlayEl) closeOverlay();
  var existing = A.s.pubProfile && typeof A.s.pubProfile === 'object' ? A.s.pubProfile : null;
  var edit = !!(isEdit && existing);
  state = {
    A: A,
    isEdit: edit,
    step: 0,
    draft: existing ? draftFromProfile(A, existing) : freshDraft(A),
    error: '',
    notice: ''
  };
  overlayEl = document.createElement('div');
  overlayEl.className = 'zxp-mask';
  overlayEl.setAttribute('data-zxp-wizard', '1');
  overlayEl.addEventListener('click', onOverlayClick);
  document.body.appendChild(overlayEl);
  renderWizard(true);
}

function closeOverlay() {
  if (overlayEl && overlayEl.parentNode) overlayEl.parentNode.removeChild(overlayEl);
  overlayEl = null;
  state = null;
}

function renderWizard(resetScroll) {
  if (!overlayEl || !state) return;
  var oldBody = overlayEl.querySelector('.zxp-body');
  var oldTop = oldBody ? oldBody.scrollTop : 0;
  overlayEl.innerHTML = wizardHtml(state);
  var newBody = overlayEl.querySelector('.zxp-body');
  if (newBody && !resetScroll) newBody.scrollTop = oldTop;
}

function wizardHtml(st) {
  var step = st.step;
  var names = ['基本情况', '选科与薄弱项', '各科真实进度', '作息与计划预览'];
  var pct = Math.round(((step + 1) / 4) * 100);
  var body = '';
  if (step === 0) body = stepBasicHtml(st);
  else if (step === 1) body = stepTrackHtml(st);
  else if (step === 2) body = stepProgressHtml(st);
  else body = stepScheduleHtml(st);
  var isLast = step === 3;
  var skipBtn = st.isEdit
    ? '<button type="button" class="zxp-btn zxp-btn-ghost zxp-skip" data-pf-act="cancelEdit">取消</button>'
    : '<button type="button" class="zxp-btn zxp-btn-accent zxp-skip" data-pf-act="sample">先随便逛逛（体验示例档案）</button>';
  var nextBtn = isLast
    ? '<button type="button" class="zxp-btn zxp-btn-primary" data-pf-act="finish">' + (st.isEdit ? '保存修改并重排计划' : '生成我的专属每日计划') + '</button>'
    : '<button type="button" class="zxp-btn zxp-btn-primary" data-pf-act="next">下一步</button>';
  return '<div class="zxp-wizard" role="dialog" aria-modal="true" aria-label="专属学习档案向导">' +
    '<div class="zxp-head">' +
      '<div class="zxp-head-top">' +
        '<div>' +
          '<div class="zxp-kicker">《学习之路》全国公开版 · 专属每日计划</div>' +
          '<h2 class="zxp-title">' + (st.isEdit ? '修改我的学习档案' : '先花 1 分钟，生成你的专属每日计划') + '</h2>' +
        '</div>' + skipBtn +
      '</div>' +
      '<div class="zxp-progress">' +
        '<div class="zxp-bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="zxp-progress-meta"><span>第 ' + (step + 1) + ' / 4 步 · ' + names[step] + '</span><span>档案只保存在本机，随时可改</span></div>' +
      '</div>' +
    '</div>' +
    '<div class="zxp-body">' +
      body +
      (st.error ? '<div class="zxp-error" role="alert">' + esc(st.error) + '</div>' : '') +
      (st.notice ? '<div class="zxp-notice">' + esc(st.notice) + '</div>' : '') +
    '</div>' +
    '<div class="zxp-foot">' +
      '<div class="zxp-foot-hint">' + esc(footHint(step)) + '</div>' +
      '<div class="zxp-foot-btns">' +
        '<button type="button" class="zxp-btn" data-pf-act="prev"' + (step === 0 ? ' disabled' : '') + '>上一步</button>' + nextBtn +
      '</div>' +
    '</div>' +
  '</div>';
}

function footHint(step) {
  if (step === 0) return '昵称可不填真名；档案只保存在本机，不会上传，也不需要注册账号。';
  if (step === 1) return '选科只用于安排学习计划；再选科目数量必须恰好符合模式要求。';
  if (step === 2) return '进度越真实，计划越贴合你；之后每天都能在档案中心快速更新。';
  return '生成后可在“计划”页手动增删任务；无手机日的纸质任务可打印 A4 打勾完成。';
}

function optionsHtml(list, selected) {
  return list.map(function (o) {
    return '<option value="' + esc(o) + '"' + (o === selected ? ' selected' : '') + '>' + esc(o) + '</option>';
  }).join('');
}

function stepBasicHtml(st) {
  var d = st.draft;
  var gradeDesc = { '高一': '打基础，跟新课', '高二': '选科后，稳步推进', '高三': '一轮二轮，冲刺高考' };
  return '<div class="zxp-section">' +
    '<h3 class="zxp-h3">① 基本情况</h3>' +
    '<p class="zxp-muted">先了解你的年级和考试安排，用来倒排每天的任务量。</p>' +
    '<div class="zxp-block">' +
      '<div class="zxp-label">年级</div>' +
      '<div class="zxp-grid zxp-grid-3">' + GRADES.map(function (g) {
        return '<button type="button" class="zxp-opt' + (d.grade === g ? ' is-on' : '') + '" data-pf-pick="grade" data-pf-val="' + g + '"><b>' + g + '</b><small>' + gradeDesc[g] + '</small></button>';
      }).join('') + '</div>' +
    '</div>' +
    '<div class="zxp-block">' +
      '<div class="zxp-label">当前阶段</div>' +
      '<div class="zxp-grid">' + STAGE_MODES.map(function (m) {
        return '<button type="button" class="zxp-opt' + (d.stageMode === m.v ? ' is-on' : '') + '" data-pf-pick="stageMode" data-pf-val="' + m.v + '"><b>' + m.t + '</b><small>' + m.d + '</small></button>';
      }).join('') + '</div>' +
    '</div>' +
    '<div class="zxp-row">' +
      '<label class="zxp-field">所在考区<select class="zxp-input" data-pf-field="examRegion">' + optionsHtml(REGIONS, d.examRegion) + '</select></label>' +
      '<label class="zxp-field">下一次大考日期<input class="zxp-input" type="date" data-pf-field="examDate" value="' + esc(d.examDate) + '"></label>' +
      '<label class="zxp-field">教材版本<select class="zxp-input" data-pf-field="textbook">' + optionsHtml(TEXTBOOKS, d.textbook) + '</select></label>' +
      '<label class="zxp-field">昵称（选填，可不填真名）<input class="zxp-input" type="text" maxlength="12" data-pf-field="nickname" value="' + esc(d.nickname) + '" placeholder="同学"></label>' +
    '</div>' +
    '<p class="zxp-muted">所有档案只保存在本机浏览器里，不会上传，也不需要注册账号。</p>' +
  '</div>';
}

function stepTrackHtml(st) {
  var A = st.A, d = st.draft;
  var need = requiredElectives(d.trackMode);
  var pool = d.trackMode === '3+1+2'
    ? ELECTIVE_POOL.filter(function (id) { return id !== d.firstSubject && FIRST_SUBJECTS.indexOf(id) < 0; })
    : ELECTIVE_POOL;
  var chosen = d.electives.length;
  return '<div class="zxp-section">' +
    '<h3 class="zxp-h3">② 选科与薄弱项</h3>' +
    '<p class="zxp-muted">按你所在省份的高考模式选择，系统会自动算出全部高考科目。</p>' +
    '<div class="zxp-block">' +
      '<div class="zxp-label">选科模式</div>' +
      '<div class="zxp-grid zxp-grid-2">' +
        '<button type="button" class="zxp-opt' + (d.trackMode === '3+1+2' ? ' is-on' : '') + '" data-pf-pick="trackMode" data-pf-val="3+1+2"><b>3+1+2 模式</b><small>首选物理/历史，再选 2 门</small></button>' +
        '<button type="button" class="zxp-opt' + (d.trackMode === '3+3' ? ' is-on' : '') + '" data-pf-pick="trackMode" data-pf-val="3+3"><b>3+3 模式</b><small>不分首选，从 6 科中选 3 门</small></button>' +
      '</div>' +
    '</div>' +
    (d.trackMode === '3+1+2'
      ? '<div class="zxp-block">' +
          '<div class="zxp-label">首选科目（二选一）</div>' +
          '<div class="zxp-chips">' + FIRST_SUBJECTS.map(function (id) {
            return '<button type="button" class="zxp-chip' + (d.firstSubject === id ? ' is-on' : '') + '" data-pf-pick="firstSubject" data-pf-val="' + id + '">' + esc(subjectName(A, id)) + '</button>';
          }).join('') + '</div>' +
        '</div>'
      : '') +
    '<div class="zxp-block">' +
      '<div class="zxp-label">再选科目 <span class="zxp-count' + (chosen === need ? ' is-ok' : '') + '">已选 ' + chosen + ' / ' + need + ' 门</span></div>' +
      '<div class="zxp-chips">' + pool.map(function (id) {
        var on = d.electives.indexOf(id) >= 0;
        return '<button type="button" class="zxp-chip' + (on ? ' is-on' : '') + '" data-pf-toggle="electives" data-pf-val="' + id + '" aria-pressed="' + on + '">' + esc(subjectName(A, id)) + '</button>';
      }).join('') + '</div>' +
      '<p class="zxp-muted">' + (d.trackMode === '3+1+2'
        ? '再选科目从化学、生物、地理、政治中恰好选 2 门。'
        : '再选科目从物理、化学、生物、历史、地理、政治中恰好选 3 门。') + '</p>' +
    '</div>' +
    '<div class="zxp-block">' +
      '<div class="zxp-label">自定义科目（选填，如信息、竞赛等）</div>' +
      '<div class="zxp-inline">' +
        '<input class="zxp-input" type="text" maxlength="12" data-pf-field="customInput" value="' + esc(d._customInput || '') + '" placeholder="输入科目名，最多 4 个">' +
        '<button type="button" class="zxp-btn" data-pf-act="addCustom">添加</button>' +
      '</div>' +
      (d.customSubjects.length
        ? '<div class="zxp-chips">' + d.customSubjects.map(function (n) {
            return '<button type="button" class="zxp-chip is-on" data-pf-toggle="customDel" data-pf-val="' + esc(n) + '" title="点击移除">' + esc(n) + ' ×</button>';
          }).join('') + '</div>'
        : '') +
    '</div>' +
    '<div class="zxp-block">' +
      '<div class="zxp-label">高考科目（自动生成）</div>' +
      '<div class="zxp-chips">' + d.allSubjects.map(function (id) {
        return '<span class="zxp-chip zxp-chip-static">' + esc(subjectName(A, id)) + '</span>';
      }).join('') + '</div>' +
    '</div>' +
    '<div class="zxp-block">' +
      '<div class="zxp-label">薄弱科目（多选，可不选）</div>' +
      '<div class="zxp-chips">' + d.allSubjects.map(function (id) {
        var on = d.weakSubjects.indexOf(id) >= 0;
        return '<button type="button" class="zxp-chip' + (on ? ' is-on' : '') + '" data-pf-toggle="weak" data-pf-val="' + esc(id) + '" aria-pressed="' + on + '">' + esc(subjectName(A, id)) + '</button>';
      }).join('') + '</div>' +
      '<p class="zxp-muted">薄弱科目会在每日计划中优先安排，各科轮换时也更早轮到。</p>' +
    '</div>' +
  '</div>';
}

function subjectProgressCardHtml(A, d, subId) {
  var name = subjectName(A, subId);
  var builtin = isBuiltinWithChapters(A, subId);
  var entry = d.progress[subId] || { chapterId: '', lessonIndex: 0, note: '' };
  var score = d.scores[subId] != null ? d.scores[subId] : '';
  var bodyHtml;
  if (builtin) {
    var chs = subjectChapters(A, subId);
    var ch = findChapter(chs, entry.chapterId) || chs[0];
    var li = clampLessonIndex(ch, entry.lessonIndex);
    bodyHtml = '<div class="zxp-row zxp-row-2">' +
      '<label class="zxp-field">学到哪一章<select class="zxp-input" data-pf-progress-chapter="' + esc(subId) + '">' + chapterOptionsGrouped(A, chs, ch.id) + '</select></label>' +
      '<label class="zxp-field">学到第几节<select class="zxp-input" data-pf-progress-lesson="' + esc(subId) + '">' + lessonOptions(ch, li) + '</select></label>' +
    '</div>';
  } else {
    bodyHtml = '<label class="zxp-field">学到哪了' +
      '<input class="zxp-input" type="text" maxlength="60" data-pf-progress-note="' + esc(subId) + '" value="' + esc(entry.note || '') + '" placeholder="例：必修下册第3单元 / 选修一第2章">' +
    '</label>';
  }
  var tag = builtin
    ? '<span class="zxp-tag">内置课程 · 人教章节</span>'
    : '<span class="zxp-tag is-orange">自定义进度科目（按你填的课本进度安排）</span>';
  return '<div class="zxp-subj-card">' +
    '<div class="zxp-subj-head">' +
      '<div class="zxp-subj-title"><b>' + esc(name) + '</b>' + tag + '</div>' +
      '<label class="zxp-score-field">当前分数（选填）' +
        '<input class="zxp-input zxp-score-input" type="number" inputmode="decimal" min="0" step="1" data-pf-score="' + esc(subId) + '" value="' + esc(score) + '" placeholder="选填，可不填">' +
      '</label>' +
    '</div>' +
    '<div class="zxp-subj-body">' + bodyHtml + '</div>' +
  '</div>';
}

function stepProgressHtml(st) {
  var A = st.A, d = st.draft;
  return '<div class="zxp-section">' +
    '<h3 class="zxp-h3">③ 各科真实进度</h3>' +
    '<p class="zxp-muted">告诉系统“你学到哪了”，计划才不会从第一章重复排起。内置课程为数学、物理、化学、地理；语文、英语、生物、历史、政治为自定义进度科目（按你填的课本进度安排）。</p>' +
    '<div class="zxp-block">' +
      '<div class="zxp-label">你的目标（四选一）</div>' +
      '<div class="zxp-grid">' + GOALS.map(function (g) {
        return '<button type="button" class="zxp-opt' + (d.goal === g.v ? ' is-on' : '') + '" data-pf-pick="goal" data-pf-val="' + esc(g.v) + '"><b>' + esc(g.v) + '</b><small>' + esc(g.d) + '</small></button>';
      }).join('') + '</div>' +
      '<label class="zxp-field" style="margin-top:6px">自定义目标（选填）' +
        '<input class="zxp-input" type="text" maxlength="60" data-pf-field="goalNote" value="' + esc(d.goalNote || '') + '" placeholder="例：数学期末提高20分 / 每天坚持整理错题">' +
      '</label>' +
    '</div>' +
    '<div class="zxp-block zxp-guess-head">' +
      '<div>' +
        '<div class="zxp-label">各科“学到哪了”</div>' +
        '<p class="zxp-muted">当前分数选填，不填也能生成计划；默认全部留空。</p>' +
      '</div>' +
      '<button type="button" class="zxp-btn zxp-btn-soft" data-pf-act="recommend">一键按年级推荐起始进度</button>' +
    '</div>' +
    '<div class="zxp-subj-list">' + d.allSubjects.map(function (id) {
      return subjectProgressCardHtml(A, d, id);
    }).join('') + '</div>' +
    '<p class="zxp-muted">进度随时可以在首页“查看/改档案与进度 → 快速更新今日进度”里修改。</p>' +
  '</div>';
}

function previewSubjects(d, focusCount) {
  var picks = [];
  var max = Math.min(Math.max(1, Number(focusCount) || 3), d.allSubjects.length);
  d.weakSubjects.forEach(function (id) {
    if (picks.length < max && d.allSubjects.indexOf(id) >= 0 && picks.indexOf(id) < 0) picks.push(id);
  });
  d.allSubjects.forEach(function (id) {
    if (picks.length < max && picks.indexOf(id) < 0) picks.push(id);
  });
  return picks;
}

function previewHtml(A, d) {
  var s = sanitizeSchedule(d.schedule);
  var today = todayStr(A);
  var dayIdx = weekdayOf(today);
  var isSchool = s.schoolDays.indexOf(dayIdx) >= 0;
  var kind = isSchool ? (s.hasPhoneAtSchool ? 'digital' : 'paper') : 'digital';
  var minutes = isSchool ? (s.hasPhoneAtSchool ? s.weekdayMinutes : s.schoolPaperMinutes) : s.weekendMinutes;
  var modeText = kind === 'paper' ? '纸质自学任务（可打印 A4）' : '软件内课程与刷题';
  var kindTag = kind === 'paper' ? '在校无手机日 · 纸质自学' : (isSchool ? '在校日 · 可用手机' : '非在校日/周末 · 软件学习');
  var picks = previewSubjects(d, s.focusCount);
  var cd = countdownInfo(A, d.examDate);
  var advice;
  if (kind === 'paper') {
    advice = '今天是在校无手机日：系统会排约 ' + minutes + ' 分钟可在纸上完成的自学任务（可打印 A4），周末/回家再自动排软件内课程和刷题。';
  } else if (isSchool) {
    advice = '今天是在校日且可以用手机：安排约 ' + minutes + ' 分钟的软件内微课、刷题与错题回顾。';
  } else {
    advice = '今天是非在校日/周末：安排约 ' + minutes + ' 分钟的软件内课程、刷题和错题整理。';
  }
  var chips = picks.length
    ? picks.map(function (id) {
        var weak = d.weakSubjects.indexOf(id) >= 0;
        return '<span class="zxp-chip zxp-chip-static' + (weak ? ' is-weak' : '') + '">' + esc(subjectName(A, id)) + (weak ? ' · 薄弱优先' : '') + '</span>';
      }).join('')
    : '<span class="zxp-muted">请先完成选科，系统会自动安排主科。</span>';
  return '<div class="zxp-preview">' +
    '<div class="zxp-preview-head"><b>今日计划预览（' + esc(weekdayName(dayIdx)) + '）</b><span class="zxp-tag' + (kind === 'paper' ? ' is-orange' : '') + '">' + esc(kindTag) + '</span></div>' +
    '<div class="zxp-info-grid">' +
      '<div class="zxp-info"><span>学习方式</span><b>' + esc(modeText) + '</b></div>' +
      '<div class="zxp-info"><span>可用时长</span><b>' + esc(String(minutes)) + ' 分钟</b></div>' +
      '<div class="zxp-info"><span>主科数量</span><b>' + esc(String(picks.length)) + ' 门</b></div>' +
      '<div class="zxp-info"><span>距下次大考</span><b>' + esc(cd.long) + '</b></div>' +
    '</div>' +
    '<div class="zxp-preview-line">预计今日主科：' + chips + '</div>' +
    '<p class="zxp-muted">' + esc(advice) + '</p>' +
  '</div>';
}

function stepScheduleHtml(st) {
  var A = st.A;
  var s = sanitizeSchedule(st.draft.schedule);
  return '<div class="zxp-section">' +
    '<h3 class="zxp-h3">④ 作息与使用条件</h3>' +
    '<p class="zxp-muted">按你在校的真实情况设置，住校无手机也能安排纸上任务，不会因为摸不到手机而断更。</p>' +
    '<div class="zxp-block">' +
      '<div class="zxp-label">在校日（多选，周一至周日）</div>' +
      '<div class="zxp-chips">' + WEEK_DAYS.map(function (w) {
        var on = s.schoolDays.indexOf(w.v) >= 0;
        return '<button type="button" class="zxp-chip' + (on ? ' is-on' : '') + '" data-pf-toggle="schoolDays" data-pf-val="' + w.v + '" aria-pressed="' + on + '">' + w.t + '</button>';
      }).join('') + '</div>' +
    '</div>' +
    '<div class="zxp-row zxp-row-2">' +
      '<label class="zxp-switch-field">' +
        '<input type="checkbox" data-pf-field="hasPhoneAtSchool"' + (s.hasPhoneAtSchool ? ' checked' : '') + '>' +
        '<span><b>在校可以用手机</b><small>住校无手机的同学不要勾选</small></span>' +
      '</label>' +
      '<label class="zxp-field">每天主科数' +
        '<select class="zxp-input" data-pf-field="focusCount">' +
          [1, 2, 3, 4, 5].map(function (n) {
            return '<option value="' + n + '"' + (Number(s.focusCount) === n ? ' selected' : '') + '>' + n + ' 门</option>';
          }).join('') +
        '</select>' +
      '</label>' +
    '</div>' +
    '<div class="zxp-row zxp-row-3">' +
      '<label class="zxp-field">能碰手机日每天分钟（30~240）<input class="zxp-input" type="number" inputmode="numeric" min="30" max="240" step="5" data-pf-field="weekdayMinutes" value="' + esc(String(s.weekdayMinutes)) + '"></label>' +
      '<label class="zxp-field">周末/非在校日每天分钟（30~360）<input class="zxp-input" type="number" inputmode="numeric" min="30" max="360" step="10" data-pf-field="weekendMinutes" value="' + esc(String(s.weekendMinutes)) + '"></label>' +
      '<label class="zxp-field">在校无手机日纸质自学分钟（20~120）<input class="zxp-input" type="number" inputmode="numeric" min="20" max="120" step="5" data-pf-field="schoolPaperMinutes" value="' + esc(String(s.schoolPaperMinutes)) + '"></label>' +
    '</div>' +
    '<div class="zxp-explain">在校无手机的日子我们会自动排纸上完成的自学任务（可打印 A4），回家/周末自动排软件内课程和刷题。</div>' +
    '<div id="zxp-preview">' + previewHtml(A, st.draft) + '</div>' +
  '</div>';
}

function clearError(st) {
  if (!st || !st.error) return;
  st.error = '';
  if (overlayEl) {
    var el = overlayEl.querySelector('.zxp-error');
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }
}

function refreshPreview(st) {
  if (!overlayEl || !st || st.step !== 3) return;
  var el = overlayEl.querySelector('#zxp-preview');
  if (el) el.innerHTML = previewHtml(st.A, st.draft);
}

function findElByAttr(root, attr, val) {
  if (!root) return null;
  var list = root.querySelectorAll('[' + attr + ']');
  for (var i = 0; i < list.length; i++) {
    if (list[i].getAttribute(attr) === val) return list[i];
  }
  return null;
}

function applyFieldEvent(st, t, isChange) {
  var d = st.draft;
  if (!d) return;
  clearError(st);
  if (t.hasAttribute('data-pf-field')) {
    var f = t.getAttribute('data-pf-field');
    if (f === 'customInput') {
      d._customInput = t.value;
    } else if (f === 'nickname' || f === 'examDate' || f === 'examRegion' || f === 'textbook' || f === 'goalNote') {
      d[f] = t.value;
    } else if (f === 'hasPhoneAtSchool') {
      d.schedule.hasPhoneAtSchool = !!t.checked;
      refreshPreview(st);
    } else if (f === 'focusCount') {
      var fcn = parseInt(t.value, 10);
      if (isFinite(fcn)) d.schedule.focusCount = fcn;
      if (isChange) {
        var c1 = sanitizeSchedule(d.schedule);
        d.schedule.focusCount = c1.focusCount;
        t.value = String(c1.focusCount);
      }
      refreshPreview(st);
    } else if (f === 'weekdayMinutes' || f === 'weekendMinutes' || f === 'schoolPaperMinutes') {
      var raw = String(t.value).trim();
      var n = Number(raw);
      if (raw !== '' && isFinite(n)) d.schedule[f] = n;
      if (isChange) {
        var c2 = sanitizeSchedule(d.schedule);
        d.schedule = c2;
        t.value = String(c2[f]);
      }
      refreshPreview(st);
    }
    return;
  }
  if (t.hasAttribute('data-pf-score')) {
    d.scores[t.getAttribute('data-pf-score')] = t.value;
    return;
  }
  if (t.hasAttribute('data-pf-progress-chapter')) {
    var sub = t.getAttribute('data-pf-progress-chapter');
    var chs = subjectChapters(st.A, sub);
    var ch = findChapter(chs, t.value) || chs[0];
    if (!ch) return;
    if (!d.progress[sub]) d.progress[sub] = { chapterId: '', lessonIndex: 0, note: '' };
    if (d.progress[sub].chapterId !== ch.id) {
      d.progress[sub].chapterId = ch.id;
      d.progress[sub].lessonIndex = 0;
    }
    var ls = findElByAttr(overlayEl, 'data-pf-progress-lesson', sub);
    if (ls) ls.innerHTML = lessonOptions(ch, d.progress[sub].lessonIndex);
    return;
  }
  if (t.hasAttribute('data-pf-progress-lesson')) {
    var sub2 = t.getAttribute('data-pf-progress-lesson');
    var chs2 = subjectChapters(st.A, sub2);
    var ch2 = findChapter(chs2, d.progress[sub2] && d.progress[sub2].chapterId) || chs2[0];
    if (!ch2) return;
    if (!d.progress[sub2]) d.progress[sub2] = { chapterId: ch2.id, lessonIndex: 0, note: '' };
    d.progress[sub2].lessonIndex = clampLessonIndex(ch2, Number(t.value));
    return;
  }
  if (t.hasAttribute('data-pf-progress-note')) {
    var sub3 = t.getAttribute('data-pf-progress-note');
    if (!d.progress[sub3]) d.progress[sub3] = { chapterId: '', lessonIndex: 0, note: '' };
    d.progress[sub3].chapterId = '';
    d.progress[sub3].lessonIndex = 0;
    d.progress[sub3].note = t.value;
  }
}

function syncDomToDraft() {
  if (!overlayEl || !state) return;
  var st = state, d = st.draft, i;
  var fields = overlayEl.querySelectorAll('[data-pf-field]');
  for (i = 0; i < fields.length; i++) {
    var t = fields[i], f = t.getAttribute('data-pf-field');
    if (f === 'hasPhoneAtSchool') d.schedule.hasPhoneAtSchool = !!t.checked;
    else if (f === 'focusCount') {
      var n = parseInt(t.value, 10);
      if (isFinite(n)) d.schedule.focusCount = n;
    } else if (f === 'weekdayMinutes' || f === 'weekendMinutes' || f === 'schoolPaperMinutes') {
      var raw = String(t.value).trim();
      if (raw !== '' && isFinite(Number(raw))) d.schedule[f] = Number(raw);
    } else if (f === 'customInput') {
      d._customInput = t.value;
    } else {
      d[f] = t.value;
    }
  }
  var chSels = overlayEl.querySelectorAll('[data-pf-progress-chapter]');
  for (i = 0; i < chSels.length; i++) {
    var cs = chSels[i], sub = cs.getAttribute('data-pf-progress-chapter');
    var chs = subjectChapters(st.A, sub);
    var ch = findChapter(chs, cs.value) || chs[0];
    if (!ch) continue;
    if (!d.progress[sub]) d.progress[sub] = { chapterId: '', lessonIndex: 0, note: '' };
    if (d.progress[sub].chapterId !== ch.id) {
      d.progress[sub].chapterId = ch.id;
      d.progress[sub].lessonIndex = 0;
      var lsDom = findElByAttr(overlayEl, 'data-pf-progress-lesson', sub);
      if (lsDom) lsDom.innerHTML = lessonOptions(ch, 0);
    }
  }
  var lSels = overlayEl.querySelectorAll('[data-pf-progress-lesson]');
  for (i = 0; i < lSels.length; i++) {
    var lsel = lSels[i], subL = lsel.getAttribute('data-pf-progress-lesson');
    var chsL = subjectChapters(st.A, subL);
    var chL = findChapter(chsL, d.progress[subL] && d.progress[subL].chapterId) || chsL[0];
    if (!chL) continue;
    if (!d.progress[subL]) d.progress[subL] = { chapterId: chL.id, lessonIndex: 0, note: '' };
    if (lsel.options && lsel.options.length) {
      d.progress[subL].lessonIndex = clampLessonIndex(chL, parseInt(lsel.value, 10));
    }
  }
  var notes = overlayEl.querySelectorAll('[data-pf-progress-note]');
  for (i = 0; i < notes.length; i++) {
    var nt = notes[i], subN = nt.getAttribute('data-pf-progress-note');
    if (!d.progress[subN]) d.progress[subN] = { chapterId: '', lessonIndex: 0, note: '' };
    d.progress[subN].chapterId = '';
    d.progress[subN].lessonIndex = 0;
    d.progress[subN].note = nt.value;
  }
  var scores = overlayEl.querySelectorAll('[data-pf-score]');
  for (i = 0; i < scores.length; i++) {
    var sc = scores[i];
    d.scores[sc.getAttribute('data-pf-score')] = sc.value;
  }
  d.schedule = sanitizeSchedule(d.schedule);
}

function onOverlayClick(e) {
  if (!state || !overlayEl) return;
  var target = e.target && e.target.closest ? e.target.closest('[data-pf-act],[data-pf-pick],[data-pf-toggle]') : null;
  if (!target || !overlayEl.contains(target)) return;
  if (target.disabled) return;
  syncDomToDraft();
  var act = target.getAttribute('data-pf-act');
  if (act) { handleWizardAction(act, target); return; }
  var pick = target.getAttribute('data-pf-pick');
  if (pick) { handlePick(pick, target.getAttribute('data-pf-val') || ''); return; }
  var toggle = target.getAttribute('data-pf-toggle');
  if (toggle) { handleToggle(toggle, target.getAttribute('data-pf-val') || ''); }
}

function setTrackMode(d, val) {
  var mode = val === '3+3' ? '3+3' : '3+1+2';
  if (d.trackMode === mode) return;
  d.trackMode = mode;
  if (mode === '3+3') {
    d.firstSubject = '';
    d.electives = (d.electives || []).filter(function (id) { return ELECTIVE_POOL.indexOf(id) >= 0; }).slice(0, 3);
  } else {
    if (FIRST_SUBJECTS.indexOf(d.firstSubject) < 0) d.firstSubject = 'physics';
    d.electives = (d.electives || []).filter(function (id) {
      return id !== d.firstSubject && FIRST_SUBJECTS.indexOf(id) < 0;
    }).slice(0, 2);
  }
}

function handlePick(pick, val) {
  if (!state) return;
  var A = state.A, d = state.draft;
  clearError(state);
  state.notice = '';
  if (pick === 'grade') {
    if (GRADES.indexOf(val) >= 0) d.grade = val;
  } else if (pick === 'stageMode') {
    if (STAGE_MODES.some(function (m) { return m.v === val; })) d.stageMode = val;
  } else if (pick === 'trackMode') {
    setTrackMode(d, val);
    rebuildSubjectLists(A, d);
  } else if (pick === 'firstSubject') {
    if (FIRST_SUBJECTS.indexOf(val) >= 0) {
      d.firstSubject = val;
      d.electives = d.electives.filter(function (id) { return id !== val && FIRST_SUBJECTS.indexOf(id) < 0; });
      rebuildSubjectLists(A, d);
    }
  } else if (pick === 'goal') {
    if (GOAL_VALUES.indexOf(val) >= 0) d.goal = val;
  }
  renderWizard();
}

function handleToggle(group, val) {
  if (!state) return;
  var A = state.A, d = state.draft;
  clearError(state);
  state.notice = '';
  if (group === 'electives') {
    var idx = d.electives.indexOf(val);
    var max = requiredElectives(d.trackMode);
    if (idx >= 0) {
      d.electives.splice(idx, 1);
    } else {
      if (d.electives.length >= max) {
        state.error = (d.trackMode === '3+3' ? '3+3' : '3+1+2') + ' 模式再选科目恰好选 ' + max + ' 门，请先取消一门再选。';
        renderWizard();
        return;
      }
      if (ELECTIVE_POOL.indexOf(val) < 0) { renderWizard(); return; }
      if (d.trackMode === '3+1+2' && FIRST_SUBJECTS.indexOf(val) >= 0) { renderWizard(); return; }
      d.electives.push(val);
    }
    rebuildSubjectLists(A, d);
  } else if (group === 'weak') {
    var wi = d.weakSubjects.indexOf(val);
    if (wi >= 0) d.weakSubjects.splice(wi, 1);
    else if (d.allSubjects.indexOf(val) >= 0) d.weakSubjects.push(val);
  } else if (group === 'schoolDays') {
    var n = Number(val);
    if (isFinite(n) && n >= 0 && n <= 6 && Math.floor(n) === n) {
      var si = d.schedule.schoolDays.indexOf(n);
      if (si >= 0) d.schedule.schoolDays.splice(si, 1);
      else d.schedule.schoolDays.push(n);
      d.schedule.schoolDays.sort(function (a, b) { return a - b; });
    }
  } else if (group === 'customDel') {
    d.customSubjects = d.customSubjects.filter(function (x) { return x !== val; });
    d.weakSubjects = d.weakSubjects.filter(function (x) { return x !== val; });
    delete d.progress[val];
    delete d.scores[val];
    rebuildSubjectLists(A, d);
  }
  renderWizard();
}

function addCustomSubject() {
  if (!state) return;
  var st = state, d = st.draft;
  var raw = String(d._customInput || '').trim();
  if (!raw) { st.error = '请先输入自定义科目的名称。'; renderWizard(); return; }
  if (raw.length > 12) { st.error = '自定义科目名称请控制在 12 个字以内。'; renderWizard(); return; }
  if (/[<>&"'\\]/.test(raw)) { st.error = '科目名称不能包含特殊符号。'; renderWizard(); return; }
  var existingNames = d.allSubjects.map(function (id) { return subjectName(st.A, id); });
  if (existingNames.indexOf(raw) >= 0 || d.customSubjects.indexOf(raw) >= 0) {
    st.error = '已有同名科目，请换一个名称。'; renderWizard(); return;
  }
  if (d.customSubjects.length >= 4) { st.error = '最多添加 4 个自定义科目。'; renderWizard(); return; }
  d.customSubjects.push(raw);
  d._customInput = '';
  rebuildSubjectLists(st.A, d);
  st.error = '';
  st.notice = '已添加自定义科目「' + raw + '」，下面可以为它填写进度和薄弱项。';
  renderWizard();
}

function recommendProgressForGrade() {
  if (!state) return;
  var st = state, A = st.A, d = st.draft;
  var grade = d.grade;
  var fellBack = false;
  d.allSubjects.forEach(function (sub) {
    if (!d.progress[sub]) d.progress[sub] = { chapterId: '', lessonIndex: 0, note: '' };
    if (isBuiltinWithChapters(A, sub)) {
      var chs = subjectChapters(A, sub);
      var pick = null;
      if (grade === '高二') {
        pick = null;
        for (var i = 0; i < chs.length; i++) {
          if (/选择性必修第一册|选必一/.test(chapterBook(chs[i]))) { pick = chs[i]; break; }
        }
        if (!pick) {
          for (var j = 0; j < chs.length; j++) {
            if (/选择性必修第二册|选必二/.test(chapterBook(chs[j]))) { pick = chs[j]; break; }
          }
        }
        if (!pick) { fellBack = true; pick = chs[0] || null; }
      } else if (grade === '高三') {
        pick = chs[0] || null;
      } else {
        for (var k = 0; k < chs.length; k++) {
          if (/必修第一册|必修一/.test(chapterBook(chs[k]))) { pick = chs[k]; break; }
        }
        if (!pick) pick = chs[0] || null;
      }
      if (pick) {
        d.progress[sub].chapterId = pick.id;
        d.progress[sub].lessonIndex = 0;
        d.progress[sub].note = '';
      }
    } else {
      d.progress[sub].chapterId = '';
      d.progress[sub].lessonIndex = 0;
      d.progress[sub].note = grade === '高二' ? '选择性必修第一册 第1单元' : (grade === '高三' ? '一轮复习 第1章' : '必修第一册 第1单元');
    }
  });
  st.error = '';
  if (fellBack) st.notice = '已按' + grade + '推荐起始进度；当前内置章节只到必修第一册，高二暂按第一章开头，可在下拉框中按实际课本进度调整。';
  else if (grade === '高二') st.notice = '已按高二推荐选必一/选必二起始进度，可逐科微调。';
  else if (grade === '高三') st.notice = '已按高三一轮复习从头推荐起始进度，可逐科微调。';
  else st.notice = '已按高一必修第一册推荐起始进度，可逐科微调。';
  renderWizard();
}

function validateStep(A, d, step) {
  if (step === 0) {
    if (!isValidDate(d.examDate)) return '请选择有效的下一次大考日期（默认为今天起 45 天后）。';
    return '';
  }
  if (step === 1) {
    rebuildSubjectLists(A, d);
    var need = requiredElectives(d.trackMode);
    if (d.trackMode === '3+1+2') {
      if (FIRST_SUBJECTS.indexOf(d.firstSubject) < 0) return '请选择首选科目（物理或历史）。';
      var cnt = d.electives.filter(function (id) { return id !== d.firstSubject; }).length;
      if (cnt !== need) return '3+1+2 模式需要恰好选择 ' + need + ' 门再选科目（当前已选 ' + cnt + ' 门），请调整后再点下一步。';
    } else {
      if (d.electives.length !== need) return '3+3 模式需要恰好选择 ' + need + ' 门再选科目（当前已选 ' + d.electives.length + ' 门），请调整后再点下一步。';
    }
    return '';
  }
  if (step === 2) {
    if (GOAL_VALUES.indexOf(d.goal) < 0) return '请选择一个学习目标。';
    rebuildSubjectLists(A, d);
    for (var i = 0; i < d.allSubjects.length; i++) {
      var sub = d.allSubjects[i];
      if (isBuiltinWithChapters(A, sub)) {
        var chs = subjectChapters(A, sub);
        if (!d.progress[sub] || !findChapter(chs, d.progress[sub].chapterId)) {
          return '请为「' + subjectName(A, sub) + '」选择学到哪一章。';
        }
      }
    }
    return '';
  }
  if (step === 3) {
    if (!isValidDate(d.examDate)) return '大考日期无效，请回到第 1 步重新选择。';
    return '';
  }
  return '';
}

function finishWizard() {
  if (!state) return;
  var st = state, A = st.A, d = st.draft;
  var err = validateStep(A, d, 3);
  if (err) { st.error = err; renderWizard(true); return; }
  var edit = st.isEdit;
  var p = buildProfileFromDraft(A, d, true);
  A.s.pubProfile = p;
  if (typeof A.persist === 'function') { try { A.persist(); } catch (e) { /* ignore */ } }
  var plannerOk = recalcPlan(A, p, edit ? 'edit' : 'initial');
  if (typeof A.persist === 'function') { try { A.persist(); } catch (e) { /* ignore */ } }
  closeOverlay();
  if (typeof A.render === 'function') A.render();
  if (typeof A.toast === 'function') {
    if (edit) {
      A.toast(plannerOk ? '档案已更新，后续计划已按新情况重新生成！' : '档案已更新！');
    } else {
      A.toast('已生成你的专属学习档案和今日计划！');
    }
  }
}

function applySample(A) {
  A = resolveA(A);
  if (!A || !A.s) return;
  var d = freshDraft(A);
  d.weakSubjects = ['math'];
  var p = buildProfileFromDraft(A, d, true);
  if (p.progress) {
    if (p.progress.chinese) p.progress.chinese = { chapterId: '', lessonIndex: 0, note: '必修上册 第一单元' };
    if (p.progress.english) p.progress.english = { chapterId: '', lessonIndex: 0, note: '必修第一册 Unit 1' };
    if (p.progress.biology) p.progress.biology = { chapterId: '', lessonIndex: 0, note: '必修第一册 第1章' };
  }
  A.s.pubProfile = p;
  if (typeof A.persist === 'function') { try { A.persist(); } catch (e) { /* ignore */ } }
  recalcPlan(A, p, 'initial');
  if (typeof A.persist === 'function') { try { A.persist(); } catch (e) { /* ignore */ } }
  closeOverlay();
  if (typeof A.render === 'function') A.render();
  if (typeof A.toast === 'function') A.toast('已载入示例档案，可随时在首页“重新测评设置”里改成你自己的情况。');
}

function handleWizardAction(act, btn) {
  if (!state) return;
  var st = state, A = st.A, d = st.draft;
  if (act === 'prev') {
    if (st.step > 0) st.step--;
    st.error = '';
    st.notice = '';
    renderWizard(true);
    return;
  }
  if (act === 'next') {
    var err = validateStep(A, d, st.step);
    if (err) { st.error = err; st.notice = ''; renderWizard(); return; }
    st.error = '';
    st.notice = '';
    if (st.step < 3) st.step++;
    renderWizard(true);
    return;
  }
  if (act === 'finish') { finishWizard(); return; }
  if (act === 'sample') {
    if (!st.isEdit) applySample(A);
    return;
  }
  if (act === 'cancelEdit') {
    if (st.isEdit) closeOverlay();
    return;
  }
  if (act === 'addCustom') { addCustomSubject(); return; }
  if (act === 'recommend') { recommendProgressForGrade(); return; }
}

/* ---------------- document 级输入事件 ---------------- */

function bindDocument() {
  if (docBound) return;
  docBound = true;
  document.addEventListener('input', function (e) { onDocField(e, false); });
  document.addEventListener('change', function (e) { onDocField(e, true); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var t = e.target;
    if (t && t.getAttribute && t.getAttribute('data-pf-field') === 'customInput' && overlayEl) {
      var btn = overlayEl.querySelector('[data-pf-act="addCustom"]');
      if (btn) { e.preventDefault(); btn.click(); }
    }
  });
}

function onDocField(e, isChange) {
  var t = e.target;
  if (!t || !t.getAttribute) return;
  if (overlayEl && state && overlayEl.contains(t)) {
    if (t.hasAttribute('data-pf-field') || t.hasAttribute('data-pf-score') ||
      t.hasAttribute('data-pf-progress-chapter') || t.hasAttribute('data-pf-progress-lesson') ||
      t.hasAttribute('data-pf-progress-note')) {
      applyFieldEvent(state, t, isChange);
    }
    return;
  }
  if (t.hasAttribute('data-qp-chapter')) handleQpChapterEvent(t);
}

function handleQpChapterEvent(t) {
  var A = appA;
  if (!A || !A.E) return;
  var sub = t.getAttribute('data-qp-chapter');
  var chs = subjectChapters(A, sub);
  var ch = findChapter(chs, t.value) || chs[0];
  if (!ch) return;
  var root = document.getElementById('zxp-qp-body');
  var lesSel = findElByAttr(root, 'data-qp-lesson', sub);
  if (lesSel) lesSel.innerHTML = lessonOptions(ch, 0);
}

/* ---------------- 个人档案中心 ---------------- */

function profileCenterHtml(A, p) {
  var cd = countdownInfo(A, p.examDate);
  var infos = [
    ['年级', p.grade || '未设置'],
    ['考区', p.examRegion || '未设置'],
    ['选科', trackText(A, p)],
    ['教材', p.textbook || '未设置'],
    ['目标', goalText(p)],
    ['考试倒计时', cd.long],
    ['薄弱科目', weakText(A, p)]
  ];
  var all = getProfileSubjects(A, p);
  var progRows = all.map(function (sub) {
    return '<li><b>' + esc(subjectName(A, sub)) + '</b><span>' + esc(progressSummary(A, p, sub)) + '</span></li>';
  }).join('');
  return '<div class="zxp-pc">' +
    (!p.onboarded ? '<div class="zxp-notice">当前档案还没有完成首次设置，建议点“改档案·重答向导”补全后再生成计划。</div>' : '') +
    '<div class="zxp-info-grid">' + infos.map(function (it) {
      return '<div class="zxp-info"><span>' + esc(it[0]) + '</span><b>' + esc(it[1]) + '</b></div>';
    }).join('') + '</div>' +
    '<h4 class="zxp-h4">各科进度摘要</h4>' +
    '<ul class="zxp-prog-list">' + progRows + '</ul>' +
    '<h4 class="zxp-h4">作息与使用条件</h4>' +
    '<p class="zxp-sched">' + esc(scheduleSummary(p)) + '</p>' +
    '<div class="zxp-actions">' +
      '<button type="button" class="zxp-btn zxp-btn-primary" data-act="pubQuickProgress">快速更新今日进度</button>' +
      '<button type="button" class="zxp-btn" data-act="pubEditWizard">改档案·重答向导</button>' +
      '<button type="button" class="zxp-btn" data-act="pubResetProfile">清空并重新首次设置</button>' +
      '<button type="button" class="zxp-btn zxp-btn-ghost" data-act="close">关闭</button>' +
    '</div>' +
  '</div>';
}

function openProfileCenter(A) {
  A = resolveA(A);
  if (!A || !A.s) return;
  ensureStyle();
  var p = A.s.pubProfile;
  if (!p || typeof p !== 'object') {
    openWizard(A, false);
    return;
  }
  if (typeof A.popup === 'function') A.popup('个人学习档案', profileCenterHtml(A, p));
}

function confirmResetHtml(A, p) {
  return '<div class="zxp-pc">' +
    '<div class="zxp-error">确认要清空当前档案并重新进行首次设置吗？</div>' +
    '<p>将清空当前专属档案（' + esc((p.grade || '') + ' · ' + trackShortName(A, p) + ' · 目标' + (p.goal || '未设置')) + '）和自动生成的计划，然后重新打开新手向导。你的课程学习记录、错题本和刷题记录不会删除，但建议先导出备份。</p>' +
    '<div class="zxp-actions">' +
      '<button type="button" class="zxp-btn zxp-btn-danger" data-act="pubResetProfileConfirm">确认清空并重新设置</button>' +
      '<button type="button" class="zxp-btn zxp-btn-primary" data-act="pubOpenProfile">先不重置，返回档案</button>' +
    '</div>' +
  '</div>';
}

function openResetConfirm(A) {
  A = resolveA(A);
  if (!A || !A.s) return;
  ensureStyle();
  var p = A.s.pubProfile;
  if (!p || typeof p !== 'object') {
    openWizard(A, false);
    return;
  }
  if (typeof A.popup === 'function') A.popup('重新首次设置', confirmResetHtml(A, p));
}

function resetAndRestart(A) {
  A = resolveA(A);
  if (!A || !A.s) return;
  if (typeof A.close === 'function') A.close();
  A.s.pubProfile = null;
  A.s.pubPlan = null;
  A.s.pubPlanMeta = {};
  if (typeof A.persist === 'function') { try { A.persist(); } catch (e) { /* ignore */ } }
  if (typeof A.render === 'function') A.render();
  openWizard(A, false);
}

/* ---------------- 快速更新进度 ---------------- */

function openQuickProgress(A) {
  A = resolveA(A);
  if (!A || !A.s) return;
  ensureStyle();
  var p = A.s.pubProfile;
  if (!p || typeof p !== 'object') { openWizard(A, false); return; }
  if (!p.onboarded) { openWizard(A, true); return; }
  var all = getProfileSubjects(A, p);
  var progress = p.progress && typeof p.progress === 'object' ? p.progress : {};
  var rows = all.map(function (sub) {
    var raw = progress[sub] || {};
    if (isBuiltinWithChapters(A, sub)) {
      var chs = subjectChapters(A, sub);
      var entry = normalizeProgressEntry(A, sub, raw, true);
      var ch = findChapter(chs, entry.chapterId) || chs[0];
      if (!ch) {
        return '<div class="zxp-qp-row"><div class="zxp-qp-name"><b>' + esc(subjectName(A, sub)) + '</b><span class="zxp-tag">内置课程</span></div>' +
          '<div class="zxp-qp-ctrl"><input class="zxp-input" type="text" maxlength="60" data-qp-note="' + esc(sub) + '" value="' + esc(raw.note || '') + '" placeholder="例：必修下册第3单元 / 选修一第2章"></div></div>';
      }
      return '<div class="zxp-qp-row">' +
        '<div class="zxp-qp-name"><b>' + esc(subjectName(A, sub)) + '</b><span class="zxp-tag">内置课程</span></div>' +
        '<div class="zxp-qp-ctrl">' +
          '<select class="zxp-input" data-qp-chapter="' + esc(sub) + '" aria-label="' + esc(subjectName(A, sub)) + '学到哪一章">' + chapterOptionsGrouped(A, chs, ch.id) + '</select>' +
          '<select class="zxp-input" data-qp-lesson="' + esc(sub) + '" aria-label="' + esc(subjectName(A, sub)) + '学到第几节">' + lessonOptions(ch, entry.lessonIndex) + '</select>' +
        '</div>' +
      '</div>';
    }
    return '<div class="zxp-qp-row">' +
      '<div class="zxp-qp-name"><b>' + esc(subjectName(A, sub)) + '</b><span class="zxp-tag is-orange">自定义进度</span></div>' +
      '<div class="zxp-qp-ctrl"><input class="zxp-input" type="text" maxlength="60" data-qp-note="' + esc(sub) + '" value="' + esc(raw.note || '') + '" placeholder="例：必修下册第3单元 / 选修一第2章"></div>' +
    '</div>';
  }).join('');
  var html = '<div class="zxp-pc" id="zxp-qp-body">' +
    '<p class="zxp-muted">每天学完花 10 秒更新“学到哪了”，保存后会自动重算计划，已完成的任务会尽量保留。</p>' +
    '<div class="zxp-qp-list">' + rows + '</div>' +
    '<div class="zxp-actions">' +
      '<button type="button" class="zxp-btn zxp-btn-primary" data-act="pubQuickProgressSave">保存进度并重算计划</button>' +
      '<button type="button" class="zxp-btn" data-act="pubOpenProfile">返回档案总览</button>' +
      '<button type="button" class="zxp-btn zxp-btn-ghost" data-act="close">关闭</button>' +
    '</div>' +
  '</div>';
  if (typeof A.popup === 'function') A.popup('快速更新学习进度', html);
}

function saveQuickProgress(A) {
  A = resolveA(A);
  if (!A || !A.s) return;
  var p = A.s.pubProfile;
  if (!p || typeof p !== 'object') { openWizard(A, false); return; }
  var all = getProfileSubjects(A, p);
  var root = document.getElementById('zxp-qp-body');
  var progress = {};
  Object.keys(p.progress && typeof p.progress === 'object' ? p.progress : {}).forEach(function (k) {
    var v = p.progress[k] || {};
    progress[k] = { chapterId: String(v.chapterId || ''), lessonIndex: Number(v.lessonIndex) || 0, note: String(v.note || '') };
  });
  all.forEach(function (sub) {
    if (isBuiltinWithChapters(A, sub)) {
      var chs = subjectChapters(A, sub);
      var chSel = findElByAttr(root, 'data-qp-chapter', sub);
      var lesSel = findElByAttr(root, 'data-qp-lesson', sub);
      var old = progress[sub] || {};
      var ch = chSel ? findChapter(chs, chSel.value) : null;
      if (!ch) ch = findChapter(chs, old.chapterId) || chs[0];
      if (!ch) return;
      var li = lesSel ? clampLessonIndex(ch, lesSel.value) : 0;
      progress[sub] = { chapterId: String(ch.id || ''), lessonIndex: li, note: String(old.note || '') };
    } else {
      var noteEl = findElByAttr(root, 'data-qp-note', sub);
      var oldN = progress[sub] || {};
      var note = noteEl ? String(noteEl.value || '').trim().slice(0, 60) : String(oldN.note || '');
      progress[sub] = { chapterId: '', lessonIndex: 0, note: note };
    }
  });
  p.progress = progress;
  if (typeof A.persist === 'function') { try { A.persist(); } catch (e) { /* ignore */ } }
  var ok = recalcPlan(A, p, 'quick');
  if (typeof A.persist === 'function') { try { A.persist(); } catch (e) { /* ignore */ } }
  if (typeof A.close === 'function') A.close();
  if (typeof A.render === 'function') A.render();
  if (typeof A.toast === 'function') A.toast(ok ? '已更新各科进度，并重新调整了今日计划！' : '已保存各科进度！');
}

/* ---------------- 首页摘要卡 ---------------- */

function renderSummaryCard(A) {
  A = resolveA(A);
  if (!A || !A.s) return '';
  ensureStyle();
  var p = A.s.pubProfile && typeof A.s.pubProfile === 'object' ? A.s.pubProfile : null;
  var today = todayStr(A);
  var plan = A.s.pubPlan;
  var day = plan && plan.days && plan.days[today] ? plan.days[today] : null;
  var tasks = day && Array.isArray(day.tasks) ? day.tasks : [];
  var total = tasks.length;
  var done = 0;
  tasks.forEach(function (t) { if (t && t.done) done++; });
  var cd = countdownInfo(A, p ? p.examDate : '');
  var profileLine;
  if (p) {
    profileLine = '专属档案：' + esc((p.grade || '未设置') + ' · ' + trackShortName(A, p) + ' · 目标' + (p.goal || '未设置'));
  } else {
    profileLine = '专属档案：尚未建立（约 1 分钟即可生成专属每日计划）';
  }
  var pendingTag = p && !p.onboarded ? '<span class="zxp-tag is-orange">待完成首次设置</span>' : '';
  var kindTag = '';
  if (day) {
    if (day.kind === 'paper') kindTag = '<span class="zxp-tag is-orange">纸质自学日</span>';
    else if (day.kind === 'rest') kindTag = '<span class="zxp-tag">休息日</span>';
    else kindTag = '<span class="zxp-tag">软件学习日</span>';
  }
  var planLine = '今日计划 ' + total + ' 项 / 已完成 ' + done + ' 项';
  return '<section class="zxp-card zxp-summary" aria-label="专属学习档案摘要">' +
    '<div class="zxp-summary-main">' +
      '<div class="zxp-summary-title"><span class="zxp-summary-dot"></span><span>' + profileLine + '</span>' + pendingTag + kindTag + '</div>' +
      '<div class="zxp-summary-meta">' +
        '<span class="zxp-summary-count">' + esc(cd.long) + '</span>' +
        '<span class="zxp-summary-plan">' + esc(planLine) + '</span>' +
      '</div>' +
    '</div>' +
    '<div class="zxp-summary-actions">' +
      '<button type="button" class="zxp-btn" data-act="pubOpenProfile">查看/改档案与进度</button>' +
      '<button type="button" class="zxp-btn" data-act="pubOpenWizard">重新测评设置</button>' +
      '<button type="button" class="zxp-btn zxp-btn-primary" data-act="pubGoPlan">看今日计划</button>' +
    '</div>' +
  '</section>';
}

/* ---------------- 初始化与导出 ---------------- */

function registerActions(A) {
  if (!A.actions) A.actions = {};
  A.actions.pubEditWizard = function () {
    var a = resolveA(A);
    if (!a) return;
    if (typeof a.close === 'function') a.close();
    openWizard(a, true);
  };
  A.actions.pubOpenWizard = function () {
    var a = resolveA(A);
    if (!a) return;
    if (typeof a.close === 'function') a.close();
    openWizard(a, true);
  };
  A.actions.pubOpenProfile = function () {
    var a = resolveA(A);
    if (a) openProfileCenter(a);
  };
  A.actions.pubQuickProgress = function () {
    var a = resolveA(A);
    if (a) openQuickProgress(a);
  };
  A.actions.pubQuickProgressSave = function () {
    var a = resolveA(A);
    if (a) saveQuickProgress(a);
  };
  A.actions.pubResetProfile = function () {
    var a = resolveA(A);
    if (a) openResetConfirm(a);
  };
  A.actions.pubResetProfileConfirm = function () {
    var a = resolveA(A);
    if (a) resetAndRestart(a);
  };
  A.actions.pubGoPlan = function () {
    var a = resolveA(A);
    if (a && typeof a.go === 'function') a.go('plan');
  };
}

function maybeAutoOpen(A) {
  if (!A || !A.s) return;
  var p = A.s.pubProfile;
  if (p && p.onboarded) return;
  if (overlayEl) return;
  openWizard(A, false);
}

function scheduleAutoWizard(A) {
  setTimeout(function () {
    if (typeof document === 'undefined') return;
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', function () {
        setTimeout(function () { maybeAutoOpen(A); }, 0);
      });
      return;
    }
    maybeAutoOpen(A);
  }, 100);
}

function initModule(A) {
  if (!A) return;
  appA = A;
  ensureStyle();
  registerActions(A);
  bindDocument();
  scheduleAutoWizard(A);
}

window.ZXModules = window.ZXModules || [];
window.ZXModules.push(function (A) { initModule(A); });

window.ZXPublicOnboarding = {
  openWizard: function (A, isEdit) { return openWizard(A, isEdit); },
  openProfileCenter: function (A) { return openProfileCenter(A); },
  getProfile: function (A) { return getProfile(A); },
  ensureProfile: function (A) { return ensureProfile(A); },
  renderSummaryCard: function (A) { return renderSummaryCard(A); }
};

})();
