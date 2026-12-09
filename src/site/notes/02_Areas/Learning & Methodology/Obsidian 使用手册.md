---
{"dg-publish":true,"permalink":"/02-areas/learning-and-methodology/obsidian/","tags":["field/learning","theme/methodology","theme/obsidian","theme/Personal-Knowledge-Management","theme/reference","theme/instruction-manual"],"dg-note-properties":{"type":["guide"],"moc":["[[02_Areas/Learning & Methodology/Learning & Methodology MOC]]"],"status-knowledge":["growth"],"status":["P active"],"tags":["field/learning","theme/methodology","theme/obsidian","theme/Personal-Knowledge-Management","theme/reference","theme/instruction-manual"],"created":"2026-08-14","updated":"2026-11-23"}}
---


## Obsidian 使用手册
Related: [[02_Areas/Learning & Methodology/Learning & Methodology MOC\|Learning & Methodology MOC]] · [[01_Projects/MOC Hub\|MOC Hub]]

本库知识管理权威规范：PARA + GTD 文件夹结构、MOC 双向链接、YAML 属性与标签体系；下方附快捷键与 Markdown/Syntax 速查。

```toc
title: Table of Contents
style: nestedList
minLevel: 2
maxLevel: 5
includeLinks: true
```

### Overview 总览
- 安装路径 `D:\Programs\Obsidian`；Vault 根目录 `D:\Obsidian Vault`
- 核心逻辑：从"按学科分类"转向"按行动紧迫性分类"（PARA，Tiago Forte）
- PARA 负责"放哪里"，GTD 负责"怎么处理"，MOC 负责"怎么连"
- 硬原则：KISS —— 先记录，后整理；不为追求完美分类牺牲创作时间

### Folder Structure 文件夹组织架构（PARA + GTD）
- `00_Inbox`：临时捕捉与待澄清内容；`Capture` 为捕获入口，`Actions` 存下一步行动
- `01_Projects`：有明确目标或产出的进行中项目（AI、Prompt、个人成长系统等），用 Dataview 筛选
- `02_Areas`：长期维护的责任领域与知识主题（Trading Notebook、Relationship、学习方法等）
- `03_Resources`：参考资料、可复用知识、尚未构成长期责任领域的主题材料
- `04_Archives`：已完成项目、失效材料、不再活跃的旧内容
- `AGENTS`：AI Agent 规则、Skills 说明、提示词或操作文档集中区
- `_attachments` / `_Templates`：附件与模板，下划线前缀使其聚合在目录顶部

```
Vault Root｜库根目录
│
├─ _attachments
├─ _Templates
│
├─ 00_Inbox
│  ├─ Actions
│  └─ Capture
│     ├─ Capture
│     └─ Comment
│
├─ 01_Projects
│  ├─ Agent & Artificial Intelligence
│  ├─ MOC Hub
│  ├─ Prompt
│  └─ Self-Evolution
│
├─ 02_Areas
│  ├─ Cosmos & Physics
│  ├─ Earth & Life & Biology
│  ├─ Learning & Methodology
│  ├─ Mind & Philosophy
│  ├─ Relationship
│  ├─ Self-Evolution Materials
│  ├─ Sociology & Politics
│  └─ Trading Notebook
│
├─ 03_Resources
├─ 04_Archives
├─ AGENTS
└─ Wiki 维基百科
```

### PARA 核心原则
- **01_Projects 项目**：有明确截止日期和预期成果的行动项（如论文草稿、语言学习计划）
- **02_Areas 领域**：长期维护、持续关注但无截止日期的职责范围
- **03_Resources 资源**：感兴趣但不属于任何项目或领域的素材（视频笔记、读后感、摘抄、未分类 PDF）
- **04_Archives 归档**：不再活跃的上述三类内容，保持主空间整洁

### GTD Workflow GTD 流程
只加最小动作层，不新建平行系统。GTD 负责「怎么处理」，PARA 继续负责「放哪里」。

#### 结构微调
```
00_Inbox/
  Capture/          ← 纯捕获区（闪念、截图、临时材料）
  Next Actions/     ← 可执行的下一步行动（澄清后移入）
  Waiting/          ← 等待别人的事项
  Calendar/         ← 必须在特定时间发生的事项（可选）
```

