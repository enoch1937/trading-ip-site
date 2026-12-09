---
{"dg-publish":true,"dg-permalink":"learning/ai-stack-guide","permalink":"/learning/ai-stack-guide/","title":"AI 能力分层图鉴：从 LLM 到 Agent（公司 · 产品 · 工具）","tags":["field/learning","theme/ai-tools"],"dg-note-properties":{"type":["guide"],"moc":["[[02_Areas/Learning & Methodology/Learning & Methodology MOC]]"],"title":"AI 能力分层图鉴：从 LLM 到 Agent（公司 · 产品 · 工具）","status":["growth"],"tags":["field/learning","theme/ai-tools"],"created":"2026-11-23"}}
---

### AI 能力分层图鉴：从 LLM 到 Agent（公司 · 产品 · 工具）
Related: [[02_Areas/Learning & Methodology/AI Agent 概念入门：外壳、路由与大模型\|AI Agent 概念入门：外壳、路由与大模型]] ·  [[03_Resources/Agent-LLM-API Key\|Agent-LLM-API Key]] · [[02_Areas/Learning & Methodology/Learning & Methodology MOC\|Learning & Methodology MOC]]
> [!abstract] 摘要
> 依据通义时间 / 通义实验室科普视频（"AI 怎么从聊聊天开始变强"）的六层能力图整理：LLM 会回应 → 记忆会记住 → RAG 会查资料 → Function Calling / MCP 会做事 → Agent 会主动做事 → Skill / Harness 做得又好又稳。本文把每层拆开，列出代表公司、产品与工具的作用，作为 AI 行业选型速查。内容为 2026-11 快照，产品迭代快，以官方为准。

### Overview 总览
| 层级 | 英文 | 一句话能力 | 关键技术 / 标准 |
| --- | --- | --- | --- |
| 1 对话 | LLM + Token + prompt | 能听懂你的话并回应 | 大语言模型、Token、提示词 |
| 2 记忆 | Context + memory | 能记住前面说过的话 | 上下文窗口、长期记忆 |
| 3 检索 | RAG | 能查到本地资料 | 向量化、知识库、Embedding |
| 4 工具 | Function Calling + MCP | 能真的帮你做事 | 函数调用、模型上下文协议 |
| 5 自主 | Agent | 主动执行任务 | 规划-行动-观察循环、多步骤任务 |
| 6 质量 | Skill + Harness | 做的又好又稳妥 | SKILL.md、Agent 外壳、渐进式加载 |

### Layer 1 — LLM + Token + prompt 对话
LLM（Large Language Model）负责"听懂并回应"：Token 是模型读写的最小单位，prompt 是你给模型的任务说明。这一层解决"能不能聊天"，是其他五层的地基。

| 公司 | 代表产品 |
| --- | --- |
| OpenAI | GPT 系列 + ChatGPT |
| Anthropic | Claude 系列 + Claude.ai |
| Google | Gemini 系列 + Gemini App |
| Meta | Llama（开源） |
| xAI | Grok |
| Mistral | Mistral / Le Chat |
| 深度求索 | DeepSeek 系列 + 官方 App |
| 智谱 | GLM 系列 + 智谱清言 |
| 月之暗面 | Kimi + Kimi 智能助手 |
| 阿里云 | 通义千问 Qwen + 通义 App（本图来源） |
| 百度 | 文心 ERNIE + 文小言 |
| 字节跳动 | 豆包 Doubao + 豆包大模型 |
| MiniMax | MiniMax / 海螺 AI |
| 腾讯 | 混元 Hunyuan |
工具作用：模型聚合平台（OpenRouter、硅基流动 SiliconFlow）统一各家 API，让上层产品可切换不同"大脑"。

### Layer 2 — Context + memory 记忆
Context 指单次对话内可携带的历史信息；Memory 指跨会话的长期记忆。这一层让 AI 从"每次都是陌生人"变成"记得你这个人"。

