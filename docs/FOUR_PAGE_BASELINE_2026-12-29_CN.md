# BriefVu 四页基线与观察清单

日期：2026-12-29。当前工作区基线干净，用户授权整理文档和只读核对 GSC，不修改产品代码，不新增工具、埋点、定时任务、部署或 sitemap，不请求索引、不点击验证修复。

以上为原基线批次范围。同日后续用户单独授权对 Keep One Color 请求编入索引，受理结果见文末；原始基线保持不覆盖，其余页面继续观察。

## 实施清单

- [x] Roadmap 关闭已完成的核心体验和 Keep One Color 批次；历史待授权、待验收文字明确为已关闭过程。
- [x] GSC 核对四页的索引结论、最后抓取、Google canonical。
- [x] 用统一完整日期、Web 搜索、精确 URL、全部国家/设备记录点击、展示、主要可见查询及实际窗口。
- [x] 归档使用动作基线，注明 QA 与数据缺口，记录 7–14 天观察窗口。
- [x] 文档一致性和 diff 检查；仅记录已实际取得的数据，缺失不填 0。不跑构建或产品测试。

## 核对范围

12-29 通过现有 Chrome 登录资源 `sc-domain:briefvu.com` 读取。以下抓取时间保留 GSC UI 原值，界面未显示时区，不擅自转换。未点击“测试实际网址”“请求编入索引”或“验证修复”。