#### 流程
1. **捕获 Capture**：所有东西先扔进 `00_Inbox/Capture/`，用 QuickAdd 一键创建，不思考分类
2. **澄清 Clarify**（每天处理 Capture），逐条问：
   - 可执行？
     - 单步 → 移到 `Next Actions/`
     - 多步 → 在 `01_Projects/` 新建项目，行动写进项目
     - 等待别人 → 移到 `Waiting/`
     - 必须在某时 → 移到 `Calendar/` 并写日期
   - 不可执行？
     - 无价值 → 删除
     - 有参考价值 → 移到 `03_Resources/` 或对应 Area
     - 将来也许 → 打 `someday` 标签后移到 `03_Resources/` 或 `04_Archives/`
3. **项目处理**：`01_Projects/` 项目笔记内直接写 `#### Next Actions` 任务列表，状态用 YAML `status: active | on-hold | completed` 控制

#### 行动类笔记 YAML 最小字段
```yaml
---
status: next-action   # next-action | waiting | calendar | done | archive
tags: [field/trading, context/phone]
---
```

#### 回顾节奏
- **Daily 每日**：看 `Next Actions/`、`Waiting/`、`Calendar/` 与外部日历
- **Weekly 每周**：清空 `Capture`；回顾所有 `01_Projects/` 状态；回顾 `Waiting` 与 `someday`；完成的项目移到 `04_Archives/` 或对应 Area

#### 推荐插件（只装必要）
- Automatic Table Of Contents
- Claudian Dataview
- Digital Garden
- Multi-Column Markdown
- QuickAdd → 快速捕获到 Capture
- Tasks → 按 `status` 和 `context` 过滤
- Templater → 项目模板
- Calendar（可选）

#### 最终原则
- 捕获永远进 `Capture`
- 行动永远用 `status` + `context` 标签控制
- 知识永远按 PARA 放
- 不建额外数据库，不复制 Notion 的关系字段

### MOC (Map of Content) 内容地图
MOC 是"个人导航页"，解决跨学科知识的交叉引用问题，是比文件夹更重要的连接层。

#### 存放位置
按领域存放在对应文件夹内，如 `02_Areas/Philosophy/Philosophy_MOC.md`。

#### 核心运用逻辑
1. **核心议题 Backbone**：按逻辑递进组织，不按字母排序（如 形而上学 → 认识论 → 伦理学）
2. **动态更新 Living Map**：写完新笔记后打开对应 MOC，思考它在体系中的位置，添加到对应板块并写一句评价
3. **桥接 Bridge**：在 MOC 底部建 `See also` 跨学科链接区（如 Psychology_MOC 链接 Philosophy_MOC、Society_Politics_MOC）

#### MOC 统一分类结构
| MOC 类型 | 适用领域 | 分区结构 |
| --- | --- | --- |
| **知识型 Theoretical** | Cosmos、Philosophy、Psychology、Society | Foundations → Concepts & Systems → Cross-Disciplinary → Raw Inputs |
| **实践型 Practical** | Trading、Learning、Relationship | Foundations → Tools & Workflows → Reflections → Raw Inputs |

统一化实施：
1. 任何 MOC 顶部第一栏永远是 `#### Foundations`（第一性原理锚点）
2. 最后一栏永远是 `#### Raw Inputs`（先收集后整理的缓冲区）
3. Raw Inputs 消化归纳后手动移出，保持 MOC 精简

#### MOC 模板
```md
#### 哲学思维地图 (Philosophy MOC)
##### 核心支柱
- [[逻辑思维入门]] - 学习批判性思维的基石
- [[伦理学基础]] - 讨论个体行为的准则
##### 跨学科连接
- 心理学视角：[[从社会心理学看群体信仰]]
- 宇宙论视角：[[物理学规律对形而上学的挑战]]
##### 待探索/待整理
- [[自由意志是否存在]]（还没写完，先放这）
```

#### 为什么有效
1. **降低认知负荷**：面对上千篇笔记，打开 MOC 就像打开地图
2. **强制思考结构**：建 MOC 就是对知识二度加工
3. **防止数字仓鼠**：MOC 久不更新说明该领域没有深度参与，可适时归档