| 公司 / 项目 | 产品与作用 |
| --- | --- |
| OpenAI | ChatGPT 跨会话 Memory，记住偏好与事实 |
| Anthropic | Claude Memory + Project Knowledge（项目知识库） |
| Google | Gemini 记忆功能，超长上下文（百万级 Token） |
| Mem0 | 开源长期记忆层，供自建 Agent 调用 |
| Letta（MemGPT） | 给 LLM 装"虚拟内存"的 Agent 框架 |
| Zep | 面向企业的会话记忆服务 |
工具作用：把"上下文塞不下"的旧信息压缩、存储、按需召回，控制 token 成本。

### Layer 3 — RAG 检索增强生成
RAG（Retrieval-Augmented Generation）先把本地文档切片 → 向量化入库 → 提问时检索相关片段 → 拼进 prompt 让 LLM 作答。解决"AI 只会聊天、查不到你自己的资料"。

| 公司 / 项目 | 产品与作用 |
| --- | --- |
| Google | NotebookLM：上传资料后问答、生成笔记/播客 |
| Notion | Notion AI Q&A：直接问工作区内容 |
| OpenAI | ChatGPT 文件上传 + 联网检索 |
| Perplexity | 联网实时检索的问答引擎 |
| 阿里云 | 百炼 Model Studio：托管 RAG 与 MCP 服务 |
| Dify / RAGFlow / FastGPT | 开源 RAG 应用平台：可视化搭知识库问答 |
| LangChain / LlamaIndex | RAG 编排框架，连接模型与向量库 |
| Pinecone / Milvus / Qdrant / Chroma / Weaviate / pgvector | 向量数据库：存 Embedding、做相似度检索 |
工具作用：决定 AI 回答"能不能引用你的私有资料"，是企业知识库的核心层。

### Layer 4 — Function Calling + MCP 工具调用
Function Calling 让模型输出结构化调用参数，由程序执行真实动作（查天气、下单、读写系统）。MCP（Model Context Protocol）是 Anthropic 2024-11 开源的连接标准，2025-12 捐给 Linux 基金会 Agentic AI Foundation，OpenAI / Google / Microsoft / 阿里均支持。

| 公司 | 产品与作用 |
| --- | --- |
| Anthropic | 发起 MCP；Claude 原生 Tool Use |
| OpenAI | 首创 Function Calling；ChatGPT 支持 MCP（2025-09） |
| Google | Gemini 支持 MCP；托管 MCP Servers（Analytics、BigQuery 等） |
| Microsoft | Copilot / Copilot Studio 支持 MCP |
| 阿里云 | 百炼"一键 MCP"（2026-08）：一个 Key 用全部合作方 MCP |
| MCP 生态 | 官方注册表 2 万+ Server（GitHub、Notion、Slack、高德等） |
工具作用：把 AI 从"说话"变成"动手"——能真正操作外部系统；MCP 是工具之间的 USB-C 接口。

### Layer 5 — Agent 智能体
Agent 在 LLM 外再加"规划 → 调用工具 → 观察结果 → 再行动"的循环，可自主完成多步任务。

| 公司 | 产品与作用 |
| --- | --- |
| OpenAI | Operator、Codex、ChatGPT Agents / Tasks |
| Anthropic | Claude Code、Computer Use（操作电脑） |
| Google | Project Mariner、Gemini CLI、Agentspace |
| Microsoft | Copilot Studio / Copilot Actions |
| Cognition | Devin：全能软件工程师 Agent |
| Manus / Genspark | 通用任务 Agent 平台 |
| 字节跳动 | 扣子 Coze：低代码搭 Agent |
| 阿里云 | 通义 App 智能体、Qoder、ModelStudio Agent |
| 框架 | LangGraph、AutoGen、CrewAI、Dify、n8n：编排 Agent 流程 |
工具作用：从"你问一步它答一步"升级为"给它目标，它自己拆解执行"；适合流程自动化、批量操作。

