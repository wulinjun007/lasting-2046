# 留得住 · 2046

**2026—2046：AI 时代个人长期价值战略**

一份写给 30 岁自己的 20 年战略地图。不追逐每一个新工具，只把时间投向健康、判断、真实经验，以及能够持续创造价值的资产。

- 在线访问：<https://wulinjun007.github.io/lasting-2046/>
- 源码仓库：<https://github.com/wulinjun007/lasting-2046>

---

## 这是什么

把几份 AI 研究、24 个副业方向、72 项资产建设任务、长期能力分析、职业转型规划与「大睡觉理论」重新去重、归类和排序后，做成一个可以在 15 分钟内快速扫读、也可以长期反复对照的交互式战略站点。

站点没有把「人生目标、底层能力、行业机会、数字资产、生产工具、商业模式」放在同一个层级，而是用五层价值结构重新组织：

**L1 人生底盘 → L2 真实世界连接 → L3 长期核心能力 → L4 可积累的个人资产 → L5 所有权与长期收益 → 2046 人生自主权**

AI 贯穿所有层级，是放大器，不是人生最终目标。

## 十二个章节

| # | 章节 | 内容 |
|---|------|------|
| 01 | 长期价值总地图 | 五层结构、人生自主权、AI 的位置 |
| 02 | 价值迁移 | 供给变充足之后，八种稀缺性流向哪里 |
| 03 | 30 个长期方向 | S+ / S / A+ / A 四档，共 30 项 |
| 04 | 24 类个人资产 | D 事实与数据 / J 认知与判断 / P 原创与生产 / B 信任与商业，可按类别筛选 |
| 05 | 产业机会雷达 | 18 个产业方向、长期需求、可进入路径、匹配度筛选 |
| 06 | 一条跨行业主线 | 复杂人机系统的体验设计与可靠性交付；一个研究主题 → 多种长期资产 |
| 07 | 六种商业经营 | 24 个副业方向按价值来源合并为 6 种生意 |
| 08 | 现在最值得建的 10 项资产 | 五维评分热力表，可按综合 / 长期 / 求职 / 易启动排序 |
| 09 | 长期资产筛选器 | 8 项指标评分器 + L0–L5 成熟度 + E0–E5 商业证据 |
| 10 | 时间与 20 年路线 | 价值链条、每日成长时间分配模拟、五阶段路线 |
| 11 | 取舍与清醒 | 15 组取舍对照 + 10 条需要修正的绝对化判断 |
| 12 | 九条主线与 2046 | 九条长期价值主线、五件事、20 年对照与收束句 |

## 设计方向

视觉方向是 **「Apple 发布会式的克制 + 编辑部式的信息密度」**，而不是常见的 AI 生成风格：

