---
{"dg-publish":true,"permalink":"/02-areas/learning-and-methodology/ai-agent/","title":"AI Agent 概念入门：外壳、路由与大模型","tags":["theme/ai-tools"],"dg-note-properties":{"type":["guide"],"moc":["[[02_Areas/Learning & Methodology/Learning & Methodology MOC]]"],"title":"AI Agent 概念入门：外壳、路由与大模型","date":"2026-11-22","tags":["theme/ai-tools"]}}
---

### AI Agent 概念入门：外壳、路由与大模型
> 三层独立结构——Agent 工具（外壳）、路由平台（中间商）、大模型（大脑）——通过统一 API 协议自由组合。以 Codex + magpie 接入 DeepSeek/GLM 为例，解释"不充值 OpenAI 也能用模型"。

Related 相关：[[02_Areas/Learning & Methodology/Magpie 模型网关使用教程\|Magpie 模型网关使用教程]] · [[02_Areas/Learning & Methodology/Windows CLI 与终端工作流\|Windows CLI 与终端工作流]] · [[02_Areas/Learning & Methodology/Claudian 接入外部API 教程\|Claudian 接入外部API 教程]]

![Agent-word.png\|800](/img/user/_attachments/Agent-word.png)
#### 三层结构
- **大模型（大脑）**：负责理解、推理、生成，如 GPT、Claude、DeepSeek、GLM
- **Agent 工具（外壳）**：为大模型装"身体"——读写文件、执行终端命令、改代码、管理权限；同一外壳接什么模型就是什么水平。**外壳决定"能做什么"，模型决定"想得多好"**
- **路由平台（中间商）**：如 magpie，桥接各家 API 统一分发，外壳可自由切换"大脑"，并按价格/可用性自动选路

```mermaid
graph LR
    A["Agent 工具（外壳）<br/>Codex / Claude Code / dsh"] --> B["路由平台（中间商）<br/>magpie 等"]
    B --> C1["DeepSeek 模型<br/>供应商：深度求索"]
    B --> C2["GLM 模型<br/>供应商：智谱"]
    B --> C3["GPT 模型<br/>供应商：OpenAI"]
```

#### 核心概念对照表
| 概念 | 类比 | 说明 | 典型例子 |
| --- | --- | --- | --- |
| 大模型 | 大脑 | 负责推理和生成内容 | GPT、Claude、Gemini、DeepSeek、GLM |
| Agent 工具 | 手和眼睛 | 调用模型并操作本地环境的外壳程序 | Codex CLI、Claude Code、Gemini CLI、dsh |
| 供应商 | 出租大脑的公司 | 训练并托管模型、对外提供服务 | OpenAI、Anthropic、深度求索、智谱 |
| API | 电话线 | 外部程序调用模型的网络接口 | OpenAI API、DeepSeek API |
| 路由平台 | 中间商 | 桥接各家 API，统一分发请求 | magpie、各类 API 中转站 |

#### 竞争格局：又做大脑又做外壳
主流公司普遍"模型 + Agent 工具"双线布局，用自家外壳圈住用户进生态；也存在无自研模型的纯第三方外壳。

| 公司 | 自家模型 | 自家 Agent 工具 |
| --- | --- | --- |
| OpenAI | GPT 系列 | Codex CLI |
| Anthropic | Claude 系列 | Claude Code |
| Google | Gemini 系列 | Gemini CLI |
| 深度求索 | DeepSeek 系列 | dsh |
| 智谱 | GLM 系列 | 自家编程工具 |

#### 免费额度：先用起来再付费
注册赠送 / 每日刷新 / 限时免费 → 培养使用习惯后再转化为付费用户。数字普遍变动频繁，一律以各平台控制台为准。

