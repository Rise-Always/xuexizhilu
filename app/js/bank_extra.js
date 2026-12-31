(function(root){'use strict';
root.ZX_EXTRA_DATA={
  "questions": [
    {
      "id": "ds_m_001",
      "subject": "math",
      "chapter": "集合与常用逻辑用语",
      "type": "single",
      "difficulty": 1,
      "qtype": "集合的交集运算",
      "question": "设集合 A={1,2,3}，B={2,3,4}，则 A∩B 等于（　）",
      "options": [
        "{1,4}",
        "{3,4}",
        "{1,2}",
        "{2,3}"
      ],
      "answer": "D",
      "analysis": "交集是由两集合共同元素组成的集合。A 与 B 都含有的元素是 2 和 3，所以 A∩B={2,3}。",
      "point": "交集运算"
    },
    {
      "id": "ds_m_002",
      "subject": "math",
      "chapter": "集合与常用逻辑用语",
      "type": "single",
      "difficulty": 1,
      "qtype": "集合的并集运算",
      "question": "设集合 A={1,2,3}，B={2,3,4}，则 A∪B 等于（　）",
      "options": [
        "{2,3}",
        "{1,4}",
        "{1,2,3}",
        "{1,2,3,4}"
      ],
      "answer": "D",
      "analysis": "并集是把两集合所有元素合并后去掉重复元素。A∪B={1,2,3,4}。",
      "point": "并集运算"
    },
    {
      "id": "ds_m_003",
      "subject": "math",
      "chapter": "集合与常用逻辑用语",
      "type": "single",
      "difficulty": 1,
      "qtype": "集合的补集运算",
      "question": "设全集 U={1,2,3,4,5}，A={1,2,3}，则 ∁ᵤA 等于（　）",
      "options": [
        "{1,2,3}",
        "{1,4,5}",
        "{2,3}",
        "{4,5}"
      ],
      "answer": "D",
      "analysis": "补集是在全集 U 中去掉集合 A 的元素后剩下的集合。∁ᵤA={4,5}。",
      "point": "补集运算"
    },
    {
      "id": "ds_m_004",
      "subject": "math",
      "chapter": "集合与常用逻辑用语",
      "type": "single",
      "difficulty": 2,
      "qtype": "子集个数",
      "question": "集合 {a,b,c} 的子集个数为（　）",
      "options": [
        "8",
        "3",
        "9",
        "6"
      ],
      "answer": "A",
      "analysis": "含有 n 个元素的集合，其子集个数为 2ⁿ。这里有 3 个元素，子集个数为 2³=8。",
      "point": "子集个数"
    },
    {
      "id": "ds_m_005",
      "subject": "math",
      "chapter": "集合与常用逻辑用语",
      "type": "single",
      "difficulty": 1,
      "qtype": "集合的表示",
      "question": "集合 A={x | x²-3x+2=0} 用列举法表示为（　）",
      "options": [
        "{1,3}",
        "{1}",
        "{2}",
        "{1,2}"
      ],
      "answer": "D",
      "analysis": "解方程 x²-3x+2=(x-1)(x-2)=0，得 x=1 或 x=2，所以 A={1,2}。",
      "point": "集合的表示"
    },
    {
      "id": "ds_m_006",
      "subject": "math",
      "chapter": "集合与常用逻辑用语",
      "type": "single",
      "difficulty": 2,
      "qtype": "充分必要条件",
      "question": "\"x=1\" 是 \"x²=1\" 的（　）",
      "options": [
        "充分不必要条件",
        "必要不充分条件",
        "既不充分也不必要条件",
        "充要条件"
      ],
      "answer": "A",
      "analysis": "x=1 能推出 x²=1，所以充分；但 x²=1 解得 x=±1，不能推出 x=1，所以不必要。故为充分不必要条件。",
      "point": "充分必要条件"
    },
    {
      "id": "ds_m_007",
      "subject": "math",
      "chapter": "集合与常用逻辑用语",
      "type": "single",
      "difficulty": 2,
      "qtype": "充分必要条件",
      "question": "\"x²>4\" 是 \"x>2\" 的（　）",
      "options": [
        "充要条件",
        "必要不充分条件",
        "既不充分也不必要条件",
        "充分不必要条件"
      ],
      "answer": "B",
      "analysis": "x>2 能推出 x²>4，所以必要；但 x²>4 解得 x>2 或 x<-2，不能推出 x>2，所以不充分。故为必要不充分条件。",
      "point": "充分必要条件"
    },
    {
      "id": "ds_m_008",
      "subject": "math",
      "chapter": "集合与常用逻辑用语",
      "type": "single",
      "difficulty": 1,
      "qtype": "全称命题真假判断",
      "question": "命题 \"∀x∈R，x²≥0\" 的真假为（　）",
      "options": [
        "无法判断",
        "假",
        "时真时假",
        "真"
      ],
      "answer": "D",
      "analysis": "任意实数的平方都大于或等于 0，该命题恒成立，所以是真命题。",
      "point": "全称命题"
    },
    {
      "id": "ds_m_009",
      "subject": "math",
      "chapter": "集合与常用逻辑用语",
      "type": "single",
      "difficulty": 2,
      "qtype": "命题的否定",
      "question": "命题 \"∃x∈R，x²<0\" 的否定是（　）",
      "options": [
        "∀x∈R，x²≥0",
        "∀x∈R，x²<0",
        "∃x∈R，x²≥0",
        "∃x∈R，x²>0"
      ],
      "answer": "A",
      "analysis": "存在命题的否定是全称命题，并且把结论否定。所以 \"∃x∈R，x²<0\" 的否定是 \"∀x∈R，x²≥0\"。",
      "point": "命题的否定"
    },
    {
      "id": "ds_m_010",
      "subject": "math",
      "chapter": "集合与常用逻辑用语",
      "type": "single",
      "difficulty": 3,
      "qtype": "交并补综合运算",
      "question": "设全集 U={1,2,3,4,5,6}，A={1,2,3}，B={3,4,5}，则 A∩(∁ᵤB) 等于（　）",
      "options": [
        "{1,2,3}",
        "{3}",
        "{1,2}",
        "{6}"
      ],
      "answer": "C",
      "analysis": "先求 ∁ᵤB={1,2,6}，再求交集 A∩{1,2,6}={1,2}。",
      "point": "交并补综合运算"
    },
    {
      "id": "ds_m_011",
      "subject": "math",
      "chapter": "集合与常用逻辑用语",
      "type": "single",
      "difficulty": 3,
      "qtype": "集合包含关系与参数",
      "question": "已知 A={x | 1<x<4}，B={x | x<a}，若 A⊆B，则 a 的取值范围是（　）",
      "options": [
        "a≥4",
        "a<1",
        "a≤4",
        "a>4"
      ],
      "answer": "A",
      "analysis": "A⊆B 要求 A 中每个元素都在 B 中，即 1<x<4 的所有 x 都满足 x<a，故 a≥4（当 a=4 时 B 仍包含区间 (1,4)）。",
      "point": "集合包含与参数"
    },
    {
      "id": "ds_m_012",
      "subject": "math",
      "chapter": "集合与常用逻辑用语",
      "type": "single",
      "difficulty": 3,
      "qtype": "非空真子集个数",
      "question": "集合 A={x∈Z | -2≤x≤2} 的非空真子集个数为（　）",
      "options": [
        "31",
        "32",
        "30",
        "33"
      ],
      "answer": "C",
      "analysis": "A={-2,-1,0,1,2} 共有 5 个元素，子集总数为 2⁵=32，去掉空集和集合本身，非空真子集为 30 个。",
      "point": "子集计数"
    },
    {
      "id": "ds_m_013",
      "subject": "math",
      "chapter": "集合与常用逻辑用语",
      "type": "single",
      "difficulty": 2,
      "qtype": "绝对值不等式",
      "question": "不等式 |x-1|<2 的解集是（　）",
      "options": [
        "(-3,1)",
        "(-2,2)",
        "(-1,3)",
        "(1,3)"
      ],
      "answer": "C",
      "analysis": "|x-1|<2 等价于 -2<x-1<2，两边同加 1 得 -1<x<3，解集为 (-1,3)。",
      "point": "绝对值不等式"
    },
    {
      "id": "ds_m_014",
      "subject": "math",
      "chapter": "集合与常用逻辑用语",
      "type": "single",
      "difficulty": 1,
      "qtype": "全称命题与存在命题",
      "question": "下列命题中属于全称命题的是（　）",
      "options": [
        "所有三角形内角和为 180°",
        "至少有一个质数是偶数",
        "存在 x 使 x+1=0",
        "有些实数是负数"
      ],
      "answer": "A",
      "analysis": "全称命题使用\"所有、任意\"等量词。\"所有三角形内角和为 180°\"是全称命题。",
      "point": "全称与存在命题"
    },
    {
      "id": "ds_m_015",
      "subject": "math",
      "chapter": "集合与常用逻辑用语",
      "type": "judge",
      "difficulty": 1,
      "qtype": "集合元素互异性",
      "question": "判断：集合 {1,2,2,3} 中共有 4 个元素。",
      "options": [],
      "answer": "错",
      "analysis": "集合中的元素具有互异性，重复元素只能算一个，所以 {1,2,2,3}={1,2,3}，只有 3 个元素，该说法错误。",
      "point": "元素互异性"
    },
    {
      "id": "ds_m_016",
      "subject": "math",
      "chapter": "集合与常用逻辑用语",
      "type": "judge",
      "difficulty": 2,
      "qtype": "空集的性质",
      "question": "判断：空集是任何集合的子集。",
      "options": [],
      "answer": "对",
      "analysis": "空集 ∅ 是任何集合的子集，这是由子集定义得到的特殊结论，该说法正确。",
      "point": "空集性质"
    },
    {
      "id": "ds_m_017",
      "subject": "math",
      "chapter": "一元二次函数、方程和不等式",
      "type": "single",
      "difficulty": 1,
      "qtype": "一元二次不等式",
      "question": "不等式 x²-4x+3<0 的解集为（　）",
      "options": [
        "(-∞,1)∪(3,+∞)",
        "[1,3]",
        "(1,3)",
        "(3,+∞)"
      ],
      "answer": "C",
      "analysis": "x²-4x+3=(x-1)(x-3)<0，两根为 1、3，开口向上，取两根之间，即 1<x<3。",
      "point": "一元二次不等式"
    },
    {
      "id": "ds_m_018",
      "subject": "math",
      "chapter": "一元二次函数、方程和不等式",
      "type": "single",
      "difficulty": 1,
      "qtype": "一元二次不等式",
      "question": "不等式 -x²+4x-3≥0 的解集为（　）",
      "options": [
        "[1,3]",
        "(-∞,1]∪[3,+∞)",
        "(1,3)",
        "∅"
      ],
      "answer": "A",
      "analysis": "两边同乘 -1 得 x²-4x+3≤0，即 (x-1)(x-3)≤0，解得 1≤x≤3。",
      "point": "一元二次不等式"
    },
    {
      "id": "ds_m_019",
      "subject": "math",
      "chapter": "一元二次函数、方程和不等式",
      "type": "single",
      "difficulty": 2,
      "qtype": "判别式的应用",
      "question": "方程 x²-4x+m=0 有两个不相等的实数根，则 m 的取值范围是（　）",
      "options": [
        "m<0",
        "m≤4",
        "m>4",
        "m<4"
      ],
      "answer": "D",
      "analysis": "有两个不等实根需判别式 Δ=16-4m>0，解得 m<4。",
      "point": "判别式"
    },
    {
      "id": "ds_m_020",
      "subject": "math",
      "chapter": "一元二次函数、方程和不等式",
      "type": "single",
      "difficulty": 2,
      "qtype": "因式分解解方程",
      "question": "方程 x²-5x+6=0 的两个根是（　）",
      "options": [
        "1 和 6",
        "2 和 4",
        "2 和 3",
        "-2 和 -3"
      ],
      "answer": "C",
      "analysis": "x²-5x+6=(x-2)(x-3)=0，解得 x=2 或 x=3。",
      "point": "因式分解"
    },
    {
      "id": "ds_m_021",
      "subject": "math",
      "chapter": "一元二次函数、方程和不等式",
      "type": "single",
      "difficulty": 1,
      "qtype": "二次函数最值",
      "question": "函数 y=x²-4x+5 的最小值为（　）",
      "options": [
        "2",
        "5",
        "1",
        "0"
      ],
      "answer": "C",
      "analysis": "配方得 y=(x-2)²+1，顶点为 (2,1)，开口向上，最小值为 1。",
      "point": "二次函数最值"
    },
    {
      "id": "ds_m_022",
      "subject": "math",
      "chapter": "一元二次函数、方程和不等式",
      "type": "single",
      "difficulty": 2,
      "qtype": "基本不等式",
      "question": "若 x>0，则 x+1/x 的最小值为（　）",
      "options": [
        "2",
        "4",
        "1",
        "3"
      ],
      "answer": "A",
      "analysis": "由基本不等式 x+1/x≥2√(x·1/x)=2，当且仅当 x=1 时取等号，最小值为 2。",
      "point": "基本不等式"
    },
    {
      "id": "ds_m_023",
      "subject": "math",
      "chapter": "一元二次函数、方程和不等式",
      "type": "single",
      "difficulty": 2,
      "qtype": "基本不等式",
      "question": "若 a>0，b>0，且 ab=4，则 a+b 的最小值为（　）",
      "options": [
        "8",
        "4",
        "6",
        "2"
      ],
      "answer": "B",
      "analysis": "由基本不等式 a+b≥2√(ab)=2√4=4，当且仅当 a=b=2 时取等号。",
      "point": "基本不等式"
    },
    {
      "id": "ds_m_024",
      "subject": "math",
      "chapter": "一元二次函数、方程和不等式",
      "type": "single",
      "difficulty": 3,
      "qtype": "基本不等式变形求最值",
      "question": "若 x>1，则 y=x+1/(x-1) 的最小值为（　）",
      "options": [
        "4",
        "5",
        "2",
        "3"
      ],
      "answer": "D",
      "analysis": "y=(x-1)+1/(x-1)+1≥2+1=3，当且仅当 x-1=1，即 x=2 时取等号，最小值为 3。",
      "point": "基本不等式变形"
    },
    {
      "id": "ds_m_025",
      "subject": "math",
      "chapter": "一元二次函数、方程和不等式",
      "type": "single",
      "difficulty": 1,
      "qtype": "平方差公式",
      "question": "x²-9 因式分解的结果为（　）",
      "options": [
        "(x-3)²",
        "(x+3)²",
        "(x+9)(x-9)",
        "(x+3)(x-3)"
      ],
      "answer": "D",
      "analysis": "由平方差公式 a²-b²=(a+b)(a-b)，x²-9=(x+3)(x-3)。",
      "point": "平方差公式"
    },
    {
      "id": "ds_m_026",
      "subject": "math",
      "chapter": "一元二次函数、方程和不等式",
      "type": "single",
      "difficulty": 2,
      "qtype": "二次函数对称轴",
      "question": "函数 y=2x²-8x+3 的对称轴为（　）",
      "options": [
        "x=-2",
        "x=1",
        "x=4",
        "x=2"
      ],
      "answer": "D",
      "analysis": "对称轴公式 x=-b/(2a)=-(-8)/(2×2)=8/4=2。",
      "point": "二次函数对称轴"
    },
    {
      "id": "ds_m_027",
      "subject": "math",
      "chapter": "一元二次函数、方程和不等式",
      "type": "single",
      "difficulty": 3,
      "qtype": "二次函数与 x 轴交点",
      "question": "抛物线 y=x²-2x-3 与 x 轴的交点坐标为（　）",
      "options": [
        "(1,0) 和 (-3,0)",
        "(0,-1) 和 (0,3)",
        "(-1,0) 和 (3,0)",
        "(0,-3) 和 (2,0)"
      ],
      "answer": "C",
      "analysis": "令 y=0，得 x²-2x-3=(x-3)(x+1)=0，解得 x=3 或 x=-1，交点为 (3,0) 和 (-1,0)。",
      "point": "二次函数与 x 轴交点"
    },
    {
      "id": "ds_m_028",
      "subject": "math",
      "chapter": "一元二次函数、方程和不等式",
      "type": "single",
      "difficulty": 3,
      "qtype": "恒成立问题",
      "question": "若不等式 x²+2x+a>0 对任意实数 x 恒成立，则 a 的取值范围是（　）",
      "options": [
        "a≥1",
        "a>0",
        "a>1",
        "a<1"
      ],
      "answer": "C",
      "analysis": "二次项系数为正，开口向上，恒大于 0 需判别式 Δ=4-4a<0，解得 a>1。",
      "point": "恒成立问题"
    },
    {
      "id": "ds_m_029",
      "subject": "math",
      "chapter": "一元二次函数、方程和不等式",
      "type": "single",
      "difficulty": 1,
      "qtype": "一元二次不等式",
      "question": "不等式 (x-2)(x+1)≤0 的解集为（　）",
      "options": [
        "[-1,2]",
        "(-∞,-1]∪[2,+∞)",
        "[1,2]",
        "(-1,2)"
      ],
      "answer": "A",
      "analysis": "两根为 -1 和 2，开口向上，≤0 取两根之间，即 -1≤x≤2。",
      "point": "一元二次不等式"
    },
    {
      "id": "ds_m_030",
      "subject": "math",
      "chapter": "一元二次函数、方程和不等式",
      "type": "single",
      "difficulty": 3,
      "qtype": "韦达定理",
      "question": "若 x₁、x₂ 是方程 x²-3x+1=0 的两个根，则 x₁+x₂ 等于（　）",
      "options": [
        "3",
        "-3",
        "2",
        "1"
      ],
      "answer": "A",
      "analysis": "由韦达定理，x₁+x₂=-b/a=-(-3)/1=3。",
      "point": "韦达定理"
    },
    {
      "id": "ds_m_031",
      "subject": "math",
      "chapter": "一元二次函数、方程和不等式",
      "type": "judge",
      "difficulty": 1,
      "qtype": "判别式的应用",
      "question": "判断：一元二次方程 x²+x+1=0 有两个实数根。",
      "options": [],
      "answer": "错",
      "analysis": "判别式 Δ=1²-4×1×1=-3<0，方程无实数根，该说法错误。",
      "point": "判别式"
    },
    {
      "id": "ds_m_032",
      "subject": "math",
      "chapter": "一元二次函数、方程和不等式",
      "type": "blank",
      "difficulty": 2,
      "qtype": "基本不等式",
      "question": "若 x>0，则 x+4/x 的最小值为____。",
      "options": [],
      "answer": "4",
      "analysis": "由基本不等式 x+4/x≥2√(x·4/x)=4，当且仅当 x=2 时取等号，最小值为 4。",
      "point": "基本不等式"
    },
    {
      "id": "ds_m_033",
      "subject": "math",
      "chapter": "函数的概念与性质",
      "type": "single",
      "difficulty": 1,
      "qtype": "函数定义域",
      "question": "函数 f(x)=√(x-2) 的定义域为（　）",
      "options": [
        "R",
        "(-∞,2]",
        "(2,+∞)",
        "[2,+∞)"
      ],
      "answer": "D",
      "analysis": "二次根式被开方数必须非负，即 x-2≥0，解得 x≥2，定义域为 [2,+∞)。",
      "point": "定义域"
    },
    {
      "id": "ds_m_034",
      "subject": "math",
      "chapter": "函数的概念与性质",
      "type": "single",
      "difficulty": 1,
      "qtype": "函数定义域",
      "question": "函数 f(x)=1/(x-1) 的定义域为（　）",
      "options": [
        "{x | x>1}",
        "R",
        "{x | x≠0}",
        "{x | x≠1}"
      ],
      "answer": "D",
      "analysis": "分式的分母不能为零，即 x-1≠0，解得 x≠1。",
      "point": "定义域"
    },
    {
      "id": "ds_m_035",
      "subject": "math",
      "chapter": "函数的概念与性质",
      "type": "single",
      "difficulty": 1,
      "qtype": "求函数值",
      "question": "已知 f(x)=2x+1，则 f(3) 等于（　）",
      "options": [
        "6",
        "5",
        "7",
        "8"
      ],
      "answer": "C",
      "analysis": "把 x=3 代入得 f(3)=2×3+1=7。",
      "point": "函数值"
    },
    {
      "id": "ds_m_036",
      "subject": "math",
      "chapter": "函数的概念与性质",
      "type": "single",
      "difficulty": 1,
      "qtype": "函数奇偶性",
      "question": "函数 f(x)=x³ 是（　）",
      "options": [
        "偶函数",
        "奇函数",
        "既是奇函数又是偶函数",
        "非奇非偶函数"
      ],
      "answer": "B",
      "analysis": "f(-x)=(-x)³=-x³=-f(x)，满足奇函数定义。",
      "point": "奇偶性"
    },
    {
      "id": "ds_m_037",
      "subject": "math",
      "chapter": "函数的概念与性质",
      "type": "single",
      "difficulty": 1,
      "qtype": "函数奇偶性",
      "question": "函数 f(x)=x²+1 是（　）",
      "options": [
        "既是奇函数又是偶函数",
        "非奇非偶函数",
        "偶函数",
        "奇函数"
      ],
      "answer": "C",
      "analysis": "f(-x)=(-x)²+1=x²+1=f(x)，满足偶函数定义。",
      "point": "奇偶性"
    },
    {
      "id": "ds_m_038",
      "subject": "math",
      "chapter": "函数的概念与性质",
      "type": "single",
      "difficulty": 2,
      "qtype": "函数单调性",
      "question": "函数 f(x)=x² 在区间 (0,+∞) 上是（　）",
      "options": [
        "先增后减",
        "增函数",
        "常数函数",
        "减函数"
      ],
      "answer": "B",
      "analysis": "二次函数开口向上，对称轴为 y 轴，在对称轴右侧 (0,+∞) 上单调递增。",
      "point": "单调性"
    },
    {
      "id": "ds_m_039",
      "subject": "math",
      "chapter": "函数的概念与性质",
      "type": "single",
      "difficulty": 2,
      "qtype": "函数单调区间",
      "question": "函数 y=−x² 的最大单调递增区间是（　）",
      "options": [
        "(0,+∞)",
        "(-∞,+∞)",
        "(−∞,0]",
        "[0,+∞)"
      ],
      "answer": "C",
      "analysis": "开口向下，对称轴为 y 轴。自变量从负数增至 0 时函数值一直增大，顶点可以取到。",
      "point": "单调区间"
    },
    {
      "id": "ds_m_040",
      "subject": "math",
      "chapter": "函数的概念与性质",
      "type": "single",
      "difficulty": 2,
      "qtype": "二次函数最值",
      "question": "函数 f(x)=x²+2x+3 在 R 上的最小值为（　）",
      "options": [
        "0",
        "1",
        "2",
        "3"
      ],
      "answer": "C",
      "analysis": "配方得 f(x)=(x+1)²+2，顶点为 (-1,2)，开口向上，最小值为 2。",
      "point": "函数最值"
    },
    {
      "id": "ds_m_041",
      "subject": "math",
      "chapter": "函数的概念与性质",
      "type": "single",
      "difficulty": 3,
      "qtype": "分段函数求值",
      "question": "设 f(x)={ x+1，x≥0；-x，x<0 }，则 f(-2) 等于（　）",
      "options": [
        "2",
        "3",
        "-2",
        "-1"
      ],
      "answer": "A",
      "analysis": "-2<0，应用第二段解析式，f(-2)=-(-2)=2。",
      "point": "分段函数"
    },
    {
      "id": "ds_m_042",
      "subject": "math",
      "chapter": "函数的概念与性质",
      "type": "single",
      "difficulty": 2,
      "qtype": "绝对值函数图像",
      "question": "函数 y=|x| 的图像关于（　）对称",
      "options": [
        "直线 y=x",
        "原点",
        "x 轴",
        "y 轴"
      ],
      "answer": "D",
      "analysis": "y=|x| 是偶函数，其图像关于 y 轴对称。",
      "point": "绝对值函数"
    },
    {
      "id": "ds_m_043",
      "subject": "math",
      "chapter": "函数的概念与性质",
      "type": "single",
      "difficulty": 3,
      "qtype": "复合函数求值",
      "question": "已知 f(x)=2x+1，g(x)=x²，则 f(g(2)) 等于（　）",
      "options": [
        "17",
        "5",
        "7",
        "9"
      ],
      "answer": "D",
      "analysis": "先算内层 g(2)=2²=4，再算 f(4)=2×4+1=9。",
      "point": "复合函数"
    },
    {
      "id": "ds_m_044",
      "subject": "math",
      "chapter": "函数的概念与性质",
      "type": "single",
      "difficulty": 3,
      "qtype": "奇函数性质",
      "question": "若 f(x) 是奇函数，且 f(2)=3，则 f(-2) 等于（　）",
      "options": [
        "2",
        "-2",
        "3",
        "-3"
      ],
      "answer": "D",
      "analysis": "奇函数满足 f(-x)=-f(x)，所以 f(-2)=-f(2)=-3。",
      "point": "奇函数性质"
    },
    {
      "id": "ds_m_045",
      "subject": "math",
      "chapter": "函数的概念与性质",
      "type": "single",
      "difficulty": 3,
      "qtype": "对勾函数单调性",
      "question": "函数 f(x)=x+1/x 在区间 [1,+∞) 上是（　）",
      "options": [
        "常数函数",
        "先减后增",
        "减函数",
        "增函数"
      ],
      "answer": "D",
      "analysis": "对勾函数在 [1,+∞) 上单调递增（当 x≥1 时 y 随 x 增大而增大）。",
      "point": "对勾函数单调性"
    },
    {
      "id": "ds_m_046",
      "subject": "math",
      "chapter": "函数的概念与性质",
      "type": "single",
      "difficulty": 1,
      "qtype": "函数值域",
      "question": "函数 f(x)=x² 的值域为（　）",
      "options": [
        "(0,+∞)",
        "R",
        "[0,1]",
        "[0,+∞)"
      ],
      "answer": "D",
      "analysis": "任意实数的平方都非负，且可以取到 0 和任意正数，值域为 [0,+∞)。",
      "point": "值域"
    },
    {
      "id": "ds_m_047",
      "subject": "math",
      "chapter": "函数的概念与性质",
      "type": "judge",
      "difficulty": 1,
      "qtype": "函数对称性",
      "question": "判断：偶函数的图像关于原点对称。",
      "options": [],
      "answer": "错",
      "analysis": "偶函数图像关于 y 轴对称，奇函数图像才关于原点对称，该说法错误。",
      "point": "函数对称性"
    },
    {
      "id": "ds_m_048",
      "subject": "math",
      "chapter": "函数的概念与性质",
      "type": "blank",
      "difficulty": 1,
      "qtype": "求函数值",
      "question": "已知 f(x)=3x-2，则 f(1)=____。",
      "options": [],
      "answer": "1",
      "analysis": "把 x=1 代入得 f(1)=3×1-2=1。",
      "point": "函数值"
    },
    {
      "id": "ds_m_049",
      "subject": "math",
      "chapter": "指数函数与对数函数",
      "type": "single",
      "difficulty": 1,
      "qtype": "指数运算",
      "question": "2³×2⁴ 等于（　）",
      "options": [
        "2¹²",
        "4⁷",
        "2⁷",
        "2⁶"
      ],
      "answer": "C",
      "analysis": "同底数幂相乘，底数不变，指数相加：2³×2⁴=2⁷。",
      "point": "指数运算"
    },
    {
      "id": "ds_m_050",
      "subject": "math",
      "chapter": "指数函数与对数函数",
      "type": "single",
      "difficulty": 1,
      "qtype": "指数运算",
      "question": "(2³)² 等于（　）",
      "options": [
        "2⁹",
        "4³",
        "2⁶",
        "2⁵"
      ],
      "answer": "C",
      "analysis": "幂的乘方，底数不变，指数相乘：(2³)²=2⁶。",
      "point": "指数运算"
    },
    {
      "id": "ds_m_051",
      "subject": "math",
      "chapter": "指数函数与对数函数",
      "type": "single",
      "difficulty": 1,
      "qtype": "负指数",
      "question": "2⁻¹ 等于（　）",
      "options": [
        "1/2",
        "2",
        "-1/2",
        "-2"
      ],
      "answer": "A",
      "analysis": "负指数表示倒数，2⁻¹=1/2。",
      "point": "负指数"
    },
    {
      "id": "ds_m_052",
      "subject": "math",
      "chapter": "指数函数与对数函数",
      "type": "single",
      "difficulty": 1,
      "qtype": "算术平方根",
      "question": "√16 等于（　）",
      "options": [
        "±4",
        "2",
        "4",
        "8"
      ],
      "answer": "C",
      "analysis": "算术平方根取非负值，√16=4。",
      "point": "算术平方根"
    },
    {
      "id": "ds_m_053",
      "subject": "math",
      "chapter": "指数函数与对数函数",
      "type": "single",
      "difficulty": 1,
      "qtype": "对数定义",
      "question": "log₂8 等于（　）",
      "options": [
        "3",
        "4",
        "8",
        "2"
      ],
      "answer": "A",
      "analysis": "因为 2³=8，所以 log₂8=3。",
      "point": "对数定义"
    },
    {
      "id": "ds_m_054",
      "subject": "math",
      "chapter": "指数函数与对数函数",
      "type": "single",
      "difficulty": 1,
      "qtype": "常用对数",
      "question": "lg100 等于（　）",
      "options": [
        "10",
        "3",
        "1",
        "2"
      ],
      "answer": "D",
      "analysis": "lg 表示以 10 为底的对数，10²=100，所以 lg100=2。",
      "point": "常用对数"
    },
    {
      "id": "ds_m_055",
      "subject": "math",
      "chapter": "指数函数与对数函数",
      "type": "single",
      "difficulty": 2,
      "qtype": "对数运算",
      "question": "log₂8+log₂4 等于（　）",
      "options": [
        "5",
        "6",
        "12",
        "7"
      ],
      "answer": "A",
      "analysis": "log₂8=3，log₂4=2，两者相加为 5。",
      "point": "对数运算"
    },
    {
      "id": "ds_m_056",
      "subject": "math",
      "chapter": "指数函数与对数函数",
      "type": "single",
      "difficulty": 2,
      "qtype": "对数运算",
      "question": "log₂(8×4) 等于（　）",
      "options": [
        "5",
        "12",
        "32",
        "6"
      ],
      "answer": "A",
      "analysis": "log₂(8×4)=log₂32，而 2⁵=32，所以结果为 5。",
      "point": "对数乘法法则"
    },
    {
      "id": "ds_m_057",
      "subject": "math",
      "chapter": "指数函数与对数函数",
      "type": "single",
      "difficulty": 2,
      "qtype": "指数函数定点",
      "question": "函数 y=2ˣ 的图像恒过定点（　）",
      "options": [
        "(1,0)",
        "(0,1)",
        "(0,0)",
        "(1,1)"
      ],
      "answer": "B",
      "analysis": "当 x=0 时，2⁰=1，所以图像恒过定点 (0,1)。",
      "point": "指数函数定点"
    },
    {
      "id": "ds_m_058",
      "subject": "math",
      "chapter": "指数函数与对数函数",
      "type": "single",
      "difficulty": 2,
      "qtype": "对数函数定点",
      "question": "函数 y=log₂x 的图像恒过定点（　）",
      "options": [
        "(0,1)",
        "(1,0)",
        "(2,0)",
        "(1,1)"
      ],
      "answer": "B",
      "analysis": "当 x=1 时，log₂1=0，所以图像恒过定点 (1,0)。",
      "point": "对数函数定点"
    },
    {
      "id": "ds_m_059",
      "subject": "math",
      "chapter": "指数函数与对数函数",
      "type": "single",
      "difficulty": 2,
      "qtype": "指数函数单调性",
      "question": "函数 y=(1/2)ˣ 在 R 上是（　）",
      "options": [
        "减函数",
        "常数函数",
        "增函数",
        "先增后减"
      ],
      "answer": "A",
      "analysis": "底数 1/2 在 (0,1) 之间，指数函数单调递减。",
      "point": "指数函数单调性"
    },
    {
      "id": "ds_m_060",
      "subject": "math",
      "chapter": "指数函数与对数函数",
      "type": "single",
      "difficulty": 3,
      "qtype": "对数运算综合",
      "question": "log₃9+log₃(1/3) 等于（　）",
      "options": [
        "1",
        "0",
        "2",
        "3"
      ],
      "answer": "A",
      "analysis": "log₃9=2，log₃(1/3)=-1，两者相加为 1。",
      "point": "对数运算"
    },
    {
      "id": "ds_m_061",
      "subject": "math",
      "chapter": "指数函数与对数函数",
      "type": "single",
      "difficulty": 3,
      "qtype": "指数方程",
      "question": "方程 2ˣ=8 的解为（　）",
      "options": [
        "x=2",
        "x=1",
        "x=4",
        "x=3"
      ],
      "answer": "D",
      "analysis": "8=2³，所以 2ˣ=2³，底数相同则指数相等，x=3。",
      "point": "指数方程"
    },
    {
      "id": "ds_m_062",
      "subject": "math",
      "chapter": "指数函数与对数函数",
      "type": "single",
      "difficulty": 3,
      "qtype": "对数方程",
      "question": "方程 log₂x=4 的解为（　）",
      "options": [
        "x=8",
        "x=2",
        "x=4",
        "x=16"
      ],
      "answer": "D",
      "analysis": "由对数定义，log₂x=4 即 2⁴=x，所以 x=16。",
      "point": "对数方程"
    },
    {
      "id": "ds_m_063",
      "subject": "math",
      "chapter": "指数函数与对数函数",
      "type": "judge",
      "difficulty": 1,
      "qtype": "零指数",
      "question": "判断：任何非零数的 0 次幂都等于 1。",
      "options": [],
      "answer": "对",
      "analysis": "规定 a⁰=1（其中 a≠0），所以任何非零数的 0 次幂等于 1，该说法正确。",
      "point": "零指数"
    },
    {
      "id": "ds_m_064",
      "subject": "math",
      "chapter": "指数函数与对数函数",
      "type": "blank",
      "difficulty": 2,
      "qtype": "对数计算",
      "question": "log₂(1/8)=____。",
      "options": [],
      "answer": "-3",
      "analysis": "因为 2⁻³=1/8，所以 log₂(1/8)=-3。",
      "point": "对数计算"
    },
    {
      "id": "ds_m_065",
      "subject": "math",
      "chapter": "三角函数",
      "type": "single",
      "difficulty": 1,
      "qtype": "弧度制",
      "question": "180° 等于多少弧度（　）",
      "options": [
        "2π",
        "π/2",
        "π",
        "1"
      ],
      "answer": "C",
      "analysis": "180°=π 弧度，这是角度与弧度换算的基本关系。",
      "point": "弧度制"
    },
    {
      "id": "ds_m_066",
      "subject": "math",
      "chapter": "三角函数",
      "type": "single",
      "difficulty": 1,
      "qtype": "弧度制",
      "question": "90° 等于多少弧度（　）",
      "options": [
        "2π",
        "π",
        "π/4",
        "π/2"
      ],
      "answer": "D",
      "analysis": "把角度换算成弧度要乘 π/180：90°=90×π/180=π/2 弧度，因此选 D。",
      "point": "弧度制"
    },
    {
      "id": "ds_m_067",
      "subject": "math",
      "chapter": "三角函数",
      "type": "single",
      "difficulty": 1,
      "qtype": "特殊角三角函数值",
      "question": "sin30° 等于（　）",
      "options": [
        "√2/2",
        "√3/2",
        "1/2",
        "1"
      ],
      "answer": "C",
      "analysis": "sin30°=1/2 是必须牢记的特殊角三角函数值。",
      "point": "特殊角三角函数值"
    },
    {
      "id": "ds_m_068",
      "subject": "math",
      "chapter": "三角函数",
      "type": "single",
      "difficulty": 1,
      "qtype": "特殊角三角函数值",
      "question": "cos60° 等于（　）",
      "options": [
        "1/2",
        "√2/2",
        "1",
        "√3/2"
      ],
      "answer": "A",
      "analysis": "60° 角的余弦值为 cos60°=1/2；在 30°-60°-90° 三角形中，60° 角的邻边是斜边的一半，因此选 A。",
      "point": "特殊角三角函数值"
    },
    {
      "id": "ds_m_069",
      "subject": "math",
      "chapter": "三角函数",
      "type": "single",
      "difficulty": 1,
      "qtype": "特殊角三角函数值",
      "question": "tan45° 等于（　）",
      "options": [
        "√3/3",
        "0",
        "√3",
        "1"
      ],
      "answer": "D",
      "analysis": "tan45°=sin45°/cos45°=(√2/2)/(√2/2)=1，因此选 D。",
      "point": "特殊角三角函数值"
    },
    {
      "id": "ds_m_070",
      "subject": "math",
      "chapter": "三角函数",
      "type": "single",
      "difficulty": 1,
      "qtype": "同角三角函数基本关系",
      "question": "sin²α+cos²α 等于（　）",
      "options": [
        "1",
        "-1",
        "0",
        "2"
      ],
      "answer": "A",
      "analysis": "同角三角函数基本关系 sin²α+cos²α=1 恒成立。",
      "point": "同角基本关系"
    },
    {
      "id": "ds_m_071",
      "subject": "math",
      "chapter": "三角函数",
      "type": "single",
      "difficulty": 2,
      "qtype": "同角三角函数关系",
      "question": "已知 sinα=3/5，α 为第一象限角，则 cosα 等于（　）",
      "options": [
        "1/2",
        "3/4",
        "-4/5",
        "4/5"
      ],
      "answer": "D",
      "analysis": "由 sin²α+cos²α=1 得 cos²α=1-9/25=16/25，第一象限余弦为正，所以 cosα=4/5。",
      "point": "同角三角函数关系"
    },
    {
      "id": "ds_m_072",
      "subject": "math",
      "chapter": "三角函数",
      "type": "single",
      "difficulty": 2,
      "qtype": "特殊角三角函数值",
      "question": "sin(π/2) 等于（　）",
      "options": [
        "0",
        "-1",
        "1/2",
        "1"
      ],
      "answer": "D",
      "analysis": "π/2 弧度即 90°，sin90°=1。",
      "point": "特殊角三角函数值"
    },
    {
      "id": "ds_m_073",
      "subject": "math",
      "chapter": "三角函数",
      "type": "single",
      "difficulty": 2,
      "qtype": "诱导公式",
      "question": "sin(π+α) 等于（　）",
      "options": [
        "sinα",
        "cosα",
        "-cosα",
        "-sinα"
      ],
      "answer": "D",
      "analysis": "由诱导公式 sin(π+α)=-sinα。",
      "point": "诱导公式"
    },
    {
      "id": "ds_m_074",
      "subject": "math",
      "chapter": "三角函数",
      "type": "single",
      "difficulty": 2,
      "qtype": "诱导公式",
      "question": "cos(-α) 等于（　）",
      "options": [
        "-sinα",
        "cosα",
        "sinα",
        "-cosα"
      ],
      "answer": "B",
      "analysis": "余弦函数是偶函数，cos(-α)=cosα。",
      "point": "诱导公式"
    },
    {
      "id": "ds_m_075",
      "subject": "math",
      "chapter": "三角函数",
      "type": "single",
      "difficulty": 2,
      "qtype": "三角函数周期",
      "question": "函数 y=sin(2x) 的最小正周期为（　）",
      "options": [
        "4π",
        "π",
        "2π",
        "π/2"
      ],
      "answer": "B",
      "analysis": "正弦型函数最小正周期 T=2π/|ω|=2π/2=π。",
      "point": "三角函数周期"
    },
    {
      "id": "ds_m_076",
      "subject": "math",
      "chapter": "三角函数",
      "type": "single",
      "difficulty": 3,
      "qtype": "三角函数值域",
      "question": "函数 y=2sinx+1 的值域为（　）",
      "options": [
        "[0,2]",
        "[-2,2]",
        "[1,3]",
        "[-1,3]"
      ],
      "answer": "D",
      "analysis": "sinx∈[-1,1]，所以 2sinx∈[-2,2]，2sinx+1∈[-1,3]。",
      "point": "三角函数值域"
    },
    {
      "id": "ds_m_077",
      "subject": "math",
      "chapter": "三角函数",
      "type": "single",
      "difficulty": 3,
      "qtype": "三角函数最值",
      "question": "函数 y=sinx 在 [0,π] 上的最大值为（　）",
      "options": [
        "1",
        "1/2",
        "0",
        "-1"
      ],
      "answer": "A",
      "analysis": "在 [0,π] 上，sinx 在 x=π/2 处取得最大值 1。",
      "point": "三角函数最值"
    },
    {
      "id": "ds_m_078",
      "subject": "math",
      "chapter": "三角函数",
      "type": "single",
      "difficulty": 2,
      "qtype": "象限角的符号",
      "question": "已知 sinα>0 且 cosα<0，则 α 是第（　）象限角",
      "options": [
        "二",
        "四",
        "一",
        "三"
      ],
      "answer": "A",
      "analysis": "sinα>0 说明 α 在第一或第二象限，cosα<0 说明 α 在第二或第三象限，交集为第二象限。",
      "point": "象限角符号"
    },
    {
      "id": "ds_m_079",
      "subject": "math",
      "chapter": "三角函数",
      "type": "judge",
      "difficulty": 1,
      "qtype": "特殊角三角函数值",
      "question": "判断：cos0°=0。",
      "options": [],
      "answer": "错",
      "analysis": "cos0°=1，而不是 0，该说法错误。",
      "point": "特殊角三角函数值"
    },
    {
      "id": "ds_m_080",
      "subject": "math",
      "chapter": "三角函数",
      "type": "blank",
      "difficulty": 2,
      "qtype": "同角三角函数关系",
      "question": "已知 sinα=1/2，cosα=√3/2，求 tanα 的值，用最简根式表示。",
      "options": [],
      "answer": "√3/3",
      "analysis": "由 tanα=sinα/cosα=(1/2)/(√3/2)=1/√3=√3/3。",
      "point": "同角三角函数关系"
    },
    {
      "id": "ds_p_001",
      "subject": "physics",
      "chapter": "运动的描述",
      "type": "single",
      "difficulty": 1,
      "qtype": "质点",
      "question": "下列研究中，可以把研究对象视为质点的是（　）",
      "options": [
        "研究火车过桥时的火车",
        "研究乒乓球旋转时的乒乓球",
        "研究列车从北京到上海的行程时间",
        "研究体操运动员动作时的运动员"
      ],
      "answer": "C",
      "analysis": "全程远大于车长，车身形状和长度对行程时间的影响可忽略。过桥、旋转或动作分析都需考虑尺寸或姿态。",
      "point": "质点"
    },
    {
      "id": "ds_p_002",
      "subject": "physics",
      "chapter": "运动的描述",
      "type": "single",
      "difficulty": 1,
      "qtype": "参考系",
      "question": "列车匀速前进，坐着的旅客看到站台向后移动。旅客选择的参考系是（　）",
      "options": [
        "站台座椅",
        "车厢",
        "车站地面",
        "固定在地面的路灯"
      ],
      "answer": "B",
      "analysis": "站台相对地面静止，相对向前行驶的车厢则向后移动。",
      "point": "参考系"
    },
    {
      "id": "ds_p_003",
      "subject": "physics",
      "chapter": "运动的描述",
      "type": "single",
      "difficulty": 1,
      "qtype": "位移与路程",
      "question": "某人沿 400m 跑道跑完一圈，其位移大小为（　）",
      "options": [
        "200m",
        "0",
        "800m",
        "400m"
      ],
      "answer": "B",
      "analysis": "位移是起点指向终点的有向线段，跑一圈回到起点，位移为 0。",
      "point": "位移与路程"
    },
    {
      "id": "ds_p_004",
      "subject": "physics",
      "chapter": "运动的描述",
      "type": "single",
      "difficulty": 1,
      "qtype": "时间与时刻",
      "question": "下列属于时间间隔的是（　）",
      "options": [
        "一节课 45 分钟",
        "中午 12 点",
        "8 点上课",
        "下午 3 点整"
      ],
      "answer": "A",
      "analysis": "时间间隔对应一段过程，45 分钟是时间间隔，其余为时刻。",
      "point": "时间与时刻"
    },
    {
      "id": "ds_p_005",
      "subject": "physics",
      "chapter": "运动的描述",
      "type": "single",
      "difficulty": 2,
      "qtype": "平均速度",
      "question": "某物体在 10s 内通过的位移为 50m，其平均速度为（　）",
      "options": [
        "10m/s",
        "50m/s",
        "5m/s",
        "2m/s"
      ],
      "answer": "C",
      "analysis": "平均速度 v=x/t=50/10=5m/s。",
      "point": "平均速度"
    },
    {
      "id": "ds_p_006",
      "subject": "physics",
      "chapter": "运动的描述",
      "type": "single",
      "difficulty": 1,
      "qtype": "矢量与标量",
      "question": "下列物理量中属于矢量的是（　）",
      "options": [
        "路程",
        "速度",
        "时间",
        "质量"
      ],
      "answer": "B",
      "analysis": "速度既有大小又有方向，是矢量；质量、时间、路程只有大小，是标量。",
      "point": "矢量与标量"
    },
    {
      "id": "ds_p_007",
      "subject": "physics",
      "chapter": "运动的描述",
      "type": "single",
      "difficulty": 2,
      "qtype": "瞬时速度",
      "question": "汽车仪表盘在某一瞬间显示的 60 km/h 是（　）",
      "options": [
        "平均速度",
        "平均速率",
        "瞬时速率",
        "位移"
      ],
      "answer": "C",
      "analysis": "仪表只显示某一时刻速度的大小，没有标明运动方向，这个标量叫瞬时速率。",
      "point": "瞬时速度"
    },
    {
      "id": "ds_p_008",
      "subject": "physics",
      "chapter": "运动的描述",
      "type": "single",
      "difficulty": 3,
      "qtype": "加速度的方向",
      "question": "某物体的加速度为 -3m/s²，下列说法正确的是（　）",
      "options": [
        "物体速度一定为负",
        "物体一定做减速运动",
        "物体可能做加速运动",
        "物体一定静止"
      ],
      "answer": "C",
      "analysis": "加速度为负只表示其方向与正方向相反；若速度也为负，物体仍在加速，故物体可能做加速运动。",
      "point": "加速度方向"
    },
    {
      "id": "ds_p_009",
      "subject": "physics",
      "chapter": "运动的描述",
      "type": "single",
      "difficulty": 2,
      "qtype": "加速度的计算",
      "question": "沿正方向运动的物体，速度由 2 m/s 增至 8 m/s，历时 3 s，平均加速度为（　）",
      "options": [
        "2m/s²",
        "3m/s²",
        "-2m/s²",
        "6m/s²"
      ],
      "answer": "A",
      "analysis": "a=(v-v₀)/t=(8-2)/3=2m/s²。",
      "point": "加速度"
    },
    {
      "id": "ds_p_010",
      "subject": "physics",
      "chapter": "运动的描述",
      "type": "single",
      "difficulty": 2,
      "qtype": "位移-时间图像",
      "question": "匀速直线运动的 x-t 图像是（　）",
      "options": [
        "抛物线",
        "倾斜直线",
        "水平直线",
        "双曲线"
      ],
      "answer": "B",
      "analysis": "匀速直线运动位移随时间均匀变化，x-t 图像是一条倾斜直线。",
      "point": "位移-时间图像"
    },
    {
      "id": "ds_p_011",
      "subject": "physics",
      "chapter": "运动的描述",
      "type": "single",
      "difficulty": 3,
      "qtype": "平均速度的计算",
      "question": "物体沿直线单向运动，前后两半路程分别以 v₁、v₂ 匀速行驶。全程平均速率为（　）",
      "options": [
        "2v₁v₂/(v₁+v₂)",
        "v₁+v₂",
        "(v₁+v₂)/2",
        "(v₁+v₂)/(2v₁v₂)"
      ],
      "answer": "A",
      "analysis": "设每一半长 s，总时间为 s/v₁+s/v₂。两段总路程 2s 除以总时间，结果为 2v₁v₂/(v₁+v₂)。",
      "point": "平均速度"
    },
    {
      "id": "ds_p_012",
      "subject": "physics",
      "chapter": "运动的描述",
      "type": "single",
      "difficulty": 1,
      "qtype": "位移的合成",
      "question": "物体从 A 点向东走 3m 到 B 点，再向南走 4m 到 C 点，从 A 到 C 的位移大小为（　）",
      "options": [
        "12m",
        "5m",
        "7m",
        "1m"
      ],
      "answer": "B",
      "analysis": "位移是起点到终点的直线距离，由勾股定理 √(3²+4²)=5m。",
      "point": "位移的合成"
    },
    {
      "id": "ds_p_013",
      "subject": "physics",
      "chapter": "运动的描述",
      "type": "judge",
      "difficulty": 1,
      "qtype": "位移与路程",
      "question": "判断：质点通过的路程越大，位移一定越大。",
      "options": [],
      "answer": "错",
      "analysis": "位移由起点和终点决定，路程大位移可能很小甚至为零（如绕圈一周），该说法错误。",
      "point": "位移与路程"
    },
    {
      "id": "ds_p_014",
      "subject": "physics",
      "chapter": "运动的描述",
      "type": "blank",
      "difficulty": 2,
      "qtype": "加速度的计算",
      "question": "物体初速度为 10 m/s，经 2 s 后速度变为 4 m/s，平均加速度为____m/s²。",
      "options": [],
      "answer": "-3",
      "analysis": "a=(v-v₀)/t=(4-10)/2=-3m/s²。",
      "point": "加速度"
    },
    {
      "id": "ds_p_015",
      "subject": "physics",
      "chapter": "匀变速直线运动",
      "type": "single",
      "difficulty": 1,
      "qtype": "匀变速直线运动",
      "question": "匀变速直线运动的特点是（　）",
      "options": [
        "速度恒定",
        "加速度恒定",
        "加速度逐渐增大",
        "位移恒定"
      ],
      "answer": "B",
      "analysis": "匀变速直线运动的速度均匀变化，即加速度保持不变。",
      "point": "匀变速直线运动"
    },
    {
      "id": "ds_p_016",
      "subject": "physics",
      "chapter": "匀变速直线运动",
      "type": "single",
      "difficulty": 1,
      "qtype": "速度公式",
      "question": "物体以 v₀=2m/s、a=3m/s² 做匀加速直线运动，2s 末的速度为（　）",
      "options": [
        "10m/s",
        "4m/s",
        "8m/s",
        "6m/s"
      ],
      "answer": "C",
      "analysis": "由 v=v₀+at=2+3×2=8m/s。",
      "point": "速度公式"
    },
    {
      "id": "ds_p_017",
      "subject": "physics",
      "chapter": "匀变速直线运动",
      "type": "single",
      "difficulty": 2,
      "qtype": "位移公式",
      "question": "物体从静止开始以 a=2m/s² 做匀加速运动，3s 内的位移为（　）",
      "options": [
        "6m",
        "18m",
        "9m",
        "12m"
      ],
      "answer": "C",
      "analysis": "初速度为零，x=½at²=½×2×3²=9m。",
      "point": "位移公式"
    },
    {
      "id": "ds_p_018",
      "subject": "physics",
      "chapter": "匀变速直线运动",
      "type": "single",
      "difficulty": 3,
      "qtype": "速度位移公式",
      "question": "物体从静止开始匀加速，速度达到 4m/s 时位移为 4m，其加速度为（　）",
      "options": [
        "8m/s²",
        "1m/s²",
        "2m/s²",
        "4m/s²"
      ],
      "answer": "C",
      "analysis": "由 v²=2ax 得 a=v²/(2x)=16/(2×4)=2m/s²。",
      "point": "速度位移公式"
    },
    {
      "id": "ds_p_019",
      "subject": "physics",
      "chapter": "匀变速直线运动",
      "type": "single",
      "difficulty": 2,
      "qtype": "自由落体运动",
      "question": "物体做自由落体运动，第 1s 内下落的高度约为（g 取 10m/s²）（　）",
      "options": [
        "5m",
        "10m",
        "1m",
        "20m"
      ],
      "answer": "A",
      "analysis": "h=½gt²=½×10×1²=5m。",
      "point": "自由落体运动"
    },
    {
      "id": "ds_p_020",
      "subject": "physics",
      "chapter": "匀变速直线运动",
      "type": "single",
      "difficulty": 1,
      "qtype": "重力加速度",
      "question": "自由落体运动的加速度是（　）",
      "options": [
        "重力加速度 g",
        "与质量成正比的量",
        "随高度变化的量",
        "0"
      ],
      "answer": "A",
      "analysis": "自由落体运动只受重力作用，加速度为重力加速度 g。",
      "point": "重力加速度"
    },
    {
      "id": "ds_p_021",
      "subject": "physics",
      "chapter": "匀变速直线运动",
      "type": "single",
      "difficulty": 2,
      "qtype": "平均速度公式",
      "question": "物体做匀变速直线运动，初速度为 4m/s，末速度为 8m/s，平均速度为（　）",
      "options": [
        "12m/s",
        "8m/s",
        "6m/s",
        "4m/s"
      ],
      "answer": "C",
      "analysis": "匀变速直线运动平均速度=(v₀+v)/2=(4+8)/2=6m/s。",
      "point": "平均速度公式"
    },
    {
      "id": "ds_p_022",
      "subject": "physics",
      "chapter": "匀变速直线运动",
      "type": "single",
      "difficulty": 3,
      "qtype": "打点计时器",
      "question": "打点计时器每隔 0.02s 打一个点，若相邻两计数点间有 4 个点未画出，则相邻计数点间的时间间隔为（　）",
      "options": [
        "0.5s",
        "0.02s",
        "0.08s",
        "0.1s"
      ],
      "answer": "D",
      "analysis": "两计数点间共有 5 个时间间隔，5×0.02s=0.1s。",
      "point": "打点计时器"
    },
    {
      "id": "ds_p_023",
      "subject": "physics",
      "chapter": "匀变速直线运动",
      "type": "single",
      "difficulty": 3,
      "qtype": "逐差法",
      "question": "做匀变速运动的纸带，相邻两段等时位移之差（后一段减前一段）为 Δx，每段用时 T，加速度为（　）",
      "options": [
        "Δx/T",
        "Δx·T²",
        "2Δx/T²",
        "Δx/T²"
      ],
      "answer": "D",
      "analysis": "由匀变速直线运动推论 Δx=aT² 得 a=Δx/T²。",
      "point": "逐差法"
    },
    {
      "id": "ds_p_024",
      "subject": "physics",
      "chapter": "匀变速直线运动",
      "type": "single",
      "difficulty": 3,
      "qtype": "自由落体速度",
      "question": "物体从高 h 处自由落下，落地时的速度为（不计空气阻力）（　）",
      "options": [
        "gh",
        "√(2gh)",
        "√(gh)",
        "2gh"
      ],
      "answer": "B",
      "analysis": "由 v²=2gh 得 v=√(2gh)。",
      "point": "自由落体速度"
    },
    {
      "id": "ds_p_025",
      "subject": "physics",
      "chapter": "匀变速直线运动",
      "type": "single",
      "difficulty": 2,
      "qtype": "速度-时间图像",
      "question": "匀加速直线运动的 v-t 图像是（　）",
      "options": [
        "水平直线",
        "双曲线",
        "抛物线",
        "倾斜直线"
      ],
      "answer": "D",
      "analysis": "匀加速运动速度随时间均匀增大，v-t 图像是一条倾斜直线。",
      "point": "速度-时间图像"
    },
    {
      "id": "ds_p_026",
      "subject": "physics",
      "chapter": "匀变速直线运动",
      "type": "single",
      "difficulty": 3,
      "qtype": "刹车问题",
      "question": "汽车以 20m/s 行驶，刹车时加速度大小为 5m/s²，刹车距离为（　）",
      "options": [
        "80m",
        "40m",
        "10m",
        "20m"
      ],
      "answer": "B",
      "analysis": "末速度为零，由 v²=2ax 得 x=v²/(2a)=20²/(2×5)=40m。",
      "point": "刹车问题"
    },
    {
      "id": "ds_p_027",
      "subject": "physics",
      "chapter": "匀变速直线运动",
      "type": "judge",
      "difficulty": 1,
      "qtype": "自由落体运动",
      "question": "判断：自由落体运动是初速度为零、加速度为 g 的匀加速直线运动。",
      "options": [],
      "answer": "对",
      "analysis": "自由落体运动定义为初速度为零、仅受重力作用的匀加速直线运动，加速度为 g，该说法正确。",
      "point": "自由落体运动"
    },
    {
      "id": "ds_p_028",
      "subject": "physics",
      "chapter": "匀变速直线运动",
      "type": "blank",
      "difficulty": 2,
      "qtype": "位移公式",
      "question": "物体以初速度 2m/s、加速度 4m/s² 做匀加速运动，2s 内的位移为____m。",
      "options": [],
      "answer": "12",
      "analysis": "x=v₀t+½at²=2×2+½×4×2²=4+8=12m。",
      "point": "位移公式"
    },
    {
      "id": "ds_p_029",
      "subject": "physics",
      "chapter": "相互作用——力",
      "type": "single",
      "difficulty": 1,
      "qtype": "重力的方向",
      "question": "重力的方向是（　）",
      "options": [
        "始终指向地心",
        "竖直向下",
        "水平方向",
        "垂直向下"
      ],
      "answer": "B",
      "analysis": "重力的方向总是竖直向下，只有在地球表面附近可近似认为指向地心，不能说“始终指向地心”，因此选 B。",
      "point": "重力"
    },
    {
      "id": "ds_p_030",
      "subject": "physics",
      "chapter": "相互作用——力",
      "type": "single",
      "difficulty": 1,
      "qtype": "弹力的产生条件",
      "question": "弹力产生的条件是（　）",
      "options": [
        "只要两物体接触",
        "只要物体发生形变",
        "两物体相互吸引",
        "物体接触且发生弹性形变"
      ],
      "answer": "D",
      "analysis": "弹力产生的两个条件：一是直接接触，二是发生弹性形变。",
      "point": "弹力"
    },
    {
      "id": "ds_p_031",
      "subject": "physics",
      "chapter": "相互作用——力",
      "type": "single",
      "difficulty": 2,
      "qtype": "胡克定律",
      "question": "在弹性限度内，弹簧弹力大小 F 与伸长量 x 的关系为（　）",
      "options": [
        "F=kx²",
        "F=kx",
        "F=mg",
        "F=k/x"
      ],
      "answer": "B",
      "analysis": "胡克定律 F=kx，k 为劲度系数。",
      "point": "胡克定律"
    },
    {
      "id": "ds_p_032",
      "subject": "physics",
      "chapter": "相互作用——力",
      "type": "single",
      "difficulty": 1,
      "qtype": "静摩擦力",
      "question": "静摩擦力的大小范围是（　）",
      "options": [
        "f=μN",
        "f=kx",
        "0≤f≤f_max",
        "f=mg"
      ],
      "answer": "C",
      "analysis": "静摩擦力大小可在 0 到最大静摩擦力之间变化。",
      "point": "静摩擦力"
    },
    {
      "id": "ds_p_033",
      "subject": "physics",
      "chapter": "相互作用——力",
      "type": "single",
      "difficulty": 2,
      "qtype": "滑动摩擦力",
      "question": "滑动摩擦力 f=μN 中，N 表示（　）",
      "options": [
        "物体的质量",
        "正压力",
        "支持力的反作用力",
        "重力"
      ],
      "answer": "B",
      "analysis": "滑动摩擦力公式 f=μN 中，N 为正压力（接触面间的弹力）。",
      "point": "滑动摩擦力"
    },
    {
      "id": "ds_p_034",
      "subject": "physics",
      "chapter": "相互作用——力",
      "type": "single",
      "difficulty": 2,
      "qtype": "受力分析",
      "question": "物体静止在水平桌面上，它受到的力是（　）",
      "options": [
        "重力、支持力和摩擦力",
        "重力和摩擦力",
        "只有重力",
        "重力和支持力"
      ],
      "answer": "D",
      "analysis": "静止在水平面上且无相对运动趋势，只受重力和支持力，二者平衡。",
      "point": "受力分析"
    },
    {
      "id": "ds_p_035",
      "subject": "physics",
      "chapter": "相互作用——力",
      "type": "single",
      "difficulty": 2,
      "qtype": "力的合成",
      "question": "两个大小分别为 3N 和 4N 的力相互垂直，其合力大小为（　）",
      "options": [
        "7N",
        "1N",
        "12N",
        "5N"
      ],
      "answer": "D",
      "analysis": "两力垂直，合力 F=√(3²+4²)=5N。",
      "point": "力的合成"
    },
    {
      "id": "ds_p_036",
      "subject": "physics",
      "chapter": "相互作用——力",
      "type": "single",
      "difficulty": 2,
      "qtype": "力的合成",
      "question": "两个大小分别为 3N 和 4N 的力方向相同，其合力大小为（　）",
      "options": [
        "12N",
        "7N",
        "1N",
        "5N"
      ],
      "answer": "B",
      "analysis": "同向两力直接相加，合力为 3+4=7N。",
      "point": "力的合成"
    },
    {
      "id": "ds_p_037",
      "subject": "physics",
      "chapter": "相互作用——力",
      "type": "single",
      "difficulty": 3,
      "qtype": "力的分解",
      "question": "重力 G 沿斜面分解，斜面倾角为 θ，则沿斜面向下的分力为（　）",
      "options": [
        "Gcosθ",
        "Gtanθ",
        "Gsinθ",
        "G"
      ],
      "answer": "C",
      "analysis": "重力沿斜面方向的分力为 Gsinθ。",
      "point": "力的分解"
    },
    {
      "id": "ds_p_038",
      "subject": "physics",
      "chapter": "相互作用——力",
      "type": "single",
      "difficulty": 3,
      "qtype": "共点力平衡",
      "question": "物体受三个共点力而平衡，其中两个力大小分别为 3N 和 4N 且互相垂直，则第三个力大小为（　）",
      "options": [
        "7N",
        "12N",
        "1N",
        "5N"
      ],
      "answer": "D",
      "analysis": "平衡时第三个力与另两力的合力等大反向，合力 √(3²+4²)=5N，故第三个力为 5N。",
      "point": "共点力平衡"
    },
    {
      "id": "ds_p_039",
      "subject": "physics",
      "chapter": "相互作用——力",
      "type": "single",
      "difficulty": 3,
      "qtype": "斜面上的平衡",
      "question": "质量为 m 的物块仅受重力和斜面作用，静止在倾角为 θ 的斜面上，摩擦力大小是（　）",
      "options": [
        "μmgcosθ",
        "mgsinθ",
        "mg",
        "mgcosθ"
      ],
      "answer": "B",
      "analysis": "沿斜面方向受力平衡，静摩擦力等于重力的下滑分力 mgsinθ。",
      "point": "斜面平衡"
    },
    {
      "id": "ds_p_040",
      "subject": "physics",
      "chapter": "相互作用——力",
      "type": "single",
      "difficulty": 1,
      "qtype": "摩擦力方向",
      "question": "滑动摩擦力的方向总是（　）",
      "options": [
        "与运动方向相同",
        "与相对运动方向相反",
        "竖直向下",
        "与运动方向相反"
      ],
      "answer": "B",
      "analysis": "滑动摩擦力方向与物体相对运动方向相反。",
      "point": "摩擦力方向"
    },
    {
      "id": "ds_p_041",
      "subject": "physics",
      "chapter": "相互作用——力",
      "type": "judge",
      "difficulty": 1,
      "qtype": "静摩擦力",
      "question": "判断：静止的物体一定不受摩擦力。",
      "options": [],
      "answer": "错",
      "analysis": "静止的物体也可能受静摩擦力，如静止在斜面上的物体受到沿斜面向上的静摩擦力，该说法错误。",
      "point": "静摩擦力"
    },
    {
      "id": "ds_p_042",
      "subject": "physics",
      "chapter": "相互作用——力",
      "type": "blank",
      "difficulty": 2,
      "qtype": "胡克定律",
      "question": "劲度系数 k=100N/m 的弹簧伸长 0.05m，其弹力为____N。",
      "options": [],
      "answer": "5",
      "analysis": "由胡克定律 F=kx=100×0.05=5N。",
      "point": "胡克定律"
    },
    {
      "id": "ds_p_043",
      "subject": "physics",
      "chapter": "运动和力的关系",
      "type": "single",
      "difficulty": 1,
      "qtype": "牛顿第一定律",
      "question": "牛顿第一定律又叫作（　）",
      "options": [
        "惯性定律",
        "万有引力定律",
        "牛顿第二定律",
        "作用力与反作用力定律"
      ],
      "answer": "A",
      "analysis": "牛顿第一定律又称惯性定律。",
      "point": "牛顿第一定律"
    },
    {
      "id": "ds_p_044",
      "subject": "physics",
      "chapter": "运动和力的关系",
      "type": "single",
      "difficulty": 1,
      "qtype": "惯性",
      "question": "惯性大小的量度是（　）",
      "options": [
        "力",
        "加速度",
        "质量",
        "速度"
      ],
      "answer": "C",
      "analysis": "惯性大小只由质量决定，质量越大惯性越大。",
      "point": "惯性"
    },
    {
      "id": "ds_p_045",
      "subject": "physics",
      "chapter": "运动和力的关系",
      "type": "single",
      "difficulty": 2,
      "qtype": "牛顿第二定律",
      "question": "牛顿第二定律的表达式为（　）",
      "options": [
        "F=mg",
        "F=m/a",
        "F=ma",
        "F=mv"
      ],
      "answer": "C",
      "analysis": "牛顿第二定律的表达式为 F=ma。",
      "point": "牛顿第二定律"
    },
    {
      "id": "ds_p_046",
      "subject": "physics",
      "chapter": "运动和力的关系",
      "type": "single",
      "difficulty": 2,
      "qtype": "牛顿第二定律计算",
      "question": "质量为 2kg 的物体受到 6N 的合外力，其加速度为（　）",
      "options": [
        "6m/s²",
        "2m/s²",
        "3m/s²",
        "12m/s²"
      ],
      "answer": "C",
      "analysis": "由 a=F/m=6/2=3m/s²。",
      "point": "牛顿第二定律"
    },
    {
      "id": "ds_p_047",
      "subject": "physics",
      "chapter": "运动和力的关系",
      "type": "single",
      "difficulty": 3,
      "qtype": "超重",
      "question": "电梯加速上升时，人对地板的压力（　）",
      "options": [
        "大于重力，处于超重",
        "小于重力，处于失重",
        "等于重力",
        "为零"
      ],
      "answer": "A",
      "analysis": "加速上升时加速度向上，支持力大于重力，人处于超重状态。",
      "point": "超重"
    },
    {
      "id": "ds_p_048",
      "subject": "physics",
      "chapter": "运动和力的关系",
      "type": "single",
      "difficulty": 2,
      "qtype": "失重",
      "question": "电梯加速下降时，人处于（　）",
      "options": [
        "失重状态",
        "超重状态",
        "平衡状态",
        "无法判断"
      ],
      "answer": "A",
      "analysis": "加速下降时加速度向下，支持力小于重力，人处于失重状态。",
      "point": "失重"
    },
    {
      "id": "ds_p_049",
      "subject": "physics",
      "chapter": "运动和力的关系",
      "type": "single",
      "difficulty": 2,
      "qtype": "牛顿第三定律",
      "question": "关于作用力与反作用力，下列说法正确的是（　）",
      "options": [
        "大小相等、方向相反、作用在不同物体上",
        "大小相等、方向相反、作用在同一物体上",
        "大小不相等",
        "方向相同"
      ],
      "answer": "A",
      "analysis": "作用力与反作用力等大反向，且分别作用在两个不同物体上。",
      "point": "牛顿第三定律"
    },
    {
      "id": "ds_p_050",
      "subject": "physics",
      "chapter": "运动和力的关系",
      "type": "single",
      "difficulty": 1,
      "qtype": "力学单位制",
      "question": "力的单位\"牛顿\"属于（　）",
      "options": [
        "导出单位",
        "基本单位",
        "非国际单位",
        "辅助单位"
      ],
      "answer": "A",
      "analysis": "1N=1kg·m/s²，牛顿是由基本单位导出的导出单位。",
      "point": "力学单位制"
    },
    {
      "id": "ds_p_051",
      "subject": "physics",
      "chapter": "运动和力的关系",
      "type": "single",
      "difficulty": 3,
      "qtype": "牛顿第二定律综合",
      "question": "质量为 2kg 的物体在水平面上受 10N 水平拉力，摩擦力为 2N，其加速度为（　）",
      "options": [
        "2m/s²",
        "4m/s²",
        "5m/s²",
        "6m/s²"
      ],
      "answer": "B",
      "analysis": "合外力 F合=10-2=8N，a=F合/m=8/2=4m/s²。",
      "point": "牛顿第二定律"
    },
    {
      "id": "ds_p_052",
      "subject": "physics",
      "chapter": "运动和力的关系",
      "type": "single",
      "difficulty": 3,
      "qtype": "整体法",
      "question": "两物体由轻绳相连，总质量 5 kg，在光滑水平面上受 20 N 的水平合外力。绳子保持拉直，整体加速度大小是（　）",
      "options": [
        "4m/s²",
        "2m/s²",
        "20m/s²",
        "5m/s²"
      ],
      "answer": "A",
      "analysis": "用整体法，a=F/(m₁+m₂)=20/5=4m/s²。",
      "point": "整体法"
    },
    {
      "id": "ds_p_053",
      "subject": "physics",
      "chapter": "运动和力的关系",
      "type": "single",
      "difficulty": 2,
      "qtype": "惯性的表现",
      "question": "汽车急刹车时乘客向前倾，这是因为（　）",
      "options": [
        "乘客受到重力",
        "乘客具有惯性",
        "乘客受到向后的力",
        "乘客受到向前的力"
      ],
      "answer": "B",
      "analysis": "刹车时车减速，乘客因惯性保持原来向前的运动状态而前倾。",
      "point": "惯性"
    },
    {
      "id": "ds_p_054",
      "subject": "physics",
      "chapter": "运动和力的关系",
      "type": "single",
      "difficulty": 2,
      "qtype": "超重失重条件",
      "question": "电梯匀速上升时，人对地板的压力（　）",
      "options": [
        "为零",
        "小于重力",
        "大于重力",
        "等于重力"
      ],
      "answer": "D",
      "analysis": "匀速上升时加速度为零，处于平衡状态，压力等于重力。",
      "point": "超重失重条件"
    },
    {
      "id": "ds_p_055",
      "subject": "physics",
      "chapter": "运动和力的关系",
      "type": "judge",
      "difficulty": 1,
      "qtype": "惯性",
      "question": "判断：物体速度越大，惯性越大。",
      "options": [],
      "answer": "错",
      "analysis": "惯性大小只由质量决定，与速度无关，该说法错误。",
      "point": "惯性"
    },
    {
      "id": "ds_p_056",
      "subject": "physics",
      "chapter": "运动和力的关系",
      "type": "blank",
      "difficulty": 2,
      "qtype": "牛顿第二定律",
      "question": "质量为 3kg 的物体，加速度为 2m/s²，它所受的合外力为____N。",
      "options": [],
      "answer": "6",
      "analysis": "由 F=ma=3×2=6N。",
      "point": "牛顿第二定律"
    },
    {
      "id": "ds_p_057",
      "subject": "physics",
      "chapter": "实验与误差",
      "type": "single",
      "difficulty": 1,
      "qtype": "误差的概念",
      "question": "下列关于误差的说法正确的是（　）",
      "options": [
        "误差就是错误",
        "误差可以完全消除",
        "误差都是人为造成的",
        "误差不可避免，只能减小"
      ],
      "answer": "D",
      "analysis": "误差由仪器和方法等因素造成，只能减小而不能完全消除。",
      "point": "误差的概念"
    },
    {
      "id": "ds_p_058",
      "subject": "physics",
      "chapter": "实验与误差",
      "type": "single",
      "difficulty": 1,
      "qtype": "系统误差",
      "question": "天平没有调零，每次示数固定偏大 0.3 g，这一偏差属于（　）",
      "options": [
        "系统误差",
        "人为错误",
        "粗大误差",
        "偶然误差"
      ],
      "answer": "A",
      "analysis": "未调零导致同向、稳定的偏差，多次称量取平均也不能消除，属于系统误差。",
      "point": "系统误差"
    },
    {
      "id": "ds_p_059",
      "subject": "physics",
      "chapter": "实验与误差",
      "type": "single",
      "difficulty": 1,
      "qtype": "有效数字",
      "question": "测量值\"3.20cm\"的有效数字位数是（　）",
      "options": [
        "1",
        "3",
        "4",
        "2"
      ],
      "answer": "B",
      "analysis": "3、2、0 都是有效数字，共 3 位。",
      "point": "有效数字"
    },
    {
      "id": "ds_p_060",
      "subject": "physics",
      "chapter": "实验与误差",
      "type": "single",
      "difficulty": 2,
      "qtype": "刻度尺读数",
      "question": "用毫米刻度尺测量物体长度，读数应估读到（　）",
      "options": [
        "1mm",
        "1cm",
        "0.01mm",
        "0.1mm"
      ],
      "answer": "D",
      "analysis": "毫米刻度尺精确到 1mm，读数需估读到下一位即 0.1mm。",
      "point": "测量读数"
    },
    {
      "id": "ds_p_061",
      "subject": "physics",
      "chapter": "实验与误差",
      "type": "single",
      "difficulty": 1,
      "qtype": "实验仪器",
      "question": "在\"探究小车速度随时间变化的规律\"实验中，常用的仪器是（　）",
      "options": [
        "秒表",
        "打点计时器",
        "温度计",
        "天平"
      ],
      "answer": "B",
      "analysis": "该实验用打点计时器记录小车运动位置随时间的变化。",
      "point": "打点计时器实验"
    },
    {
      "id": "ds_p_062",
      "subject": "physics",
      "chapter": "实验与误差",
      "type": "single",
      "difficulty": 2,
      "qtype": "误差分析",
      "question": "单向匀速直线运动实验中，用时准确，位移大小测量值偏大，计算出的平均速度大小（　）",
      "options": [
        "不变",
        "偏大",
        "偏小",
        "无法判断"
      ],
      "answer": "B",
      "analysis": "由 v=s/t，路程 s 偏大而时间不变时，平均速度偏大。",
      "point": "误差分析"
    },
    {
      "id": "ds_p_063",
      "subject": "physics",
      "chapter": "实验与误差",
      "type": "single",
      "difficulty": 2,
      "qtype": "实验操作",
      "question": "使用打点计时器时，正确的操作顺序是（　）",
      "options": [
        "先接通电源后释放纸带",
        "同时进行",
        "无顺序要求",
        "先释放纸带后接通电源"
      ],
      "answer": "A",
      "analysis": "应先接通电源再释放纸带，以免漏掉开头几个点。",
      "point": "实验操作"
    },
    {
      "id": "ds_p_064",
      "subject": "physics",
      "chapter": "实验与误差",
      "type": "single",
      "difficulty": 2,
      "qtype": "有效数字运算",
      "question": "测量值 3.2cm 与 2.45cm 相加，结果应保留到（　）",
      "options": [
        "小数点后两位",
        "小数点后一位",
        "小数点后三位",
        "整数位"
      ],
      "answer": "B",
      "analysis": "加减运算结果保留到小数点后位数最少的那一位，3.2 只有一位小数。",
      "point": "有效数字运算"
    },
    {
      "id": "ds_p_065",
      "subject": "physics",
      "chapter": "实验与误差",
      "type": "single",
      "difficulty": 3,
      "qtype": "逐差法",
      "question": "纸带连续四段位移为 x₁、x₂、x₃、x₄，用逐差法求加速度的公式为（　）",
      "options": [
        "a=x/T²",
        "a=[(x₃+x₄)-(x₁+x₂)]/(4T²)",
        "a=(x₄-x₁)/T²",
        "a=(x₂-x₁)/T²"
      ],
      "answer": "B",
      "analysis": "逐差法 a=[(x₄+x₃)-(x₂+x₁)]/(4T²)，能充分利用数据减小误差。",
      "point": "逐差法"
    },
    {
      "id": "ds_p_066",
      "subject": "physics",
      "chapter": "实验与误差",
      "type": "single",
      "difficulty": 1,
      "qtype": "偶然误差",
      "question": "刻度尺读数时，观察者每次视线都从刻线同一侧以固定角度倾斜，形成同方向的稳定偏差。它属于（　）",
      "options": [
        "偶然误差",
        "系统误差",
        "无误差",
        "粗大误差"
      ],
      "answer": "B",
      "analysis": "固定方向造成的视差具有系统性。让视线垂直尺面能减少这种系统误差。",
      "point": "偶然误差"
    },
    {
      "id": "ds_p_067",
      "subject": "physics",
      "chapter": "实验与误差",
      "type": "single",
      "difficulty": 2,
      "qtype": "减小误差",
      "question": "下列能减小偶然误差的方法是（　）",
      "options": [
        "增大测量范围",
        "多次测量取平均值",
        "换用更精密的仪器",
        "改进实验原理"
      ],
      "answer": "B",
      "analysis": "多次测量取平均值可有效减小偶然误差。",
      "point": "减小误差"
    },
    {
      "id": "ds_p_068",
      "subject": "physics",
      "chapter": "实验与误差",
      "type": "single",
      "difficulty": 2,
      "qtype": "测量仪器",
      "question": "某螺旋测微器每转一圈前进 0.5 mm，可动刻度分为 50 等份。每小格表示（　）",
      "options": [
        "0.01mm",
        "1mm",
        "0.1mm",
        "0.001mm"
      ],
      "answer": "A",
      "analysis": "每小格为 0.5 mm ÷ 50=0.01 mm。估读时还可以在此基础上再估一位。",
      "point": "测量仪器"
    },
    {
      "id": "ds_p_069",
      "subject": "physics",
      "chapter": "实验与误差",
      "type": "judge",
      "difficulty": 1,
      "qtype": "减小误差",
      "question": "判断：多次测量取平均值可以消除误差。",
      "options": [],
      "answer": "错",
      "analysis": "多次测量取平均值只能减小偶然误差，不能消除误差，该说法错误。",
      "point": "减小误差"
    },
    {
      "id": "ds_p_070",
      "subject": "physics",
      "chapter": "实验与误差",
      "type": "blank",
      "difficulty": 2,
      "qtype": "有效数字",
      "question": "用刻度尺测得某物体长度为 2.50cm，其有效数字为____位。",
      "options": [],
      "answer": "3",
      "analysis": "2、5、0 三个数字都是有效数字，共 3 位。",
      "point": "有效数字"
    },
    {
      "id": "ds_c_001",
      "subject": "chemistry",
      "chapter": "物质及其变化",
      "type": "single",
      "difficulty": 1,
      "qtype": "物质的分类",
      "question": "下列物质中属于纯净物的是（　）",
      "options": [
        "食盐水",
        "矿泉水",
        "空气",
        "蒸馏水"
      ],
      "answer": "D",
      "analysis": "蒸馏水只含 H₂O 一种物质，是纯净物；空气、食盐水、矿泉水都是混合物。",
      "point": "物质的分类"
    },
    {
      "id": "ds_c_002",
      "subject": "chemistry",
      "chapter": "物质及其变化",
      "type": "single",
      "difficulty": 1,
      "qtype": "单质与化合物",
      "question": "下列物质中属于化合物的是（　）",
      "options": [
        "铁",
        "氧气",
        "氦气",
        "二氧化碳"
      ],
      "answer": "D",
      "analysis": "化合物是由不同种元素组成的纯净物，二氧化碳由 C、O 两种元素组成，是化合物。",
      "point": "单质与化合物"
    },
    {
      "id": "ds_c_003",
      "subject": "chemistry",
      "chapter": "物质及其变化",
      "type": "single",
      "difficulty": 1,
      "qtype": "电解质",
      "question": "下列物质中属于电解质的是（　）",
      "options": [
        "氯化钠固体",
        "酒精",
        "铜",
        "蔗糖"
      ],
      "answer": "A",
      "analysis": "电解质是在水溶液或熔融状态下能导电的化合物，氯化钠符合。铜是单质，蔗糖、酒精不导电。",
      "point": "电解质"
    },
    {
      "id": "ds_c_004",
      "subject": "chemistry",
      "chapter": "物质及其变化",
      "type": "single",
      "difficulty": 1,
      "qtype": "离子共存",
      "question": "下列各组离子在水溶液中能大量共存的是（　）",
      "options": [
        "Na⁺、Cl⁻",
        "Ag⁺、Cl⁻",
        "H⁺、OH⁻",
        "Ba²⁺、SO₄²⁻"
      ],
      "answer": "A",
      "analysis": "Na⁺ 与 Cl⁻ 不反应可共存；H⁺+OH⁻ 生成水，Ag⁺+Cl⁻ 生成沉淀，Ba²⁺+SO₄²⁻ 生成沉淀。",
      "point": "离子共存"
    },
    {
      "id": "ds_c_005",
      "subject": "chemistry",
      "chapter": "物质及其变化",
      "type": "single",
      "difficulty": 2,
      "qtype": "离子方程式",
      "question": "盐酸与氢氧化钠溶液反应的离子方程式为（　）",
      "options": [
        "HCl+NaOH=NaCl+H₂O",
        "2H⁺+2OH⁻=2H₂O",
        "H⁺+OH⁻=H₂O",
        "H⁺+Cl⁻+Na⁺+OH⁻=NaCl+H₂O"
      ],
      "answer": "C",
      "analysis": "中和反应的实质是 H⁺ 与 OH⁻ 结合生成水，离子方程式为 H⁺+OH⁻=H₂O。",
      "point": "离子方程式"
    },
    {
      "id": "ds_c_006",
      "subject": "chemistry",
      "chapter": "物质及其变化",
      "type": "single",
      "difficulty": 2,
      "qtype": "氧化还原反应的本质",
      "question": "氧化还原反应的本质是（　）",
      "options": [
        "化合价的变化",
        "元素种类的变化",
        "电子的转移",
        "氧元素的得失"
      ],
      "answer": "C",
      "analysis": "氧化还原反应的本质是电子的转移，化合价变化只是其外在特征。",
      "point": "氧化还原反应"
    },
    {
      "id": "ds_c_007",
      "subject": "chemistry",
      "chapter": "物质及其变化",
      "type": "single",
      "difficulty": 1,
      "qtype": "氧化还原反应判断",
      "question": "下列反应属于氧化还原反应的是（　）",
      "options": [
        "CaCO₃=CaO+CO₂↑",
        "NaCl+AgNO₃=AgCl↓+NaNO₃",
        "NaOH+HCl=NaCl+H₂O",
        "2H₂+O₂=2H₂O"
      ],
      "answer": "D",
      "analysis": "氢气燃烧中 H、O 元素的化合价发生变化，是氧化还原反应；其余反应化合价不变。",
      "point": "氧化还原反应判断"
    },
    {
      "id": "ds_c_008",
      "subject": "chemistry",
      "chapter": "物质及其变化",
      "type": "single",
      "difficulty": 2,
      "qtype": "氧化剂",
      "question": "反应 2Na+Cl₂=2NaCl 中，氧化剂是（　）",
      "options": [
        "Na",
        "无氧化剂",
        "Cl₂",
        "NaCl"
      ],
      "answer": "C",
      "analysis": "Cl₂ 中氯元素由 0 价降到 -1 价，得到电子，被还原，是氧化剂。",
      "point": "氧化剂"
    },
    {
      "id": "ds_c_009",
      "subject": "chemistry",
      "chapter": "物质及其变化",
      "type": "single",
      "difficulty": 2,
      "qtype": "化合价变化",
      "question": "反应 2Na+Cl₂=2NaCl 中，钠元素的化合价变化为（　）",
      "options": [
        "+1→0",
        "0→+2",
        "0→-1",
        "0→+1"
      ],
      "answer": "D",
      "analysis": "钠由单质 0 价升高到 +1 价，被氧化。",
      "point": "化合价变化"
    },
    {
      "id": "ds_c_010",
      "subject": "chemistry",
      "chapter": "物质及其变化",
      "type": "single",
      "difficulty": 2,
      "qtype": "胶体",
      "question": "下列分散系中属于胶体的是（　）",
      "options": [
        "食盐水",
        "泥水",
        "酒精溶液",
        "豆浆"
      ],
      "answer": "D",
      "analysis": "豆浆中分散质粒子直径在 1~100nm 之间，属于胶体；食盐水、酒精溶液是溶液，泥水是悬浊液。",
      "point": "胶体"
    },
    {
      "id": "ds_c_011",
      "subject": "chemistry",
      "chapter": "物质及其变化",
      "type": "single",
      "difficulty": 3,
      "qtype": "离子方程式正误判断",
      "question": "下列离子方程式书写正确的是（　）",
      "options": [
        "钠与水：Na+H₂O=Na⁺+OH⁻+H₂↑",
        "碳酸钙与盐酸：CaCO₃+2H⁺=Ca²⁺+H₂O+CO₂↑",
        "铁与盐酸：Fe+2H⁺=Fe³⁺+H₂↑",
        "氢氧化钡与硫酸：Ba²⁺+SO₄²⁻=BaSO₄↓"
      ],
      "answer": "B",
      "analysis": "碳酸钙难溶，保留化学式，反应前后电荷均为 +2。铁与稀盐酸应生成 Fe²⁺，氢氧化钡与硫酸还需写出中和反应，钠与水的方程式须配平。",
      "point": "离子方程式正误判断"
    },
    {
      "id": "ds_c_012",
      "subject": "chemistry",
      "chapter": "物质及其变化",
      "type": "single",
      "difficulty": 3,
      "qtype": "氧化还原分析",
      "question": "反应 2Fe+3Cl₂=2FeCl₃ 中，被氧化的物质是（　）",
      "options": [
        "Fe",
        "FeCl₃",
        "都不是",
        "Cl₂"
      ],
      "answer": "A",
      "analysis": "Fe 由 0 价升到 +3 价，失去电子，被氧化。",
      "point": "氧化还原分析"
    },
    {
      "id": "ds_c_013",
      "subject": "chemistry",
      "chapter": "物质及其变化",
      "type": "judge",
      "difficulty": 1,
      "qtype": "电解质",
      "question": "判断：铜能导电，所以铜是电解质。",
      "options": [],
      "answer": "错",
      "analysis": "铜是单质，不是化合物，不属于电解质，该说法错误。",
      "point": "电解质"
    },
    {
      "id": "ds_c_014",
      "subject": "chemistry",
      "chapter": "物质及其变化",
      "type": "blank",
      "difficulty": 2,
      "qtype": "化合价",
      "question": "H₂O 中氧元素的化合价为____，请写带符号的数字。",
      "options": [],
      "answer": "-2",
      "analysis": "氢元素为 +1 价，由化合物中正负化合价代数和为零，氧为 -2 价。",
      "point": "化合价"
    },
    {
      "id": "ds_c_015",
      "subject": "chemistry",
      "chapter": "钠和氯",
      "type": "single",
      "difficulty": 1,
      "qtype": "钠的保存",
      "question": "金属钠通常保存在（　）",
      "options": [
        "空气中",
        "水中",
        "酒精中",
        "煤油中"
      ],
      "answer": "D",
      "analysis": "钠易与氧气和水反应，保存在煤油中可隔绝空气和水。",
      "point": "钠的保存"
    },
    {
      "id": "ds_c_016",
      "subject": "chemistry",
      "chapter": "钠和氯",
      "type": "single",
      "difficulty": 1,
      "qtype": "钠与水的反应",
      "question": "钠与水反应的现象不包括（　）",
      "options": [
        "钠沉入水底",
        "产生气体并发出嘶嘶声",
        "钠熔成小球",
        "钠浮在水面上"
      ],
      "answer": "A",
      "analysis": "钠密度比水小，浮在水面上而不是沉入水底，钠沉入水底的描述不符。",
      "point": "钠与水的反应"
    },
    {
      "id": "ds_c_017",
      "subject": "chemistry",
      "chapter": "钠和氯",
      "type": "single",
      "difficulty": 1,
      "qtype": "钠的氧化物",
      "question": "钠在常温下与氧气反应生成的产物是（　）",
      "options": [
        "Na₂O",
        "Na",
        "Na₂O₂",
        "NaOH"
      ],
      "answer": "A",
      "analysis": "常温下钠与氧气反应生成氧化钠 Na₂O；加热时生成过氧化钠 Na₂O₂。",
      "point": "钠的氧化物"
    },
    {
      "id": "ds_c_018",
      "subject": "chemistry",
      "chapter": "钠和氯",
      "type": "single",
      "difficulty": 2,
      "qtype": "过氧化钠",
      "question": "过氧化钠的化学式为（　）",
      "options": [
        "Na₂O₂",
        "NaO",
        "Na₂O₃",
        "Na₂O"
      ],
      "answer": "A",
      "analysis": "过氧化钠的化学式为 Na₂O₂。",
      "point": "过氧化钠"
    },
    {
      "id": "ds_c_019",
      "subject": "chemistry",
      "chapter": "钠和氯",
      "type": "single",
      "difficulty": 3,
      "qtype": "过氧化钠的性质",
      "question": "过氧化钠与二氧化碳反应，除生成氧气外还生成（　）",
      "options": [
        "Na₂CO₃",
        "NaOH",
        "Na₂O",
        "NaHCO₃"
      ],
      "answer": "A",
      "analysis": "2Na₂O₂+2CO₂=2Na₂CO₃+O₂，除氧气外还生成碳酸钠。",
      "point": "过氧化钠"
    },
    {
      "id": "ds_c_020",
      "subject": "chemistry",
      "chapter": "钠和氯",
      "type": "single",
      "difficulty": 1,
      "qtype": "氯气的物理性质",
      "question": "氯气是（　）",
      "options": [
        "白色固体",
        "无色无味的气体",
        "黄绿色有刺激性气味的气体",
        "无色有香味的气体"
      ],
      "answer": "C",
      "analysis": "氯气是黄绿色、有刺激性气味的气体。",
      "point": "氯气"
    },
    {
      "id": "ds_c_021",
      "subject": "chemistry",
      "chapter": "钠和氯",
      "type": "single",
      "difficulty": 2,
      "qtype": "氯水",
      "question": "氯气与水反应生成的物质中，具有漂白性的是（　）",
      "options": [
        "Cl₂",
        "HClO",
        "HCl",
        "H₂O"
      ],
      "answer": "B",
      "analysis": "氯气与水反应生成盐酸和次氯酸，其中次氯酸 HClO 具有漂白性。",
      "point": "氯水"
    },
    {
      "id": "ds_c_022",
      "subject": "chemistry",
      "chapter": "钠和氯",
      "type": "single",
      "difficulty": 1,
      "qtype": "漂白粉",
      "question": "漂白粉的有效成分是（　）",
      "options": [
        "CaCl₂",
        "NaClO",
        "Ca(ClO)₂",
        "HClO"
      ],
      "answer": "C",
      "analysis": "漂白粉的主要成分是 CaCl₂ 和 Ca(ClO)₂，其中有效成分是 Ca(ClO)₂。",
      "point": "漂白粉"
    },
    {
      "id": "ds_c_023",
      "subject": "chemistry",
      "chapter": "钠和氯",
      "type": "single",
      "difficulty": 2,
      "qtype": "氯气与氢气",
      "question": "氯气与氢气在点燃条件下反应生成（　）",
      "options": [
        "HClO",
        "Cl₂O",
        "HCl",
        "NaCl"
      ],
      "answer": "C",
      "analysis": "H₂+Cl₂=2HCl，生成氯化氢。",
      "point": "氯气与氢气"
    },
    {
      "id": "ds_c_024",
      "subject": "chemistry",
      "chapter": "钠和氯",
      "type": "single",
      "difficulty": 2,
      "qtype": "碳酸钠",
      "question": "碳酸钠的俗称是（　）",
      "options": [
        "纯碱",
        "烧碱",
        "小苏打",
        "火碱"
      ],
      "answer": "A",
      "analysis": "碳酸钠 Na₂CO₃ 俗称纯碱、苏打；烧碱、火碱是 NaOH；小苏打是 NaHCO₃。",
      "point": "碳酸钠"
    },
    {
      "id": "ds_c_025",
      "subject": "chemistry",
      "chapter": "钠和氯",
      "type": "single",
      "difficulty": 3,
      "qtype": "碳酸氢钠",
      "question": "鉴别 Na₂CO₃ 和 NaHCO₃，加热时能分解产生气体的是（　）",
      "options": [
        "两者都分解",
        "两者都不分解",
        "NaHCO₃",
        "Na₂CO₃"
      ],
      "answer": "C",
      "analysis": "NaHCO₃ 受热易分解生成 CO₂，而 Na₂CO₃ 受热稳定不分解。",
      "point": "碳酸氢钠"
    },
    {
      "id": "ds_c_026",
      "subject": "chemistry",
      "chapter": "钠和氯",
      "type": "single",
      "difficulty": 3,
      "qtype": "氯气与碱反应",
      "question": "氯气与足量冷、稀氢氧化钠溶液反应，生成的两种盐是（　）",
      "options": [
        "只生成 NaCl",
        "HCl 和 NaOH",
        "NaCl 和 NaClO₃",
        "NaCl 和 NaClO"
      ],
      "answer": "D",
      "analysis": "Cl₂+2NaOH=NaCl+NaClO+H₂O，产物为氯化钠和次氯酸钠。",
      "point": "氯气与碱反应"
    },
    {
      "id": "ds_c_027",
      "subject": "chemistry",
      "chapter": "钠和氯",
      "type": "judge",
      "difficulty": 1,
      "qtype": "钠的安全",
      "question": "判断：钠着火时可以用水扑灭。",
      "options": [],
      "answer": "错",
      "analysis": "钠与水反应生成氢气，遇明火更危险，钠着火应用沙土盖灭，该说法错误。",
      "point": "钠的安全"
    },
    {
      "id": "ds_c_028",
      "subject": "chemistry",
      "chapter": "钠和氯",
      "type": "blank",
      "difficulty": 2,
      "qtype": "氯气与金属反应",
      "question": "氯气与铁在点燃条件下反应生成____（写化学式）。",
      "options": [],
      "answer": "FeCl₃",
      "analysis": "2Fe+3Cl₂=2FeCl₃，氯气氧化性强，铁被氧化到 +3 价。",
      "point": "氯气与金属反应"
    },
    {
      "id": "ds_c_029",
      "subject": "chemistry",
      "chapter": "铁及其化合物",
      "type": "single",
      "difficulty": 1,
      "qtype": "铁与氧气",
      "question": "铁在氧气中燃烧生成的产物是（　）",
      "options": [
        "FeO",
        "Fe₂O₃",
        "Fe",
        "Fe₃O₄"
      ],
      "answer": "D",
      "analysis": "铁在氧气中剧烈燃烧生成四氧化三铁 Fe₃O₄。",
      "point": "铁与氧气"
    },
    {
      "id": "ds_c_030",
      "subject": "chemistry",
      "chapter": "铁及其化合物",
      "type": "single",
      "difficulty": 1,
      "qtype": "铁锈",
      "question": "铁锈成分较复杂，主要含水合氧化铁。若写出其中相应的无水氧化物，其化学式是（　）",
      "options": [
        "Fe₂O₃",
        "FeO",
        "Fe(OH)₃",
        "Fe₃O₄"
      ],
      "answer": "A",
      "analysis": "水合氧化铁可简写成 Fe₂O₃·xH₂O，相应的无水氧化物为 Fe₂O₃。",
      "point": "铁锈"
    },
    {
      "id": "ds_c_031",
      "subject": "chemistry",
      "chapter": "铁及其化合物",
      "type": "single",
      "difficulty": 1,
      "qtype": "四氧化三铁",
      "question": "四氧化三铁中铁元素的化合价为（　）",
      "options": [
        "+2 和 +3",
        "+1 和 +3",
        "只有 +2",
        "只有 +3"
      ],
      "answer": "A",
      "analysis": "Fe₃O₄ 可看作 FeO·Fe₂O₃，铁元素既有 +2 价又有 +3 价。",
      "point": "四氧化三铁"
    },
    {
      "id": "ds_c_032",
      "subject": "chemistry",
      "chapter": "铁及其化合物",
      "type": "single",
      "difficulty": 2,
      "qtype": "铁盐",
      "question": "氯化铁中铁元素的化合价为（　）",
      "options": [
        "+3",
        "+1",
        "+2",
        "0"
      ],
      "answer": "A",
      "analysis": "FeCl₃ 中氯为 -1 价，由化合价代数和为零，铁为 +3 价。",
      "point": "铁盐"
    },
    {
      "id": "ds_c_033",
      "subject": "chemistry",
      "chapter": "铁及其化合物",
      "type": "single",
      "difficulty": 2,
      "qtype": "亚铁盐",
      "question": "硫酸亚铁中铁元素的化合价为（　）",
      "options": [
        "+1",
        "0",
        "+2",
        "+3"
      ],
      "answer": "C",
      "analysis": "FeSO₄ 中硫酸根为 -2 价，铁为 +2 价。",
      "point": "亚铁盐"
    },
    {
      "id": "ds_c_034",
      "subject": "chemistry",
      "chapter": "铁及其化合物",
      "type": "single",
      "difficulty": 2,
      "qtype": "Fe³⁺ 的检验",
      "question": "检验 Fe³⁺ 常用的试剂是（　）",
      "options": [
        "石蕊",
        "酚酞",
        "KSCN 溶液",
        "澄清石灰水"
      ],
      "answer": "C",
      "analysis": "Fe³⁺ 遇 KSCN 溶液变红色，是检验 Fe³⁺ 的常用方法。",
      "point": "Fe³⁺ 的检验"
    },
    {
      "id": "ds_c_035",
      "subject": "chemistry",
      "chapter": "铁及其化合物",
      "type": "single",
      "difficulty": 2,
      "qtype": "Fe³⁺ 的检验",
      "question": "Fe³⁺ 与 KSCN 溶液反应的现象是（　）",
      "options": [
        "溶液变蓝",
        "溶液变红",
        "生成白色沉淀",
        "无明显现象"
      ],
      "answer": "B",
      "analysis": "Fe³⁺ 与 KSCN 生成血红色的络合物。",
      "point": "Fe³⁺ 的检验"
    },
    {
      "id": "ds_c_036",
      "subject": "chemistry",
      "chapter": "铁及其化合物",
      "type": "single",
      "difficulty": 1,
      "qtype": "铁与酸",
      "question": "铁与稀硫酸反应生成的气体是（　）",
      "options": [
        "SO₂",
        "CO₂",
        "H₂",
        "O₂"
      ],
      "answer": "C",
      "analysis": "Fe+H₂SO₄=FeSO₄+H₂↑，生成氢气。",
      "point": "铁与酸"
    },
    {
      "id": "ds_c_037",
      "subject": "chemistry",
      "chapter": "铁及其化合物",
      "type": "single",
      "difficulty": 3,
      "qtype": "铁与氯气",
      "question": "铁与氯气在点燃条件下反应生成（　）",
      "options": [
        "FeCl₃",
        "FeCl₂",
        "Fe₂Cl₃",
        "FeCl"
      ],
      "answer": "A",
      "analysis": "氯气氧化性强，铁与氯气反应被氧化到 +3 价，生成 FeCl₃。",
      "point": "铁与氯气"
    },
    {
      "id": "ds_c_038",
      "subject": "chemistry",
      "chapter": "铁及其化合物",
      "type": "single",
      "difficulty": 3,
      "qtype": "铁与盐酸",
      "question": "铁与足量稀盐酸反应生成的盐是（　）",
      "options": [
        "FeCl₂",
        "Fe₂O₃",
        "FeCl₃",
        "FeCl"
      ],
      "answer": "A",
      "analysis": "盐酸氧化性弱，铁与盐酸反应生成 FeCl₂：Fe+2HCl=FeCl₂+H₂↑。",
      "point": "铁与盐酸"
    },
    {
      "id": "ds_c_039",
      "subject": "chemistry",
      "chapter": "铁及其化合物",
      "type": "single",
      "difficulty": 3,
      "qtype": "Fe³⁺ 与 Fe²⁺ 的转化",
      "question": "要将 FeCl₃ 转化为 FeCl₂，可加入的试剂是（　）",
      "options": [
        "氧气",
        "稀盐酸",
        "氯气",
        "铁粉"
      ],
      "answer": "D",
      "analysis": "2FeCl₃+Fe=3FeCl₂，铁粉把 Fe³⁺ 还原为 Fe²⁺。",
      "point": "Fe³⁺ 与 Fe²⁺ 的转化"
    },
    {
      "id": "ds_c_040",
      "subject": "chemistry",
      "chapter": "铁及其化合物",
      "type": "single",
      "difficulty": 3,
      "qtype": "Fe²⁺ 的检验",
      "question": "检验只含一种铁离子的溶液，加入 KSCN 不显红，再滴加少量哪种试剂可将 Fe²⁺ 氧化并显红？",
      "options": [
        "氯水",
        "酚酞",
        "石蕊",
        "稀盐酸"
      ],
      "answer": "A",
      "analysis": "Fe²⁺ 遇 KSCN 不变色，加氯水将 Fe²⁺ 氧化为 Fe³⁺ 后溶液变红。",
      "point": "Fe²⁺ 的检验"
    },
    {
      "id": "ds_c_041",
      "subject": "chemistry",
      "chapter": "铁及其化合物",
      "type": "judge",
      "difficulty": 1,
      "qtype": "铁与酸",
      "question": "判断：铁与稀硫酸反应生成三价铁离子。",
      "options": [],
      "answer": "错",
      "analysis": "铁与稀硫酸反应生成 FeSO₄，铁为 +2 价，不是 +3 价，该说法错误。",
      "point": "铁与酸"
    },
    {
      "id": "ds_c_042",
      "subject": "chemistry",
      "chapter": "铁及其化合物",
      "type": "blank",
      "difficulty": 2,
      "qtype": "氢氧化铁",
      "question": "氢氧化铁的颜色为____色。",
      "options": [],
      "answer": "红褐",
      "analysis": "Fe(OH)₃ 是红褐色沉淀。",
      "point": "氢氧化铁"
    },
    {
      "id": "ds_c_043",
      "subject": "chemistry",
      "chapter": "物质的量",
      "type": "single",
      "difficulty": 1,
      "qtype": "物质的量单位",
      "question": "物质的量的单位是（　）",
      "options": [
        "L",
        "g",
        "个",
        "mol"
      ],
      "answer": "D",
      "analysis": "物质的量的单位是摩尔，符号 mol。",
      "point": "物质的量单位"
    },
    {
      "id": "ds_c_044",
      "subject": "chemistry",
      "chapter": "物质的量",
      "type": "single",
      "difficulty": 1,
      "qtype": "阿伏加德罗常数",
      "question": "1mol 任何物质所含的粒子数约为（　）",
      "options": [
        "1.6×10⁻¹⁹",
        "6.02×10²³",
        "6.02×10²²",
        "6.02×10²⁴"
      ],
      "answer": "B",
      "analysis": "阿伏加德罗常数 NA≈6.02×10²³/mol。",
      "point": "阿伏加德罗常数"
    },
    {
      "id": "ds_c_045",
      "subject": "chemistry",
      "chapter": "物质的量",
      "type": "single",
      "difficulty": 1,
      "qtype": "摩尔质量",
      "question": "水的摩尔质量为（　）",
      "options": [
        "36g/mol",
        "18g",
        "18g/mol",
        "1g/mol"
      ],
      "answer": "C",
      "analysis": "H₂O 的相对分子质量为 18，摩尔质量为 18g/mol。",
      "point": "摩尔质量"
    },
    {
      "id": "ds_c_046",
      "subject": "chemistry",
      "chapter": "物质的量",
      "type": "single",
      "difficulty": 2,
      "qtype": "物质的量计算",
      "question": "36g 水的物质的量为（　）",
      "options": [
        "3mol",
        "0.5mol",
        "2mol",
        "1mol"
      ],
      "answer": "C",
      "analysis": "n=m/M=36/18=2mol。",
      "point": "物质的量计算"
    },
    {
      "id": "ds_c_047",
      "subject": "chemistry",
      "chapter": "物质的量",
      "type": "single",
      "difficulty": 2,
      "qtype": "气体摩尔体积",
      "question": "标准状况下，1mol 气体的体积约为（　）",
      "options": [
        "11.2L",
        "22.4mL",
        "44.8L",
        "22.4L"
      ],
      "answer": "D",
      "analysis": "标准状况下气体摩尔体积约为 22.4L/mol。",
      "point": "气体摩尔体积"
    },
    {
      "id": "ds_c_048",
      "subject": "chemistry",
      "chapter": "物质的量",
      "type": "single",
      "difficulty": 2,
      "qtype": "物质的量浓度",
      "question": "物质的量浓度的单位是（　）",
      "options": [
        "g/L",
        "L/mol",
        "mol",
        "mol/L"
      ],
      "answer": "D",
      "analysis": "物质的量浓度 c=n/V，单位为 mol/L。",
      "point": "物质的量浓度"
    },
    {
      "id": "ds_c_049",
      "subject": "chemistry",
      "chapter": "物质的量",
      "type": "single",
      "difficulty": 2,
      "qtype": "物质的量浓度计算",
      "question": "将 0.5mol NaCl 溶于水配成 1L 溶液，其物质的量浓度为（　）",
      "options": [
        "0.5mol/L",
        "0.25mol/L",
        "1mol/L",
        "2mol/L"
      ],
      "answer": "A",
      "analysis": "c=n/V=0.5/1=0.5mol/L。",
      "point": "物质的量浓度计算"
    },
    {
      "id": "ds_c_050",
      "subject": "chemistry",
      "chapter": "物质的量",
      "type": "single",
      "difficulty": 2,
      "qtype": "微粒数计算",
      "question": "1mol H₂O 中含有的水分子个数为（　）",
      "options": [
        "1.2×10²⁴",
        "6.02×10²³",
        "3.01×10²³",
        "6.02×10²²"
      ],
      "answer": "B",
      "analysis": "N=n·NA=1×6.02×10²³。",
      "point": "微粒数计算"
    },
    {
      "id": "ds_c_051",
      "subject": "chemistry",
      "chapter": "物质的量",
      "type": "single",
      "difficulty": 3,
      "qtype": "气体物质的量计算",
      "question": "标准状况下，44.8L CO₂ 的物质的量为（　）",
      "options": [
        "1mol",
        "2mol",
        "0.5mol",
        "3mol"
      ],
      "answer": "B",
      "analysis": "n=V/Vm=44.8/22.4=2mol。",
      "point": "气体物质的量计算"
    },
    {
      "id": "ds_c_052",
      "subject": "chemistry",
      "chapter": "物质的量",
      "type": "single",
      "difficulty": 3,
      "qtype": "微粒关系",
      "question": "0.5mol Na₂SO₄ 中 Na⁺ 的物质的量为（　）",
      "options": [
        "1mol",
        "0.5mol",
        "2mol",
        "0.25mol"
      ],
      "answer": "A",
      "analysis": "1mol Na₂SO₄ 含 2mol Na⁺，故 0.5mol 含 1mol Na⁺。",
      "point": "微粒关系"
    },
    {
      "id": "ds_c_053",
      "subject": "chemistry",
      "chapter": "物质的量",
      "type": "single",
      "difficulty": 1,
      "qtype": "相对原子质量",
      "question": "氧的相对原子质量约为（　）",
      "options": [
        "8",
        "32",
        "1",
        "16"
      ],
      "answer": "D",
      "analysis": "氧的相对原子质量约为 16。",
      "point": "相对原子质量"
    },
    {
      "id": "ds_c_054",
      "subject": "chemistry",
      "chapter": "物质的量",
      "type": "single",
      "difficulty": 2,
      "qtype": "质量计算",
      "question": "0.5mol CO₂ 的质量为（　）（C：12，O：16）",
      "options": [
        "22g",
        "44g",
        "33g",
        "11g"
      ],
      "answer": "A",
      "analysis": "CO₂ 摩尔质量为 44g/mol，m=n·M=0.5×44=22g。",
      "point": "质量计算"
    },
    {
      "id": "ds_c_055",
      "subject": "chemistry",
      "chapter": "物质的量",
      "type": "judge",
      "difficulty": 1,
      "qtype": "气体摩尔体积",
      "question": "判断：标准状况下，1mol 任何气体的体积都约为 22.4L。",
      "options": [],
      "answer": "对",
      "analysis": "标准状况下气体摩尔体积约为 22.4L/mol，适用于任何气体，该说法正确。",
      "point": "气体摩尔体积"
    },
    {
      "id": "ds_c_056",
      "subject": "chemistry",
      "chapter": "物质的量",
      "type": "blank",
      "difficulty": 2,
      "qtype": "微粒关系",
      "question": "0.5mol 水中含有的氢原子为____mol。",
      "options": [],
      "answer": "1",
      "analysis": "1mol H₂O 含 2mol H 原子，0.5mol 水含 1mol 氢原子。",
      "point": "微粒关系"
    },
    {
      "id": "ds_c_057",
      "subject": "chemistry",
      "chapter": "物质结构 元素周期律",
      "type": "single",
      "difficulty": 1,
      "qtype": "原子结构",
      "question": "原子由什么构成（　）",
      "options": [
        "分子",
        "质子和中子",
        "原子核和核外电子",
        "离子"
      ],
      "answer": "C",
      "analysis": "原子由带正电的原子核和核外电子构成。",
      "point": "原子结构"
    },
    {
      "id": "ds_c_058",
      "subject": "chemistry",
      "chapter": "物质结构 元素周期律",
      "type": "single",
      "difficulty": 1,
      "qtype": "质子数",
      "question": "决定元素种类的是（　）",
      "options": [
        "质子数",
        "质量数",
        "电子数",
        "中子数"
      ],
      "answer": "A",
      "analysis": "质子数（核电荷数）决定元素种类。",
      "point": "质子数"
    },
    {
      "id": "ds_c_059",
      "subject": "chemistry",
      "chapter": "物质结构 元素周期律",
      "type": "single",
      "difficulty": 1,
      "qtype": "核外电子数",
      "question": "氧原子的质子数为 8，则其核外电子数为（　）",
      "options": [
        "8",
        "6",
        "16",
        "4"
      ],
      "answer": "A",
      "analysis": "原子中核外电子数等于质子数，为 8。",
      "point": "核外电子数"
    },
    {
      "id": "ds_c_060",
      "subject": "chemistry",
      "chapter": "物质结构 元素周期律",
      "type": "single",
      "difficulty": 2,
      "qtype": "同位素",
      "question": "下列各组中互为同位素的是（　）",
      "options": [
        "¹²C 和 ¹⁴N",
        "O₂ 和 O₃",
        "¹²C 和 ¹⁴C",
        "H₂ 和 D₂"
      ],
      "answer": "C",
      "analysis": "同位素是质子数相同、中子数不同的同种元素的不同原子，¹²C 和 ¹⁴C 符合。",
      "point": "同位素"
    },
    {
      "id": "ds_c_061",
      "subject": "chemistry",
      "chapter": "物质结构 元素周期律",
      "type": "single",
      "difficulty": 1,
      "qtype": "周期表结构",
      "question": "元素周期表共有几个周期（　）",
      "options": [
        "16",
        "18",
        "7",
        "8"
      ],
      "answer": "C",
      "analysis": "元素周期表共有 7 个周期。",
      "point": "周期表结构"
    },
    {
      "id": "ds_c_062",
      "subject": "chemistry",
      "chapter": "物质结构 元素周期律",
      "type": "single",
      "difficulty": 1,
      "qtype": "主族",
      "question": "元素周期表共有几个主族（　）",
      "options": [
        "7",
        "8",
        "16",
        "18"
      ],
      "answer": "A",
      "analysis": "元素周期表有 7 个主族（ⅠA~ⅦA）。",
      "point": "主族"
    },
    {
      "id": "ds_c_063",
      "subject": "chemistry",
      "chapter": "物质结构 元素周期律",
      "type": "single",
      "difficulty": 2,
      "qtype": "原子半径",
      "question": "同周期主族元素从左到右，原子半径一般怎样变化？（不含稀有气体）",
      "options": [
        "先增大后减小",
        "不变",
        "逐渐减小",
        "逐渐增大"
      ],
      "answer": "C",
      "analysis": "同周期从左到右核电荷数增大，原子核对核外电子吸引增强，原子半径逐渐减小。",
      "point": "原子半径"
    },
    {
      "id": "ds_c_064",
      "subject": "chemistry",
      "chapter": "物质结构 元素周期律",
      "type": "single",
      "difficulty": 2,
      "qtype": "金属性",
      "question": "同主族元素从上到下，金属性的变化趋势是（　）",
      "options": [
        "不变",
        "先增强后减弱",
        "逐渐增强",
        "逐渐减弱"
      ],
      "answer": "C",
      "analysis": "同主族从上到下原子半径增大，失电子能力增强，金属性逐渐增强。",
      "point": "金属性"
    },
    {
      "id": "ds_c_065",
      "subject": "chemistry",
      "chapter": "物质结构 元素周期律",
      "type": "single",
      "difficulty": 2,
      "qtype": "非金属性",
      "question": "下列元素中非金属性最强的是（　）",
      "options": [
        "C",
        "F",
        "O",
        "N"
      ],
      "answer": "B",
      "analysis": "同周期从左到右非金属性增强，F 是非金属性最强的元素。",
      "point": "非金属性"
    },
    {
      "id": "ds_c_066",
      "subject": "chemistry",
      "chapter": "物质结构 元素周期律",
      "type": "single",
      "difficulty": 3,
      "qtype": "元素位置推断",
      "question": "钠原子核外电子排布为 2、8、1，则钠位于周期表的（　）",
      "options": [
        "第一周期第ⅠA 族",
        "第三周期第ⅡA 族",
        "第三周期第ⅠA 族",
        "第二周期第ⅠA 族"
      ],
      "answer": "C",
      "analysis": "有 3 个电子层，故为第三周期；最外层 1 个电子，故为第ⅠA 族。",
      "point": "元素位置推断"
    },
    {
      "id": "ds_c_067",
      "subject": "chemistry",
      "chapter": "物质结构 元素周期律",
      "type": "single",
      "difficulty": 3,
      "qtype": "原子半径比较",
      "question": "下列同周期元素的原子半径最大的是（　）",
      "options": [
        "Mg",
        "Cl",
        "Na",
        "Al"
      ],
      "answer": "C",
      "analysis": "同周期从左到右原子半径逐渐减小，Na 最靠左，半径最大。",
      "point": "原子半径比较"
    },
    {
      "id": "ds_c_068",
      "subject": "chemistry",
      "chapter": "物质结构 元素周期律",
      "type": "single",
      "difficulty": 3,
      "qtype": "元素推断",
      "question": "某元素原子核外有 3 个电子层，最外层有 7 个电子，该元素是（　）",
      "options": [
        "S",
        "Cl",
        "Br",
        "F"
      ],
      "answer": "B",
      "analysis": "3 个电子层、最外层 7 个电子，即电子排布为 2、8、7，是氯 Cl。",
      "point": "元素推断"
    },
    {
      "id": "ds_c_069",
      "subject": "chemistry",
      "chapter": "物质结构 元素周期律",
      "type": "judge",
      "difficulty": 1,
      "qtype": "同位素与同素异形体",
      "question": "判断：O₂ 和 O₃ 互为同位素。",
      "options": [],
      "answer": "错",
      "analysis": "O₂ 和 O₃ 是由同种元素组成的不同单质，互为同素异形体，不是同位素，该说法错误。",
      "point": "同位素与同素异形体"
    },
    {
      "id": "ds_c_070",
      "subject": "chemistry",
      "chapter": "物质结构 元素周期律",
      "type": "blank",
      "difficulty": 2,
      "qtype": "核外电子数",
      "question": "氯原子的核电荷数为 17，则其核外电子数为____。",
      "options": [],
      "answer": "17",
      "analysis": "原子中核外电子数等于核电荷数，为 17。",
      "point": "核外电子数"
    },
    {
      "id": "ds_g_001",
      "subject": "geography",
      "chapter": "宇宙中的地球",
      "type": "single",
      "difficulty": 1,
      "qtype": "天体的概念",
      "question": "下列属于天体的是（　）",
      "options": [
        "天空中的云朵",
        "飞行中的飞机",
        "落到地面的陨石",
        "太阳"
      ],
      "answer": "D",
      "analysis": "太阳是恒星，属于天体；云朵、飞机位于地球大气层内，陨石已落到地面，均不属于天体。",
      "point": "天体的概念"
    },
    {
      "id": "ds_g_002",
      "subject": "geography",
      "chapter": "宇宙中的地球",
      "type": "single",
      "difficulty": 1,
      "qtype": "天体系统的层次",
      "question": "下列天体系统层次由低到高排列正确的是（　）",
      "options": [
        "地月系→银河系→太阳系→可观测宇宙",
        "太阳系→地月系→银河系→可观测宇宙",
        "银河系→太阳系→地月系→可观测宇宙",
        "地月系→太阳系→银河系→可观测宇宙"
      ],
      "answer": "D",
      "analysis": "天体系统层次由低到高为地月系→太阳系→银河系→可观测宇宙。",
      "point": "天体系统的层次"
    },
    {
      "id": "ds_g_003",
      "subject": "geography",
      "chapter": "宇宙中的地球",
      "type": "single",
      "difficulty": 1,
      "qtype": "太阳系",
      "question": "太阳系的中心天体是（　）",
      "options": [
        "地球",
        "太阳",
        "月球",
        "木星"
      ],
      "answer": "B",
      "analysis": "太阳的质量占太阳系绝大部分，是太阳系的中心天体。",
      "point": "太阳系"
    },
    {
      "id": "ds_g_004",
      "subject": "geography",
      "chapter": "宇宙中的地球",
      "type": "single",
      "difficulty": 1,
      "qtype": "地球的位置",
      "question": "地球是太阳系中距太阳第（　）近的行星",
      "options": [
        "四",
        "一",
        "三",
        "二"
      ],
      "answer": "C",
      "analysis": "八大行星距太阳由近到远，地球排在第三位。",
      "point": "地球的位置"
    },
    {
      "id": "ds_g_005",
      "subject": "geography",
      "chapter": "宇宙中的地球",
      "type": "single",
      "difficulty": 2,
      "qtype": "太阳辐射",
      "question": "太阳辐射的能量来源于（　）",
      "options": [
        "核裂变反应",
        "燃烧作用",
        "核聚变反应",
        "化学能"
      ],
      "answer": "C",
      "analysis": "太阳能量来源于其内部氢原子核的核聚变反应。",
      "point": "太阳辐射"
    },
    {
      "id": "ds_g_006",
      "subject": "geography",
      "chapter": "宇宙中的地球",
      "type": "single",
      "difficulty": 2,
      "qtype": "地球内部圈层",
      "question": "地球内部圈层由外向内依次是（　）",
      "options": [
        "地壳、地核、地幔",
        "地核、地幔、地壳",
        "地壳、地幔、地核",
        "地幔、地壳、地核"
      ],
      "answer": "C",
      "analysis": "地球内部圈层由外向内依次为地壳、地幔、地核。",
      "point": "地球内部圈层"
    },
    {
      "id": "ds_g_007",
      "subject": "geography",
      "chapter": "宇宙中的地球",
      "type": "single",
      "difficulty": 2,
      "qtype": "岩石圈",
      "question": "岩石圈包括（　）",
      "options": [
        "地壳和整个地幔",
        "地壳和上地幔顶部",
        "上地幔和下地幔",
        "地壳和地核"
      ],
      "answer": "B",
      "analysis": "岩石圈包括地壳和上地幔顶部（软流层以上部分）。",
      "point": "岩石圈"
    },
    {
      "id": "ds_g_008",
      "subject": "geography",
      "chapter": "宇宙中的地球",
      "type": "single",
      "difficulty": 3,
      "qtype": "地震波",
      "question": "地震发生时，纵波与横波传播速度的比较是（　）",
      "options": [
        "纵波快",
        "横波快",
        "一样快",
        "无法比较"
      ],
      "answer": "A",
      "analysis": "纵波传播速度快，先到达地面，横波速度较慢。",
      "point": "地震波"
    },
    {
      "id": "ds_g_009",
      "subject": "geography",
      "chapter": "宇宙中的地球",
      "type": "single",
      "difficulty": 1,
      "qtype": "太阳活动",
      "question": "太阳黑子出现在太阳大气的（　）",
      "options": [
        "色球层",
        "光球层",
        "核心",
        "日冕层"
      ],
      "answer": "B",
      "analysis": "太阳黑子出现在光球层，耀斑出现在色球层。",
      "point": "太阳活动"
    },
    {
      "id": "ds_g_010",
      "subject": "geography",
      "chapter": "地球上的大气",
      "type": "single",
      "difficulty": 1,
      "qtype": "大气组成",
      "question": "干洁空气中体积占比最多的气体是（　）",
      "options": [
        "氩气",
        "氧气",
        "氮气",
        "二氧化碳"
      ],
      "answer": "C",
      "analysis": "干洁空气中氮气约占 78%，是占比最多的气体。",
      "point": "大气组成"
    },
    {
      "id": "ds_g_011",
      "subject": "geography",
      "chapter": "地球上的大气",
      "type": "single",
      "difficulty": 1,
      "qtype": "大气分层",
      "question": "大气垂直分层中，最靠近地面的是（　）",
      "options": [
        "对流层",
        "中间层",
        "高层大气",
        "平流层"
      ],
      "answer": "A",
      "analysis": "对流层紧贴地面，是大气的最底层。",
      "point": "大气分层"
    },
    {
      "id": "ds_g_012",
      "subject": "geography",
      "chapter": "地球上的大气",
      "type": "single",
      "difficulty": 1,
      "qtype": "臭氧层",
      "question": "臭氧层主要位于大气的（　）",
      "options": [
        "中间层",
        "对流层",
        "高层大气",
        "平流层"
      ],
      "answer": "D",
      "analysis": "臭氧层主要位于平流层，能吸收紫外线。",
      "point": "臭氧层"
    },
    {
      "id": "ds_g_013",
      "subject": "geography",
      "chapter": "地球上的大气",
      "type": "single",
      "difficulty": 1,
      "qtype": "大气受热过程",
      "question": "近地面大气的主要直接热源是（　）",
      "options": [
        "太阳辐射",
        "地面辐射",
        "大气辐射",
        "宇宙辐射"
      ],
      "answer": "B",
      "analysis": "地面吸收太阳辐射后放出地面辐射，被大气吸收，地面辐射是近地面大气的直接热源。",
      "point": "大气受热过程"
    },
    {
      "id": "ds_g_014",
      "subject": "geography",
      "chapter": "地球上的大气",
      "type": "single",
      "difficulty": 3,
      "qtype": "大气逆辐射",
      "question": "大气逆辐射对地面的作用是（　）",
      "options": [
        "降温",
        "反射",
        "增温",
        "保温"
      ],
      "answer": "D",
      "analysis": "大气逆辐射把热量还给地面，减少了地面热量的散失，起保温作用。",
      "point": "大气逆辐射"
    },
    {
      "id": "ds_g_015",
      "subject": "geography",
      "chapter": "地球上的大气",
      "type": "single",
      "difficulty": 1,
      "qtype": "热力环流",
      "question": "热力环流形成的根本原因是（　）",
      "options": [
        "各地气压完全一致",
        "大气静止",
        "地表冷热不均",
        "空气湿度处处相同"
      ],
      "answer": "C",
      "analysis": "地表冷热不均先导致气流上升或下沉，使同一水平面出现气压差，推动空气水平流动。",
      "point": "热力环流"
    },
    {
      "id": "ds_g_016",
      "subject": "geography",
      "chapter": "地球上的大气",
      "type": "single",
      "difficulty": 3,
      "qtype": "风的形成",
      "question": "形成风的直接原因是（　）",
      "options": [
        "摩擦力",
        "重力",
        "水平气压梯度力",
        "地转偏向力"
      ],
      "answer": "C",
      "analysis": "水平气压梯度力是形成风的直接原因。",
      "point": "风的形成"
    },
    {
      "id": "ds_g_017",
      "subject": "geography",
      "chapter": "地球上的大气",
      "type": "single",
      "difficulty": 2,
      "qtype": "热力环流",
      "question": "在面积较大的受热区域内，空气上升后近地面相对周围同高度气压如何？",
      "options": [
        "相对较高",
        "相对较低",
        "降为零",
        "总是相同"
      ],
      "answer": "B",
      "analysis": "空气受热膨胀上升，高空气流向外扩散，近地面空气柱质量减少，形成相对低压。",
      "point": "热力环流"
    },
    {
      "id": "ds_g_018",
      "subject": "geography",
      "chapter": "地球上的大气",
      "type": "single",
      "difficulty": 3,
      "qtype": "垂直运动与天气",
      "question": "在水汽条件相近时，下沉气流控制下通常天气怎样？",
      "options": [
        "较晴朗干燥",
        "必有冰雹",
        "大范围暴雪",
        "连续暴雨"
      ],
      "answer": "A",
      "analysis": "气流下沉时被压缩增温，相对湿度降低，云滴不易形成。",
      "point": "垂直运动与天气"
    },
    {
      "id": "ds_g_019",
      "subject": "geography",
      "chapter": "地球上的大气",
      "type": "single",
      "difficulty": 3,
      "qtype": "垂直运动与天气",
      "question": "近地层水汽充足，空气持续上升膨胀，水汽达到饱和后容易出现什么现象？",
      "options": [
        "凝结成云",
        "水汽全部消失",
        "地面辐射停止",
        "永远无云"
      ],
      "answer": "A",
      "analysis": "随高度增加气压降低，气块膨胀降温。含有足量水汽和凝结核时，水汽可凝结成小水滴。",
      "point": "垂直运动与天气"
    },
    {
      "id": "ds_g_020",
      "subject": "geography",
      "chapter": "地球上的水",
      "type": "single",
      "difficulty": 1,
      "qtype": "水循环动力",
      "question": "水循环的主要动力是（　）",
      "options": [
        "太阳辐射和重力",
        "地热",
        "风力",
        "潮汐力"
      ],
      "answer": "A",
      "analysis": "水循环的动力主要是太阳辐射（蒸发）和重力（降水、径流）。",
      "point": "水循环动力"
    },
    {
      "id": "ds_g_021",
      "subject": "geography",
      "chapter": "地球上的水",
      "type": "single",
      "difficulty": 1,
      "qtype": "水循环环节",
      "question": "下列属于水循环环节的是（　）",
      "options": [
        "地壳运动",
        "蒸发",
        "火山喷发",
        "地震"
      ],
      "answer": "B",
      "analysis": "蒸发是水循环的主要环节之一，其余选项属于内力作用。",
      "point": "水循环环节"
    },
    {
      "id": "ds_g_022",
      "subject": "geography",
      "chapter": "地球上的水",
      "type": "single",
      "difficulty": 1,
      "qtype": "水循环环节",
      "question": "海洋上空的水汽随气流到达陆地，凝结成雨落到地表，最后这一步属于（　）",
      "options": [
        "降水环节",
        "蒸发环节",
        "下渗环节",
        "径流环节"
      ],
      "answer": "A",
      "analysis": "降水是水循环中大气水回到地表的重要环节。",
      "point": "水循环环节"
    },
    {
      "id": "ds_g_023",
      "subject": "geography",
      "chapter": "地球上的水",
      "type": "single",
      "difficulty": 1,
      "qtype": "水体储量",
      "question": "地球上各类水体中，储量最大的是（　）",
      "options": [
        "海洋水",
        "冰川",
        "地下水",
        "河流水"
      ],
      "answer": "A",
      "analysis": "海洋水约占全球水体总储量的 96.5%，储量最大。",
      "point": "水体储量"
    },
    {
      "id": "ds_g_024",
      "subject": "geography",
      "chapter": "地球上的水",
      "type": "single",
      "difficulty": 2,
      "qtype": "海水温度",
      "question": "海水温度随深度增加的变化趋势一般是（　）",
      "options": [
        "一直降低",
        "保持不变",
        "先降低后趋于稳定",
        "一直升高"
      ],
      "answer": "C",
      "analysis": "海水温度一般随深度增加而降低，到一定深度后基本保持稳定。",
      "point": "海水温度"
    },
    {
      "id": "ds_g_025",
      "subject": "geography",
      "chapter": "地球上的水",
      "type": "single",
      "difficulty": 3,
      "qtype": "海水盐度",
      "question": "影响海水盐度的主要因素是（　）",
      "options": [
        "海水深度",
        "海水温度",
        "蒸发量和降水量",
        "洋流"
      ],
      "answer": "C",
      "analysis": "蒸发量和降水量是影响海水盐度的主要因素。",
      "point": "海水盐度"
    },
    {
      "id": "ds_g_026",
      "subject": "geography",
      "chapter": "地球上的水",
      "type": "single",
      "difficulty": 1,
      "qtype": "洋流",
      "question": "暖流对沿岸气候的影响是（　）",
      "options": [
        "无影响",
        "只增温不增湿",
        "降温减湿",
        "增温增湿"
      ],
      "answer": "D",
      "analysis": "暖流对沿岸气候起增温增湿作用。",
      "point": "洋流"
    },
    {
      "id": "ds_g_027",
      "subject": "geography",
      "chapter": "地球上的水",
      "type": "single",
      "difficulty": 2,
      "qtype": "洋流",
      "question": "寒流对沿岸气候的影响是（　）",
      "options": [
        "无影响",
        "增温增湿",
        "只降温不减湿",
        "降温减湿"
      ],
      "answer": "D",
      "analysis": "寒流对沿岸气候起降温减湿作用。",
      "point": "洋流"
    },
    {
      "id": "ds_g_028",
      "subject": "geography",
      "chapter": "地球上的水",
      "type": "single",
      "difficulty": 3,
      "qtype": "水循环的意义",
      "question": "下列关于水循环意义的叙述，不正确的是（　）",
      "options": [
        "联系各圈层",
        "促进水资源更新",
        "使地球水总量不断增加",
        "塑造地表形态"
      ],
      "answer": "C",
      "analysis": "水循环使水资源不断更新，但地球水总量基本保持不变，水总量不断增加的说法错误。",
      "point": "水循环的意义"
    },
    {
      "id": "ds_g_029",
      "subject": "geography",
      "chapter": "地貌",
      "type": "single",
      "difficulty": 1,
      "qtype": "风力侵蚀",
      "question": "形成风蚀蘑菇地貌的外力作用是（　）",
      "options": [
        "风力侵蚀",
        "流水侵蚀",
        "冰川侵蚀",
        "海浪侵蚀"
      ],
      "answer": "A",
      "analysis": "风蚀蘑菇是风力侵蚀作用形成的典型地貌。",
      "point": "风力侵蚀"
    },
    {
      "id": "ds_g_030",
      "subject": "geography",
      "chapter": "地貌",
      "type": "single",
      "difficulty": 1,
      "qtype": "喀斯特地貌",
      "question": "喀斯特地貌主要分布在（　）",
      "options": [
        "砂岩地区",
        "玄武岩地区",
        "石灰岩地区",
        "花岗岩地区"
      ],
      "answer": "C",
      "analysis": "喀斯特地貌是可溶性岩石（主要是石灰岩）被流水溶蚀形成的。",
      "point": "喀斯特地貌"
    },
    {
      "id": "ds_g_031",
      "subject": "geography",
      "chapter": "地貌",
      "type": "single",
      "difficulty": 1,
      "qtype": "河流地貌",
      "question": "河流地貌中，\"V\" 形谷主要出现在河流的（　）",
      "options": [
        "入海口",
        "中游",
        "上游（山区）",
        "下游"
      ],
      "answer": "C",
      "analysis": "河流上游落差大，下切侵蚀强烈，形成 \"V\" 形谷。",
      "point": "河流地貌"
    },
    {
      "id": "ds_g_032",
      "subject": "geography",
      "chapter": "地貌",
      "type": "single",
      "difficulty": 1,
      "qtype": "三角洲",
      "question": "河口三角洲属于（　）",
      "options": [
        "风力侵蚀地貌",
        "流水堆积地貌",
        "冰川地貌",
        "海浪侵蚀地貌"
      ],
      "answer": "B",
      "analysis": "河口三角洲是河流携带的泥沙在入海口堆积形成的流水堆积地貌。",
      "point": "三角洲"
    },
    {
      "id": "ds_g_033",
      "subject": "geography",
      "chapter": "地貌",
      "type": "single",
      "difficulty": 2,
      "qtype": "冰川地貌",
      "question": "冰川侵蚀作用形成的地貌是（　）",
      "options": [
        "U 形谷",
        "三角洲",
        "V 形谷",
        "冲积扇"
      ],
      "answer": "A",
      "analysis": "冰川侵蚀形成 U 形谷，V 形谷是流水下切侵蚀形成的。",
      "point": "冰川地貌"
    },
    {
      "id": "ds_g_034",
      "subject": "geography",
      "chapter": "地貌",
      "type": "single",
      "difficulty": 2,
      "qtype": "冲积扇",
      "question": "冲积扇多形成于（　）",
      "options": [
        "河流上游",
        "平原地区",
        "河流出山口",
        "河流入海口"
      ],
      "answer": "C",
      "analysis": "河流出山口处流速骤减，泥沙堆积形成冲积扇。",
      "point": "冲积扇"
    },
    {
      "id": "ds_g_035",
      "subject": "geography",
      "chapter": "地貌",
      "type": "single",
      "difficulty": 2,
      "qtype": "流水侵蚀",
      "question": "黄土高原千沟万壑的地表形态主要是由什么作用形成的（　）",
      "options": [
        "冰川侵蚀",
        "流水侵蚀",
        "风力堆积",
        "海浪侵蚀"
      ],
      "answer": "B",
      "analysis": "黄土高原土质疏松、植被稀少，降水集中，流水侵蚀强烈，形成千沟万壑的地貌。",
      "point": "流水侵蚀"
    },
    {
      "id": "ds_g_036",
      "subject": "geography",
      "chapter": "地貌",
      "type": "single",
      "difficulty": 1,
      "qtype": "风力堆积",
      "question": "风积地貌的典型代表是（　）",
      "options": [
        "石林",
        "风蚀蘑菇",
        "溶洞",
        "沙丘"
      ],
      "answer": "D",
      "analysis": "沙丘是风力堆积作用形成的典型风积地貌。",
      "point": "风力堆积"
    },
    {
      "id": "ds_g_037",
      "subject": "geography",
      "chapter": "地貌",
      "type": "single",
      "difficulty": 2,
      "qtype": "地貌观察",
      "question": "观察地貌应遵循的顺序是（　）",
      "options": [
        "无固定顺序",
        "从点到面",
        "从微观到宏观",
        "从宏观到微观、从面到点"
      ],
      "answer": "D",
      "analysis": "观察地貌应遵循从宏观到微观、从面到点的顺序。",
      "point": "地貌观察"
    },
    {
      "id": "ds_g_038",
      "subject": "geography",
      "chapter": "植被与土壤",
      "type": "single",
      "difficulty": 1,
      "qtype": "植被垂直结构",
      "question": "森林的垂直结构从高到低依次是（　）",
      "options": [
        "灌木层→乔木层→草本层",
        "草本层→灌木层→乔木层",
        "乔木层→灌木层→草本层",
        "乔木层→草本层→灌木层"
      ],
      "answer": "C",
      "analysis": "森林垂直结构自高到低为乔木层、灌木层、草本层。",
      "point": "植被垂直结构"
    },
    {
      "id": "ds_g_039",
      "subject": "geography",
      "chapter": "植被与土壤",
      "type": "single",
      "difficulty": 1,
      "qtype": "植被分类",
      "question": "下列属于自然植被的是（　）",
      "options": [
        "城市绿化",
        "农田",
        "天然森林",
        "果园"
      ],
      "answer": "C",
      "analysis": "天然森林是自然植被，农田、果园、城市绿化属于人工植被。",
      "point": "植被分类"
    },
    {
      "id": "ds_g_040",
      "subject": "geography",
      "chapter": "植被与土壤",
      "type": "single",
      "difficulty": 1,
      "qtype": "土壤组成",
      "question": "一般矿质土壤的固体部分中，占比最高的成分是（　）",
      "options": [
        "水分",
        "矿物质",
        "空气",
        "有机质"
      ],
      "answer": "B",
      "analysis": "矿物质约占土壤组成的 45%，含量最多。",
      "point": "土壤组成"
    },
    {
      "id": "ds_g_041",
      "subject": "geography",
      "chapter": "植被与土壤",
      "type": "single",
      "difficulty": 1,
      "qtype": "土壤肥力",
      "question": "水、气、热量和矿物组成条件接近时，哪一指标可直接反映土壤中腐殖质等有机成分的丰度？",
      "options": [
        "矿物质含量",
        "空气含量",
        "有机质含量",
        "水分含量"
      ],
      "answer": "C",
      "analysis": "植物残体经分解转化形成腐殖质等有机质，它们能改善结构、保水保肥。判断综合肥力还要考虑水、气、热量等。",
      "point": "土壤肥力"
    },
    {
      "id": "ds_g_042",
      "subject": "geography",
      "chapter": "植被与土壤",
      "type": "single",
      "difficulty": 2,
      "qtype": "土壤剖面",
      "question": "土壤剖面中最肥沃的土层是（　）",
      "options": [
        "淋溶层",
        "淀积层",
        "腐殖质层",
        "母质层"
      ],
      "answer": "C",
      "analysis": "腐殖质层富含有机质，是土壤中最肥沃的层次。",
      "point": "土壤剖面"
    },
    {
      "id": "ds_g_043",
      "subject": "geography",
      "chapter": "植被与土壤",
      "type": "single",
      "difficulty": 2,
      "qtype": "热带雨林植被",
      "question": "热带雨林植被的特征是（　）",
      "options": [
        "只有草本植物",
        "只有乔木",
        "种类丰富、终年常绿、分层明显",
        "种类少、落叶"
      ],
      "answer": "C",
      "analysis": "热带雨林植物种类丰富、终年常绿、垂直分层明显。",
      "point": "热带雨林植被"
    },
    {
      "id": "ds_g_044",
      "subject": "geography",
      "chapter": "植被与土壤",
      "type": "single",
      "difficulty": 3,
      "qtype": "植被分布",
      "question": "影响植被分布的最主要因素是（　）",
      "options": [
        "气候",
        "人为因素",
        "地形",
        "土壤"
      ],
      "answer": "A",
      "analysis": "气候（尤其是热量和水分）是影响植被分布的最主要因素。",
      "point": "植被分布"
    },
    {
      "id": "ds_g_045",
      "subject": "geography",
      "chapter": "植被与土壤",
      "type": "single",
      "difficulty": 3,
      "qtype": "成土因素",
      "question": "土壤形成过程中起主导作用的因素是（　）",
      "options": [
        "母质",
        "生物",
        "地形",
        "气候"
      ],
      "answer": "B",
      "analysis": "生物在土壤形成中起主导作用，为土壤提供有机质。",
      "point": "成土因素"
    },
    {
      "id": "ds_g_046",
      "subject": "geography",
      "chapter": "植被与土壤",
      "type": "single",
      "difficulty": 1,
      "qtype": "土壤酸碱度",
      "question": "土壤 pH=7 表示土壤呈（　）",
      "options": [
        "中性",
        "碱性",
        "强酸性",
        "酸性"
      ],
      "answer": "A",
      "analysis": "pH=7 为中性，pH<7 为酸性，pH>7 为碱性。",
      "point": "土壤酸碱度"
    },
    {
      "id": "ds_g_047",
      "subject": "geography",
      "chapter": "自然灾害与地理信息技术",
      "type": "single",
      "difficulty": 1,
      "qtype": "气象灾害",
      "question": "下列灾害中属于气象灾害的是（　）",
      "options": [
        "地震",
        "泥石流",
        "台风",
        "滑坡"
      ],
      "answer": "C",
      "analysis": "台风是气象灾害，地震、滑坡、泥石流属于地质灾害。",
      "point": "气象灾害"
    },
    {
      "id": "ds_g_048",
      "subject": "geography",
      "chapter": "自然灾害与地理信息技术",
      "type": "single",
      "difficulty": 1,
      "qtype": "地质灾害",
      "question": "下列灾害中属于地质灾害的是（　）",
      "options": [
        "地震",
        "干旱",
        "台风",
        "洪涝"
      ],
      "answer": "A",
      "analysis": "地震是地质灾害，台风、洪涝、干旱属于气象水文灾害。",
      "point": "地质灾害"
    },
    {
      "id": "ds_g_049",
      "subject": "geography",
      "chapter": "自然灾害与地理信息技术",
      "type": "single",
      "difficulty": 1,
      "qtype": "台风",
      "question": "我国台风主要影响的地区是（　）",
      "options": [
        "西北内陆",
        "东南沿海",
        "青藏高原",
        "东北地区"
      ],
      "answer": "B",
      "analysis": "台风主要影响我国东南沿海地区。",
      "point": "台风"
    },
    {
      "id": "ds_g_050",
      "subject": "geography",
      "chapter": "自然灾害与地理信息技术",
      "type": "single",
      "difficulty": 1,
      "qtype": "遥感技术",
      "question": "遥感（RS）的主要作用是（　）",
      "options": [
        "存储数据",
        "定位导航",
        "获取地表信息",
        "分析地理数据"
      ],
      "answer": "C",
      "analysis": "遥感 RS 主要用于获取地表物体的信息。",
      "point": "遥感技术"
    },
    {
      "id": "ds_g_051",
      "subject": "geography",
      "chapter": "自然灾害与地理信息技术",
      "type": "single",
      "difficulty": 1,
      "qtype": "全球定位系统",
      "question": "全球定位系统（GPS）的主要功能是（　）",
      "options": [
        "定位导航",
        "预测灾害",
        "获取影像",
        "分析数据"
      ],
      "answer": "A",
      "analysis": "GPS 主要用于提供定位和导航服务。",
      "point": "全球定位系统"
    },
    {
      "id": "ds_g_052",
      "subject": "geography",
      "chapter": "自然灾害与地理信息技术",
      "type": "single",
      "difficulty": 1,
      "qtype": "地理信息系统",
      "question": "地理信息系统（GIS）的主要功能是（　）",
      "options": [
        "分析处理地理数据",
        "获取影像",
        "拍摄照片",
        "定位导航"
      ],
      "answer": "A",
      "analysis": "GIS 主要用于对地理数据进行查询、分析和处理。",
      "point": "地理信息系统"
    },
    {
      "id": "ds_g_053",
      "subject": "geography",
      "chapter": "自然灾害与地理信息技术",
      "type": "single",
      "difficulty": 3,
      "qtype": "震级与烈度",
      "question": "其他条件相近、在距震中相同距离的地点比较，震级和烈度的关系通常是（　）",
      "options": [
        "震级与烈度无关",
        "震级相同烈度一定相同",
        "震级越大，烈度一般越大",
        "烈度越大震级越小"
      ],
      "answer": "C",
      "analysis": "一般震级越大释放能量越多，烈度越大；烈度还受震源深度、距震中远近等影响。",
      "point": "震级与烈度"
    },
    {
      "id": "ds_g_054",
      "subject": "geography",
      "chapter": "自然灾害与地理信息技术",
      "type": "single",
      "difficulty": 2,
      "qtype": "地震避险",
      "question": "在室内突遇强烈地震，身旁有结实的桌子，震动时应如何就近避险？",
      "options": [
        "乘坐电梯逃生",
        "伏地，躲到坚固桌下，护住头颈并抓牢桌腿",
        "站在窗边观望",
        "从高处跳下"
      ],
      "answer": "B",
      "analysis": "就近伏地、遮挡、抓牢，避开玻璃和可能坠落的物品。震动停止后根据现场情况和指引安全疏散，不乘电梯。",
      "point": "地震避险"
    },
    {
      "id": "ds_g_055",
      "subject": "geography",
      "chapter": "自然灾害与地理信息技术",
      "type": "single",
      "difficulty": 3,
      "qtype": "3S 技术应用",
      "question": "已有两期洪水范围矢量图，需要叠加计算新增淹没面积，最适合的技术是（　）",
      "options": [
        "GIS",
        "GPS",
        "望远镜",
        "RS"
      ],
      "answer": "A",
      "analysis": "GIS 可对多期遥感影像叠加分析，判断洪水淹没范围的变化。",
      "point": "3S 技术应用"
    }
  ]
};
if(typeof module==='object'&&module.exports)module.exports=root.ZX_EXTRA_DATA;
})(typeof window==='object'?window:globalThis);