#### 维护节奏
- 写笔记时在文末手动加 `Related: [[...]]` 双向链接
- 每周六晚检查本周笔记：它该进哪个 MOC 的哪一层？没位置就建新节点
- 用 Graph View 关系图谱获得视觉反馈

### YAML Properties YAML 属性规范
- `type` / `moc` / `status` / `status-knowledge`：知识管理结构（给 Dataview 看的"骨架"）
- `tags`：主题归类与快速检索（给自己看的"快捷入口"）

#### type 笔记类型
| 值 | 说明 |
| --- | --- |
| `book_analysis` | 书籍深度分析（如《逻辑思维简易入门》） |
| `concept` | 核心概念卡片/原子化笔记（如"第一性原理"） |
| `guide` | 指南/方法 |
| `journal` | 日记/反思 |
| `moc` | 索引/地图，串联其他笔记的导航页 |
| `project` | 进行中任务或长期跟踪研究（如"价格行为研究"） |
| `resource` | 资源/参考 |
| `video_note` | 视频学习笔记 |

#### moc 挂接
`Earth & Life MOC` / `Learning & Methodology MOC` / `Life & Skills MOC` / `Mind & Philosophy MOC` / `Relationship MOC` / `Sociology & Politics MOC` / `Trading Notebook MOC`

#### status-knowledge 知识状态
`seed`（种子，仅记录待处理）→ `growth`（成长，已初步整理有自己思考）→ `evergreen`（常青，已内化逻辑严密）→ `permanent`

#### status 流程状态
1. **Project 项目**：`P active` / `P on-hold` / `P completed` / `P archived`
2. **GTD 行动**：`GTD next-action` / `GTD waiting` / `GTD done` / `GTD calendar`

#### 关于状态维护的硬原则
- 状态只是过滤器，忘记改不影响知识库价值，不要为完美标签增加认知负担
- 用**低频批量维护**替代随时维护：每月批量清理一次 `seed`
- 用 Dataview 自动提醒，不靠大脑记：
````
```dataview
LIST WHERE status = "seed" AND file.mtime < date(today) - dur(30 days)
```
````

### Tags 标签体系
设计原则：**领域（归属）+ 属性（思维/性质）**双层标签。一级只保留 `field` 与 `theme` 两大类，保持标签面板干净。

#### field 领域标签
`field/earth-life` · `field/history` · `field/learning` · `field/philosophy` · `field/physics` · `field/politics` · `field/psychology` · `field/relationship` · `field/sociology` · `field/trading` · `field/resource` · `field/life`

#### theme 主题标签
`theme/ai-tools` · `theme/america` · `theme/arts-civilization` · `theme/attraction` · `theme/biology` · `theme/cognition` · `theme/computer` · `theme/evolution` · `theme/exploration-interest` · `theme/financial-company` · `theme/free-will` · `theme/governance` · `theme/habit` · `theme/hardship-culture` · `theme/house` · `theme/human-nature` · `theme/human-rights` · `theme/ideology` · `theme/illness` · `theme/information-science` · `theme/instruction-manual` · `theme/interest` · `theme/intimacy` · `theme/media` · `theme/methodology` · `theme/middle-east` · `theme/obsidian` · `theme/Personal-Knowledge-Management` · `theme/philosopher` · `theme/playbook` · `theme/political-philosophy` · `theme/productivity` · `theme/program` · `theme/psychology` · `theme/quantower` · `theme/reference` · `theme/research` · `theme/script` · `theme/seduction` · `theme/self-discipline` · `theme/silicon-valley` · `theme/skill` · `theme/social` · `theme/thought-tool` · `theme/trade` · `theme/workflow`

#### 领域 × 主题搭配速查
| field 领域             | 常用 theme 搭配                                                | 适用内容                        |
| -------------------- | ---------------------------------------------------------- | --------------------------- |
| `field/trading`      | `theme/price-action`                                       | 价格行为分析笔记                    |
| `field/physics`      | `theme/principle` / `theme/evolution` / `theme/model`      | 物理法则、宇宙演化、科学模型              |
| `field/philosophy`   | `theme/school/...` / `theme/thought-tool` / `theme/ethics` | 流派（细化到 stoicism 等）、思维工具、价值观 |
| `field/psychology`   | `theme/human-nature` / `theme/cognition`                   | 人性本质、认知模型                   |
| `field/learning`     | `theme/methodology`                                        | 高效学习方法                      |
| `field/relationship` | `theme/attraction`                                         | 性张力、社交博弈                    |
| `field/politics`     | `theme/ideology`                                           | 政治哲学、意识形态                   |
| `field/resource`     | `theme/reference`                                          | 工具库、参考资料（非原创知识）             |
| `field/life`         | `theme/routine`                                            | 个人习惯、Lifestyle              |