| 页面 | 索引结论 | 最近抓取（GSC UI） | Google canonical |
|---|---|---|---|
| [Keep One Color](https://briefvu.com/tools/keep-one-color) | 未收录：Google 无法识别此网址 | 不适用 | 不适用 |
| [Sprite Sheet](https://briefvu.com/tools/sprite-sheet) | 已收录，抓取成功、允许索引 | 2026-12-23 17:52:39 | 所检查的网址，与声明自身 URL 一致 |
| [Resize](https://briefvu.com/tools/resize-image) | 已收录，抓取成功、允许索引 | 2026-12-29 01:53:47 | 所检查的网址，与声明自身 URL 一致 |
| [Compress](https://briefvu.com/tools/compress-image) | 已收录，抓取成功、允许索引 | 2026-12-23 12:31:36 | 所检查的网址，与声明自身 URL 一致 |

三页已收录页面均由 Googlebot 智能手机版抓取。Keep One Color 没有引荐 sitemap、来源网页或抓取记录；不据此推断 robots 或 canonical 配置错误。Sprite Sheet 和 Resize 的 sitemap 字段显示“临时处理错误”，但两页均已收录、抓取成功；Compress 明确显示 `https://briefvu.com/sitemap.xml`。不把字段级提示扩展为全站 sitemap 故障，本轮不追加排查。

## 搜索表现基线

统一窗口：**2026-11-30 至 2026-12-27，含首尾 28 天**，GSC 界面日历日期；Web 搜索（网页/文本），完整 URL 完全匹配，全部国家、全部设备，无额外查询过滤。报告显示上次更新约 3 小时前。Keep One Color 在 12-28 才上线，整个窗口均为上线前；12-27 的核心体验更新也不能靠这个以更新前日期为主的窗口判断效果。

| 页面 | 点击 | 展示 | 页面平均排名 | 主要可见查询：展示数（点击均为 0） |
|---|---:|---:|---:|---|
| Keep One Color | 0 | 0 | 不适用（UI 显示 0，不解释成排名） | 无数据 |
| Sprite Sheet | 0 | 89 | 74.7 | `make sprite sheet online` 15；`sprite sheet online` 9；`create sprite sheet online` 5；`images to sprite sheet` 4；`online sprite sheet maker` 4；`sprite sheet maker` 4 |
| Resize | 0 | 13 | 34.9 | `resize a picture` 2；`online converter resizer`、`online photo dimension change`、`dimension change of image`、`photo dimension change online`、`photo dimension changer`、`change the size` 各 1 |
| Compress | 0 | 0 | 不适用（UI 显示 0，不解释成排名） | 无数据 |

Sprite Sheet 表格报告 24 条可见查询，本轮只归档首屏 10 条；Resize 共 7 条，已完整归档。查询展示合计不等于页面总展示，遗漏或匿名查询不重建。Compress 指标卡稳定显示 0 点击、0 展示，查询表为“无数据”；图表区域仍显示加载，不从图表推断任何额外指标。

证据为实际 UI 观测的结构化转录：[四页 GSC 基线](qa/four-page-baseline-2026-12-29/gsc-baseline.json)。未用旧截图替代当前读数，也未导出全部查询或扩查其他工具。

## 使用动作基线与 QA 记录

沿用刚完成的成功读取：UTC `2026-12-01T06:20:00Z ≤ timestamp < 2026-12-29T06:20:00Z`，28 天，采集于 12-29 06:21 UTC。专用 Analytics Read 凭据读取成功；不重新创建或扩大凭据。[原始使用报表](qa/four-page-baseline-2026-12-29/usage-28d.json)。

| 工具 | tool_started | file_loaded | export_completed |
|---|---:|---:|---:|
| Keep One Color | 1 | 2 | 2 |
| Sprite Sheet | 2 | 3 | 2 |
| Resize | 0 条记录 | 0 条记录 | 0 条记录 |
| Compress | 0 条记录 | 0 条记录 | 0 条记录 |

12-27 至 12-29 是已知验收活动日期，其中 Keep One Color 有线上手动操作。这些计数含 QA，不能视为自然需求；历史事件没有来源/会话标识，不按估算常量扣除。无记录不等于页面零访问或工具无需求。后续验收优先在本地，确需线上操作时记录实际开始/结束时间和工具，仅标注污染，不伪造可去重的访客漏斗。本轮 GSC 只读操作没有为验证而发送工具事件。

## 观察窗口与手动复核

为避开当前验收日期，下一观察段从 **12-30 完整日**开始；以下只记录手动复核建议，没有创建提醒或定时任务。

| 节点 | 使用报表窗口（UTC，右端不含） | GSC 精确日期窗口（UI 日期） | 建议读取时间 |
|---|---|---|---|
| 首次 7 天 | 2026-12-30 00:00 至 2027-01-06 00:00 | 12-30 至 01-05 | 01-08；若结束日尚未处理完成则顺延 |
| 第二个独立 7 天 | 2027-01-06 00:00 至 2027-01-13 00:00 | 01-06 至 01-12 | 01-15；若结束日尚未处理完成则顺延 |

第二次同时看 12-30 至 01-12 的累计 14 天，并对比两个互不重叠的 7 天段，避免滚动窗口重叠造成虚假增长。GSC 日期与 Analytics UTC 分开标注，不把跨系统计数当作同一批访客的转化漏斗。Keep One Color 的 28 天查询复盘沿用原路线图，不在这批提前追加采集。

每次只复核本次四页：Keep One Color 是否从“无法识别”变为已发现/已抓取/已收录；三页已收录页是否保持状态；点击、展示、重复出现的相关查询；同期是否出现非已知 QA 的持续操作或明确用户反馈。动作量不能证明真实用户身份；样本仍少就延长观察，不自动立项。

## 决策边界

使用报表是匿名动作计数，包含 QA；既无独立用户也无会话或访问来源，不能计算用户转化率或可靠扣除历史 QA。导出事件表示下载已发起，不证明每个访客实际保存成功。GSC 展示/点击与工具动作不是同一批用户的漏斗。Keep One Color 刚上线，短窗口不能评价稳定需求或排名；历史 GSC 截图不冒充本次状态。

Resize→Compress 与压缩缩小尺寸维持候选；观察到明确查询、持续实际操作或用户反馈后再决定最小改动，不由一两次 QA 导出立项。

当前结论：优先观察新页的发现/收录和现有页的搜索触达。Sprite Sheet 有相关查询但页面平均排名 74.7，零点击不足以归因于工具操作流程；Resize 展示仅 13、Compress 已收录但零展示，均没有证据支持现在开发跨工具衔接。观察期间保持页面与功能稳定，不重写 TDK、不增加能力，不重复产品验收。若 Keep One Color 到首次复核仍未被识别，再另列最小发现路径检查；本次不提前执行。

## 本批交付与验证

Roadmap 和两份已完成实施文档已整理，四页索引/搜索转录、使用报表和观察窗口已归档。仅检查 JSON 可解析、页面范围、日期和文档 diff；不运行产品测试或构建。产品代码、sitemap 和线上版本未变。

## 后续授权：仅 Keep One Color 请求索引

- [x] 2026-12-29 在 `sc-domain:briefvu.com` 的 Keep One Color 检查页点击一次“请求编入索引”。
- [x] GSC 自动检查后明确显示“已请求编入索引”，确认该网址已添加到优先抓取队列。结果转录见 [keep-one-color-index-request.json](qa/four-page-baseline-2026-12-29/keep-one-color-index-request.json)。
- 确认记录于 07:35:34 UTC / 15:35:34 Asia/Shanghai；提交前状态仍为 Google 无法识别此网址。原索引表是请求前基线，未伪改为已收录。
- 当前状态：**请求已受理，待 Google 抓取/收录**。按原 01-08 / 01-15 手动复核，不重复提交，不改变 12-30 开始的观察窗口。其余三页保持观察，未执行索引请求或额外测试。
- 仅更新项目记录和证据；产品代码、工具数量、sitemap 和部署版本不变。
