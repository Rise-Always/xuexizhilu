/* 章节、慢讲与课内练习。应用宿主负责课程位置、判分、错题和备份。 */
window.ZXModules.push(function hubLesson(A) {
  'use strict'
  const {E,s,ui,actions,page,esc,icon,$,toast} = A
  const {chapterPath,lessonPath,link,action,lessons,rows,list,counts,completed,done,name,section,optional,pad,empty,bar} = A.hub
  const steps = ['看问题','分步讲解','遮住回想','随堂练习']
  const memory = new Map()
  const secondary = 'sh-btn sh-outline'
  let view, player
  const btn = (key,title,arg='',cls='sh-btn') => action('room'+key,title,arg,cls)
  const href = (path,title,cls='sh-link') => link(path,title,cls)
  const heading = (glyph,title) => `<h2>${icon(glyph)}${esc(title)}</h2>`
  const note = (text,fallback='内容待补充') => esc(text || fallback)
  const rich = text => window.ZXMath ? window.ZXMath.rich(text || '') : esc(text || '')
  function bullet(items,numbered=false) {
    const values = list(items).filter(Boolean)
    const tag = numbered?'ol':'ul'
    return values.length ? `<${tag} class="lh-list">${values.map(x=>`<li>${esc(x)}</li>`).join('')}</${tag}>` : empty('本节资料暂未收录。')
  }
  function fold(label,body,open=false) {
    return `<details class="lh-fold" ${open?'open':''}><summary>${esc(label)}${icon('chev')}</summary><div>${body}</div></details>`
  }
  function chapter(sub,ch) {
    const base=chapterPath(sub,ch)
    return `<div class="sh-card lh-intro">
      <div class="lh-intro-actions">
      ${href(base+'/prep',icon('courses')+' 课前预习',secondary)}
      ${href(base+'/review',icon('route')+' 章节复习','sh-btn')}
      ${E.bank.some(q=>q.subject===ch.subject)?action('hubBank',icon('bank')+' 本科目高考真题',ch.id,secondary):''}
      </div><p>${note(ch.prep?.review,'从下方选一节课开始学习。')}</p></div>`
  }
  function crumb(v,title) {
    return `<div class="lh-crumb">${href(v.base,icon('prev')+' 课时目录')}
      <span>${esc(v.sub.name)}　/　${esc(v.ch.title)}　/　${esc(title)}</span>
      ${v.tab==='lesson'?href(v.base+'/review','章节复习 '+icon('chev')):href(lessonPath(v.sub,v.ch,v.i),'进入慢讲室 '+icon('chev'))}</div>`
  }

  // 页面临时状态不混入判题数据。刷新和前进后退按当前历史条目恢复。
  function remember() {
    const {key,state} = view
    const {step,line,question,rate} = state
    history.replaceState({room:{key,step,line,question,rate}},'')
  }
  function splitText(text) {
    return String(text || '').replace(/([。！？；])/g,'$1\n').split(/\n|(?=[①②③④⑤⑥⑦⑧⑨])/u)
      .map(x=>x.trim()).filter(Boolean)
  }
  function buildScript(l) {
    const result=[]
    for (const [label,content] of [['概念讲解',l.body],['关键条件',l.rule],['解题步骤',l.approach]]) {
      for (const text of splitText(content)) result.push({label,text})
    }
    return result.length ? result : [{label:'回到问题',text:l.lead || name(l)}]
  }
  function render(sub,ch,tab,i) {
    const l=lessons(ch)[i]
    if (!l) return empty('这个课时暂不可用，请返回章节目录。')
    const key=tab==='lesson'?lessonPath(sub,ch,i):chapterPath(sub,ch)+'/'+tab
    document.title=(tab==='lesson'?name(l)+' · 慢讲室':ch.title+(tab==='review'?' · 章节复习':' · 课前预习'))+' · 学习之路'
    const saved=history.state?.room
    const state=memory.get(key)||{step:0,line:0,question:0,rate:1,draft:'',reveal:false,hint:false,angle:60}
    if (saved?.key===key && !memory.has(key)) {
      for (const prop of ['step','line','question']) if (Number.isInteger(saved[prop]) && saved[prop]>=0) state[prop]=saved[prop]
      if ([0.8,1,1.25,1.5].includes(saved.rate)) state.rate=saved.rate
    }
    memory.set(key,state)
    const script=buildScript(l)
    const questions=rows(tab==='prep'?ch.prep?.quiz:l.practice)
    if (!steps[state.step]) state.step=0
    if (!script[state.line]) state.line=0
    if (!questions[state.question]) state.question=0
    view={key,sub,ch,l,i,tab,state,script,questions,base:chapterPath(sub,ch)}
    const v=view
    const content=tab==='lesson'?openLesson(v):tab==='prep'?preview(v):review(v)
    const quizObserver = new MutationObserver(() => {
      const quiz=$('.lh-sheet [data-quiz]',page)
      if (quiz && view===v) refreshPractice(v,quiz)
    })
    quizObserver.observe(page,{childList:true,subtree:true})
    if (tab==='lesson' && state.step===1) queueMicrotask(()=>{if (view===v && $('#lineLabel')) displayLine()})
    const hidden=()=>{if(document.hidden) stop()}
    document.addEventListener('visibilitychange',hidden)
    A.instances().push({destroy(){
      quizObserver.disconnect()
      document.removeEventListener('visibilitychange',hidden)
      stop()
      if (view===v) view=null
    }})
    return `<div class="studyHub lh-room">${content}</div>`
  }

  function preview(v) {
    const {ch,base}=v,p=ch.prep||{}
    return `${crumb(v,'课前预习')}
      <section class="sh-card lh-heading">${heading('courses','课前预习 · '+ch.title)}<p style="white-space:pre-wrap;line-height:1.75">${note(p.review)}</p>${ch.book?`<p class="sh-meta">${esc(ch.textbook||'人教版')} · ${esc(ch.book)} · 共 ${lessons(ch).length} 节同步精讲</p>`:''}</section>
      ${list(ch.materials).length?`<section class="sh-card kp-materials">${heading('target','要准备什么材料（照单备齐）')}${bullet(ch.materials)}</section>`:''}
      ${ch.studyMethod?`<section class="sh-card kp-method">${heading('route','本章最优学习方法')}<div style="white-space:pre-wrap;line-height:1.85">${note(ch.studyMethod)}</div></section>`:''}
      <div class="lh-review-grid">
        <section class="sh-card">${heading('target','学习目标') }${bullet(p.objectives)}
          ${fold('导学问题',bullet(p.guide,true))}${fold('预习公式与结论',bullet(p.formulas))}</section>
        <section class="sh-card">${heading('pencil','我的预习疑问')}
          <textarea id="chapterNote" maxlength="1000" rows="4" aria-label="预习疑问" placeholder="哪一步还没想明白？">${esc(s.notes[ch.id])}</textarea>
          <small id="noteSave" aria-live="polite">输入后自动保存到本机</small>
          <div class="lh-row">${action('finishPrep','完成预习，进入跟学','','sh-btn') }${href(base+'/review','章节复习')}</div>
        </section>
      </div>${practice(v)}`
  }

  function review(v) {
    const {ch,sub,base}=v,p=ch.prep||{},r=ch.review||{}
    const ls=lessons(ch), n=completed([ch]), tot=counts([ch]), score=s.scores[ch.id]
    const available=new Set([...rows(p.quiz),...ls.flatMap(l=>rows(l.practice))].map(q=>q.qtype))
    const chExamIds=(list(ch.examIds).length?list(ch.examIds):E.bank.filter(q=>q.cid===ch.id&&q.examType).map(q=>q.id)).filter(id=>E.byId[id])
    const openExam=chExamIds.slice(0,4), moreExam=chExamIds.slice(4,12)
    const types=[...new Set([...list(r.types),...ls.map(l=>l.qtype)].filter(Boolean))]
    return `${crumb(v,'章节复习')}
      <header class="sh-hero lh-review-hero">
        <div><div class="sh-eyebrow">${esc(sub.name)}${ch.book?'　/　'+esc(ch.book)+'　/　':'　/　'}章节复习</div>
          <h1>${esc(ch.title)}</h1><p>${note(r.summary,p.review || '先合书回想本章要点，再打开下方知识网络。')}</p></div>
        <aside><div class="lh-between"><strong>课时进度</strong><span>${n} / ${ls.length}</span></div>
          ${bar(n,ls.length)}<div class="lh-row">${href(base+'/prep','预习自测 · '+tot.quiz+' 题','sh-btn sh-glass')}
          ${action('hubBank','本章练习 '+icon('next'),ch.id,'sh-btn sh-lime')}</div></aside>
      </header>
      <div class="lh-review-grid">
        <div class="sh-detail">
          <section class="sh-card">${heading('route','知识网络')}
            ${bullet(r.network,true)}
            ${fold('公式与结论速查',bullet(list(r.formulas).length?list(r.formulas):list(p.formulas)),true)}
            ${fold('易混概念与常见失误',bullet(r.compare))}
            ${fold('高考真题考向与易漏补充',bullet(r.more))}
            ${ch.studyMethod?fold('本章最优学法与复盘节奏',`<p style="white-space:pre-wrap;line-height:1.8">${note(ch.studyMethod)}</p>`):''}
            ${list(ch.materials).length?fold('本章复习要准备的材料',bullet(ch.materials)):''}
            ${fold('通用解题步骤',bullet(r.method,true))}
            ${fold('复习安排',bullet(r.plan))}
          </section>
          <section class="sh-card kp-exam-review">${heading('bank','本章高考真题复习训练（全国Ⅰ/Ⅱ卷及全国卷真题）')}
            <p class="sh-small">全部取自高考真题原题（标注年份与卷别出处），点选项立即核对、错题自动进错题本。本章精选配套真题 <b>${chExamIds.length}</b> 道：</p>
            ${openExam.map((id,j)=>A.quiz(E.byId[id],'inline',j+1)).join('')}
            ${moreExam.length?fold('展开其余 '+moreExam.length+' 道本章高考真题复习题',moreExam.map((id,j)=>A.quiz(E.byId[id],'inline',openExam.length+j+1)).join(''),false):''}
            <div class="lh-row" style="margin-top:10px">${action('hubBank','进入本章高考真题练习页（'+chExamIds.length+' 题）',ch.id,'sh-btn sh-lime')}</div>
          </section>
          <section class="sh-card">${heading('types','题型专项练习（高考难度）')}
            <div class="lh-types">${types.map(type=>(available.has(type)||chExamIds.length)?btn('Type',esc(type)+icon('chev'),type,secondary):`<span>${esc(type)}</span>`).join('') || empty('本章暂无题型。')}</div>
          </section>
          <section class="sh-card review-end lh-review-end">${heading('star','掌握度自评')}
            <div class="lh-row">${Array.from({length:5},(_,j)=>`<button data-act="rate" data-val="${j+1}" aria-label="${j+1} 星" aria-pressed="${j<s.stars[ch.id]}">★</button>`).join('')}</div>
            <div class="lh-row">${s.progress[ch.id+'_review']?'<strong>已完成本章复习</strong>':action('finishReview','完成本章复习','','sh-btn')}
            ${action('test','高考真题自测 · 10题',ch.id,secondary)}${score?`<small>最近自测　${score.right} / ${score.total}</small>`:''}</div></section>
        </div>
        <aside class="sh-detail">
          <section class="sh-card">${heading('courses','回到薄弱课时')}
            <div class="lh-replay">${ls.map((l,j)=>href(lessonPath(sub,ch,j),`<span class="sh-index">${done(ch,j)?icon('check'):pad(j+1)}</span>
              <span>${esc(name(l))}${optional(ch,l)?'<small> · 第二册衔接</small>':''}</span>${icon('chev')}`,'lh-jump')).join('')}</div>
          </section>
          <section class="sh-card">${heading('flag','预习回顾')}<p>${note(p.review)}</p>
            ${fold('学习目标',bullet(p.objectives))}${fold('导学问题',bullet(p.guide,true))}${fold('预习公式',bullet(p.formulas))}
            ${href(base+'/prep','打开预习自测 '+icon('next'))}
          </section>
        </aside>
      </div>`
  }

  function renderSteps(v) {
    return `<nav class="lh-stages" aria-label="本节怎么学">${steps.map((title,j)=>
      `<button data-act="roomStep" data-val="${j}" aria-pressed="${v.state.step===j}"><span>${pad(j+1)}</span>${title}</button>`).join('')}</nav>`
  }
  function openLesson(v) {
    const {sub,ch,i,l,state}=v, ls=lessons(ch)
    const menu=`<select id="roomLesson" aria-label="切换课时">${ls.map((item,j)=>`<option value="${j}" ${j===i?'selected':''}>${pad(j+1)}　${esc(name(item))}</option>`).join('')}</select>`
    const side=`<aside class="sh-detail lh-side">
      <section class="sh-card">${heading('courses','本节怎么学') }${renderSteps(v)}
        <div class="lh-sideNav">${i?href(lessonPath(sub,ch,i-1),icon('prev')+' 上一课'):href(v.base+'/prep','课前预习')}
          ${i+1<ls.length?href(lessonPath(sub,ch,i+1),'下一课 '+icon('next')):href(v.base+'/review','章节复习 '+icon('next'))}</div>
      </section>
      <section class="sh-card lh-notes">${heading('pencil','课时笔记')}
        <label for="roomLesson">第 ${i+1} / ${ls.length} 课时</label>${menu}
        ${s.notes[ch.id]?`<p>预习疑问　${esc(s.notes[ch.id])}</p>`:''}
        ${state.step===2 && !state.reveal?'':fold('目标与导学',bullet(ch.prep?.objectives)+bullet(ch.prep?.guide,true))+fold('本章公式',bullet(ch.prep?.formulas))}
        ${href(v.base+'/prep','查看或修改预习疑问 '+icon('chev'))}
      </section></aside>`
    const short=section(ch,l)
    return `${crumb(v,'慢讲室')}
      <div class="lh-title"><div><div class="lh-kicker">慢讲室　/　第 ${i+1} 课时${optional(ch,l)?'　·　第二册衔接':''}</div>
        <h1>${short?short+'　':''}${esc(name(l))}</h1></div>
        ${done(ch,i)?`<span class="sh-tag">${icon('check')} 已学</span>`:btn('Done',icon('check')+' 标为已学','',secondary)}</div>
      <div class="lh-layout">
        <div class="sh-detail lh-main">${[question,explain,recall,practice][state.step](v)}</div>
        ${side}
      </div>`
  }
  function topLine(v) {
    return `<div class="lh-boardhead"><span>${icon('target')} ${steps[v.state.step]}</span><span>${esc(v.l.qtype)}</span></div>`
  }
  function question(v) {
    const {ch,l}=v
    return `<article class="lh-board">${topLine(v)}<h2>${note(l.lead,name(l))}</h2>
      ${section(ch,l)?trigLab(v):`<div class="lh-prompt"><span>${icon('pencil')} 先自己想一想</span><p>${note(l.example,'说说你能从题目中读出哪些条件。')}</p></div>`}
      <div class="lh-controls">${btn('Begin',icon('play')+' 开始慢讲','','sh-btn sh-lime')}
      ${btn('Step','先看讲解 '+icon('next'),1,'sh-btn sh-glass')}</div></article>
      <section class="sh-card lh-warm">${heading('flag','学前回顾')}<p style="white-space:pre-wrap;line-height:1.75">${note(ch.prep?.review,'试着说出上节课最重要的结论。')}</p></section>
      ${list(l.points).length?`<section class="sh-card kp-pt-map">${heading('target','这节课要攻克的小知识点（共 '+l.points.length+' 个）')}${bullet(l.points.map(pt=>pt.t))}</section>`:''}
      ${list(l.materials).length?`<section class="sh-card kp-lesson-mat">${heading('courses','本课要用的材料准备')}${bullet(l.materials)}</section>`:''}`
  }

  // 拖动同一个角，圆上投影与两条曲线同步移动。
  const rad=d=>d*Math.PI/180
  const num=x=>Number(x.toFixed(3))
  function figure(deg) {
    const x=d=>246+d*1.25, y=a=>117-78*a
    const sin=Math.sin(rad(deg)),cos=Math.cos(rad(deg))
    const u=112+78*cos,w=y(sin)
    const path=f=>Array.from({length:181},(_,j)=>num(x(j*2))+','+num(y(f(rad(j*2))))).join(' ')
    const marks=['0','π/2','π','3π/2','2π']
    return `<svg viewBox="0 0 730 236" role="img" aria-label="${deg} 度的单位圆与正余弦图象">
      <g stroke="#80afa7" fill="none" stroke-width="1.2">
      <path d="M15 117H210 M112 18V216 M231 117H713 M246 18V212"/>
      <circle cx="112" cy="117" r="78" stroke="#c4e9dc" stroke-width="2"/>
      <path d="M246 39H696 M246 195H696 ${marks.map((_,j)=>'M'+x(j*90)+' 39V195').join(' ')}" stroke-dasharray="4 5" opacity=".55"/>
      <path d="M112 117L${u} ${w}L${u} 117Z" fill="#b5efa41a" stroke="#e9f6ba" stroke-width="2.2"/>
      <path d="M${u} ${w}H${x(deg)}" stroke="#dbf9ac" stroke-dasharray="5 5" opacity=".65"/>
      <polyline points="${path(Math.sin)}" stroke="#d9f5a9" stroke-width="3.6"/>
      <polyline points="${path(Math.cos)}" stroke="#67d8de" stroke-width="3.6"/>
      <path d="M${x(deg)} 26V201" stroke="white" opacity=".75"/></g>
      <g fill="#d9f5a9"><circle cx="${u}" cy="${w}" r="5"/><circle cx="${x(deg)}" cy="${w}" r="5"/></g>
      <circle cx="${x(deg)}" cy="${y(cos)}" r="5" fill="#67d8de"/>
      <g text-anchor="middle" font-size="18" fill="#d4ece5">${marks.map((m,j)=>`<text x="${x(j*90)}" y="225">${m}</text>`).join('')}
      <text x="99" y="137">O</text><text x="208" y="109">x</text><text x="97" y="22">y</text>
      <text x="228" y="43">1</text><text x="224" y="200">−1</text></g></svg>
      <div class="lh-values"><b>${deg}°</b><span>sin x = ${num(sin)}</span><span>cos x = ${num(cos)}</span><span>tan x ${Math.abs(cos)<1e-9?'无定义':'= '+num(sin/cos)}</span></div>`
  }
  function trigLab(v) {
    return `<div id="roomGraph">${figure(v.state.angle)}</div>
      <div class="lh-slider"><label for="roomAngle">拖动角度</label><input id="roomAngle" type="range" min="0" max="360" value="${v.state.angle}">
      ${[0,90,180].map(d=>btn('Angle',d+'°',d,'lh-angle')).join('')}</div>`
  }

  function explain(v) {
    const {script,state}=v,line=script[state.line]
    return `<article class="lh-board">${topLine(v)}
      <div class="lh-caption" aria-live="polite"><span id="lineLabel">${line.label} · ${state.line+1} / ${script.length}</span>
        <p id="lineText">${esc(line.text)}</p></div>
      <div class="lh-controls">
        ${btn('Speak',icon('play')+' 继续慢讲','','sh-btn sh-lime')}
        ${btn('Move',icon('prev')+' 上一句',-1,'sh-btn sh-glass')}
        ${btn('Move','下一句 '+icon('chev'),1,'sh-btn sh-glass')}
        <select id="roomRate" aria-label="播放速度">${[0.8,1,1.25,1.5].map(n=>`<option value="${n}" ${state.rate===n?'selected':''}>${n}×</option>`).join('')}</select>
      </div><small id="voiceStatus" role="status">${localVoice()?'使用设备本地中文语音':'设备未提供本地中文语音，使用逐句字幕。'}</small></article>
      <section class="sh-card">
        <div class="lh-between">${heading('courses','逐句重听')}${btn('Step',icon('pencil')+' 遮住回想',2)}</div>
        <div class="lh-lines">${script.map((a,j)=>`<button data-act="roomLine" data-val="${j}" aria-pressed="${j===state.line}"><span>${pad(j+1)}</span>${esc(a.text)}</button>`).join('')}</div>
      </section>
      ${list(l.points).length?`<section class="sh-card kp-points">${heading('courses','小知识点逐个击破（共 '+l.points.length+' 个）')}${l.points.map((pt,j)=>`<div class="kp-pt" style="padding:12px 0;border-top:1px solid rgba(128,175,167,.18)"><b style="font-size:15px">${j+1}. ${esc(pt.t)}</b><div style="margin-top:6px;line-height:1.8">${rich(pt.d)}</div>${pt.f?`<div class="lh-rule" style="margin-top:8px;padding:8px 10px;border-radius:8px;background:rgba(80,175,155,.10)"><b>公式/结论：</b>${rich(pt.f)}</div>`:''}</div>`).join('')}</section>`:''}
      ${l.method?`<section class="sh-card kp-lesson-method">${heading('route','这节课的最优学习方法')}<div style="white-space:pre-wrap;line-height:1.8">${rich(l.method)}</div></section>`:''}
      ${list(l.materials).length?`<section class="sh-card kp-lesson-mat">${heading('pencil','本课材料与错题卡怎么记')}${bullet(l.materials)}</section>`:''}`
  }
  function recall(v) {
    const {state,l}=v
    return `<section class="lh-board lh-covered">${topLine(v)}
      <div class="lh-kicker">${icon('pencil')} 轮到你了</div><h2>${note(l.example,l.lead)}</h2>
      <div class="kp-recall3" style="background:rgba(80,175,155,.10);border-left:3px solid #3d9c8a;padding:10px 12px;border-radius:8px;margin:8px 0;line-height:1.7"><b>先合上书，用「三行主动回想」写下三行再做题：</b><br>① 这节课最核心的公式/概念是什么？<br>② 它的适用条件或前提是什么（什么时候不能用）？<br>③ 最容易错的一个坑是什么？</div>
      <label for="roomDraft">先在纸上独立作答，也可以在这里写下思路。</label>
      <textarea id="roomDraft" rows="3" maxlength="3000" placeholder="写下第一步、理由和结论。本次打开期间保留。">${esc(state.draft)}</textarea>
      <div class="lh-controls">${btn('Reveal',state.reveal?'重新遮住':'写好了，核对思路','','sh-btn sh-lime')}
      ${state.reveal?'':btn('Hint',state.hint?'收起提示':'第一笔怎么写','','sh-btn sh-glass')}
      ${btn('Step','回看讲解',1,'sh-btn sh-glass')}</div>
      ${state.hint&&!state.reveal?`<p class="lh-tip">${note(splitText(l.approach)[0],'先标出已知条件。')}</p>`:''}
    </section>
    ${state.reveal?`<section class="sh-card lh-solution">
      <div class="lh-between">${heading('check','例题核对') }${btn('Step','去做随堂练习 '+icon('next'),3)}</div>
      ${bullet(splitText(l.solution))}<p class="lh-rule"><b>易错提醒</b>　${note(l.commonError)}</p>
    </section>`:''}`
  }

  // 只选择本课的题，答题、订正、收藏和错题写入均复用宿主的 inline 题卡。
  function practice(v) {
    const {tab,state,questions}=v, title=tab==='prep'?'预习自测':'随堂练习'
    const n=state.question,q=questions[n]
    const body=!q ? empty((tab==='prep'?'当前暂无预习题':'当前暂无随堂练习题')+'，可以继续学习或回到课时目录。') :
      !E.byId[q.id] ? empty('这道题暂时无法加载，请选择其他题目。') : A.quiz(q,'inline',n+1)
    const nav=questions.map((item,j)=>`<button data-act="roomPick" data-val="${j}" aria-label="第 ${j+1} 题" aria-current="${n===j?'true':'false'}">${j+1}</button>`).join('')
    return `<section class="sh-card lh-sheet">
      <div class="lh-between">${heading('bank',title)}<small id="roomScore"></small></div>
      <div class="lh-jumps">${nav}</div>${body}
      <div class="lh-between lh-quiznav">
      ${n?btn('Pick',icon('prev')+' 上一题',n-1,secondary):href(v.base,'课时目录')}
      ${n+1<questions.length?btn('Pick','下一题 '+icon('next'),n+1):tab==='prep'?action('finishPrep','完成预习','','sh-btn'):href(v.base+'/review','章节复习 '+icon('next'),'sh-btn')}</div>
    </section>`
  }
  function refreshPractice(v,quiz) {
    const dots=page.querySelectorAll('.lh-jumps button')
    let answered=0,right=0
    dots.forEach((el,i)=>{
      const result=ui.inline['inline'+v.questions[i].id]
      if(result) { answered++; if(result.correct) right++ }
      el.className=result?(result.correct?'good':'bad'):''
    })
    const score=$('#roomScore')
    const text='已答 '+answered+' / '+dots.length+'　答对 '+right
    if(score && score.textContent!==text) score.textContent=text
    const feedback=$('.feedback',quiz)
    if(feedback && !feedback.dataset.seen) {
      feedback.dataset.seen='1'
      if(feedback.getBoundingClientRect().bottom>innerHeight-84 && quiz.getBoundingClientRect().top < innerHeight) feedback.scrollIntoView({block:'nearest'})
    }
  }

  function localVoice() {
    const voices=window.speechSynthesis?.getVoices?.() || []
    return voices.find(v=>v.localService && /^zh[-_]CN$/i.test(v.lang))
      || voices.find(v=>v.localService && /^(zh|cmn)([-_]|$)/i.test(v.lang))
  }
  function speakable(text) {
    return text.replace(/sin/g,'正弦').replace(/cos/g,'余弦').replace(/tan/g,'正切')
      .replace(/π/g,'派').replace(/√/g,'根号').replace(/²/g,'的平方').replace(/α/g,'阿尔法')
      .replace(/−/g,'减').replace(/≠/g,'不等于').replace(/≤/g,'小于等于').replace(/≥/g,'大于等于')
  }
  function displayLine() {
    const {script,state}=view, current=script[state.line]
    $('#lineLabel').textContent=current.label+' · '+(state.line+1)+' / '+script.length
    $('#lineText').textContent=current.text
    const lines=$('.lh-lines')
    for (const b of lines.children) b.setAttribute('aria-pressed',String(Number(b.dataset.val)===state.line))
    const b=lines.children[state.line]
    lines.scrollTop=b.offsetTop-(lines.clientHeight-b.offsetHeight)/2
    $('[data-act="roomMove"][data-val="-1"]').disabled=state.line===0
    $('[data-act="roomMove"][data-val="1"]').disabled=state.line===script.length-1
    remember()
  }
  function stop() {
    const old=player
    player=null
    if (!old) return
    clearTimeout(old.timer)
    if (old.speech) window.speechSynthesis?.cancel()
    const b=$('[data-act="roomSpeak"]')
    if (b) b.innerHTML=icon('play')+' 继续慢讲'
  }
  function play(single=false) {
    stop()
    const v=view, {script,state}=v
    const ticket=player={speech:null,timer:0,single}
    $('[data-act="roomSpeak"]').innerHTML=icon('pause')+' 暂停'
    function next() {
      if (player!==ticket || view!==v) return
      clearTimeout(ticket.timer)
      ticket.speech=null
      if (single) {stop();return}
      if (state.line===script.length-1) {stop();toStep(2);return}
      state.line++
      read()
    }
    function read() {
      displayLine()
      const line=script[state.line].text, voice=localVoice()
      const duration=Math.max(2200,Array.from(line).length*255)/state.rate
      const fallback=()=>{
        if (player!==ticket) return
        clearTimeout(ticket.timer)
        ticket.speech=null
        $('#voiceStatus').textContent='当前使用逐句字幕，可暂停后跟读。'
        ticket.timer=setTimeout(next,duration)
      }
      if (!voice || !window.SpeechSynthesisUtterance) {fallback();return}
      try {
        const u=new SpeechSynthesisUtterance(speakable(line))
        u.voice=voice
        u.lang=voice.lang
        u.rate=state.rate
        ticket.speech=u
        u.onend=()=>{if (ticket.speech===u) next()}
        u.onerror=()=>{if (ticket.speech===u) fallback()}
        $('#voiceStatus').textContent='本机朗读 · '+voice.name
        ticket.timer=setTimeout(()=>{
          if (player!==ticket || ticket.speech!==u) return
          fallback()
          window.speechSynthesis.cancel()
        },duration*2+5000)
        window.speechSynthesis.speak(u)
      } catch {fallback()}
    }
    read()
  }
  function redraw(target) {
    remember()
    A.render()
    const el=target && $(target)
    if (el) {
      el.tabIndex=-1
      el.focus({preventScroll:true})
      el.scrollIntoView({block:'start'})
    }
  }
  function toStep(n) {
    if (!steps[n]) return
    stop()
    const st=view.state
    st.step=n
    st.reveal=st.hint=false
    const short = matchMedia('(max-width:870px) and (min-height:551px)').matches
    redraw(short?'.lh-stages':'.lh-main')
  }
  function setAngle(n) {
    const graph=$('#roomGraph')
    if (!graph) return
    view.state.angle=n
    $('#roomAngle').value=n
    graph.innerHTML=figure(n)
  }
  Object.assign(actions,{
    roomStep:value=>toStep(Number(value)),
    roomBegin(){toStep(1);play()},
    roomSpeak(){if(player) stop();else play()},
    roomAngle:value=>setAngle(Number(value)),
    roomLine(value){view.state.line=Number(value);play(true)},
    roomMove(value){
      const i=view.state.line+Number(value)
      if(!view.script[i]) return
      stop();view.state.line=i;displayLine()
    },
    roomHint(){view.state.hint=!view.state.hint;redraw('.lh-covered')},
    roomReveal(){view.state.reveal=!view.state.reveal;view.state.hint=false;redraw(view.state.reveal?'.lh-solution':'.lh-covered')},
    roomPick(value){view.state.question=Number(value);redraw('.lh-sheet')},
    roomType:type=>A.filterTo(view.ch.id,type),
    roomDone(){
      const key=view.ch.id+'_lesson_'+view.i
      if (!s.progress[key]) s.progress[key]=E.today()+'T'+new Date().toTimeString().slice(0,8)
      const ok=A.persist()
      redraw('.lh-title')
      if (ok) toast('本课已标为已学')
    }
  })
  page.addEventListener('input',e=>{
    if (!view) return
    if (e.target.id==='roomAngle') setAngle(Number(e.target.value))
    if (e.target.id==='roomDraft') view.state.draft=e.target.value
  })
  page.addEventListener('change',e=>{
    if (!view) return
    if (e.target.id==='roomLesson') location.hash=lessonPath(view.sub,view.ch,Number(e.target.value))
    if (e.target.id==='roomRate') {
      view.state.rate=Number(e.target.value)
      remember()
      if (player) play(player.single)
    }
  })
  // 切换步骤后仍在同一课时内。离页由宿主销毁播放器和事件。
  A.room={chapter,render}
})
