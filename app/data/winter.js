(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports) module.exports=data;
  else root.StudyWinter=data;
})(typeof globalThis==='object'?globalThis:this,function(){
  'use strict';
  const dayMs=86400000;
  const dates={examEnd:'2027-01-20',returnDate:'2099-12-31'};
  const meta={
    title:'期末之后到三月返校',
    subtitle:'承接原计划第 12–14 集。语文、英语每天小量练，理科错题按需要穿插。',
    dates,
    dateNote:'1 月 20 日沿用旧计划的末场考试暂定日。3 月 1 日是用来生成示例日历的日期。请按学校通知修改这两天。',
    priorities:['学校布置的同类作业可以替换当日练习。作业较多时先取消选做。','复测以闭卷能答出多少为准。做过或看懂解析只记为练过。','每周留一天休息。普通日加一门四科维护题，总时长约 80–90 分钟。'],
    resources:[
      {label:'英语词汇与隔天复测',file:'12_隔一天还认得这个词吗.mp4'},
      {label:'语文证据表达',file:'13_把“很感动”改成有证据的话.mp4'},
      {label:'考后、寒假与三月衔接',file:'14_寒假怎么过，三月怎么接上.mp4'},
      {label:'原版 21 天计划与返校安排',file:'高一上_21天期末自学与3月返校.pdf'}
    ]
  };
  const phases=[
    {id:'term',title:'期末前三周',summary:'照旧版日期做四科主课、独练与周复盘。三角函数 5.4 从六题开始。',outcome:'每科至少一张条件卡，标出首错和下一道复测题。'},
    {id:'exam',title:'考前和考试日',summary:'考前一天看熟题和易漏条件。考试以学校安排为准。最后一场结束后暂停加课。',outcome:'保留可带走的卷子与失分记号。'},
    {id:'rest',title:'考后第 1–2 天',summary:'休息、恢复作息。试卷到手后把失分粗分为未学或概念漏洞、方法卡住、审题、表达与计算。',outcome:'语英各拿一本主材料，四科每科记一条优先漏洞。'},
    {id:'baseline',title:'起步一周',summary:'语文先默写两句和做一道短练。英语先做 20 词抽测，再接未背词。',outcome:'留下第一份原稿、20 词抽测结果以及最该补的一项。'},
    {id:'routine',title:'巩固与轮换',summary:'每周重测优先漏洞，语文轮换阅读、古文、写作，英语从词句过渡到听读与短写。',outcome:'每科能独做一道变式。语文一段有依据的短答，英语一篇可复述的短文。'},
    {id:'preview',title:'下册小预习',summary:'留约半个月做轻量预习。物理、化学、地理每周各 1 次，每次约 20–30 分钟；老师的教学顺序优先。',outcome:'翻目录、试一例、独做一题、留一句具体问题。语英维持复测。'},
    {id:'return',title:'返校前一周',summary:'按上学时间调整起床与入睡。返校前 3 天核对通知、作业和学习用品。',outcome:'带上三条准备问老师的问题和一页错题提示。'},
    {id:'school',title:'返校首周',summary:'优先完成当天新课和作业。当天卡住的行号或步骤及时写成一句问题。',outcome:'周末闭卷抽做三道旧错题，按结果决定下周要补什么。'}
  ];
  const subjects={
    chinese:{
      title:'语文',minutes:30,materials:['学校当期教材和要求背诵的篇目','手边的《古诗 72 首》用于复习已学篇目','《高考语文必刷题》挑贴合当前基础的短题'],
      baseline:'合书默写已学的两句。独做一道教材阅读小问，标证据位置。把写漏的字和一句含糊回答留到明天。',
      steps:[
        {minutes:10,title:'背默',text:'先复测昨天漏掉的两个字或两句。弄清大意和语境，读两遍，合书写下来。核对标点和容易混淆的字。'},
        {minutes:12,title:'短练',text:'按轮换只做一种。译一句古文、答一个阅读设问、练三句议论或写一个具体细节。'},
        {minutes:5,title:'对照',text:'划出答案所用的具体词或句。对应两个得分点，找原稿漏掉的一个，在原处补足。'},
        {minutes:3,title:'留题',text:'抄题号和要复测的那一点。隔天盖住解析先做，约一周后换同类材料再试。'}
      ],
      methods:[
        {title:'古诗文默写与鉴赏',flow:['读上下句，说清画面和意思','合书默写','核错别字，指出容易混淆的字','遇鉴赏题写诗句证据、手法和效果']},
        {title:'文言翻译',flow:['先找主谓关系，圈出关键实词和虚词','处理省略、被动、倒装等句式','词义带回上下文','译句读顺，核对人名、事件和语气']},
        {title:'现代文阅读',flow:['圈设问对象和范围','回原文画证据','按观点、证据、解释写两三句话','删去原文无法支持的评价']},
        {title:'议论与叙事写作',flow:['先把题意写成一句自己的判断','选能展开的材料和细节','议论段写分论点、事例分析、回扣；叙事段写动作、对话或场景','给首段和结尾各做一次回扣检查']},
        {title:'语言运用',flow:['读全句，确定语境、对象和语气','检查搭配、指代、句式结构和衔接','按题意改最少的字','修改后顺读一遍']},
        {title:'整本书阅读',flow:['每次先读目录或回顾上一段','连续读十分钟，记录一处人物言行','写一句关系或主题推断，再给页码或句子作证']},
      ],
      checks:['连续两次隔天默写正确后再扩一段。','阅读答案能指到具体字句，并说明该处怎样支持结论。','每周至少保留一段修改前后的短文，复盘时指出自己改了什么。']
    },
    english:{
      title:'英语',minutes:30,materials:['人教版英语必修一，尤其 Welcome Unit 到 Unit 3','手边已有的《单词 3600》，与课内词去重','教材音频和基础短文，后期可用手边的《火星》基础短篇'],
      baseline:'Welcome Unit、Unit 1、Unit 2、Unit 3 前半各抽 5 词。分为稳、只认识拼写或义、陌生。第 2 天先测后两类。',
      steps:[
        {minutes:8,title:'闭卷测旧词',text:'抽到期的旧卡，先看英语说常用义和短搭配。首日没有旧卡就做课内 20 词抽测。'},
        {minutes:10,title:'筛一小组新词',text:'从 Unit 3 后半继续，优先课内与词书重合的词。先试 5 个常见词书词、3 个课内词。同词只建一张卡。'},
        {minutes:7,title:'遮住回想',text:'打乱顺序说词义和搭配，再听写或默写两个词。错词留挖空短句，次日优先重测。'},
        {minutes:5,title:'读懂两句',text:'把生词放进原句，圈出词性或义项的线索。词汇稳定后，可拿部分时间做短阅读、听力或写作。'}
      ],
      methods:[
        {title:'词汇与间隔复测',flow:['学音、义和一个常用搭配','盖住例句回想','隔 1、3、7 天各试一次，哪天忘了就回到短间隔','隔天抽十张，不足十张全测']},
        {title:'听力',flow:['先预看题干和所求信息','第一遍记人物关系、场景、主旨','第二遍补数字、时间、转折和态度','核原文后跟读一小段']},
        {title:'语法与长句',flow:['划出谓语与连接词','分清主从句和修饰成分','先读主干再补条件','对照错句只改一类错误，再造一句检查']},
        {title:'阅读与完形',flow:['读题干并标所需证据','回文找同义表达或上下句线索','推断以原文为限，完形还要核词性、搭配和篇章逻辑','整理错误属于词义、定位、推断或审题']},
        {title:'写作',flow:['把任务要求变成 3 个要点','先写清楚的主谓结构和事实','用连接词补时间、转折或原因','逐句核时态、主谓一致、拼写与要点遗漏']},
        {title:'口语与复述',flow:['听一句、跟读一句','遮原文用自己的话说出主题和两条信息','用 30–60 秒录音或向同学复述，回听检查漏掉的要点']},
      ],
      checks:['隔天抽十词，约 8 个以上记得可以保量。7 个先稳住，6 个或更少把下一轮新词减半。','连续两次复测约八成且能读懂例句后，一周试两篇基础短阅读。','听力能报出关键细节，阅读能指出证据，写作完成全部任务要点。']
    }
  };
  const rotation=[
    {cn:'文言翻译',en:'词义与句子',subject:'physics'},
    {cn:'现代文阅读',en:'听力',subject:'chemistry'},
    {cn:'议论段或写作',en:'长句与语法',subject:'geography'},
    {cn:'古诗鉴赏和默写',en:'阅读',subject:'math'},
    {cn:'语言运用',en:'听读与复述',subject:'physics'},
    {cn:'一段短写或整本书札记',en:'短写与错词复测',subject:null},
    {cn:'休息，可补做一项轻练',en:'休息，可过错词卡',subject:null}
  ];
  const maintenance={
    physics:{name:'物理',duration:25,review:'先闭卷画一张受力图或整段运动图，再独写第一式，检查方向和单位。',preview:'按学校顺序找下册第一页。读一张运动图，说明轨迹与速度方向，再留一个疑问。'},
    chemistry:{name:'化学',duration:25,review:'三选一做旧错变式：物质的量换算、离子方程式、Fe²⁺/Fe³⁺转化。核对象、电荷与单位。',preview:'翻下册章目录，挑一个现象或教材例图。写下需要的反应条件和自己不懂的一步。'},
    geography:{name:'地理',duration:25,review:'遮住图题名，完成位置 → 图上证据 → 地理过程的三句话。',preview:'找老师预告章节的一张课本地图。先看图例，记录两条空间分布证据和一问。'},
    math:{name:'数学',duration:20,review:'在自己最薄弱的小节先独做一题，最后核定义域、端点、增减与取等条件。',preview:'读学校指定的下册起始例题，盖住解题过程独写第一步。'}
  };
  const practices=[
    {id:'cn-memory',subject:'chinese',type:'默写',title:'先解释再补写',text:'“千里之行，________。”填入下句，并解释它在鼓励什么。',answer:'始于足下。事情即使目标很远，也要从眼前可做的一步开始。',check:['写对“始”和“足”。','解说中同时提到目标与起步。']},
    {id:'cn-classical',subject:'chinese',type:'翻译',title:'把省略和转折补出来',text:'原句（自拟）“雨骤，众皆返，独一人留而收书。”译成现代汉语。',answer:'雨突然下得很急，大家都回去了，只有一个人留下来收拾书本。',check:['“骤”译为突然或急骤。','“皆”和“独”译出对比。','动作对象为书。']},
    {id:'cn-evidence',subject:'chinese',type:'阅读',title:'用细节支持判断',text:'“放学时雨声很急。小周把新书塞进书包里层，却把外套递给没带伞的同桌。他一路用手护着黑色书包。”哪两个动作能说明他同时照顾书本和同学？',answer:'他把新书塞进书包里层，或用手护书包，说明他在保护书本；他把外套递给没带伞的同桌，说明他在照顾同学。',check:['分别引用两个不同动作。','每个动作对应一个明确判断。']},
    {id:'cn-poem',subject:'chinese',type:'鉴赏',title:'从词句写出画面',text:'“白日依山尽，黄河入海流。”对照上下句各找一个表示动态的词，说说这幅景象怎样展开。',answer:'“尽”写落日向山后缓缓隐去，“流”写黄河向远方奔入大海。视野从近处山边的落日转向远方的河海，景象开阔。',check:['各举一个词，并解释动作。','把两个动作联系到视野或画面。']},
    {id:'cn-write',subject:'chinese',type:'议论段',title:'给观点一个具体支点',text:'围绕“及时复盘能减少重复错误”写三四句。写出一次具体错误和复盘产生的变化。',answer:'及时复盘能让错误暴露在可改变的一步上。小周两次把浓度公式里的 V 当成溶剂体积，后来每次列式都先写“V 为溶液体积，单位 L”。下一次遇到同类题，他只做了一次体积换算便写对了浓度。复盘能带来进步，是因为它把笼统的“多检查”变成可重复的动作。',check:['观点单一清楚。','具体错误和改进动作可观察。','最后说明事例怎样支持观点。']},
    {id:'cn-language',subject:'chinese',type:'语言运用',title:'修正搭配不当',text:'“通过本次训练，使我提高了独立作答的方法。”保留句意，把它改成通顺的句子。',answer:'“通过本次训练，我掌握了独立作答的方法。”也可改成“本次训练提高了我独立作答的能力。”',check:['句中有明确主语。','“掌握”和“方法”或“提高”和“能力”搭配正确。']},
    {id:'en-vocab',subject:'english',type:'词义推断',title:'同一个词的两种词性',text:'(1) The last question was a challenge. (2) Our teacher will challenge us to explain the answer. 圈词性线索，分别解释 challenge。',answer:'(1) 冠词 a 加在 challenge 前，名词，表示“挑战、困难”。(2) will 后接动词原形，challenge sb. to do sth. 表示促使某人接受挑战去做某事。',check:['说出 a 和 will 两条线索。','给两个句子各写一个适合语境的意思。']},
    {id:'en-grammar',subject:'english',type:'语法与长句',title:'只找句子主干',text:'Although the task was difficult, Mia finished it before the library closed. 写出主句主干，并说 before 从句说明了什么。',answer:'主句 Mia finished it。before the library closed 表示完成发生在图书馆关门之前；Although 引出让步。',check:['没有把 the task was difficult 误当成主句。','翻译中保留“关门之前”。']},
    {id:'en-listening',subject:'english',type:'听力',title:'听清改动后的地点和时间',text:'请用设备读音或请同学读两遍脚本。作答时遮住文本。Where and when will they meet today?',script:'We usually meet at the school gate at four o’clock. It is raining today, so let’s meet in the library at a quarter past four instead.',answer:'In the library at 4:15. 线索是 today、so 和 instead，four o’clock 是平时的时间。',check:['地点为 library。','时间为 4:15。']},
    {id:'en-reading',subject:'english',type:'阅读推断',title:'找出原因的证据',text:'Lina tried to learn twenty new words every evening. A week later, she could hardly remember half of them. She cut her list to eight and reviewed old words the next morning. By Friday, most of the words came back quickly. What two changes did Lina make?',answer:'She learned fewer new words each day and reviewed old words the next morning.',check:['指出 cut her list to eight。','指出 reviewed old words the next morning。']},
    {id:'en-cloze',subject:'english',type:'完形',title:'用转折选词',text:'It was cold outside. ____, Sam opened the window for a few minutes to let in some fresh air. A. However  B. Therefore  C. Similarly  D. Otherwise',answer:'A. However。天气冷通常会关窗，后句行动与预期相反。',check:['选择 A。','说明两句存在转折关系。']},
    {id:'en-write',subject:'english',type:'写作',title:'写一封短邀请',text:'给交换生 Alex 写 45–70 词，邀请他参加周六的读书会。交代时间地点、要带的物品，以及一项具体活动。',answer:'Hi Alex, would you like to join our reading club at 3 p.m. this Saturday in the school library? Please bring a book you enjoyed. We will each read a short passage aloud and explain why we chose it. Let me know if you can come. See you there!\nChen',check:['时间和地点清楚。','说明带什么与活动内容。','检查祈使句、动词形式与称呼。']}
  ];
  function dayNumber(iso){
    if(typeof iso!=='string'||!/^\d{4}-\d\d-\d\d$/.test(iso))return NaN;
    const time=Date.parse(iso+'T00:00:00Z');
    return Number.isFinite(time)&&new Date(time).toISOString().slice(0,10)===iso?time/dayMs:NaN;
  }
  function dateString(day){return new Date(day*dayMs).toISOString().slice(0,10);}
  function normalized(config={}){
    if(config===null||typeof config!=='object')throw new TypeError('日期配置应为对象');
    const examEnd=config.examEnd??dates.examEnd,returnDate=config.returnDate??dates.returnDate;
    const start=dayNumber(examEnd),end=dayNumber(returnDate);
    if(!Number.isFinite(start)||!Number.isFinite(end)||end<=start||end-start>150) throw new RangeError('请填写有效日期，返校日须在末场考试后 1–150 天');
    return {examEnd,returnDate,start,end};
  }
  function phaseFor(n,c){
    const relative=n-c.start,before=c.end-n;
    if(relative<0)return relative>=-3?'exam':'term';
    if(!relative)return 'exam';
    if(n>=c.end)return 'school';
    if(relative<=2)return 'rest';
    if(before<=7)return 'return';
    if(relative<=9)return 'baseline';
    return before<=21?'preview':'routine';
  }
  function entry(n,c){
    const id=phaseFor(n,c),phase=phases.find(p=>p.id===id);
    const dayOfWeek=new Date(n*dayMs).getUTCDay();
    const cycle=(dayOfWeek+6)%7;
    const weekend=cycle===6;
    const r=rotation[cycle];
    const active=['baseline','routine','preview','return','school'].includes(id);
    const canReview=active&&!weekend&&(id==='preview'||id==='routine'||id==='baseline')&&r.subject;
    const extra=canReview?maintenance[r.subject]:null;
    const tasks=[];
    if(active&&!weekend){
      const school=id==='school';
      if(school)tasks.push({id:'school.class',label:'当天新课与校内作业',min:null,detail:'先完成学校任务，把卡住的一步转成一句课后问题。'});
      tasks.push({id:'cn',label:'语文 · '+r.cn,min:school?15:30,detail:school?'可用当天课内任务替换。留下一个证据句或错字供隔天复测。':'先做 10 分钟背默，再做轮换短练及核对。'});
      tasks.push({id:'en',label:'英语 · '+(id==='baseline'?'课内词与短句':r.en),min:school?15:30,detail:id==='baseline'?'从教材旧词开始抽测，结合隔天结果调整新词量。':'保留旧词提取，轮换练课内音频、短阅读、长句或短写。'});
      if(extra)tasks.push({id:'review.'+r.subject,label:extra.name+' · '+(id==='preview'&&cycle<=2?'下册小预习':'旧错回收'),min:extra.duration,detail:id==='preview'&&cycle<=2?extra.preview:extra.review,optional:true});
    }
    if(id==='rest')tasks.push({id:'rest',label:'休息并归档试卷',min:0,detail:'先按作息休息。拿到试卷后再记一条最值得补的基础点。'});
    if((id==='return'||id==='rest')&&c.end-n===3)tasks.push({id:'return.check',label:'检查报到、作业和用品',min:15,detail:'查学校通知，准备课本、作业、三条提问与错题卡。'});
    if(active&&weekend&&id!=='school')tasks.push({id:'free',label:'休息 / 补一项轻练',min:0,detail:'留空给家庭安排。有需要只补一张错卡。'});
    if(id==='school'&&weekend)tasks.push({id:'sample',label:'返校周末抽做三题',min:25,detail:'合书独写，按错误类型决定下周补哪一步。'});
    return {date:dateString(n),phaseId:id,title:phase.title,summary:phase.summary,outcome:phase.outcome,tasks,totalMinutes:tasks.reduce((sum,t)=>sum+(t.min??0),0)};
  }
  function planForDate(iso,config={}){
    const n=dayNumber(iso);
    if(!Number.isFinite(n))throw new RangeError('请输入有效的 YYYY-MM-DD 日期');
    return entry(n,normalized(config));
  }
  function buildSchedule(config={}){
    const c=normalized(config);
    return Array.from({length:c.end-c.start+7},(_,index)=>entry(c.start+index,c));
  }
  return Object.freeze({meta,phases,subjects,rotation,maintenance,practices,planForDate,buildSchedule});
});
