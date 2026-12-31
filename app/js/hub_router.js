// 首页与课程目录。页面由 app.js 的同一组模块、点击代理和保存接口驱动。
(function (root) {
  'use strict'
  const list = value => Array.isArray(value) ? value : []
  const rows = value => list(value).filter(x => x && typeof x === 'object')
  const name = lesson => lesson?.name || lesson?.title || '未命名课时'
  const pad = n => String(n).padStart(2, '0')
  const enc = x => encodeURIComponent(String(x))
  const norm = s => String(s ?? '').normalize('NFKC').toLowerCase().replace(/像/g, '象')
  const chapterPath = (sub, ch) => '#/courses/' + enc(ch ? ch.id : sub.id)
  const empty = message => `<div class="sh-empty">${message}</div>`
  const colors = {math:'#d97854', physics:'#4b91c4', chemistry:'#8270c6', geography:'#399578'}

  // engine.js 在加载时就读取 subjects。课程脚本缺失时给宿主一个可启动的空目录。
  const source = root.ZX_COURSE?.subjects
  if (!Array.isArray(source) || source.some(sub => !Array.isArray(sub?.chapters) || sub.chapters.some(ch => !ch))) {
    root.ZX_COURSE = {subjects:rows(source).map(sub => ({...sub, chapters:rows(sub.chapters)}))}
  }

  // 升级时仅对齐物理第二章的旧标题，保留本机备份所引用的题号。
  const physics = root.ZX_COURSE.subjects.find(sub => sub.id === 'physics')
  const motion = physics?.chapters.find(ch => ch.id === 'p2')
  if (motion?.title === '匀变速直线运动') {
    const align = q => q?.subject === 'physics' && q.chapter === '匀变速直线运动的研究'
      ? {...q,chapter:motion.title} : q
    if (Array.isArray(root.ZX_CORE_BANK)) root.ZX_CORE_BANK = root.ZX_CORE_BANK.map(align)
    if (Array.isArray(root.ZX_EXTRA_DATA?.questions)) {
      root.ZX_EXTRA_DATA = {...root.ZX_EXTRA_DATA,questions:root.ZX_EXTRA_DATA.questions.map(align)}
    }
  }

  root.ZXModules.push(function studyHub(A) {
    const {s, ui, E, esc, icon, page, $, pages, actions} = A
    const original = {...pages}
    const labels = {home:'今天', courses:'同步课程', bank:'题库练习', wrong:'错题本', types:'题型库', plan:'学习计划', materials:'学习资料', manual:'使用说明'}
    const courses = () => rows(root.ZX_COURSE?.subjects).filter(sub => sub.id)
    const chapters = sub => rows(sub?.chapters).filter(ch => ch.id)
    const lessons = ch => rows(ch?.lessons)
    const prep = ch => rows(ch?.prep?.quiz)
    const practice = l => rows(l?.practice)
    const counts = cs => {
      const all = cs.flatMap(ch => lessons(ch).map((l,i) => ({ch,l,i}))).filter(x => !optional(x.ch,x.l)).map(x => x.l)
      const quiz = cs.flatMap(prep)
      const drill = all.flatMap(practice)
      return {chapters:cs.length, lessons:all.length, quiz:quiz.length, drill:drill.length,
        questions:new Set([...quiz, ...drill].map(q => q.id || q)).size}
    }
    const done = (ch,i) => Boolean(s.progress[ch.id + '_lesson_' + i])
    const completed = cs => cs.reduce((n,ch) => n + lessons(ch).filter((l,i) => !optional(ch,l) && done(ch,i)).length,0)
    const graph = l => /正弦.*(曲线|图[像象])/.test(name(l) + ' ' + (l?.qtype || ''))
    const trig = ch => ch?.id === 'm5' && ch.subject === 'math'
    const optional = (ch,l) => trig(ch) && /解三角形/.test(name(l))
    const section = (ch,l) => trig(ch) && graph(l) ? '5.4' : ''
    const currentChapter = () => chapters(courses().find(sub => sub.id === s.courseSubject)).find(ch => ch.id === s.courseChapter)
    const nextLesson = ch => {
      const ls = lessons(ch)
      const pending = ls.findIndex((l,i) => !optional(ch,l) && !done(ch,i))
      return pending < 0 ? 0 : pending
    }
    const lessonPath = (sub,ch,i) => chapterPath(sub,ch) + '/lesson/' + enc(lessons(ch)[i]?.id ?? i)
    const link = (href, text, cls='', attrs='') => `<a href="${esc(href)}" class="${cls}" ${attrs}>${text}</a>`
    const action = (key,txt,value='',cls='sh-link') =>
      `<button type="button" class="${cls}" data-act="${key}" data-val="${esc(value)}">${txt}</button>`
    const mark = sub => `<span class="sh-symbol">${icon(colors[sub.id] ? sub.id : 'courses')}</span>`
    const tone = sub => `style="--sh-sub:${colors[sub.id] || '#116a5e'}"`
    const art = ch => $(trig(ch) ? '#hubArt' : '#subjectArt').innerHTML
    const badge = (value,unit) => `<span class="sh-stat"><b>${value}</b> ${unit}</span>`
    const pct = (n,total) => total ? Math.round(n*100/total) : 0
    const bar = (n,total) => `<span class="sh-progress" aria-hidden="true"><i style="width:${pct(n,total)}%"></i></span>`
    let search = {text:'',scope:''}
    let bookFilter = ''
    const BOOK_FILTERS = [['','全部册别'],['必修第一册','必修一'],['必修第二册','必修二'],['必修第三册','必修三'],['选择性必修第一册','选必一'],['选择性必修第二册','选必二'],['选择性必修第三册','选必三'],['高三总复习','高三复习']]
    let route
    let pristine = false
    try { pristine = !localStorage.getItem(E.key) } catch { /* 宿主显示存储提醒 */ }

    function resumePoint() {
      const all = courses()
      const maths = all.find(sub => sub.id === 'math')
      const target = chapters(maths).find(ch => trig(ch) && lessons(ch).some(graph))
      const ch = (pristine && target) || currentChapter() || all.flatMap(chapters).find(c => lessons(c).length) || all.flatMap(chapters)[0]
      if (!ch) return null
      const sub = all.find(x => chapters(x).includes(ch))
      const ls = lessons(ch)
      let i = nextLesson(ch)
      let step = 'lesson'
      if (pristine && target) i = ls.findIndex(graph)
      else if (ch === currentChapter()) {
        if (s.courseTab === 'lesson' && ls[s.lessonIndex] && !done(ch,s.lessonIndex)) i = s.lessonIndex
        if (s.courseTab === 'prep' && !s.progress[ch.id+'_prep']) step = 'prep'
        if (s.courseTab === 'review' || (ls.length && ls.every((l,j) => done(ch,j) || optional(ch,l)))) step = 'review'
      }
      const href = chapterPath(sub,ch)
      return {sub,ch,i,step,l:ls[i],path:!ls.length ? href : step==='lesson' ? lessonPath(sub,ch,i) : href + '/' + step}
    }

    function renderSubjectCards(compact) {
      const subs = courses()
      if (!subs.length) return empty('暂时没有可用课程，请检查本机课程文件。')
      return `<div class="sh-subjects ${compact?'sh-compact':''}">${subs.map(sub => {
        const cs = chapters(sub).filter(ch => !bookFilter || (ch.book||'')===bookFilter), total = counts(cs), n = completed(cs)
        const title = esc(sub.name || '未命名学科')
        const body = `<span class="sh-subjCardTop">${mark(sub)}<strong>${title}</strong>${icon('next')}</span>
          <span class="sh-meta">${cs.length ? `${total.chapters} 章 · ${total.lessons} 课时` + (compact?'':` · ${total.questions} 道课内题`) : '章节待补充'}</span>`
        if (compact) return link(chapterPath(sub),body + bar(n,total.lessons) + `<span class="sh-small">已学 ${n} / ${total.lessons} 课时</span>`,'sh-subjCard',tone(sub))
        return `<article class="sh-subjCard" ${tone(sub)}>
          ${link(chapterPath(sub),body,'sh-subject-entry')}
          <div class="sh-chapLinks">${cs.map((ch,i) => link(chapterPath(sub,ch),
            `<span class="sh-index">${pad(i+1)}</span><span>${esc(ch.title || '未命名章节')}${ch.book?`<small style="display:block;font-size:11px;opacity:.72;margin-top:2px">${esc(ch.book)}${ch.textbook?' · '+esc(ch.textbook):''}</small>`:''}</span>${icon('chev')}`,'sh-chapLink')).join('') || empty('暂无章节')}</div>
          ${link(chapterPath(sub),`进入${title}目录 ${icon('next')}`,'sh-enter')}</article>`
      }).join('')}</div>`
    }

    function todayPanel(today) {
      const plan = s.pubPlan && s.pubPlan.days && s.pubPlan.days[today]
      const items = plan && Array.isArray(plan.tasks) ? plan.tasks : []
      const moving = items.filter(t => !t.done)
      const doneN = items.length - moving.length
      const metaText = plan ? (plan.kind==='paper' ? '在校纸质自学日' : '专属自动计划') : '完成上方向导后自动生成'
      const barHtml = items.length ? `<div class="sh-dayProgress"><span>今日进度 <b>${doneN}/${items.length}</b> 项</span><span class="sh-dayBar"><i style="width:${Math.round(doneN*100/items.length)}%"></i></span></div>` : ''
      return `<section class="sh-card sh-todayBox">
        <div class="sh-cardHead"><h2>今日专属计划${metaText?` <small>${esc(metaText)}</small>`:''}</h2>${action('todayPlan','完整计划 '+icon('next'))}</div>
        ${barHtml}
        <div class="sh-steps">${moving.slice(0,3).map((t,i) => {
          const inner = `<span class="sh-number">${i+1}</span><span><strong>${esc(t.title)}</strong><small>${t.minutes?esc(t.minutes)+' 分钟 · ':''}${esc((t.detail||'').slice(0,38))}</small></span>${icon('chev')}`
          return action('todayPlan',inner,'','sh-miniStep')
        }).join('') || empty(items.length ? '今天的任务已全部完成，可以回炉错题或预习明天。' : '点下方「完整计划」或上方档案卡，生成你的专属今日计划。')}</div>
        </section>`
    }

    function renderOverview() {
      const point = resumePoint(), today = E.today(), stats = E.stats(s)
      const term = today < s.examDate, exam = !term && today <= s.examEnd, back = today >= s.returnDate
      const date = term ? s.examDate : exam ? s.examEnd : s.returnDate
      const days = E.days(date,today)
      const heading = term?'距下次大考':exam?'大考进行中':back?'冲刺下一阶段':'考后提升'
      const count = (term || (!exam && !back)) ? `<b>${days}</b> 天` : ''
      let headline = empty('课程暂未加载，请检查本机课程文件。')
      const todaySprint = E.sprintDay(today)
      if (todaySprint) {
        const st = E.sprintStats(s,today)
        const primary = todaySprint.kind==='rest' ? '查看今日安排' : todaySprint.kind==='exam' ? '查看考试日安排' : st.done ? '继续今日计划' : '打开今日计划'
        const focus = todaySprint.focus || todaySprint.theme
        headline = `<div class="sh-eyebrow"><span>${esc(todaySprint.weekday)}</span> ${esc(todaySprint.dateLabel)} <i></i> ${esc(todaySprint.phase)}</div>
          <h1>${esc(todaySprint.theme)}</h1><p class="sh-subtitle">${esc(focus)}</p>
          <div class="sh-actions">${link('#/plan', primary+' '+icon('next'),'sh-btn sh-lime')}
          ${link('#/materials','学习资料','sh-btn sh-glass')}</div>`
      } else if (point) {
        const {sub,ch,l,i,step,path} = point
        const label = step === 'lesson' ? (section(ch,l) ? section(ch,l)+'　' : '第 '+(i+1)+' 课时　') + name(l) : A.routes[step]
        headline = `<div class="sh-eyebrow"><span>${esc(sub.name)}</span> 第 ${chapters(sub).indexOf(ch)+1} 章 <i></i> ${esc(A.localDate())}</div>
          <h1>${esc(ch.title || '未命名章节')}</h1><p class="sh-subtitle">${l?esc(label):'本章暂无课时'}</p>
          <div class="sh-actions">${l ? link(path,(pristine?'开始学习':'接着学')+' '+icon('next'),'sh-btn sh-lime') : ''}
          ${link('#/courses','切换章节','sh-btn sh-glass')}</div>`
      }
      const metrics = [['今日作答',stats.done,'题'],['正确率',stats.done?stats.rate:'—',stats.done?'%':''],['连续学习',stats.streak,'天'],['专注时长',stats.minutes,'分'],['学习积分',stats.points,'']]
      return `<div class="studyHub sh-home">
        <section class="sh-hero"><div class="sh-heading">${headline}</div>${art(point?.ch)}
          <div class="sh-heroSide">
            <div class="sh-date">${icon('plan')}${heading} ${count}${action('settings',icon('pencil')+'<span class="sh-sr">调整考试日期</span>','','sh-edit')}</div>
            <div class="sh-date-note">${esc(A.localDate(date))} · ${term?'目标考试':exam?'考试结束':'当前阶段'}</div>
            <div class="sh-daily"><span>今日作答 <b>${stats.done}</b> 题</span><span>专注 <b>${stats.minutes}</b> 分钟</span></div>
          </div>
        </section>
        ${s.queue && !s.queue.finished ? `<aside class="sh-card sh-queue">有一组${s.queue.mode==='test'?'自测':'练习'}尚未完成${action('resume','继续作答 '+icon('next'))}</aside>` : ''}
        <div class="sh-dash">${todayPanel(today)}
          <section class="sh-card sh-revisit"><div class="sh-cardHead"><h2>错题回炉</h2>${icon('wrong')}</div>
            <div class="sh-review-row"><div><strong>${stats.due}</strong> 道待复习<small>${stats.wrong?'累计错题 '+stats.wrong+' 道':'新错题会在次日提醒'}</small></div>
            ${action(stats.due?'due':'wrong',stats.due?'开始回炉':'打开错题本','','sh-btn')}</div></section>
        </div>
        <section class="sh-nav-section"><div class="sh-cardHead"><h2>四科学习</h2>${link('#/courses',icon('search')+' 搜索课程','sh-link')}</div>
        ${renderSubjectCards(true)}</section>
        <section class="sh-card sh-record"><div class="sh-cardHead"><h2>学习记录</h2>${action('daySummary','今天的记录 '+icon('chev'),today)}</div>
        <div class="sh-metrics">${metrics.map(([k,v,u])=>`<span>${k}<b>${v} <small>${u}</small></b></span>`).join('')}</div>
        <details><summary>查看学习足迹</summary><div id="heat"></div></details></section>
      </div>`
    }

    function buildSearchResults() {
      const tokens = norm(search.text).trim().split(/\s+/).filter(Boolean)
      const matches = text => tokens.every(t => norm(text).includes(t))
      // 教材节号先匹配目录，避免将例题中的小数当作节号。
      const sections = new Set(courses().flatMap(chapters).flatMap(ch => lessons(ch).map(l => section(ch,l))).filter(Boolean))
      const sectionToken = tokens.find(t => sections.has(t))
      const results = []
      for (const sub of courses()) {
        if (search.scope && sub.id !== search.scope) continue
        for (const ch of chapters(sub)) {
          const context = sub.name+' '+ch.title
          const path = chapterPath(sub,ch)
          const add = (kind,title,detail,href=path) => results.push({kind,title,context,detail,href})
          if (sectionToken) {
            lessons(ch).forEach((l,i) => {
              const number = section(ch,l)
              if (number === sectionToken && matches([context, number, name(l), l.qtype].join(' ')))
                add('课时',number+'　'+name(l),l.qtype,lessonPath(sub,ch,i))
            })
            continue
          }
          if (matches(context)) {
            add('章节',ch.title,lessons(ch).map(name).join('、'))
            continue
          }
          for (const [i,l] of lessons(ch).entries()) {
            const fields = [section(ch,l),name(l),l.lead,l.rule,l.approach,l.example,l.commonError]
            const hint = fields.find(t => t && matches(context+' '+t))
            const href = lessonPath(sub,ch,i)
            if (hint) add('课时',name(l),hint===name(l) || hint===section(ch,l) ? l.qtype : hint,href)
            else if (l.qtype && matches(context+' '+l.qtype)) add('题型',l.qtype,name(l),href)
          }
          const notes = [...list(ch.review?.network), ...list(ch.prep?.objectives), ...list(ch.prep?.formulas)]
          const hit = notes.find(t => t && matches(context+' '+t))
          if (hit) add('知识点',ch.title,hit)
          for (const type of new Set(list(ch.review?.types))) {
            if (matches(context+' '+type) && !lessons(ch).some(l => l.qtype === type)) add('题型', type, ch.title)
          }
        }
      }
      return results
    }

    function bookFilterBar() {
      return `<div class="sh-card" style="padding:12px 14px;margin-bottom:12px"><div class="sh-small" style="margin-bottom:8px;font-weight:600">按人教版教材册别筛选（必修一～三 / 选必一～三 / 高三复习）：</div><div class="sh-chips" style="display:flex;flex-wrap:wrap;gap:6px">${BOOK_FILTERS.map(([k,label])=>action('hubBookFilter',esc(label),k, bookFilter===k?'sh-btn':'sh-btn sh-outline')).join('')}</div></div>`
    }
    function resultsPanel() {
      if (!search.text.trim() && !search.scope) return bookFilterBar() + renderSubjectCards(false)
      const hits = buildSearchResults()
      const tokens = norm(search.text).split(/\s+/).filter(Boolean)
      return `<div class="sh-card sh-results"><div class="sh-cardHead"><h2>找到 ${hits.length} 条结果</h2>${action('clearHubSearch','清除筛选')}</div>
        ${hits.map(r => {
          const detail = String(r.detail || '')
          const at = Math.max(0,...tokens.map(t => norm(detail).indexOf(t)))-18
          const snippet = at>0 ? '…'+detail.slice(at) : detail
          return link(r.href,`<span class="sh-tag">${r.kind}</span><span><strong>${esc(r.title)}</strong><small>${esc(r.context)}　${esc(snippet)}</small></span>${icon('chev')}`,'sh-hit')
        }).join('') || empty('没有找到匹配内容。换个关键词，或清除筛选查看全部学科。')}</div>`
    }

    function renderCourses() {
      const subs = courses(), total = counts(subs.flatMap(chapters))
      return `<div class="studyHub">
        <section class="sh-hero sh-banner"><div class="sh-heading"><div class="sh-eyebrow">人教版教材全册同步　/　必修一至选必三　/　高三复习</div><h1>同步课程与知识点</h1>
          <div class="sh-stats">${badge(total.chapters,'章')}${badge(total.lessons,'课时')}${badge(total.questions,'道课内题')}</div>
        </div>${art()}</section>
        <section class="sh-card sh-toolbar" role="search">
          <label class="sh-search">${icon('search')}<input id="hubQuery" type="search" maxlength="100" aria-label="搜索章节、课时、知识点或题型" value="${esc(search.text)}" placeholder="搜索章节、课时、知识点或题型"></label>
          <select id="hubScope" aria-label="搜索学科范围"><option value="">全部学科</option>${subs.map(sub => `<option value="${esc(sub.id)}" ${sub.id===search.scope?'selected':''}>${esc(sub.name)}</option>`).join('')}</select>
          ${action('hubSearch','搜索','','sh-btn')}
        </section>
        <section><div class="sh-cardHead"><h2>按学科找章节</h2>${action('hubTypes','查看题型库 '+icon('next'))}</div>
          <div id="hubResults" aria-live="polite">${resultsPanel()}</div>
        </section></div>`
    }

    function trail(sub,ch) {
      return `<div class="sh-trail"><div>${link('#/home','今天')}${icon('chev')}${link('#/courses','四科课程')}${icon('chev')}
        ${ch?link(chapterPath(sub),esc(sub.name))+icon('chev'):''}<strong>${esc(ch?ch.title:sub.name)}</strong></div>
        ${action('focusHubSearch',icon('search')+'<span>搜索课程</span>')}</div>`
    }

    function renderSubjects(sub) {
      const cs = chapters(sub).filter(ch => !bookFilter || (ch.book||'')===bookFilter), tot = counts(cs), n = completed(cs)
      return `<div class="studyHub">${trail(sub)}
        <section class="sh-card sh-subhead" ${tone(sub)}>${mark(sub)}
          <div><h1>${esc(sub.name)}</h1><div class="sh-meta">${tot.chapters} 章 · ${tot.lessons} 课时 · ${tot.questions} 道课内题</div></div>
          <div class="sh-sum">已学 ${n} / ${tot.lessons} 课时${bar(n,tot.lessons)}</div>
        </section>
        ${bookFilterBar()}
        <section class="sh-card"><div class="sh-cardHead"><h2>章节目录（按人教版教材册别）</h2>${link('#/courses','切换学科 '+icon('chev'),'sh-link')}</div>
        ${cs.map((ch,i) => {
          const ls = lessons(ch), n = completed([ch])
          return link(chapterPath(sub,ch),`<span class="sh-number">${pad(i+1)}</span>
            <span><strong>${esc(ch.title || '未命名章节')}</strong><small>${esc(ch.book||'')}${ch.textbook?' · '+esc(ch.textbook):''} · 共 ${ls.length} 节精讲</small></span>
            <span class="sh-count">${n} / ${ls.length} 课时</span>${icon('chev')}`,'sh-chapter-row')
        }).join('') || empty('本科暂无章节，请切换其他学科。')}</section></div>`
    }

    const wideScreen = matchMedia('(min-width: 901px) and (min-height: 551px)')
    wideScreen.addEventListener('change',e => {
      const menu = $('.sh-chapterNav',page)
      if (menu) menu.open = e.matches
    })

    function renderChapter(sub,ch) {
      const cs = chapters(sub), ls = lessons(ch), tot = counts([ch])
      const point = resumePoint()
      const current = point?.ch===ch && point.step==='lesson' ? point.i : nextLesson(ch)
      const suggested = ls[current] && !done(ch,current) && !optional(ch,ls[current])
      const jump = suggested && point?.ch === ch && point.step==='lesson' ?
        link(lessonPath(sub,ch,current),(pristine?'直达':'继续')+' '+(section(ch,ls[current]) || ('第 '+(current+1)+' 课时'))+' '+icon('next'),'sh-link') : ''
      return `<div class="studyHub">${trail(sub,ch)}
        <div class="sh-browse">
          <details class="sh-chapterNav" ${wideScreen.matches?'open':''}>
            <summary>${icon('courses')}${esc(sub.name)}章节目录 ${icon('chev')}</summary>
            <div class="sh-chapterNavList">${cs.map((c,i) => link(chapterPath(sub,c),`<span class="sh-index">${i+1}</span>
              <span>${esc(c.title)}<small>${completed([c])} / ${lessons(c).length} 课时</small></span>`,'sh-chapBtn',c===ch?'aria-current="page"':'')).join('')}</div>
          </details>
          <div class="sh-detail">
            <section class="sh-hero sh-banner"><div class="sh-heading">
              <div class="sh-eyebrow">${esc(sub.name)}　/　第 ${cs.indexOf(ch)+1} 章</div><h1>${esc(ch.title || '未命名章节')}</h1>
              <div class="sh-stats">${badge(tot.lessons,'课时')}${badge(tot.quiz,'道预习题')}${badge(tot.drill,'道随堂题')}</div>
            </div>${art(ch)}</section>
            ${A.room.chapter(sub,ch)}
            <section class="sh-card sh-lessons"><div class="sh-cardHead"><div class="sh-dir-title"><h2>课时目录</h2><span class="sh-meta">已学 ${completed([ch])} / ${ls.length} 课时</span></div>${jump}</div>
              ${ls.map((l,i) => {
                const active = i === current && !done(ch,i) && !optional(ch,l)
                const special = optional(ch,l)
                const alias = section(ch,l)
                return link(lessonPath(sub,ch,i),`<span class="sh-number">${done(ch,i)?icon('check'):pad(i+1)}</span>
                  <span><strong>${alias ? alias+'　' : ''}${esc(name(l))}</strong>
                  <small>${special?'第二册衔接 · 选学　':''}${esc(l.qtype || '随堂练习')} · ${practice(l).length ? practice(l).length+' 题' : '暂无随堂题'}</small></span>
                  <span class="${active?'sh-btn':'sh-go'}">${active?'进入课堂':done(ch,i)?'再学一次':'跟学'} ${icon('chev')}</span>`,'sh-lesson-row'+(active?' sh-current':''))
              }).join('') || empty('本章暂无课时，可展开章节目录切换章节。')}
              ${ls.length && !tot.questions ? empty('本章暂无课内题，可先跟学讲义。') : ''}
            </section>
          </div>
        </div></div>`
    }

    // 编址只取目录内实际存在的父子关系。未知地址回退到最近的有效层级。
    function resolve(hash) {
      const home = {view:'home',path:'#/home'}
      let parts
      try { parts = hash.replace(/^#\/?/,'').split('/').map(decodeURIComponent) } catch { return home }
      const [view,key] = parts
      if (!Object.prototype.hasOwnProperty.call(labels,view)) return home
      if (view !== 'courses') {
        if (view === 'materials' && key === 'language') return {view,path:'#/materials/'+key}
        return {view,path:'#/'+view}
      }
      // 新链接按全局唯一章号定位。旧的学科/章号链接仍须校验父子关系。
      const subject = courses().find(x => x.id === key)
      const sub = subject || courses().find(x => chapters(x).some(c => c.id === key))
      if (!sub) return {view,path:'#/courses'}
      const [cid,tab,arg] = parts.slice(subject ? 2 : 1)
      const ch = chapters(sub).find(c => c.id === cid)
      const dir = {view,sub,ch,path:chapterPath(sub,ch)}
      if (!ch || !lessons(ch).length) return dir
      const ls = lessons(ch)
      if (tab==='lesson') {
        const i = ls.findIndex((l,index) => String(l.id ?? index) === arg)
        if (i >= 0) return {...dir,tab,i,path:lessonPath(sub,ch,i)}
      }
      if (tab==='prep' || tab==='review') {
        const i = currentChapter()===ch && ls[s.lessonIndex] ? s.lessonIndex : nextLesson(ch)
        return {...dir,tab,i,path:dir.path+'/'+tab}
      }
      return dir
    }

    function syncPath(path,replace) {
      if (location.hash === path) return
      if (replace) history.replaceState(null,'',path)
      else history.pushState(null,'',path)
    }
    function readRoute() {
      route = resolve(location.hash)
      syncPath(route.path,true)
      ui.view = route.view
      if (route.tab) {
        pristine = false
        Object.assign(s,{courseSubject:route.sub.id, courseChapter:route.ch.id, courseTab:route.tab, lessonIndex:route.i})
        A.persist()
      }
    }
    function syncHost(view) {
      // 已有课堂和计划页通过闭包内的 go、courseTo 切换，在同一个渲染入口同步地址。
      if (view==='types' && route.view==='courses' && route.ch && !route.tab) { ui.typeChapter = route.ch.id; ui.examSubject = route.ch.subject; ui.examType = ''; ui.typeName = ''; }
      if (view !== route.view || (view==='courses' && route.tab)) {
        const target = view==='courses'
          ? '#/courses/'+enc(s.courseChapter)+'/'+s.courseTab+(s.courseTab==='lesson'?'/'+enc(currentChapter()?.lessons?.[s.lessonIndex]?.id ?? s.lessonIndex):'')
          : '#/'+view
        route = resolve(target)
        if (route.tab) pristine = false
        syncPath(route.path,false)
      }
      const title = route.ch?.title || route.sub?.name || labels[view]
      document.title = view==='home' ? '学习之路' : title+' · 学习之路'
      $('#pageTitle').textContent = title
      paintNav()
    }
    function paintNav() {
      for (const item of document.querySelectorAll('#nav [data-view]')) {
        const label = labels[item.dataset.view]
        item.setAttribute('aria-label',label)
        $('.long',item).textContent = label
        $('.short',item).textContent = ({home:'今天',courses:'四科',bank:'练习',wrong:'错题',plan:'计划',materials:'资料'})[item.dataset.view] || label
      }
    }

    // 旧题卡在原地判分时单独刷新导航，保留学习中心的导航文案。
    new MutationObserver(paintNav).observe($('#nav'),{childList:true})
    A.hub = {chapters,lessons,counts,done,completed,section,optional,chapterPath,lessonPath,link,action,name,pad,bar,empty,rows,list,art}
    function updateSearch() {
      search.text = $('#hubQuery').value
      search.scope = $('#hubScope').value
      $('#hubResults').innerHTML = resultsPanel()
    }
    page.addEventListener('input',e => { if (e.target.id==='hubQuery' && !e.isComposing) updateSearch() })
    page.addEventListener('compositionend',e => { if (e.target.id==='hubQuery') updateSearch() })
    page.addEventListener('change',e => { if (e.target.id==='hubScope') updateSearch() })
    page.addEventListener('keydown',e => {
      if (e.target.id==='hubQuery' && e.key==='Enter' && !e.isComposing) actions.hubSearch()
    })
    Object.assign(actions,{
      hubSearch(){ updateSearch(); $('#hubResults a')?.focus() },
      clearHubSearch(){ $('#hubQuery').value=''; $('#hubScope').value=''; updateSearch(); $('#hubQuery').focus() },
      focusHubSearch(){ search = {text:'',scope:''}; location.hash='#/courses'; focusQuery=true },
      hubBank:cid => A.filterTo(cid),
      hubBookFilter(value){ bookFilter = String(value||''); A.render(); },
    hubTypes(){ ui.examSubject = s.courseSubject; ui.examType = ''; ui.typeName = ''; A.go('types') }
    })
    let focusQuery = false
    // 在宿主自己的 data-view 处理器之前将目录入口和跟学入口区分开。
    document.addEventListener('click',e => {
      const btn = e.target.closest('button[data-view="courses"],button[data-view="home"]')
      if (!btn) return
      e.stopImmediatePropagation()
      const next = '#/'+btn.dataset.view
      if (location.hash !== next) location.hash = next
      else if ($('#hubQuery')) actions.clearHubSearch()
      else window.scrollTo(0,0)
    },true)
    for (const [view,render] of Object.entries(original)) {
      pages[view] = () => {
        syncHost(view)
        if (view==='home') return renderOverview()
        if (view==='courses') {
          const {sub,ch,tab,i} = route
          if (!sub) return renderCourses()
          if (!ch) return renderSubjects(sub)
          if (!tab) return renderChapter(sub,ch)
          return A.room.render(sub,ch,tab,i)
        }
        if (view==='plan' && courses().some(sub => !chapters(sub).length || chapters(sub).some(c => !lessons(c).length))) {
          return empty('课程资料暂不完整，请返回四科课程查看。')
        }
        return render()
      }
    }
    window.addEventListener('hashchange',() => {
      if (A.modal.open) A.close()
      readRoute()
      A.render()
      if (focusQuery && $('#hubQuery')) $('#hubQuery').focus({preventScroll:true})
      else page.focus({preventScroll:true})
      focusQuery = false
      window.scrollTo(0,0)
    })
    readRoute()
  })
})(window)
