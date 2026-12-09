---
{"dg-publish":true,"permalink":"/02-areas/learning-and-methodology/magpie/","title":"Magpie 模型网关 使用教程","tags":["theme/ai-tools"],"dg-note-properties":{"type":["guide"],"moc":["[[02_Areas/Learning & Methodology/Learning & Methodology MOC]]"],"status":["growth"],"tags":["theme/ai-tools"],"title":"Magpie 模型网关 使用教程","date":"2026-11-23"}}
---

Video Tutorial 视频教程：Bilibili 一键搜索 [Magpie](https://search.bilibili.com/all?keyword=Magpie路由)，先看视频再读文字，上手更快
### Magpie 模型网关 使用教程
> 定位：Magpie（`yetone/magpie`，Go / MIT）是一个本地 AI 模型网关，把 Claude、ChatGPT、Copilot、Gemini、Grok、DeepSeek 等供应商的订阅或 API Key 收进一个地址，统一喂给任意 Coding Agent（Codex、Claude Code、Gemini CLI、OpenCode）。核心能力：路由组（routing group）、意图路由（intent routing）、账号 failover、用量与额度跟踪。

Related 相关：[[02_Areas/Learning & Methodology/AI Agent 概念入门：外壳、路由与大模型\|AI Agent 概念入门：外壳、路由与大模型]] · [[02_Areas/Learning & Methodology/Windows CLI 与终端工作流\|Windows CLI 与终端工作流]] · [[02_Areas/Learning & Methodology/Claudian 接入外部API 教程\|Claudian 接入外部API 教程]]

#### Overview 概览
- 网关默认地址 `127.0.0.1:3425`，Web 控制台 `127.0.0.1:3430`
- 同时讲四种 API：OpenAI Chat Completions、OpenAI Responses、Anthropic Messages、Gemini
- 复用你已付费的订阅（Claude / ChatGPT / Copilot / Gemini / Grok），无需重复充值各家 API
- 你在 Codex 环境里看到的 `auto/deepseek-v4-pro`、`auto/glm-5.3` 等 ID，就是经 magpie 路由组派发的模型槽位

<svg xmlns="http://www.w3.org/2000/svg" width="760" height="560" viewBox="0 0 900 560" font-family="'Segoe UI','Microsoft YaHei','PingFang SC',sans-serif">  <rect width="900" height="560" fill="#ffffff"/>  <text x="65" y="28" font-size="15" fill="#6b7280">Agent 外壳 —— 手和眼睛</text>  <g font-size="15" font-weight="bold" fill="#1d4ed8" text-anchor="middle">    <rect x="65" y="40" width="170" height="64" rx="10" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.5"/>    <text x="150" y="78">Codex</text>    <rect x="265" y="40" width="170" height="64" rx="10" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.5"/>    <text x="350" y="78">Claude Code</text>    <rect x="465" y="40" width="170" height="64" rx="10" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.5"/>    <text x="550" y="78">Gemini CLI</text>    <rect x="665" y="40" width="170" height="64" rx="10" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.5"/>    <text x="750" y="78">OpenCode</text>  </g>  <g stroke="#94a3b8" stroke-width="2">    <line x1="150" y1="104" x2="150" y2="180"/>    <line x1="350" y1="104" x2="350" y2="180"/>    <line x1="550" y1="104" x2="550" y2="180"/>    <line x1="750" y1="104" x2="750" y2="180"/>    <line x1="65" y1="180" x2="835" y2="180"/>  </g>  <g fill="#94a3b8">    <path d="M150 180 l-6 -12 h12 Z"/>    <path d="M350 180 l-6 -12 h12 Z"/>    <path d="M550 180 l-6 -12 h12 Z"/>    <path d="M750 180 l-6 -12 h12 Z"/>  </g>  <line x1="450" y1="180" x2="450" y2="250" stroke="#7c3aed" stroke-width="3"/>  <path d="M450 252 l-7 -13 h14 Z" fill="#7c3aed"/>  <text x="465" y="222" font-size="13" fill="#6d28d9">统一 API：OpenAI Chat / Responses · Anthropic · Gemini</text>  <g text-anchor="middle">    <rect x="240" y="250" width="420" height="96" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>    <text x="450" y="284" font-size="20" font-weight="bold" fill="#5b21b6">Magpie 本地网关</text>    <text x="450" y="311" font-size="14" fill="#4c1d95">127.0.0.1:3425 · Web 控制台 :3430</text>    <text x="450" y="332" font-size="13" fill="#6d28d9">路由组 · 意图路由 · 账号 failover · 用量跟踪</text>  </g>  <line x1="450" y1="346" x2="450" y2="390" stroke="#7c3aed" stroke-width="3"/>  <path d="M450 392 l-7 -13 h14 Z" fill="#7c3aed"/>  <g stroke="#94a3b8" stroke-width="2">    <line x1="65" y1="390" x2="835" y2="390"/>    <line x1="150" y1="390" x2="150" y2="414"/>    <line x1="450" y1="390" x2="450" y2="414"/>    <line x1="750" y1="390" x2="750" y2="414"/>  </g>  <g fill="#94a3b8">    <path d="M150 414 l-6 -12 h12 Z"/>    <path d="M450 414 l-6 -12 h12 Z"/>    <path d="M750 414 l-6 -12 h12 Z"/>  </g>  <g text-anchor="middle">    <rect x="35" y="414" width="230" height="80" rx="10" fill="#d1fae5" stroke="#34d399" stroke-width="1.5"/>    <text x="150" y="446" font-size="15" font-weight="bold" fill="#065f46">DeepSeek 深度求索</text>    <text x="150" y="470" font-size="12" fill="#047857">deepseek/deepseek-v4-pro</text>    <rect x="335" y="414" width="230" height="80" rx="10" fill="#d1fae5" stroke="#34d399" stroke-width="1.5"/>    <text x="450" y="446" font-size="15" font-weight="bold" fill="#065f46">GLM 智谱</text>    <text x="450" y="470" font-size="12" fill="#047857">glm/glm-5.3</text>    <rect x="635" y="414" width="230" height="80" rx="10" fill="#d1fae5" stroke="#34d399" stroke-width="1.5"/>    <text x="750" y="446" font-size="15" font-weight="bold" fill="#065f46">Claude · OpenAI · Copilot</text>    <text x="750" y="470" font-size="12" fill="#047857">已有订阅 / API Key 复用</text>  </g>  <text x="65" y="404" font-size="15" fill="#6b7280">模型供应商 —— 大脑</text>  <text x="450" y="525" font-size="14" fill="#4b5563" text-anchor="middle">同一网关直接复用已付费订阅，无需为每个 Agent 重复充值各家 API</text></svg>

#### Install 安装
- 一键脚本：`curl -fsSL https://usemagpie.ai/install.sh | sh`
- 常用 flag：`--gui`（桌面版）、`--tui`（终端界面）、`--proxy http://127.0.0.1:7890`
- 桌面版支持 macOS 12+、Windows 10+、Linux（需 GTK3 + WebKitGTK 4.1）
- Docker：`ghcr.io/yetone/magpie:latest web --addr 0.0.0.0:3430 --no-open`，暴露端口 3425 / 3430
- 启动相关：`magpie serve`（无窗口运行）、`magpie tui`、`magpie daemon install [--web]`、`magpie daemon status`

#### Core Concepts 核心概念
| 概念 | 说明 | 写法 |
| --- | --- | --- |
| Provider 供应商 | 模型来源公司/渠道，如 DeepSeek、智谱、Groq、TypeSafe | `deepseek/`、`groq/` |
| Model ID 模型标识 | 供应商 + 模型名 | `deepseek/deepseek-v4-pro` |
| Subscription 订阅账户 | 同一供应商下可挂多个账号/Key，网关轮换 | 控制台添加 |
| Routing Group 路由组 | 把多个模型打包成一个槽位，Agent 只认这一个 | `group/daily-coding` |
| Rule 规则 | 按意图/长度/图片/推理/Agent 等条件选模型 | 见意图路由 |
| Classifier 意图判断模型 | 每轮判断你的消息命中哪条规则的小模型 | `groq/llama-3.1-8b-instant` |

#### Routing Groups 路由组
- 语法：`group/<id>`，Agent 把路由组当作一个模型槽位绑定
- 路由组可嵌套（Groups can contain groups），请求在成员间按模式分发
- 分发模式对照：

| Mode 模式 | 行为 |
| --- | --- |
| `smart` | 在有额度的订阅里，选最快续费的账号 |
| `order` | 第一个模型直到不能用，再切下一个 |
| `rotate` | 每轮切到下一个成员 |
| `usage` | 按使用量最少的优先 |
| `pace` | 按本周剩余额度按小时摊销，快重置的优先 |
- CLI 示例：`magpie group add "Opus anywhere" models=claude/claude-opus-5-5,copilot/claude-opus-5.5 routing=smart`
- 绑定到 Agent：`magpie claude group/opus-anywhere`

<svg xmlns="http://www.w3.org/2000/svg" width="760" height="470" viewBox="0 0 900 470" font-family="'Segoe UI','Microsoft YaHei','PingFang SC',sans-serif">  <rect width="900" height="470" fill="#ffffff"/>  <g text-anchor="middle">    <rect x="50" y="170" width="170" height="90" rx="12" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.5"/>    <text x="135" y="208" font-size="16" font-weight="bold" fill="#1d4ed8">Agent 请求</text>    <text x="135" y="234" font-size="12" fill="#1e40af">任意模型槽位</text>  </g>  <line x1="220" y1="215" x2="286" y2="215" stroke="#7c3aed" stroke-width="2.5"/>  <path d="M288 215 l-10 -6 v12 Z" fill="#7c3aed"/>  <g text-anchor="middle">    <rect x="290" y="148" width="250" height="134" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>    <text x="415" y="182" font-size="16" font-weight="bold" fill="#5b21b6">group/daily-coding</text>    <text x="415" y="208" font-size="13" fill="#4c1d95">路由组（可嵌套）</text>    <text x="415" y="234" font-size="12" fill="#6d28d9">多个模型打包成 1 个槽位</text>    <text x="415" y="258" font-size="12" fill="#6d28d9">Agent 只认这一个 ID</text>  </g>  <text x="640" y="28" font-size="15" fill="#6b7280">成员 Models 列表</text>  <g stroke="#f59e0b" stroke-width="2">    <line x1="540" y1="200" x2="636" y2="76"/>    <line x1="540" y1="215" x2="636" y2="200"/>    <line x1="540" y1="230" x2="636" y2="324" stroke-dasharray="6 4"/>  </g>  <g fill="#f59e0b">    <path d="M636 76 l-6 -12 h12 Z"/>    <path d="M636 200 l-6 -12 h12 Z"/>    <path d="M636 324 l-6 -12 h12 Z" opacity="0.6"/>  </g>  <g text-anchor="middle">    <rect x="640" y="42" width="230" height="66" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>    <text x="755" y="70" font-size="14" font-weight="bold" fill="#92400e">deepseek/deepseek-v4-pro</text>    <text x="755" y="92" font-size="12" fill="#b45309">主力</text>    <rect x="640" y="166" width="230" height="66" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>    <text x="755" y="194" font-size="14" font-weight="bold" fill="#92400e">glm/glm-5.3</text>    <text x="755" y="216" font-size="12" fill="#b45309">备份</text>    <rect x="640" y="290" width="230" height="66" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="6 4"/>    <text x="755" y="318" font-size="14" font-weight="bold" fill="#92400e">groq/llama-3.1-8b-instant</text>    <text x="755" y="340" font-size="12" fill="#b45309">failover 兜底</text>  </g>  <text x="50" y="400" font-size="15" font-weight="bold" fill="#111827">分发模式 routing=</text>  <g font-size="14" text-anchor="middle">    <rect x="50" y="412" width="110" height="38" rx="19" fill="#eef2ff" stroke="#6366f1"/>    <text x="105" y="436" fill="#3730a3" font-weight="bold">smart</text>    <rect x="170" y="412" width="110" height="38" rx="19" fill="#eef2ff" stroke="#6366f1"/>    <text x="225" y="436" fill="#3730a3" font-weight="bold">order</text>    <rect x="290" y="412" width="110" height="38" rx="19" fill="#eef2ff" stroke="#6366f1"/>    <text x="345" y="436" fill="#3730a3" font-weight="bold">rotate</text>    <rect x="410" y="412" width="110" height="38" rx="19" fill="#eef2ff" stroke="#6366f1"/>    <text x="465" y="436" fill="#3730a3" font-weight="bold">usage</text>    <rect x="530" y="412" width="110" height="38" rx="19" fill="#eef2ff" stroke="#6366f1"/>    <text x="585" y="436" fill="#3730a3" font-weight="bold">pace</text>  </g>  <text x="50" y="466" font-size="12" fill="#6b7280">smart=选最快续费账号 · order=依次切换 · rotate=轮流 · usage=用量最少优先 · pace=按本周额度摊销</text></svg>

#### Intent Routing 意图路由
- 原理：magpie 每轮只在发消息时做一次决定——把编号的意图列表 + 最新用户消息交给分类模型，分类模型只回一个数字
- 规则自上而下匹配，第一条命中规则把对应模型放最前，组内其它模型作为 failover
- 无向量嵌入、无关键词表、无需训练；同消息同意图结果缓存 10 分钟
- 配置前提：路由组至少 2 个模型 + 1 个分类模型；有意图但没分类器的组无法保存
- 分类超时默认 8 秒（可设 8/15/30/60，或 `~/.config/magpie/settings.json` 里 `"classifyTimeout"` 填 1–60）
- 进阶：路由组 effort 设 `auto` 时，Jev（TypeSafe System One）可自动判难度并选 low/medium/high/xhigh

<svg xmlns="http://www.w3.org/2000/svg" width="760" height="520" viewBox="0 0 900 520" font-family="'Segoe UI','Microsoft YaHei','PingFang SC',sans-serif">  <rect width="900" height="520" fill="#ffffff"/>  <g text-anchor="middle">    <rect x="290" y="30" width="320" height="64" rx="12" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.5"/>    <text x="450" y="58" font-size="16" font-weight="bold" fill="#1d4ed8">用户消息</text>    <text x="450" y="80" font-size="12" fill="#1e40af">每轮只在发消息时判断一次</text>  </g>  <line x1="450" y1="94" x2="450" y2="128" stroke="#6b7280" stroke-width="2"/>  <path d="M450 130 l-6 -11 h12 Z" fill="#6b7280"/>  <g text-anchor="middle">    <rect x="250" y="130" width="400" height="88" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>    <text x="450" y="158" font-size="16" font-weight="bold" fill="#5b21b6">Classifier 分类模型</text>    <text x="450" y="182" font-size="13" fill="#4c1d95">groq/llama-3.1-8b-instant</text>    <text x="450" y="204" font-size="12" fill="#6d28d9">只回一个数字 = 命中第几条规则</text>  </g>  <text x="40" y="160" font-size="12" fill="#9ca3af">无嵌入 / 无训练</text>  <text x="40" y="180" font-size="12" fill="#9ca3af">结果缓存 10 分钟</text>  <line x1="450" y1="218" x2="450" y2="250" stroke="#6b7280" stroke-width="2"/>  <path d="M450 252 l-6 -11 h12 Z" fill="#6b7280"/>  <g>    <rect x="130" y="252" width="640" height="178" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>    <text x="150" y="280" font-size="15" font-weight="bold" fill="#92400e">Rules 规则 —— 自上而下匹配，第一条命中者优先</text>    <line x1="150" y1="292" x2="750" y2="292" stroke="#fcd34d" stroke-width="1"/>    <text x="150" y="318" font-size="13" fill="#1f2937">① intent="a quick question" → deepseek/deepseek-v4-flash · effort=low</text>    <text x="150" y="352" font-size="13" fill="#1f2937">② intent="writing or fixing tests" → deepseek/deepseek-v4-pro</text>    <text x="150" y="386" font-size="13" fill="#6b7280">③ 其余请求 → 组内其它模型（failover 兜底）</text>    <text x="150" y="414" font-size="12" fill="#b45309">未命中 → 请求保持原组内模型分发</text>  </g>  <line x1="450" y1="430" x2="450" y2="462" stroke="#059669" stroke-width="2"/>  <path d="M450 464 l-6 -11 h12 Z" fill="#059669"/>  <g text-anchor="middle">    <rect x="200" y="464" width="500" height="48" rx="12" fill="#d1fae5" stroke="#34d399" stroke-width="1.5"/>    <text x="450" y="494" font-size="14" font-weight="bold" fill="#065f46">选中模型放最前 · 同组其它模型做 failover</text>  </g></svg>

#### CLI Cheatsheet 常用命令
- `magpie group rule add coder use=deepseek/deepseek-v4-flash intent="a quick question" classifier=groq/llama-3.1-8b-instant`
- `magpie group rule add coder use=deepseek/deepseek-v4-pro intent="writing or fixing tests"`
- `magpie group rule add coder use=deepseek/deepseek-v4-pro use-effort=low intent="a simple edit"`
- `magpie group rule classifier coder groq/llama-3.1-8b-instant`、`magpie group rule mv coder 3 1`、`magpie group rule rm coder 2`
- 别名：`intent=` 等价 `asks=` / `about=`；`classifier=` 等价 `classify=` / `by=`
- 一键切换 Agent：`magpie claude deepseek/deepseek-v4-pro`、`magpie codex moonshot/kimi-k2.5`
- 保存常用组合：`magpie save cheap` 后 `magpie use cheap`
- 其它：`magpie models`、`magpie provider add ...`、`magpie gateway-key add "Laptop"`、`magpie gateway-key issue --ttl 1h --name sandbox-1 --models office/codex/gpt-5 --tokens 200000`、`magpie settings set redactWords acme,globex`

#### Agent Integration 与 Agent 对接
- magpie 会改写各 Agent 配置文件，把 base_url / token 指向本地网关：
- Claude Code：`~/.claude/settings.json`（`ANTHROPIC_BASE_URL`、`ANTHROPIC_AUTH_TOKEN`）
- Codex：`~/.codex/config.toml`（`[model_providers.magpie]`）
- Gemini：`~/.gemini/settings.json` + `~/.gemini/.env`
- 也支持 OpenCode、Pi、Crush
- 局域网共享：`magpie gateway-key issue ...` 签发限时 Key，远端 `magpie provider add remote-magpie sk-magpie-key-... url=http://192.168.1.20:3425 id=office`

#### Config Files 配置文件
- `~/.config/magpie/settings.json`：全局设置，每次请求重新读取；无窗口时直接改这里
- `~/.config/magpie/providers.json`：供应商、路由组、规则、分类器

#### Tuning Pitfalls 调优注意
- `order` 模式可能让请求滑落到低端免费模型，重要任务慎用
- 图片类规则配 `stays=auto` 可能把对话长期钉在某个多模态模型上
- 在意图规则里加过长的排除条件会大幅拉低命中率（实测从 53% 跌到 7.5%）
- prompt-cache 亲和会让对话一直粘在已匹配模型上，缓存 token 烧得快；规则顺序要把具体意图放前面

#### KISS Summary 简化结论
- 一句话：Magpie = 本地「模型路由网关」，Agent 只认一个槽位，网关帮你选模型、切订阅、做 failover
- 上手三步：安装 → 添加 Provider / 订阅 → 建路由组并 `magpie <agent> group/<id>`
- 高级玩法：意图路由按消息类型自动分流（快问用 flash、写测试用 pro），配 `use-effort` 控推理档位
- 避坑：注意规则顺序、模式选择、缓存亲和

#### Related Notes 相关笔记
- 概念：[[02_Areas/Learning & Methodology/AI Agent 概念入门：外壳、路由与大模型\|AI Agent 概念入门：外壳、路由与大模型]]
- 工具链：[[02_Areas/Learning & Methodology/Windows CLI 与终端工作流\|Windows CLI 与终端工作流]] · [[02_Areas/Learning & Methodology/Claudian 接入外部API 教程\|Claudian 接入外部API 教程]]

#### Caveats 注意
- 不在笔记里写明文 API Key / Token；密钥管理用 `magpie settings set redactWords ...` 或环境变量
- 版本迭代很快（仓库 2026 年 9 月建仓，11 月已 2.9 万 star），命令与文档以 `https://usemagpie.ai/docs` 当前版本为准，本文基于 2026-11-23 资料
