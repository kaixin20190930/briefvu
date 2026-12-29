# 统计与核心图片工具体验实施清单

日期：2026-12-27（Asia/Shanghai）。

当前状态：浏览器验收已补齐，产品提交 `11f4e97` 已推送并上线；Cloudflare 版本 `ca9f87d3-25dc-4ee5-a0c6-616101d6b0de`，线上复核通过。下文首次本地归档的限制保留为历史记录。

依据：用户批准先恢复统计，再改善现有工具选图和结果体验；不新增工具、依赖、账户、后端图片处理或自动化。初始工作区干净，基线提交 e2614f7。

## 本批清单

- [x] 建立当前有效 roadmap，明确历史计划与本批范围。
- [x] 核实 Analytics 401 原因，优先使用现有授权；若需新凭据，明确最小权限并确认。成功查询才标记统计恢复。
- [x] 报表区分 401 认证失效与 403 权限问题；不降级成零使用、不静默切换更广凭据。
- [x] Picker、Palette、Converter、Compress/Resize：压缩顶部留白，使选图入口更早出现，不修改 TDK 或扩写 SEO 正文。
- [x] 结果提示明确“处理完成／下载已发起”；换图失败时不把旧图结果当作新图输出。
- [x] 必要静态与布局验证：报表相关测试、变更文件 lint/typecheck、发布构建、代表页面桌面/手机布局。
- [x] 实际文件交互：独立浏览器已完成三个实际下载与 Pixelate 换图失败清空旧结果。
- [x] 更新本记录：首次本地归档后，已按用户后续授权补齐验收并上线。

## 暂缓与边界

本段是 2026-12-27 本批历史范围：当时不采集新的 GSC 基线、不增加事件种类或身份标识、不重排全站首页、不做跨工具传图。Keep One Color 已在后续授权批次上线，并于 12-29 收口验收，见 KEEP_ONE_COLOR_IMPLEMENTATION_CN.md；不再列为待授权。当前四页基线另见 FOUR_PAGE_BASELINE_2026-12-29_CN.md。sitemap 仅在实际发布改变的页面时更新，不刷新全站日期。

## 执行记录

- 先前只读核查的使用报表返回 HTTP 401；历史专用 Analytics Read 令牌有效期记录为 2026-12-01，需核实当前凭据状态，不能直接断言权限不足。

- 实际验证：专用令牌 verify 返回 expired（到期 2026-12-01T15:59:59Z）；现有另一令牌 active，但 SQL 返回 403，无统计读取权。用户已当次授权创建仅 Account Analytics Read、30 天的新令牌并替换本地过期值。创建摘要确认为单账号、一个权限，过期日期 2027-01-26；密钥只保存在被 Git 忽略的 .env.local，不进入源码、截图或报表。

- 统计恢复：实际 SQL 成功，7 天窗口 2026-12-20T05:39:46Z 至 2026-12-27T05:39:46Z，返回 5 行；Sprite Sheet：loaded 3、started 2、export 2；Add Text：loaded 1、started 1。计数是动作，不是独立用户，不能据此计算用户转化率。明细 `qa/core-experience-2026-12-27/usage-7d.json`。
- 已实现：五页添加限定作用域的紧凑页头；Picker 上传区精简图标留白；Converter 显示加载、输出格式、结果就绪和下载已发起；Compress/Resize 共用控件显示就绪及下载提示，清空失效提示；该控件与 Pixelate 换图前清空旧结果，避免错误文件之后继续导出旧图。不修改事件种类、图像处理算法或页面 TDK。
- 必要检查已通过：报表 4 项测试、变更文件 ESLint、TypeScript、生产 Next 构建、git diff --check。构建仅有原有 middleware/edge runtime 弃用提示，未借机迁移。
- 浏览器布局：1280×720 Picker 选图按钮底边 y=686.54；390×844 为 y=814.86，均位于首屏，scrollWidth 与视口一致。桌面/响应式截图保存在本批 qa 目录；不冒充 iPhone 真机验收。
- 验证边界：开发服务器首次受沙盒 Wrangler 日志权限和文件监视限制，授权重启后恢复。开发态还观察到 127.0.0.1 的脚本来源限制，改用生产构建 localhost 复验；文件选择器自动化仍发生等待超时与浏览器连接过期。未进行浏览器安全设置变更，未将实际选图、导出、换图错误流程标记通过。
- 本批未部署生产，故未改 sitemap 日期。代码和记录归档后，先补交互验收再发布；不因样式调整更新全站 lastmod。

## 剩余待办

- [x] Converter、Compress、Resize 实际导出提示和文件验证；Pixelate 成功后换入损坏文件时旧结果不可下载。
- [x] 验收通过后提交推送并上线；仅更新 6 个变更页 lastmod，线上复核通过。
- [ ] 2027-01-26 前按用户决定续期/轮换统计令牌；未创建自动提醒或新定时任务。

- 发布构建本地 HTTP 复核：6 页均 200、单 H1、canonical 指向对应生产 URL，5 个核心页有紧凑布局作用域。证据 `qa/core-experience-2026-12-27/local-http.json`。

## 补齐交互与发布（2026-12-27）

- 用户本轮明确授权：验收通过后 commit + push 并上线；不新增工具。
- Chrome 扩展文件选择器仍超时；改用独立浏览器，通过实际文件选择控件载入公开示意图完成验收，未绕过或变更浏览器安全设置。
- Converter：600×400 PNG → JPG，实际下载 `five-color-reference.jpg`；界面显示 Result ready、JPEG、原尺寸、前后大小和 Download started。
- Compress：实际下载 600×400 WebP；结果显示 4.6 KB → 1.2 KB、75% quality 和结果就绪/下载提示。
- Resize：锁定比例改宽 300，实际下载 300×200 PNG；结果尺寸和下载提示正确。
- Pixelate：先等待 Applied 状态，确认下载按钮可用；换入假 PNG 后出现明确解码错误，旧下载按钮数量为 0、旧 Applied 状态数量为 0。
- 用系统图片解码器重读三个下载，确认尺寸分别为 600×400、600×400、300×200，不只验证点击或文件名。
- 仅 Picker、Palette、Converter、Compress、Resize、Pixelate 六页 lastmod 更新为 2026-12-27；工具数量、URL、其他页面日期不变。构建提交后部署，线上结果随后追加。

### 上线结果

- 产品提交 `11f4e97`（含前批 `5e50ac7`）先 commit + push，再执行现有 `npm run deploy`；发布构建及 Cloudflare 部署成功。保留生产变量、原 Worker 和 Analytics 绑定。
- Cloudflare Version ID：`ca9f87d3-25dc-4ee5-a0c6-616101d6b0de`。
- 线上六页均 200、单 H1、canonical 正确；五页紧凑布局已出现在生产 HTML。
- sitemap.xml 返回 200，仍为 30 条唯一 URL；六页日期为 2026-12-27，其余 24 页日期逐项对照旧版本保持不变。未新增工具、URL 或重复请求 GSC 索引。
- 证据：`qa/core-experience-2026-12-27/production-release.json`；三个真实导出截图与换图失败截图在同一目录。sitemap 两项既有测试通过；未重复全量测试。
- 本批功能与发布待办已完成；剩余仅既有令牌续期及 roadmap 后续项，未扩大开发范围。
