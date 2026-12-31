# 第三方内容与开源组件说明（Third-Party Notices）

《学习之路·全国公开版》的程序代码以 [MIT License](LICENSE) 开源。软件内包含或参考了以下第三方公开开源资源，在此明确署名并说明授权信息。

## 1. 高考真题公开数据集：GAOKAO-Bench 及其 Updates

- **来源仓库**：
  - 主库：<https://github.com/OpenLMLab/GAOKAO-Bench>（作者：OpenLMLab）
  - 2023 / 2024 更新集：<https://github.com/OpenLMLab/GAOKAO-Bench-Updates>
- **许可证**：Apache License 2.0（完整原文见本仓库 [`LICENSES/Apache-2.0.txt`](LICENSES/Apache-2.0.txt)）。
- **在本项目中的使用与修改说明**：
  - 仅抽取其中的高考真题客观题、填空与主观题部分；
  - 按全国新高考考纲剔除了已删除考点（如三视图、线性规划、程序框图、极坐标与参数方程、定积分、茎叶图、几何概型等）的题目；
  - 剔除了依赖外部图片或图表才能作答的题目，保留纯文本可独立作答题目；
  - 对选项标记、答案字符串（如 `['D']`）与题号前缀做了结构化解析清洗，并与已有题库做了题干去重；
  - **每一道题均在应用内直接展示与原始字段对应的来源标签**（格式：`年份年高考·卷别·科目·第N题`），并在数据对象内保留 `origin: "GAOKAO-Bench"`、`sourceRepo`、`sourceUrl` 指向原仓库对应文件，满足 Apache-2.0 的署名与来源可追溯要求。

## 2. 高考结构化试卷数据：CNExams

- **来源仓库**：<https://github.com/gaicuoben/CNExams>
- **代码许可证**：MIT License（原文见 [`LICENSES/CNExams-MIT.txt`](LICENSES/CNExams-MIT.txt)，Copyright (c) 2026 CNExams contributors）。
- **数据使用声明**：原仓库 [`NOTICE.md`](LICENSES/CNExams-NOTICE.md) 原文如下：
  > CNExams is a community project for structuring and maintaining Chinese exam question data and related tools.
  >
  > The project does not claim ownership over third-party exam questions. Each released dataset should identify the source and authorization status of its contents. If you believe that content in this project infringes your rights, please open an issue with sufficient information for the maintainers to investigate and remove or restrict the affected material.
- **本项目对该声明的履行方式**：
  - 严格区分 `exam === "高考"` 的高考试卷与其他类型试卷；本次入库扩充题全部取自 `exam` 字段为「高考」且试卷标题不含「模拟 / 联考 / 一模 / 二模」的官方高考卷，并逐题标注官方试卷标题（如 `2026 山东高考历史`）与题号；
  - **每道源自 CNExams 的题目均在数据对象中保留完整来源与授权元数据**：
    - `source` / `paper`：原仓库 `paper.json` 的试卷名称与题号；
    - `sourceRepo`：`"gaicuoben/CNExams"`；
    - `sourceUrl`：原仓库对应试卷目录链接；
    - `sourceMeta`：保留 `paperTitle`、`examLabel`、以及原 `paper.json` 中 `source.license_status`（如 `"authorized"`）的原始授权状态字段；
  - 同样执行了新高考考纲过滤、无图依赖过滤（仅保留原数据 `figures` 为空且无图片字段的题目）与跨源去重。

## 3. 数学公式渲染引擎 KaTeX

- **用途**：`app/materials/katex/` 目录内置了 KaTeX 离线渲染脚本与字体，用于在无网络环境下正确显示数学公式。
- **许可证**：MIT License，Copyright (c) Khan Academy and contributors。原项目主页：<https://katex.org/>。

## 4. 桌面运行壳 Electron（仅 Windows 安装包内打包）

- **用途**：Windows 安装包使用 Electron 离线加载本地 `index.html`，不发起任何网络请求。
- **许可证**：MIT License，Copyright (c) Electron contributors。原项目主页：<https://www.electronjs.org/>。

---

## 版权与合理使用声明

1. 高考试题及原卷内容的著作权归相应考试机构与原命题单位所有。本项目作为面向高中生个人学习的非商业开源学习工具，仅对已公开的题目做学习用途的结构化整理、去重与考纲筛选，并在每题显著位置标明出处。
2. **软件本体免费开源、不售卖试题版权内容**。任何人通过 GitHub Release 获取安装包均为免费，无需支付任何费用。
3. 若任何原权利人或数据维护方认为某项内容存在权利瑕疵或需撤下，请在 GitHub 仓库提交 **Issue** 并附上具体题目 ID 与说明，维护者核实后会第一时间删除或替换相应内容。