##### AMD Token Factory（重点：每日约 $10，免绑卡）
- **入口**：[developer.amd.com.cn/radeon/tokenfactory](https://developer.amd.com.cn/radeon/tokenfactory)（BETA），底层跑 AMD ROCm GPU，非第三方中转
- **额度**：官方文档示例 `daily_cost_limit_usd: 10`，但注明"仅为示例、各账户不同且随时间变化"；社区/三方实测口径约每日 $10 等值（约 1000 万–1.1 亿 tokens），按北京时间 00:00 自动重置
- **领取**：注册 AMD 中国开发者平台（免绑卡）→ Token Factory 页点任一免费模型 → 生成 `rc-` 开头 API Key
- **端点**：Base URL `https://developer.amd.com.cn/radeon/api/v1`，OpenAI 兼容 + Anthropic 兼容
- **免费模型（动态，以 GET /v1/models 为准）**：DeepSeek-V4-Flash、MiniCPM5-1B、GLM-5.3-Flash、Qwen3.8-Flash-Next 等 Flash/Lite 档
- **限速**：每 Key 30 RPM、每 IP 120 RPM、网关每账户 20 RPM、并发 8；超额返回 429 + Retry-After
- **国际站**：developer.amd.com 据社区称另送一次性 $100 Developer Cloud 算力积分，与 Token Factory 是两个独立产品（未官方证实）

##### 同类免费额度速查
| 平台                       | 注册/登录入口                                                                                               | 免费形式                                                                                    | 备注                                                    |
| ------------------------ | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| 字节火山方舟 Ark               | [console.volcengine.com/ark](https://console.volcengine.com/ark)                                      | 协作奖励计划：个人每模型每日最高 200 万–500 万 tokens，按天重置（需每日申领）；豆包 Lite 等部分模型长期免费                       | 2026-10-08 起 18 个模型退出计划，以控制台为准                        |
| 智谱 BigModel              | [open.bigmodel.cn](https://open.bigmodel.cn)                                                          | GLM-4-Flash-250414、GLM-4.7-Flash、GLM-Z1-Flash 等免费（单价标 0，不送额度）；新用户赠送口径不一（约 100 万–2000 万） | 免费模型有并发上限                                             |
| 硅基流动 SiliconFlow         | [cloud.siliconflow.com](https://cloud.siliconflow.com)（注册官网 [siliconflow.cn](https://siliconflow.cn)） | 注册送 14 元（约合 2000 万 tokens），实名后再得 16 元代金券；9B 以下开源小模型长期免费                                 | 未实名无法生成 API Key；邀请双方各送 2000 万                         |
| 阿里百炼 Model Studio        | [bailian.console.aliyun.com](https://bailian.console.aliyun.com)                                      | 每个新开通模型 100 万 Token、90 天有效，仅华北 2（北京）地域；首次开通合计约 7000 万                                   | 后续新模型上线仍会发免费额度                                        |
| 腾讯混元 TokenHub            | [console.cloud.tencent.com/tokenhub](https://console.cloud.tencent.com/tokenhub)                      | 新用户每个模型 100 万 Tokens、有效 1 年                                                             | 活动截至 2026-12-31                                       |
| 商汤 SenseNova             | [platform.sensenova.cn](https://platform.sensenova.cn)                                                | Token Plan：每 5 小时 1500 次免费调用（Flash-Lite 等轻量模型）                                          | 首月无门槛，之后按滚动积分池公测                                      |
| NVIDIA NIM               | [build.nvidia.com](https://build.nvidia.com)                                                          | 全部模型免费原型，约 40 RPM、不按 token 计费                                                           | 仅限开发/测试用途                                             |
| OpenRouter               | [openrouter.ai](https://openrouter.ai)                                                                | 免费模型 20 RPM、50 次/天；累计买满 $10 后升至 1000 次/天                                                | 免费模型数量动态，UTC 日重置                                      |
| Groq                     | [console.groq.com](https://console.groq.com)                                                          | 免费层约 30 RPM、1000 次/天（gpt-oss-120b、Qwen3.8 27B 等）                                        | 超限返回 429，不自动扣费                                        |
| Cerebras                 | [cloud.cerebras.ai](https://cloud.cerebras.ai)                                                        | 新账户 $5 试用额度（30 天过期）                                                                     | 无永久免费层，限额以控制台为准                                       |
| Google Gemini（AI Studio） | [aistudio.google.com](https://aistudio.google.com)                                                    | Flash 系列免费（3.8 / 3.6 / 3.5-Flash-Lite 等）                                                | 限额按项目显示，官方不再公开数值；免费层数据用于改进 Google 产品；大陆不可用            |
| Cloudflare Workers AI    | [dash.cloudflare.com](https://dash.cloudflare.com)                                                    | 每日 10000 Neurons，00:00 UTC 重置                                                           | 全账号共享的小额推理额度                                          |
| Mistral La Plateforme    | [console.mistral.ai](https://console.mistral.ai)                                                      | Experiment 免费档默认开启（原型测试用），月约 10 亿 tokens（三方口径）                                          | 免信用卡、需手机验证；数据默认可能用于训练，可在 Privacy 关闭；限额见 Admin Console |

##### 已取消 / 收紧的福利
- **Together AI**（[together.ai](https://www.together.ai)）：$25 注册额度已取消，官方明确无免费试用，首次充值最低 $15
- **GitHub Models**（[github.com/models](https://github.com/models)）：已于 2026-07-30 全量退役（迁往 Microsoft Foundry Models，改为按 Azure 订阅计费）
![Token 福利|800](https://sharx.oss-cn-heyuan.aliyuncs.com/20261124175031365.png)


> [!warning] 免费额度注意事项
> - 政策变动极频繁，数字以各平台控制台实时页面为准
> - 多为"试用/原型"用途，注意限速、并发与稳定性
> - 同一 OpenAI 兼容端点可接多家 Key，用 magpie 等路由按价格/可用性自动选路

#### 实际案例：Codex + magpie + 第三方模型
- 请求路径对比：
```
官方路径：  Codex → OpenAI 官方 API → 消耗自己的账号额度
中转路径：  Codex → magpie 路由 → 由 magpie 决定转发到哪家模型
```
- 为什么未充值 OpenAI 也能用：接 DeepSeek/GLM 路由组时调的是第三方模型，与 OpenAI 无关；选 GPT 类时走 magpie 账号池。费用由 magpie 侧结算（免费/试用/共享渠道），本机 OpenAI 余额不影响
- 一次完整请求：Codex 输入任务 → 外壳打包上下文 → magpie 选上游 → 经 API 发往目标模型 → 返回结果 → Codex 展示并按权限执行文件/命令操作

> [!warning] 使用第三方路由的注意事项
> - **隐私**：代码与对话先经路由平台服务器再转发
> - **稳定性**：渠道可用性与速度取决于运营方
> - **模型真伪**：中转渠道存在标注与实际不符的可能
> - **切换回官方**：模型列表选"默认"或断开路由即可恢复

#### 底层逻辑：协议统一
各家 API 普遍兼容 OpenAI 接口规范，模型如同"可互换零件"，三层各自独立、任意组合——这是整套生态能成立的根本原因。

#### Related Notes 相关笔记
- 概念：[[02_Areas/Learning & Methodology/Magpie 模型网关使用教程\|Magpie 模型网关使用教程]]
- 工具链：[[02_Areas/Learning & Methodology/Windows CLI 与终端工作流\|Windows CLI 与终端工作流]] · [[02_Areas/Learning & Methodology/Claudian 接入外部API 教程\|Claudian 接入外部API 教程]]
- 规范：[[AGENTS\|AGENTS.md]]
