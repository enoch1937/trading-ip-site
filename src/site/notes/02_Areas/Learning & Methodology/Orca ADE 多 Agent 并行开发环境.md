---
{"dg-publish":true,"permalink":"/02-areas/learning-and-methodology/orca-ade-agent/","title":"Orca ADE 多 Agent 并行开发环境","tags":["theme/ai-tools"],"dg-note-properties":{"type":["resource"],"moc":["[[02_Areas/Learning & Methodology/Learning & Methodology MOC]]"],"title":"Orca ADE 多 Agent 并行开发环境","date":"2026-11-26","tags":["theme/ai-tools"]}}
---

## Orca ADE 多 Agent 并行开发环境
> Stably AI 开源桌面 ADE（Agent Development Environment），不内置模型，而是把用户已有订阅的 CLI 编程 agent 组织成舰队；核心是 worktree-first：每个任务一个独立 git worktree，人负责审阅与合并。2026-03 建仓，MIT 协议，迭代极快。
Related 相关：[[02_Areas/Learning & Methodology/AI Agent 概念入门：外壳、路由与大模型\|AI Agent 概念入门：外壳、路由与大模型]] · [[02_Areas/Learning & Methodology/AI 能力分层图鉴：从 LLM 到 Agent\|AI 能力分层图鉴：从 LLM 到 Agent]] · [[02_Areas/Learning & Methodology/Windows CLI 与终端工作流\|Windows CLI 与终端工作流]] · [[02_Areas/Learning & Methodology/Git & GitHub 使用教程\|Git & GitHub 使用教程]]

### 定位：不是 IDE，是 agent 编排层
- **ADE vs Agent IDE**：Cursor / Windsurf / Antigravity / Zed 优化「人写代码、AI 辅助」，单 agent 单工作区；Orca 优化「多 agent 写代码、人监督」，多 worktree 多设备。一次只跑一个 agent 时，worktree 与编排成本收不回来。
- **自带订阅**：不内置模型、不取代编辑器、不取代 git；接入 Claude Code、Codex、OpenCode、Grok、Gemini CLI、Cursor CLI、Copilot 等 25～40+ CLI agent，用用户自己的订阅 / API key。
- **隔离范式**：每个任务自动创建真实 git worktree，共享 git 对象存储（磁盘开销小），agent 互不覆盖，各自独立提交 / PR。

### 核心能力
- **并行 worktree**：同一 prompt 最多分发 5 个 agent「赛马」，完成后并排比结果、择优合并。
- **终端与编辑**：WebGL 终端 + 无限分屏，重启后滚动历史可恢复；类 VS Code 编辑器、自动保存、拖文件/图入提示词。
- **Design Mode**：内嵌 Chromium 点页面元素 → HTML + 计算后 CSS + 裁剪截图喂给 agent（有 source map 可带源文件行号）。
- **diff 审查**：逐行批注回传 agent；失败的检查 / 审查意见同样可转交。
- **任务平台集成**：应用内处理 GitHub PR / Issue / CI、Linear 任务、Jira 抽屉。
- **远程运行**：本地桌面 / SSH worktree / 自托管 Orca 服务器 / 自有云 VM；笔记本关机 agent 仍继续，SSH 断开不杀任务、重连恢复 PTY，支持端口转发。
- **移动伴侣**：iOS / Android 推送通知（完成 / 阻塞 / 请求输入）、手机批准与回复、切账号、看用量。
- **其他**：Computer Use 操作桌面 UI、Orca CLI 脚本化、社区插件、Session Restore。
- **平台**：macOS / Windows / Linux 桌面 + iOS / Android。

### 代价与注意
- 默认以 `--dangerously-skip-permissions` 启动 agent，可在设置改 Manual。
- 同一 prompt 跑多个 agent = 多份订阅 / API 消耗。
- 每个 worktree 需单独装依赖、配 .env、占端口；5 个 agent = 5 份 diff 要审，并行分支合并可能冲突。
- agent 之间**不协作**，只并行不接力；串行接力需 CLI + 自定义脚本。
- 移动端仍偏 beta；桌面关机会让手机端无可控对象（需局域网 / Tailscale / 官方中继）。
- GitHub star 数各评测口径 7 万～12 万不等，以实际仓库为准；未实际安装试用。

### 竞品对比
| 产品 | 形态 / 平台 | 许可 / 价格 | 与 Orca 的差异 |
| --- | --- | --- | --- |
| **Conductor**（Melty Labs, YC S24） | 桌面，仅 macOS | 闭源免费 | 轻量精致；worktree 只复制 git 跟踪文件（不重复 node_modules）、快照回滚、Claude/Codex 双模型同 prompt 对比；不跨平台 |
| **Superset** | 桌面，macOS + Linux（无 Windows） | 源码可见（Elastic License 2.0），Pro $20/人/月 | 口号编排 100+ agent；CLI/SDK/MCP 可编排；Automations、远程、手机在 Pro |
| **T3 Code** | Web + 桌面 + 手机，跨平台 | MIT 免费 | 每会话独立分支、内联 diff 后一键 commit/push/PR、回合检查点回滚；「自带订阅的 Codex App 开源版」，早期 |
| **Paseo** | 本地 daemon + 桌面/Web/手机 | Apache-2.0 免费 | 多端客户端连本地守护进程；v0.11 早期 |
| **Krill** | Rust 原生桌面（无 Electron） | Apache-2.0 | 性能优先：10 终端约 153 MiB，约为 Orca（1.1 GiB）的 1/7；CLI 可编排任务 DAG + 人工决策门；E2EE 手机 PWA |
| **Capy** | 云端 SaaS（非开源） | $20/月起，BYOK | 每 agent 独立 VM，Captain / Build / Review 三角色，过 SOC2；非本地工具 |
| **Vibe Kanban** | 看板（Web / npx） | Apache-2.0 | 卡片拖到 In Progress 即派活；开发公司 Bloop 已于 2026-04 停运，社区维护中 |
| **cmux / Claude Squad / Herdr** | 终端 TUI | 开源免费 | 更轻，仍在终端里；cmux 仅 macOS 且不自动建 worktree；Claude Squad = tmux + worktree |

### 怎么选
- 单 agent：IDE 插件或 CLI 即可，不必上 ADE。
- 2～5 个并行、要隔离审阅：Orca（跨平台、功能最全）或 Conductor（Mac、轻量）。
- 重 GitHub PR 流 + 手机指挥：T3 Code。
- 大规模 / 性能敏感：Superset 或 Krill。
- 终端党：cmux / Claude Squad。
> [!warning] 时效
> 基于 2026-11 官网与第三方评测，未实测；此类工具迭代极快，平台支持与功能以官网 / 仓库为准。WorkBuddy 属通用 AI 工作台，不在本赛道。
### Related Notes 相关笔记
- 概念：[[02_Areas/Learning & Methodology/AI Agent 概念入门：外壳、路由与大模型\|AI Agent 概念入门：外壳、路由与大模型]] · [[02_Areas/Learning & Methodology/AI 能力分层图鉴：从 LLM 到 Agent\|AI 能力分层图鉴：从 LLM 到 Agent]]
- 工具链：[[02_Areas/Learning & Methodology/Windows CLI 与终端工作流\|Windows CLI 与终端工作流]] · [[02_Areas/Learning & Methodology/Git & GitHub 使用教程\|Git & GitHub 使用教程]]
- 索引：[[02_Areas/Learning & Methodology/Learning & Methodology MOC\|Learning & Methodology MOC]]