#### 层级标签法（以历史典故为例）
- 归属维度：`#history/ancient` · `#history/modern` · `#history/world` · `#history/dynasty/han`
- 主题维度：`#theme/wisdom` · `#theme/tragedy` · `#theme/political-stratagem` · `#theme/cultural-origin`
- 最优解：双层同打。知识库笔记用 `#归属/属性`，临时捕获用 `#action/idea`、`#action/task`

```yaml
---
type: concept
moc: "[[History MOC]]"
status-knowledge: growth
tags:
  - history/ancient           # 归属：明确到具体维度
  - theme/political-stratagem # 属性：明确到思维模型
---
```

#### 为什么用层级标签
1. 标签面板自动折叠（`#history/dynasty/qin` 折叠在 history 下），界面干净
2. 跨朝代搜 `#theme/political-stratagem` 即可聚合所有权谋典故
3. 配合 Dataview 在 MOC 中自动分区：`TABLE tags FROM #history SORT file.ctime DESC`

#### 执行建议（KISS）
1. 只保留 `field` 和 `theme` 两个一级大类
2. 批量重构用 Global Search and Replace 分批推进：先规范 `field`，再统一 `theme`
3. 在笔记模板里预设标签槽位：
```yaml
tags:
  - field/xxx
  - theme/xxx
```

### Atomic Notes 原子化笔记
- 每篇笔记只讲一个明确概念（如"囚徒困境"），不要把"男女关系"写成一篇长文
- 拆分为"依恋类型"、"博弈论在亲密关系中的应用"等原子笔记，靠 MOC 和 Related 重新串联
- 跨学科链接是灵光时刻的来源：政治 → 群体行为（心理学）→ 熵增隐喻（物理学）

### Shortcuts 快捷键
| 功能 | 快捷键 |
| --- | --- |
| 编辑文件名 | F2 |
| 插入链接 | Ctrl + K |
| 打开设置 | Ctrl + , |
| 关闭当前标签页 | Ctrl + W |
| 关系图谱 | Ctrl + G |
| 移动文件到其他文件夹 | Ctrl + Alt + M |
| 快速切换 | Ctrl + O |
| 命令面板 | Ctrl + P |
| 插入模板 | Alt + ` |
| 删除当前文件 | Ctrl + Delete |
| 新建笔记 | Ctrl + N |
| 无序列表 | Ctrl + Alt + B |
| 有序列表 | Ctrl + Alt + D |
| 注释/取消注释 | Ctrl + / |
| Templater: Create new note | Alt + N |
| Templater: Jump to next cursor location | Alt + J |
| Templater: Open insert template modal | Alt + E |

### Syntax 语法
#### 基础文本
```md
## 二级标题（本库正文最大标题）
### 三级标题
#### 四级标题
##### 五级标题

**粗体**  *斜体*  ***粗斜体***  ~~删除线~~  ==高亮==
行内代码：`code`
转义符：\*不显示为斜体\*
```
单次 `Enter` 仍属同一段落；行末两个空格或 `Shift + Enter` 换行；空一行是新段落。

#### 列表、引用与任务
```md
- 无序项目
  - 子项目（缩进）

1. 有序项目
2. 第二项

- [ ] 未完成任务
- [x] 已完成任务

> 引用，可跨多行。

