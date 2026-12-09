---
{"dg-publish":true,"dg-permalink":"wechat-miniprogram-token-codex","permalink":"/wechat-miniprogram-token-codex/","title":"微信小程序成长计划半年 Token 领取与 Codex 接入教程","tags":["field/learning","theme/ai-tools"],"dg-note-properties":{"type":["guide"],"moc":["[[02_Areas/Learning & Methodology/Learning & Methodology MOC]]"],"status-knowledge":["evergreen"],"status":["P active"],"tags":["field/learning","theme/ai-tools"],"title":"微信小程序成长计划半年 Token 领取与 Codex 接入教程","created":"2026-11-27 12:34","updated":"2026-11-27 12:34"}}
---



## 微信小程序成长计划半年 Token 领取与 Codex 接入教程

> [!abstract]+ 一句话结论
> 能领的是「小程序成长计划」赠送的**个人版资源点套餐**（4 万点/月，6 个月）；**10 亿 Token 包只能用于小程序/云开发控制台，不能给 Codex 用**。Codex 要走「CloudBase 网关 → Magpie → Codex」，扣的是资源点。

### Related Links
- 工具链：[[02_Areas/Learning & Methodology/Magpie 模型网关使用教程\|Magpie 模型网关使用教程]] · [[02_Areas/Learning & Methodology/AI Agent 概念入门：外壳、路由与大模型\|AI Agent 概念入门：外壳、路由与大模型]] · [[03_Resources/Agent-LLM-API Key\|Agent-LLM-API Key]]
- MOC：[[02_Areas/Learning & Methodology/Learning & Methodology MOC\|Learning & Methodology MOC]]

### 0. 先分清两种额度

| 额度 | 来源 | 能用在哪 | Codex 能否使用 |
| --- | --- | --- | --- |
| 10 亿 Token 生文包 | 小程序成长计划 | 小程序基础库、小程序发起的云函数/云托管、云开发控制台 | ❌ 官方治理公告明确把 Codex / Claude Desktop / WorkBuddy / HTTP 直调列为非允许来源 |
| 资源点套餐 4 万点/月 × 6 个月 | 随报名赠送的个人版云开发套餐 | 云开发一切 AI 调用，含外部 AI 工具经 API Key 调用 | ✅ 本教程走的就是它 |

> [!warning] 不要试图绕过来源限制消耗 10 亿包
> 官方已收紧抵扣并会暂停违规账号权限。视频里「4 万点 ≈ 4000 万 token」只是按低价模型粗算，实际按模型单价折算，1000 点约 1 元，以控制台用量为准。

### 1. 领取（截止 2026-12-31）

1. 准备一个**正式注册**的微信小程序（测试号通常不行；主体信息完备）。
2. 登录 `mp.weixin.qq.com` → **行业能力 → 小程序成长计划 → 参与计划 → 云开发资源及混元免费 Token → 领取**。
3. 没有云开发环境就按提示新建；已有腾讯云账号建议先在腾讯云账号信息页绑定小程序，避免系统另建账号。报名时只能选**微信云开发环境**。
4. 限制：一个小程序只能参与一次，报名后不能换腾讯云账号或环境。若报「已达优惠限额 / 大客户身份 / 需充值 1000 元」，属账号风控或资格校验，换小程序或走官方工单，别反复硬试。
5. 注册邮箱收不到验证码：先把 `weixinteam@tencent.com` 加联系人/白名单，用 Gmail 全库搜索 `in:anywhere from:weixinteam@tencent.com`；仍收不到就直接换 QQ / 163 邮箱。邮箱会成为以后小程序的登录账号，别用临时邮箱。

---

### 2. 云开发控制台准备（已更正）

> [!failure] 这里是最容易走错的地方
> 旧版流程写「环境管理 → API Key」是不准的。实际入口是左侧菜单 **AI → 快速开始**，点进去后才会出现 **API Key** 页面，而且必须选 **服务端 API Key**，不是客户端 Key。

1. 打开云开发控制台 `https://tcb.cloud.tencent.com/dev`，用微信公众平台账号登录，右上角切到报名的小程序环境。
2. 点顶部环境名的下拉箭头，核对**完整环境 ID**。本机实测为 `innovative-pelican-d9chu156216b6`（非密钥，可记录）。控制台顶部只显示前半截 `innovative-pelican`，别把显示名当环境 ID。
3. 确认套餐是**个人版 + 资源点套餐**，资源点显示 `0 / 40000`，且环境未欠费、未隔离。
4. 左侧菜单 **AI → 快速开始** → 进入后出现的 **API Key** 页面 → 选择 **服务端 API Key** → 创建并复制。Key 通常只完整显示一次，没保存就重新建一个。
5. 左侧菜单 **AI → 生文模型**，勾选要用的模型。经实测，能走外部 API + 资源点抵扣的只有：