### Layer 6 — Skill + Harness 技能与外壳
Skill 是可复用能力包：一个文件夹 + `SKILL.md`（含 name / description）+ 脚本/参考资料，按需才加载进上下文。Anthropic 2025-12-18 将 SKILL.md 开放为标准（agentskills.io），Codex CLI、Cursor、Gemini CLI 等 30+ 平台支持。Harness 指承载 Agent 运行的外壳（CLI / IDE / 运行环境），配合 AGENTS.md / CLAUDE.md 指令文件约束行为。

| 公司 | 产品与作用 |
| --- | --- |
| Anthropic | Claude Code + Agent Skills；首个开放 SKILL.md 标准 |
| OpenAI | Codex CLI + Responses API；官方 Agent Kit |
| Google | Gemini CLI：原生支持 SKILL.md 渐进式加载 |
| Microsoft | GitHub Copilot / VS Code 支持 Agent Skills |
| 社区 | OpenCode、OpenClaw、Hermes、goose、Cursor、Windsurf 等外壳 |
| 技能市场 | ClawHub、SkillsMP、LobeHub 等：下载即用的能力包 |
工具作用：Skill 让"会做一件事的经验"沉淀成可复用包，Harness 决定执行环境与稳定性；二者解决"做得好、做得稳"。

### 企业格局一览（2026-11）
| 公司 | 模型 | Agent 外壳 | 协议/标准布局 |
| --- | --- | --- | --- |
| OpenAI | GPT 系列 | Codex CLI / ChatGPT | MCP 支持、Agent Kit |
| Anthropic | Claude 系列 | Claude Code | MCP 发起者、SKILL.md 标准 |
| Google | Gemini 系列 | Gemini CLI | MCP + A2A 双协议 |
| Microsoft | OpenAI 模型为主 | Copilot / VS Code | MCP、Agent Skills 支持 |
| Meta | Llama（开源） | 生态开源为主 | 开源模型路线 |
| 阿里云 | 通义千问 Qwen | 百炼 / Qoder | 一键 MCP、ModelStudio |
| 深度求索 | DeepSeek | dsh | 开源模型 + 低价 API |
| 智谱 | GLM | 智谱清言 | MCP 支持 |
| 字节跳动 | 豆包 Doubao | 扣子 Coze | Agent 低代码平台 |
| 百度 | 文心 ERNIE | 文小言 / 千帆 | MCP 支持 |

### KISS Summary 简化结论
- 六层本质：会聊（LLM）→ 会记（Memory）→ 会查（RAG）→ 会做（Function Calling / MCP）→ 会主动做（Agent）→ 做得稳（Skill / Harness）
- 三条主线：模型能力（LLM / Memory）、连接能力（RAG / MCP）、执行能力（Agent / Skill / Harness）
- 选型口诀：要私有知识问答用 RAG；要真实操作外部系统用 Function Calling / MCP；要长期自主跑任务用 Agent + Skill
- 公司对照：同一家公司通常模型、外壳、协议三线全押；开源力量（Llama、DeepSeek、Dify、LangChain）压低选型成本
- Warning：MCP / Agent 仍在快速演进，企业落地前重点检查认证、权限与数据安全（注册表内大量 Server 无认证）

### Related Notes 相关笔记
- 概念：[[02_Areas/Learning & Methodology/AI Agent 概念入门：外壳、路由与大模型\|AI Agent 概念入门：外壳、路由与大模型]]
- 工具：[[30分钟快速了解NotebookLM\|30分钟快速了解NotebookLM]] · [[02_Areas/Learning & Methodology/Obsidian Digital Garden 发布到网络 完整流程\|Obsidian Digital Garden 发布到网络 完整流程]]
- 资源：[[03_Resources/Agent-LLM-API Key\|Agent-LLM-API Key]] · [[02_Areas/Learning & Methodology/Learning & Methodology MOC\|Learning & Methodology MOC]] · [[01_Projects/MOC Hub\|MOC Hub]]
