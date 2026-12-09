---
{"dg-publish":true,"permalink":"/03-resources/ai/bilibili/dsh-go-workbuddy/","title":"DSHGo Workbuddy","tags":["field/ai-tools","theme/toolchain","theme/efficiency"],"dg-note-properties":{"title":"DSHGo Workbuddy","type":["video_note"],"moc":["[[02_Areas/Learning & Methodology/Learning & Methodology MOC]]"],"status":["seed"],"tags":["field/ai-tools","theme/toolchain","theme/efficiency"],"source":"https://www.bilibili.com/video/BV12Esg6TEaw/","author":"哆啦科技小屋","date":"2026-11-17","created":"2026-11-24","duration":"2:33","platform":"bilibili","transcript_source":"asr","markmap":{"initialExpandLevel":3}}}
---


> Related 相关：[[02_Areas/Learning & Methodology/Learning & Methodology MOC\|Learning & Methodology MOC]] · [[03_Resources/测测的AI笔记\|测测的AI笔记]] · [[02_Areas/Learning & Methodology/Magpie 模型网关使用教程\|Magpie 模型网关使用教程]]

### 大的来了！手机养大肥鱼token自由教程，让你的DSHGo和大肥鱼用上免费的Deepseekv4.1flash模型

> [!info] 视频信息
> 哆啦科技小屋 · 时长 2:33 · 发布 2026-11-17 · [原始链接](https://www.bilibili.com/video/BV12Esg6TEaw/)
>
> 用鹅厂 Work 的免费积分（新用户 2000 + 每日签到 100）接入 DeepSeek 模型，让 DSHGo 和大肥鱼免费调用 Deepseek v4.1 flash。

#### 摘要

视频教你在 DSHGo 和大肥鱼两个工具中接入「鹅厂 Work 控制台」的免费积分额度，从而白嫖 Deepseek v4.1 flash 模型。核心链路是：Work 控制台启动本地网关并复制地址 → DSHGo 添加自定义渠道、粘贴网关地址和 API key → 关闭省电策略保证后台保活 → 获取模型并启用。大肥鱼（estbo）同样原理，新增 OpenAI 类型渠道填入同一套地址和 key，再把对话模型切到刚保存的模型即可。实测 13 积分就能调用约 300 万 token，速度正常。

> [!summary] Takeaways
> - Work 新用户送 2000 积分，每日签到再送 100，可免费调 DeepSeek 模型
> - 13 积分 ≈ 300 万 token，速度是正常水平
> - 接入地址 = Work 控制台本地网关地址（去掉前缀中文、删末尾 Pel 加 VE）
> - API key 在 Work 控制台「服务器配置」里复制
> - 省电策略必须改为「无限制」，否则后台无法保活
> - DSHGo 渠道共 18 个模型，只用免费档勾选文本 + 图片即可
> - 大肥鱼（estbo）新增 OpenAI 渠道，用同一套地址和 key

#### 思维导图

```markmap
# 免费接入 DeepSeek
## 积分来源
### 鹅厂 Work 控制台
#### 新用户 2000 积分
#### 每日签到 100 积分
## 接入步骤（DSHGo）
### 启动本地网关
### 添加账号（国内/国际版）
### 复制日志中的地址
### 添加自定义渠道
#### 清理地址（删 Pel 加 VE）
#### 粘贴 API key
### 关闭省电策略（无限制）
### 获取模型 + 勾选文本图片
### 打开思考 + 选择最高强度
## 接入步骤（大肥鱼 estbo）
### 新增 OpenAI 渠道
### 填同一套地址和 key
### 保存并获取模型
### 切换对话模型
## 测试
### 选择思考强度
### 发送任务验证
```

#### 章节导读

| 时间 | 章节 | 概述 |
| --- | --- | --- |
| 00:00 | 积分介绍 | Work 免费积分可调 DeepSeek 模型，13 分 ≈ 300 万 token |
| 00:30 | 网关准备 | Work 控制台启动本地网关、添加账号、复制地址 |
| 00:50 | DSHGo 接入 | 添加自定义渠道、粘贴地址、改地址格式 |
| 01:00 | 获取 API key | Work 控制台服务器配置中复制 key |
| 01:10 | 保活设置 | 省电策略改「无限制」，后台保活 |
| 01:20 | 模型配置 | DSHGo 获取 18 个模型、勾选文本图片、开启思考 |
| 01:40 | 功能测试 | 选最高思考强度、发送任务验证 |
| 02:00 | 大肥鱼接入 | estbo 新增 OpenAI 渠道、同套地址 key、切换对话模型 |

#### 金句 Highlights

> [!quote] ~ 00:00
> 新用户不仅可以获得 2000 积分，每天签到也还可以领取 100 分，而这些积分都可以来调用 DP 中的模型。

> [!quote] ~ 00:05
> 实测消耗 13 分就能用 300 万的 token，而且速度也是正常速度。

> [!quote] ~ 01:10
> 这里把省电策略改为无限制，才能让软件在后台保活。

#### 详细论点

##### 免费额度的来源
- 鹅厂 Work（WorkBuddy）控制台：新用户注册送 2000 积分，每日签到 +100。
- 积分用于调用 DeepSeek 系模型；实测 13 分 ≈ 300 万 token，性价比极高。

##### DSHGo 接入链路
- Work 控制台 → 启动本地网关 → 添加账号（国内/国际版均可）→ 日志长按复制地址。
- DSHGo 左上角菜单 → 设置 → 模型 → 添加自定义渠道：输入名称、粘贴地址。
- 地址需清理：去掉前缀中文、删除末尾 `Pel`、追加 `VE`。
- API key：Work 控制台右下角设置 → 下滑到底 → 服务器配置 → 复制。
- 省电策略改为「无限制」，否则后台被杀、无法保活。
- 回到 DSHGo 粘贴 key → 获取模型（共 18 个）→ 只用免费档则勾选文本 + 图片 → 打开思考并选最高强度 → 保存。

##### 大肥鱼（estbo）接入
- 新增渠道选 OpenAI 类型，地址和 key 与 DSHGo 用同一套。
- 保存并获取模型 → 菜单选择配置文件 → 把对话模型切换为刚保存的模型即可。

#### 个人思考

- [ ] 实测验证 13 积分是否真的能跑约 300 万 token，确认计费规则
- [ ] 评估该渠道稳定性：积分制会不会封号 / 额度突然调整
- [ ] 对比官方 DeepSeek API 与本渠道的成本与速率
- [ ] 记录每日签到路径，养成自动化签到的习惯

#### 完整转录

> [!note]- 完整转录
> **[01:18]** 众所周知，在鹅场的work上，新用户不仅可以获得2000积分，每天签到也还可以领取100分，而这些积分都可以来调用我们DP中的模型up实测消耗13分就能用300万的token，而且速度也是正常速度。那本期视频就教大家在DSH和中接入并使用这些积分。首先你需要准备一个work控制台打开软件，点击启动本地网关，点击账号，然后添加账号。内国际版都可以，这里大家自行添加，比较简单，登录成功后，点击下面的日志，长按复制最后一栏地址，接着打开DSH勾点击左上角菜单，然后点击设置，这里选择模型，点击添加自定义渠道，然后输入一个名称，再把刚刚复制的内容粘贴到这里。删除末尾的Pel添加VE，再去掉前面的中文，只保留地址。。Yeah.然后还需要1个API key。我们回到workbody。点击右下角设置。往下滑到底。上拉一点找到服务器配置。这里就能复制APIK了。复制完后返回。下拉一点找到省电策略。点击进去。这里把省电策略改为无限制，才能让软件在后台保活。再回到DSHgo。粘贴你的APIP，然后点击获取模型。这里共有18个模型。如果你只用gis的话。添加这两个就行。点击保存。
>
> **[02:33]** 然后再次进入自定义渠道。选择模型。勾选文本和图片。は。然后打开思考，请用两个最高到位。最后保存即可。接着我们回到主页测试一下功能。先选择思考强度，阿比一般选择最高。随便发送个任务。在短暂延迟过后，DSH就开始思考工作了。而在estbo中也是同样的原理，点击新增选择第一个open AI这里的地址和API key也都是用刚刚一样的即可。う。填完之后往下滑，点击保存并获取模型。这里就能添加模型了。添加完成后。我们再点击菜单。选择配置文件。然后把对话模型换成刚刚保存的模型就可以了。好了。本期视频内容。就是这些了，阿后续也会探索一些实用有趣的教程，期待你们的关注。

### Related Notes 相关笔记
- 概念：[[02_Areas/Learning & Methodology/Learning & Methodology MOC\|Learning & Methodology MOC]]
- 工具：[[02_Areas/Learning & Methodology/Magpie 模型网关使用教程\|Magpie 模型网关使用教程]] · [[02_Areas/Learning & Methodology/Claudian 接入外部API 教程\|Claudian 接入外部API 教程]]
- 资源：[[03_Resources/测测的AI笔记\|测测的AI笔记]] · [[03_Resources/哔哩哔哩收藏夹整改方案\|哔哩哔哩收藏夹整改方案]]