| 模型 ID | 外部 API 调用 | 说明 |
| --- | --- | --- |
| `hy4-flash` | ✅ 首选 | 1M 上下文，支持工具调用、图片理解 |
| `hy4` | ✅ | 1M 上下文，支持工具调用 |
| `hy3` | ✅ | 256k 上下文 |
| `deepseek-v4.1-flash` / `-1017` / `deepseek-v4-flash` | ❌ 403 模型未开启套餐抵扣 | 属于成长计划 10 亿体验模型，只能小程序内调用 |
| `hy4-preview` | ❌ 403 | 且 2026-12-07 下线 |

6. 网关地址（`<ENV_ID>` 换成第 2 步核对的完整 ID）：

```text
https://<ENV_ID>.api.tcloudbasegateway.com/v1/ai/cloudbase
```

7. 先用 curl 冒烟测试，把问题挡在 Magpie 之前（`<SERVER_API_KEY>` 用第 4 步的服务端 Key 替换，别写进笔记）：

```bash
curl "https://<ENV_ID>.api.tcloudbasegateway.com/v1/ai/cloudbase/chat/completions" \
  -H "Authorization: Bearer <SERVER_API_KEY>" -H "Content-Type: application/json" \
  -d '{"model":"hy4-flash","messages":[{"role":"user","content":"回复OK"}]}'
```

---

### 3. Magpie 添加供应商（含完整排错过程）

#### 3.1 GUI 正确填法

供应商 → 添加供应商 → 自定义 / 任意兼容 URL（OpenAI 兼容）：

| 字段                  | 值                                                            |
| ------------------- | ------------------------------------------------------------ |
| 名称                  | `cloudbase-growth`                                           |
| Base URL            | `https://<ENV_ID>.api.tcloudbasegateway.com/v1/ai/cloudbase` |
| API 密钥              | 第 2 步复制的**服务端 API Key**，粘贴到「API 密钥」框                         |
| 模型                  | 手动填 `hy4-flash,hy4,hy3`（逗号分隔）                                |
| 证书不校验 / 只在有代理的网络中开启 | 都不用勾                                                         |

然后点「检测协议」，只看 **OpenAI 兼容** 那行是否变绿；再点「逐个检测已选模型」「试试用模型」，最后点「添加」。

#### 3.2 为什么自己手动填时一直「没有可用的模型」

本次实操中 GUI 失败，不是 URL 或密钥错，而是下面几件事叠在一起：

1. **API 密钥框当时是空的**。截图里显示的还是占位提示「粘贴 API 密钥」，下方灰字明确写着「没有响应，且还没有填写 API 密钥：请在「API 密钥」中粘贴密钥后再检测」。复制了不等于粘贴进去了。
2. **模型框也是空的**。四行红字「没有可用的模型：请填写一个供应商提供的模型…」是 Magpie 的**本地校验提示**，不是四个协议都连不上——它手里没有任何模型 ID，自然没法逐条探测。
3. **CloudBase 不支持模型列表发现**。实测 `GET .../v1/ai/cloudbase/models` 返回 403（`Unsupported model in group cloudbase`）。所以就算填了 Key，点「获取模型」也拉不出东西，必须在模型框**手动敲模型 ID**。
4. **控制台勾选 ≠ Magpie 模型列表**。控制台勾选是让 CloudBase 侧允许调用；Magpie 是另一套模型清单，必须显式暴露。
5. **按视频填 DeepSeek 也会失败**。那些模型从外部 API 调用一律 403「模型未开启套餐抵扣」，只能用 `hy4-flash` / `hy4` / `hy3`。
6. **长随机 ID 千万别凭截图手敲**。本次排错时发现环境 ID 曾被误抄成 `innovative-pelican-d9chu162f6b6`（漏掉一个 `5`、把 `1` 看成 `f`），正确 ID 是 `innovative-pelican-d9chu156216b6`，直接导致 `404 INVALID_ENV`。校验方法：API Key 是 JWT，解码 payload 看 `aud` 字段，它就是真实环境 ID。**从控制台复制原样，不要肉眼转录**。

#### 3.3 CLI 配置（本次实际采用，绕过 GUI 前置条件）

Magpie 本机装了命令行工具，路径按实际替换：

