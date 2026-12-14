# STOC General Meeting 2027

Website for the STOC General Meeting 2027 (28–30 July 2027, RBWH Education Centre, Brisbane). Plain HTML, CSS and JavaScript, no dependencies.

- Live site: https://genomicsmachinelearning.github.io/stoc-2027-website/
- Most content (agenda, speakers, committee, registration link) is in `content.json`.
- Run locally with `npm run dev`. Every push to `main` builds and deploys the site through GitHub Actions.
- Photo credits and licences: `docs/素材来源.md`. Photos are not covered by a blanket licence for reuse.

一个可以持续修改的英文会议网站 Demo，参考 https://www.stocgeneralmeeting.com/ 的 2026 年会议结构。保留绿色品牌方向，以 Brisbane 城市照片、大标题和清晰的信息层级重新设计。

## 当前事实与内容边界

- 用户已确认：2027 年、Brisbane、保留绿色品牌并重做版式。
- 组织者确认（2026-12-14 更新）：日期 28–30 July 2027（周三至周五）；场地 RBWH Education Centre, Brisbane。原定的 19–21 July 和 Brisbane Convention and Exhibition Centre 已作废。初步议程（Day 1–2 共六个 session，Day 3 闭门 workshops）；组委会 7 位成员及简介；6 位讲者。
- 待确认：每日具体时间、推荐住宿、官方主题、讲者、组委会照片、赞助商、票价、报名平台及官方联系邮箱。
- Agenda 为三天初步议程，时间显示 Time TBA。组委会照片未提供前，用姓名缩写方块代替；在 `content.json` 的 `committee[].photo` 填入图片路径（如 `assets/committee/quan-nguyen.jpg`）即可替换。
- 讲者区显示已确认的讲者，其余位置为 TBA 占位。
- 2026 年原站仍是外部参考站，当前项目没有原站或旧域名的管理权限。
- 没有购买独立域名或切换原会议网站。

## 线上地址

网站托管在 GitHub Pages：https://genomicsmachinelearning.github.io/stoc-2027-website/

推送到 `main` 后，`.github/workflows/pages.yml` 会自动构建并部署，通常一两分钟生效。页面仍保留 Preview 标识和 `noindex`，搜索引擎不会收录；`noindex` 不是密码保护，知道链接的人都能访问。

旧的 ChatGPT Sites 评审版已不再更新。

## 更新 Claude artifact

运行 `npm run build:artifact`，会生成 `dist-artifact/`（CSS、字体和脚本已内联，另有 `content.json`、Logo 和照片），用它发布到 artifact 同一个链接。

## 本地查看

需要 Node.js，无第三方依赖，不需要 `npm install`。

```sh
npm run dev
```

打开 http://127.0.0.1:4173 。这是本地预览地址；其他人不能凭这个链接访问你的电脑。

如果 4173 已被占用，可以使用 `PORT=4174 npm run dev`。修改文件后在浏览器刷新。

请通过本地服务器打开，不要双击 HTML：议程与人物数据通过同源 `fetch` 读取，`file://` 不支持这一流程。

## 文件如何修改

| 文件 | 内容 |
|---|---|
| `index.html` | 页面结构、首页文字、Brisbane 介绍、页脚、静态会议信息 |
| `styles.css` | 配色、字体、桌面/平板/手机布局 |
| `content.json` | 活动状态记录、Agenda 占位和报名接口配置 |
| `app.js` | 议程、人物卡片、弹窗、移动导航及弹窗文字 |
| `assets/` | 本地图片、字体、概念 favicon |
| `docs/上线与域名指南.md` | 购买新域名、托管、DNS、正式切换和更新流程 |
| `docs/素材来源.md` | 图片与字体来源及公开发布前要确认的素材权限 |

目前没有管理后台。可以继续在这个聊天里提出修改，我会在同一项目中迭代。若未来需要多位非技术成员自行维护，再接入 CMS。

`content.json` 中的 `event` 是当前事实记录；页面中的日期和地点也须在 `index.html`、相关弹窗中同步修改。报名接入配置使用下方的 `registration` 对象。

## Agenda 和 Register

- 桌面导航提供 Agenda 和 Register 入口；手机菜单也有对应入口。
- Agenda 锚点：`#agenda`。日程在 `content.json` 的 `programme.day1` / `day2` / `day3`；`kind` 为 `social` 或 `workshop` 时显示标签（`tag`）。组委会锚点：`#committee`，场地锚点：`#venue`。
- Register：全站只有页面顶端一个 Register 按钮，目前跳到 `#register` 报名说明区块。`content.json` 里 `registration.status` 设为 `open` 并填上 `externalUrl`（https）后，这个按钮会直接打开官方报名平台。不收集任何信息。
- Sponsors 区块锚点：`#sponsors`（原 Community 区块，只保留赞助合作一行）。

报名配置位于 `content.json`：

```json
"registration": {
  "status": "coming_soon",
  "externalUrl": null,
  "apiEndpoint": null
}
```

外部报名平台确定后：设置 `status` 为 `open`，将 `externalUrl` 填为已确认的 HTTPS 报名地址。页面会启用 Register now 按钮并跳转该地址；未填、无效地址或尚未开放时，按钮保持禁用。

`apiEndpoint` 只是后续自建表单的接口配置预留，目前不会发起请求。等接口定义确定后，再实现字段、提交、成功/失败反馈及必要的服务端逻辑。不要在这个公开 JSON 文件中放 API 密钥。

## 已实现的交互

- 导航与区块锚点。
- 手机导航展开/关闭，以及选择后收起。
- Agenda 的 Day 01 / Day 02 占位切换；支持方向键、Home 和 End。
- 议程详情展开与收起。
- 讲者待公布占位卡片。
- 独立 Register 区域、报名状态和外部报名链接接入点。
- 委员会、出行、赞助、联系方式与隐私弹窗。
- 原生对话框的键盘焦点和 Escape 关闭。
- 减少动态效果偏好支持。

当前报名入口展示状态，尚未收集报名或进行收费。本站无分析脚本、cookie、浏览器存储或提交表单。图片和字体都保存在项目内。

## 生成可部署文件

```sh
npm run build
```

将生成的 `dist/` 作为静态站点部署目录。Cloudflare Pages 配置：

- Framework preset：None
- Build command：`npm run build`
- Build output directory：`dist`
- Root directory：若整个仓库就是此项目，留空；若在父仓库中，设为 `stoc-2027-demo`

`dist/` 只是部署产物，日常修改源文件即可。

## 正式发布前必须完成的内容修订

1. 确定并替换正式资料；核对全部年份、日期、机构名称及身份。
2. 使用官方 Logo，确认往届照片和人物照片的使用权限。
3. 接入已确认的报名链接；验证报名、票价、截止日期和确认邮件。
4. 确定最终隐私说明、统计方案和联系方式。
5. 删除 Demo 顶栏和示意说明，或保留与实际阶段一致的“即将公布”状态。
6. 移除 HTML 的 `noindex`；将 `robots.txt` 改为允许索引；删除 `_headers` 的 `X-Robots-Tag` 限制。三处需同步处理。
7. 加入最终域名的 canonical、完整分享图片 URL 和 sitemap。正式日期和地点确认后再加入 Event 结构化数据。
8. 实测手机、平板、电脑、图片、外部链接、HTTPS 和根域/`www` 跳转。

`noindex` 仅限制搜索索引，不能代替访问控制；本地 Demo 没有用户账号系统。
