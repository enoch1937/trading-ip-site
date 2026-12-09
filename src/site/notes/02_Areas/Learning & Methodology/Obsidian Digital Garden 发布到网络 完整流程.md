---
{"dg-publish":true,"permalink":"/02-areas/learning-and-methodology/obsidian-digital-garden/","tags":["field/learning","theme/obsidian","theme/workflow","theme/instruction-manual"],"dg-note-properties":{"type":["guide"],"moc":["[[02_Areas/Learning & Methodology/Learning & Methodology MOC]]"],"status-knowledge":["growth"],"status":["P active"],"tags":["field/learning","theme/obsidian","theme/workflow","theme/instruction-manual"],"created":"2026-11-23"}}
---


### Obsidian Digital Garden 发布到网络 完整流程
Related: [[02_Areas/Learning & Methodology/Learning & Methodology MOC\|Learning & Methodology MOC]] · [[02_Areas/Learning & Methodology/Obsidian 使用手册\|Obsidian 使用手册]]
把 Obsidian 笔记通过 **Digital Garden 插件 + GitHub + Cloudflare Pages** 发布成公开网站。本文档为 2026-11 实测版本：插件 2.78（带 Publication Center 提示）、新版 Cloudflare 界面。部署只做一次，之后每次发布只是"在 Obsidian 按一下"。

> [!warning]+ 中国网络
> 发布时插件直连 GitHub API（`api.github.com`），国内经常卡住。卡在"发布中" → `Esc` 取消 → 开代理/VPN 重试。

### Overview 总览
| 环节 | 工具 | 频率 |
| --- | --- | --- |
| 写笔记 + 标记发布 | Obsidian（`dg-publish: true`） | 每次 |
| 推送笔记 | Digital Garden 插件 → GitHub 仓库 | 每次（自动） |
| 构建网站 | Cloudflare Pages 监听 GitHub | 每次（自动） |
| 一次性部署 | 建仓库 + 配 token + 一键部署 | **只做一次** |

原理：插件是"推送器"，GitHub 仓库存笔记，Cloudflare Pages 把仓库渲染成网站。GitHub 一变，Pages 自动重建，约 1 分钟后网站更新。

### Step 0 前置条件
- [ ] Obsidian 已安装并**启用** Digital Garden 插件（本库已装好，设置 → 第三方插件确认开启）
- [ ] 一个 GitHub 账号
- [ ] 一个 Cloudflare 账号（免费，可 "Continue with GitHub" 登录）