```bash
M='/d/Programs/magpie/magpie.exe'   # Windows Git Bash 路径示例

# 1) 建供应商（密钥先用占位符，避免明文落进命令历史）
"$M" provider add cloudbase-growth \
  id=cloudbase-growth \
  url=https://<ENV_ID>.api.tcloudbasegateway.com/v1/ai/cloudbase \
  key=PLACEHOLDER \
  models=hy4-flash,hy4,hy3

# 2) 从剪贴板读真实 Key 写入，不要在对话/日志里打印
#    PowerShell: $k=(Get-Clipboard -Raw).Trim(); & 'D:\Programs\magpie\magpie.exe' provider key cloudbase-growth $k

# 3) 固定暴露模型与协议
"$M" provider models cloudbase-growth hy4-flash hy4 hy3
"$M" model api cloudbase-growth/hy4-flash chat
"$M" model api cloudbase-growth/hy4 chat
"$M" model api cloudbase-growth/hy3 chat

# 4) 验证
"$M" provider test cloudbase-growth
```

实测输出：`✓ chat · 2490 ms · hy4-flash`。

#### 3.4 Codex 切换与验证

```bash
magpie codex cloudbase-growth/hy4-flash
```

- **必须完全重启 Codex 并开新会话**，Codex 只在启动时读模型列表；`/model` 确认已切换。
- Magpie 网关常驻 `127.0.0.1:3425`，Magpie 退出后 Codex 连不上。
- 本机代理（Clash / Surge）要给 `127.0.0.0/8` 和 `::1/128` 加 DIRECT，否则本地网关请求被截走，表现为 502 且 Magpie 路由页无记录。
- 端到端验证：直接打一次本地网关的 Responses 接口，应返回 200：

```bash
curl http://127.0.0.1:3425/v1/responses \
  -H "Authorization: Bearer magpie" -H "Content-Type: application/json" \
  -d '{"model":"cloudbase-growth/hy4-flash","input":"只回复 OK","stream":false}'
```

- 最后到云开发控制台 → 套餐用量 → 用量明细，确认资源点下降。**10 亿包余额不动是正常的**。

---

### 4. 排错对照表

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| `404 Env invalid` | 环境 ID 写错 / 环境隔离 / 欠费 | 用 JWT `aud` 或控制台下拉列表核对完整 ID；确认套餐正常 |
| `403 模型未开启套餐抵扣` | 填了体验模型（DeepSeek 系列等） | 换 `hy4-flash` / `hy4` / `hy3` |
| `401 Unauthorized` | Key 错、过期，或 Key 不属于这个环境 | 重新创建服务端 API Key |
| Magpie 四行全红「没有可用的模型」 | Key 框或模型框为空；CloudBase 无模型列表接口 | 粘贴 Key + 手动填模型 ID；不用管其他协议行 |
| 切了模型 Codex 不认 | Codex 没重启 | 完全重启 Codex + 新会话 |
| 502 且 Magpie 路由页无记录 | 本地请求被系统代理截走 | 代理加 `127.0.0.0/8` DIRECT |
| 资源点不下降 | 环境不是资源点套餐，或调用没走到该环境 | 核对环境与套餐类型 |

### 5. 合规与密钥安全

- 网关只留本机使用，不要开局域网共享，不要把 API Key 交给别人。
- 笔记里只写占位符，不写明文 Key；本次已在 [[03_Resources/Agent-LLM-API Key\|Agent-LLM-API Key]] 中发现并脱敏一处残留明文 Key，**该 Key 应视为已泄露，需到云开发控制台轮换**。
- 官方参考：[小程序成长计划](https://docs.cloudbase.net/ai/ai-inspire-plan) · [调用来源治理公告](https://docs.cloudbase.net/ai/ai-inspire-plan-usage-governance) · [AI 工具接入](https://docs.cloudbase.net/ai/quickstart/ai-tools)

### KISS Summary 简化结论
- 领的是资源点，不是 10 亿包；10 亿包进不了 Codex。
- 控制台入口是 **AI → 快速开始 → API Key → 服务端 API Key**，不是「环境管理 → API Key」。
- Magpie 必须**手动填模型 ID**，CloudBase 没有可用模型列表接口；GUI 红字多为本地校验。
- 用 `hy4-flash`，Codex 重启后生效；长随机 ID 从剪贴板复制，别手敲。

### Related Notes 相关笔记
- 网关：[[02_Areas/Learning & Methodology/Magpie 模型网关使用教程\|Magpie 模型网关使用教程]]
- 密钥索引：[[03_Resources/Agent-LLM-API Key\|Agent-LLM-API Key]]
- MOC：[[02_Areas/Learning & Methodology/Learning & Methodology MOC\|Learning & Methodology MOC]]