- **黑 / 暖白交替的章节节奏**：深色负责沉浸与判断，暖白负责阅读与数据。
- **一屏一个核心句**：超大字号中文标题、紧凑字距、充足留白；参考 [appleslides.com](https://appleslides.com/) 的幻灯片式信息收敛。
- **真实摄影 + 自制数据图**：公路、游戏、汽车、机器人草图、手写记录、健身与日出，全部本地压缩为 WebP；数据图、冲突提示 UI、Agent 状态 UI 均为 HTML/CSS/SVG 自制，不使用外部图片或图表库。
- **暖橙单一强调色**：`#ff5a36` 只用于「人的选择权 / 当前阶段 / 关键迁移」，避免多色渐变堆叠。
- **系统字体**：SF Pro / PingFang SC 字体栈，零外部字体请求。
- **克制的动效**：Hero 入场、滚动揭示、卡片 hover、筛选/排序/评分器状态变化；所有交互都有键盘焦点和减少动态偏好降级。

### 动效 token

时长与缓动参考 Apple HIG、GitHub Primer 与 Emil Kowalski 的 Apple Design Skills：

| Token | 值 | 用途 |
|-------|----|------|
| `--dur-micro` | 120ms | hover / press 微反馈 |
| `--dur-short` | 200ms | 状态切换、筛选、按钮 |
| `--dur-med` | 300ms | 卡片位移、浮层 |
| `--dur-long` | 520ms | 图片 scale 等大幅过渡 |
| `--dur-reveal` | 760ms | 滚动进入（仅编辑性内容） |
| `--ease-out` | `cubic-bezier(.22, 1, .36, 1)` | 进入、揭示 |
| `--ease-spring` | `cubic-bezier(.32, .72, 0, 1)` | 轻快状态变化 |

同时支持：

- `prefers-reduced-motion: reduce`：关闭所有动画与平滑滚动，内容直接可见；
- `prefers-reduced-transparency: reduce`：移除背景模糊，改为实色；
- `:focus-visible` 3px 高对比橙色焦点环；
- 状态不只依赖颜色，始终配有文字标签（如「高匹配」「当前优先验证」「直接排除」）。

## 交互

所有交互均为原生 HTML / CSS / JS，无框架、无构建步骤、无第三方分析脚本，可直接在 GitHub Pages 静态托管。

- **目录弹层**：原生 `<dialog>`，支持 Esc、点击遮罩、焦点回到触发按钮。
- **资产筛选**：全部 / D / J / P / B，实时更新数量。
- **产业筛选**：全部 / 高 / 中 / 低匹配，实时更新数量。
- **资产评分表排序**：综合 / 长期 / 求职 / 易启动，保持语义化 `<table>`，移动端自动重排为卡片。
- **长期资产筛选器**：8 个 0–10 滑块，实时计算 0–100 分；示例、重置、直接排除开关；分档阈值为演示设定。
- **每日成长时间分配**：30–180 分钟滑块，5 类分配分钟数实时更新。
- **滚动进度与章节高亮**：顶部进度条、章节导航自动标记当前章节。

## 研究坐标

站点中的「参考坐标」不是装饰，而是实际研究来源：

### 全球研究与设计规范

- [Stanford HAI · AI Index 2025](https://hai.stanford.edu/ai-index/2025-ai-index-report)：推理成本快速下降的公开证据（正文用于说明「证据边界」，不把成本下降直接外推为专家判断永久贬值）。
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)：层级、可读性、动效与无障碍原则。
- [Apple Slides](https://appleslides.com/)：独立 Apple 发布会幻灯片档案，作为「一屏一信息」的叙事参考。
- [Unsplash License](https://unsplash.com/license)：本页摄影素材授权。

### GitHub 设计规范 / 组件 / 动效项目

设计过程参考了此前整理的 **GitHub Top 50 设计规范、组件与动效项目**（见 [sidebiz-08-micro-motion-spec-kit](https://github.com/wulinjun007/sidebiz-08-micro-motion-spec-kit) 的 2026-12-17 快照），重点吸收其中适合本页的原则：

- [shadcn-ui/ui](https://github.com/shadcn-ui/ui) 与 [radix-ui/primitives](https://github.com/radix-ui/primitives)：可访问基础组件、焦点状态与键盘操作。
- [emilkowalski/skills](https://github.com/emilkowalski/skills)：弹簧参数、可中断交互、减少动态偏好。
- [primer/css](https://github.com/primer/css)：100 / 200 / 300 / 500ms 动效时长阶梯与状态反馈。
- [carbon-design-system/carbon](https://github.com/carbon-design-system/carbon)：可访问组件与动效 token 思路。
- [alphagov/govuk-frontend](https://github.com/alphagov/govuk-frontend) 与 [uswds/uswds](https://github.com/uswds/uswds)：清晰、克制、不依赖颜色单独传达状态。
- [motiondivision/motion](https://github.com/motiondivision/motion)、[style-dictionary/style-dictionary](https://github.com/style-dictionary/style-dictionary)、[argyleink/open-props](https://github.com/argyleink/open-props)：token 化与动效工程参考（本页未引入这些依赖）。

本页刻意没有使用：滚动劫持、鼠标跟随光斑、无限循环装饰动画、大面积玻璃拟态、彩色渐变文字、外部字体与重型动画库。

## 文件结构

```text
.
├── index.html              # 页面语义结构与全部内容
├── styles.css              # 设计 token、响应式与动效
├── app.js                  # 筛选、排序、评分器、时间分配、目录弹层
├── assets/img/             # 7 张本地 WebP 摄影素材
├── favicon.svg
├── apple-touch-icon.png
├── site.webmanifest
├── og-image.jpg            # 1200×630 社交分享图
├── .nojekyll               # GitHub Pages 不做 Jekyll 处理
└── README.md
```

## 本地预览

无需安装依赖：

```bash
python3 -m http.server 4173 --bind 127.0.0.1
# 打开 http://127.0.0.1:4173/
```

也可以直接用浏览器打开 `index.html`（部分浏览器在 `file://` 下对 manifest / 字体略有差异，推荐本地 HTTP 服务）。

## 部署

GitHub Pages，`main` 分支根目录：

```bash
git add .
git commit -m "feat: launch Lasting 2046 strategy site"
git push -u origin main
gh api --method POST repos/wulinjun007/lasting-2046/pages \
  -f "source[branch]=main" -f "source[path]=/"
```

线上地址：<https://wulinjun007.github.io/lasting-2046/>

## 内容边界

- 本页是个人长期战略整理与可视化，不构成投资、法律或医疗建议。
- 30 个方向排序、10 项资产评分、18 个产业匹配度、90 分钟时间分配、筛选器分档阈值均为思考工具或演示设定，不是预测，也不是市场实测数据。
- 关于 AI 替代专家的判断，页面明确区分了「可验证的成本/效率证据」与「模型推断」。
- 材料中「验证权」理论、精确资产贬值月份、岗位增长数据和行业薪资判断，部分原始来源仍待核验，页面在「取舍与清醒」章节中保留了这一限制说明。

## 图片来源

图片来自 [Unsplash](https://unsplash.com/license)，已下载并压缩为本地 WebP，仅作编辑性配图：

| 文件 | Unsplash 原图 ID |
|------|------------------|
| `assets/img/road.webp` | `photo-1470071459604-3b5ec3a7fe05` |
| `assets/img/dawn.webp` | `photo-1493246507139-91e8fad9978e` |
| `assets/img/game.webp` | `photo-1542751371-adc38448a05e` |
| `assets/img/car.webp` | `photo-1503376780353-7e6692767b70` |
| `assets/img/robotics.webp` | `photo-1581092160562-40aa08e78837` |
| `assets/img/effort.webp` | `photo-1517836357463-d25dfeac3438` |
| `assets/img/journal.webp` | `photo-1455390582262-044cdead277a` |

---

**用 AI 节省时间，用时间积累能力，用能力创造价值，用价值获得资产，用资产扩大选择权，最终用选择权享受真实的人生。**