### Step 1 建 GitHub 仓库（一次性）
1. 打开官方模板仓库：从插件文档 [docs.forestry.md](https://docs.forestry.md/) 进入；当前模板由 `sleeksltd/digitalgarden` 提供（曾用名 `oleeskild/digitalgarden`）
2. 点 **Use this template** → **Create a new repository**
3. 仓库名随意，实测用 `Obsidian-Digital-Garden`；**可见性设为 Private**（私有照样能部署，笔记源文件不公开）
4. 创建完成，记下仓库地址

> [!tip]+ 仓库名可以随时改
> GitHub → Settings → 顶部 Rename。改名不影响 Cloudflare 连接和 token（token 按仓库 ID 绑定）；只需同步改 Obsidian 插件里的 **Repository** 字段（大小写也要一致）。

### Step 2 生成 GitHub Fine-grained Token（一次性）
1. GitHub → 头像 → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**
2. 设置：
   - **Expiration**：90 天或直接 1 年（GitHub 上限 1 年）。到期只需重新生成 + 粘贴替换，2 分钟，其余全不用动
   - **Repository access**：选 **Only select repositories** → 勾选刚建的仓库
   - **Permissions** → **Repository permissions** → 用搜索框输 `Contents` → 勾选 → 权限选 **Read and write**（推送笔记必需）；若插件提示需要 **Pull requests**，也一并设为 Read and write
3. 点 **Generate token** → **立刻复制**（`github_pat_...` 只显示一次，丢失只能重新生成）

> [!danger]+ Token 安全
> **别勾错**：`Repository creation` 不需要，只要 **Metadata**（必选自动带）+ **Contents: Read and write**。token 是钥匙：不写进笔记/截图/聊天，备份用密码管理器（Bitwarden / 1Password / KeePass），不要存进 Obsidian。

### Step 3 在 Obsidian 填入连接信息（一次性）
`Ctrl + ,` → **Digital Garden** 设置页：
| 字段 | 填什么 |
| --- | --- |
| **Publish to** | GitHub (self-hosted) |
| **GitHub username** | `enoch1937` |
| **Repository** | `Obsidian-Digital-Garden`（与 GitHub 完全一致） |
| **Access token** | 粘贴复制的 token |

保存后设置页显示绿色 **Connected with full access** 即连接成功。此时 GitHub 仓库会收到一条 "Update settings" commit——这是插件写入 `.env` 配置，属正常现象（Cloudflare 会相应触发一次部署）。

> [!tip]+ Simple note URLs 建议关闭
> 设置 → Advanced → Publishing → **Simple note URLs**：笔记名是中文时建议**关掉**（设置页明确说非拉丁字符请关闭），否则中文笔记的网址会被处理得很怪。改后重新发布生效。

### Step 4 用 Cloudflare Pages 部署（一次性）
新版 Cloudflare 已没有 "Workers & Pages" 菜单，入口三个任选：
- 首页卡片 **Ship something new** → 点 **Create app** → 创建页没有 Pages 卡片，点底部 **Continue to Pages**（经典流程）
- 左侧 **Build → Compute** → 顶部 **Pages** 标签 → **Create**
- 左上 **Quick search**（`Ctrl + K`）→ 搜 `Pages`

进去后：
1. 页面引导安装 GitHub App：**"Install & Authorize Cloudflare Workers and Pages"** → 选 **Only select repositories** → 勾选 `Obsidian-Digital-Garden` → 绿色 **Install & Authorize**（列出的读写权限是 Cloudflare 部署所需，正常）
2. 回到 Cloudflare 选中该仓库 → **Begin setup**，构建设置照填：
   - **Framework preset**：Eleventy（没有就选 None）
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
   - **Root directory**：留空
   - **Environment variables**：加 `NODE_VERSION = 22`（模板要求 Node 22.x，默认版本过低会构建失败）
3. 点 **Save and Deploy**，随后出现的 **Next steps** 引导页属正常 → 点 **Continue to project**
4. 项目页顶部 **Domains** 行就是正式网址：`https://obsidian-digital-garden-57f.pages.dev`

> [!tip]+ 怎么看部署成功
> **Domains** 行的 `xxx.pages.dev` 是正式网址（`.pages.dev` 是 Cloudflare 免费子域名，`dev` 是正规顶级域名，`57f` 这类随机串是防撞名）。**Deployments** 列表多行绿色成功记录是历史构建不是重复；带随机前缀（如 `27lba525.`）的 URL 是单次构建临时链接，可忽略。想更好看：项目 Settings 改名或以后绑自有域名。

### Step 5 标记并发布笔记（每次发布）
1. **设首页**：挑一篇笔记当首页，在 Obsidian 属性面板添加两个属性：
   ```yaml
   dg-home: true
   dg-publish: true
   ```
   （`dg-home` 全站只能一篇；**拼写必须准确**，实测少打个字母会报 "Note does not have the dg-publish: true set"）
2. **发布普通笔记**：只加 `dg-publish: true`
3. **发布**：`Ctrl + P` 命令面板 → 选其一：
   - **Digital Garden: Publish Active Note**（发布当前打开的笔记）
   - **Digital Garden: Publish All Notes Marked for Publish**（批量发布所有标记过的）
4. 插件推 GitHub → Cloudflare 自动重建 → 约 1 分钟后刷新网址可见
5. 卡在"发布中"：`Esc` 取消 → 开代理/VPN 重试（中国网络直连 GitHub API 不稳定）

### 常用 frontmatter 开关（按需）
| 字段 | 作用 |
| --- | --- |
| `dg-publish: true` | 标记此笔记可被发布 |
| `dg-home: true` | 设为网站首页（全站唯一） |
| `dg-permalink: "自定义路径"` | 自定义这篇的网址路径 |
| `dg-pinned: true` | 在文件树置顶 |
| `dg-show-toc: false` | 关掉这篇的目录 |
| `dg-metatags` | 自定义 SEO meta |

### Troubleshooting 排障
| 问题 | 排查 |
| --- | --- |
| 报错 "does not have the dg-publish: true set" | 属性拼写错误 → 检查 `dg-publish`（实测踩过，少打字母） |
| 卡在"发布中"无结果 | 中国网络连 `api.github.com` 不稳 → `Esc` 取消、开代理/VPN 重试；去 GitHub 仓库页看有无新 commit 判断是否推上去 |
| 插件报 401 / 403 | token 过期或权限不对 → 重建 token，确认 Contents Read and write 且选对了仓库 |
| 发布成功但网站 404 | 根网址 `/` 要等 `dg-home` 笔记发布后才有内容；确认首页笔记已发布 |
| 发布成功但网站没更新 | Cloudflare Deployments 看构建状态与日志 |
| 构建失败报 Node 版本 | Pages 环境变量加 `NODE_VERSION=22` |
| 中文笔记 URL 混乱 | 关掉 Simple note URLs 后重新发布 |
| 国内打不开网站 | 绑自有域名（Cloudflare Pages → Custom domains） |

### 网站美化 Customization
外观改动在 **Publication Center → Site 标签页**，与笔记一起发布（改完点右下 Publish 才生效）。
- **Appearance 外观**：站点主题（**全站共用**，没有单独的"首页皮肤"）。Minimal 最稳；个性选 Catppuccin / Tokyo Night / Blue Topaz / Dracula
- **Note display**：首页是否显示标题、时间戳等
- **Navigation 导航**：文件树展示范围与导航顺序（首页想简洁就少显示）
- **Interface text**：站点界面文案
- **Site address**：以后绑自定义域名
- **首页内容**：第一印象靠 Home Page 笔记本身——简介 Callout + 分类链接列表 + 少量 emoji，比堆特效更耐看
- **进阶 CSS**：模板仓库 `src/site/styles/custom-style.scss` 可改全站样式（要动代码，暂不建议）

### KISS Summary 简化结论
- **一次部署**：建模板仓库 → 生成 token（Contents Read and write）→ 插件填连接（绿色 Connected）→ Cloudflare Pages 部署（Continue to Pages 入口，`NODE_VERSION=22`）→ 把 `xxx.pages.dev` 填回插件
- **每次发布**：笔记加 `dg-publish: true` → Publish Active Note → 1 分钟后上线
- **中国网络**：发布卡住先 Esc + 代理重试；网站国内访问靠绑自有域名
- **Warning**：`dg-publish` 拼写必须准确；`dg-home` 只能一篇；token 只可见一次、绝不写进笔记

### Related Notes 相关笔记
- 框架与速查：[[02_Areas/Learning & Methodology/Obsidian 使用手册\|Obsidian 使用手册]]
- MOC：[[02_Areas/Learning & Methodology/Learning & Methodology MOC\|Learning & Methodology MOC]] · [[01_Projects/MOC Hub\|MOC Hub]]
- 官方文档：[Digital Garden Docs](https://docs.forestry.md/) · [Cloudflare Pages](https://pages.cloudflare.com)