---
```
`---`、`***`、`___` 单独成行均为水平分隔线。任务列表在阅读视图可点击勾选。

#### 链接、嵌入与标签
```md
[[笔记名称]]
[[文件夹/笔记名称]]
[[笔记名称|显示文字]]
[[笔记名称#标题]]
[[#当前笔记内的标题]]
[[笔记名称#^block-id]]

[外部链接](https://obsidian.md)

![[笔记名称]]            <!-- 嵌入笔记 -->
![[图片.png|300]]        <!-- 嵌入图片限宽 -->
![[资料.pdf#page=3]]     <!-- 嵌入 PDF 指定页 -->

#field/learning          <!-- 层级标签 -->
```

#### 块引用 ID
```md
这是一段可被精确引用的文字。 ^block-id
```
之后用 `[[笔记#^block-id]]` 跳转、`![[笔记#^block-id]]` 嵌入。块 ID 是 Obsidian 扩展，导出到其他编辑器未必可用。

#### Callout 提示块
核心结构：`>` 必不可少；内可嵌粗体、链接、列表、嵌入。
```md
> [!类型] 自定义标题
> 内容第一行。
> 内容第二行。
```
原生类型一览：
`note` · `abstract`（别名 summary/tldr）· `info` · `todo` · `tip`（别名 hint/important）· `success`（别名 check/done）· `question`（别名 help/faq）· `warning`（别名 caution/attention）· `failure`（别名 fail/missing）· `danger`（别名 error）· `bug` · `example` · `quote`（别名 cite）

折叠与嵌套：
```md
> [!tip]+ 默认展开、可手动收起
> 内容一开始可见。

> [!abstract]- 默认收起的摘要
> 点击标题后展开。

> [!question] 外层问题
> > [!todo] 内层行动
> > - [ ] 查数据
```
`+` 默认展开、`-` 默认折叠、不带符号为普通块；嵌套时内层每行多一个 `>`。

#### 表格、代码、公式与图表
```md
| 项目 | 条件 | 结论 |
| --- | --- | --- |
| DAX40 | 开盘前 15 分钟 | 等待结构确认 |
```
表格内含 `|` 的链接或图片尺寸语法需写成 `\|`。
支持带语言标识的代码块、MathJax/LaTex 公式（`\(...\)` 行内、`\[...\]` 独立）、Mermaid 图表。

#### 属性 Properties 与注释
```yaml
---
title: DAX40 交易复盘
date: 2026-08-09
tags: [交易, DAX40, 复盘]
aliases: [DAX 复盘]
status: active
---
```
属性必须位于笔记开头、由两行 `---` 包住。原生类型：文本、列表、数字、勾选框、日期、日期时间、标签。

```md
脚注[^1]与行内脚注^[不用放文末]。
[^1]: 脚注内容。

%% 行内注释（阅读模式隐藏） %%
%%
多行注释。
%%
```

#### 图片并列
```html
<p>
  <img src="图片1路径" height="200" style="object-fit: cover;">
  <img src="图片2路径" height="200" style="object-fit: cover;">
</p>
```

#### 实战笔记模板示例
```md
---
date: 2026-08-09
tags: [交易/DAX40, 复盘]
status: draft
---

## DAX40 交易复盘
> [!abstract] 一句话结论
> 开盘后的第一段波动只观察，不因 FOMO 提前入场。

> [!todo] 下次执行
> - [ ] 标出伦敦开盘前高低点
> - [ ] 单笔风险不超过账户 0.5%

### 交易计划
| 条件 | 动作 |
| --- | --- |
| 结构未确认 | 不交易 |
| 连续两笔亏损 | 停止当日交易 |

### 相关笔记
- [[DAX40 交易系统]]
```

### Execution Steps 落地步骤
1. 不求完美框架，先建好 PARA 四个文件夹
2. 所有新笔记先进 `00_Inbox/Capture`，每天/每周整理一次归入 PARA
3. 积累后为核心兴趣领域建 MOC
4. 笔记末尾固定 `Related` / `See also` 区，专门放跨学科链接

### KISS Summary 简化结论
- **结构**：PARA 放知识，GTD 跑行动，MOC 做连接
- **YAML**：`type` + `moc` + `status-knowledge` + `status`；标签只用 `field/` + `theme/` 双层
- **节奏**：捕获进 Capture 不分类；每日澄清；每周回顾；每月批量清理 seed
- **Warning**：不要追求完美状态标签；不要按学科建深文件夹；不要让 Inbox 长期堆积

### Related Notes 相关笔记
- MOC：[[Learning & Methodology MOC]] · [[MOC Hub]]
- 发布：[[Obsidian Digital Garden 发布到网络 完整流程]]
- 归档旧版：[[Obsidian 组织架构文件规范]]
- 官方文档：[Obsidian Help](https://obsidian.md/help/syntax)
