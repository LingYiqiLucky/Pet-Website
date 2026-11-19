# Changelog

## V0.5 Demo — 2026-11-19

- 固化三页展示站 Demo：Home、Products、Contact，网站仅用于展示产品、工厂与联系方式，不包含购物车、支付或提交表单。
- 完成产品页标题与装饰线的响应式适配，确保桌面端与 iPad 断点下装饰线跟随小标题宽度。
- 完成咨询页 Our Story 标题锁定：书本图标与标题水平对齐，橙色装饰线仅位于标题下方。
- 页脚保留 Business Email 与 Company Address 的可编辑占位字段，真实联系方式仍由 `src/config/site.ts` 维护。
- 更新浏览器回归断言、Vite 本地预览说明和 Sites 受控预览流程；未恢复 Netlify 部署。
- `typecheck`、`lint`、`build`、`test:browser` 通过，提交为 Demo V0.5 基线。

## 三页展示站规划 — 2026-11-18

- 基于合并版本 `68d3651` 建立 `feature/v0.4-showcase` 开发分支。
- 明确首页、产品页、咨询页结构，以及产品/工厂展示和外部联系业务模式；取消购物与提交表单范围，停止后续 Netlify 部署流程。
- 登记效果图内容仅为占位、真实图片待提供，补充开发步骤、素材替换流程和替代托管候选。
- 本轮仅调整文档，页面尚未实施，未部署。

## 三页导航开始实施 — 2026-11-18

- 共享页头和页脚导航调整为 Home、Products、Contact。
- 保留旧 Our Story 路由供迁移期间访问；咨询页整合完成前不删除旧页面。

## 产品页第一版 — 2026-11-18

- 接入用户提供的产品页 Banner 与四张产品图占位，生成压缩 WebP 并按 banner/items 目录分类。
- 产品页加入 Banner、分类筛选和图片产品卡；产品名称及业务数据继续使用明确的 Preview 占位。
- 原始 PNG、发布文件、SHA-256、尺寸和替换关系已更新到资产清单及运行时映射。

## 效果图使用边界补充 — 2026-11-18

- 明确产品页和咨询页效果图仅用于整体结构、信息层次和视觉方向参考；字号、图片尺寸、比例、间距、断点和交互继续遵循现有设计系统与统一响应式规范。

## 咨询页第一版 — 2026-11-18

- 完成咨询页的故事、工厂和联系方式模块，移除站内表单与提交按钮。
- 接入用户提供的 Banner、三张工厂图和三张爪子装饰；装饰图已输出透明 WebP。
- 联系方式集中保留在 `src/config/site.ts`，当前值为待确认占位；未启用示例联系方式。
- 删除未被当前资源映射或页面引用的旧 `public/assets/brand/logo.png` 发布副本；归档源文件未删除。

## 分类入口分隔线细化 — 2026-11-14

- 移除五分类入口贯穿整行的上下边框，改为相邻图标入口之间的短竖分隔线；图标、文字、背景、跳转逻辑及其他首页模块保持不变。

## 首页背景层级与简介布局修正 — 2026-11-14

- 恢复首页浅色模块的双色交替：品牌简介与 Our Story 使用奶油色，五分类入口与 Featured Collection 使用浅奶油白，避免分类区与故事区连成同一背景。
- 将现有 “Pet essentials with warmth, purpose and personality” 品牌简介调整为桌面左文右图结构；右侧仅提供明确的待确认图片占位，未新增素材或改写文案，移动端按先文后占位排列。
- 本轮不修改 Hero、分类图标、Our Story 内容、Featured 产品数据或其他页面。

## 分类图标集成与首页顺序修正 — 2026-11-14

- 使用用户提供的五图标原图裁切 512×512 透明 WebP，保留原始造型、黄色装饰、爱心和阴影；原图与五个衍生文件均纳入既有素材清单和资源映射。
- 首页分类入口更新为 Pet Toys、Feeding、Pet Living、Accessories 与 Sustainable Choice；第五项采用独立属性预览，不向现有产品添加未经确认的环保声明。
- 分类区域背景恢复为 `#fdfaf3`，首页相关模块顺序明确为 Hero（保留品牌简介）、分类入口、Our Story、Featured Collection；其余首页内容与产品信息不变。

## 0.3.8 — 2026-11-14（内页视觉统一与响应式优化）

- 以首页 V0.3 设计变量统一 Our Story、Products、Product Detail、Contact 与 404 的页面头部、留白、卡片、按钮和背景层级，不改已确认首页。
- Our Story 继续复用已登记的故事插图，优化图片与正文关系；未确认的完整品牌故事继续明确标记为占位。
- Products 优化筛选容器、选中态、结果计数与移动端横向滚动；产品卡继续保留 Preview，未增加价格、库存或虚构信息。
- Product Detail 增强图片占位、名称、状态、规格占位和操作层级；Contact 保持联系信息待确认、表单未接后端且提交按钮禁用；404 增加清晰的首页与产品入口。
- 浏览器回归扩展至五类内页在 1440/1024/768/375px 的路由、单一 H1、导航和横向溢出检查。
- 本轮未新增或改写素材，未提交、未推送、未部署；素材完整性、typecheck、lint、build 与浏览器测试通过。

## 0.3.7 — 2026-11-14（下划线端部细化）

- 按参考图加厚下划线两端，保留饱满、轻微粗细变化的笔触；其余视觉元素与文字保持不变。
- 记录参考图仅用于指定修改部分的协作规则。

## 0.3.6 — 2026-11-14（标题装饰笔触）

- 延长下划线，使用封闭矢量轮廓形成两端渐细的笔触。
- 放大爱心并向右上移动，向右旋转 13 度。

## 0.3.5 — 2026-11-14（Hero 分行与脚印造型）

- Hero 主标题在常见桌面宽度固定为两行，并让波浪线完整贴合第二行、爱心位于线尾。
- 脚印改为四趾椭圆与双弧肉垫造型，三组脚印向右倾斜并沿右上方向错落排列。

## 0.3.4 — 2026-11-14（首页故事区装饰细化）

- “Our Story” 装饰文字改用轻量手写字体 Caveat，并细化字重、旋转与标题间距。
- 缩小并重新排列三组脚印，使其更贴近参考图的右下斜向轨迹。

## 0.3.3 — 2026-11-14（首页装饰细节）
- 新增 Hero 标题波浪线、手绘爱心及故事区三组脚印 SVG，并接入统一资源映射和素材索引。
- 故事区增加可编辑的 HTML `Our Story` 手写风格装饰文字。
- 装饰元素由 CSS 控制尺寸、位置与响应式行为，不阻挡交互；1024px 及以下隐藏脚印。

## 0.3.2 — 2026-11-14（标题标点统一）
- 移除所有页面模块主标题末尾的句点，保留标题文字、问号及正文标点。

## 0.3.1 — 2026-11-14（首页按钮修复）
- 恢复 Hero 的 Our story 次按钮，链接至 `/our-story`。
- 主标题移除末尾句点：`Every Tale Begins with Love`；其余 V0.3 文案保持不变。
- 在现有 V0.3 分支继续审核，保留 V0.2 恢复点。

## 0.3.0 — 2026-11-14（首轮视觉优化）
- 保留远端 V0.2 基线 `37485107c38c8a08092fb829cded9f32fc26484d`，在 `feature/v0.3-visual-home` 分支实施，不合并 main、不部署。
- 重构现有 CSS token：统一品牌色、Lora/DM Sans 字体、响应式字号、容器、间距、按钮、圆角、图片比例与断点。
- Header 启用用户提供的透明 Logo；导航仍严格为 Home、Our Story、Products、Contact，保留移动折叠。
- 首页 Hero 标题更新为 `Every Tale Begins with Love.`，保持 HTML 文本；重新平衡桌面与移动端图片焦点和 CTA。
- 分类入口改为统一文字卡片并链接 Products 筛选；Featured Collection 继续使用占位数据，整张卡片可进入详情，不增加价格、购物或收藏功能。
- Our Story Preview 使用已确认图片、左图右文布局和受控内容配置；Footer 延续统一联系配置与占位信息。
- 登记 BOBO-1/BOBO-2 为现有 PNG 的 WebP 衍生版；透明 Logo 作为新版本保留原件并更新稳定资源 ID。未删除或覆盖旧素材。
- 浏览器测试扩展至 1440/1024/768/375px 的 Hero、CTA 与全页横向溢出检查。
- typecheck、lint、build、素材完整性及浏览器回归检查通过。用户已授权保存开发分支并创建 Netlify 测试预览；实际托管结果以部署记录为准。

## V0.2 开发基线保存 — 2026-11-14
- 已完成的网站代码恢复点：`30f0c9635b37e0391ec510f89c66af106edb5601`。
- 本轮复验 typecheck、lint、build 与浏览器测试全部通过；浏览器测试覆盖路由、导航、筛选、禁用表单、404 和 375px 移动菜单/溢出。
- 增补临时文件、TypeScript 缓存和测试报告忽略规则；无页面、设计或产品数据变更。
- 保存分支：`baseline/v0.2-2026-11-14`。提交使用 `[skip netlify]`，不合并 main，不执行正式部署。

## 0.2.0 — 2026-11-13（首次可运行网站）
- 初始化 React、TypeScript、Vite 与 React Router，并生成锁文件（未执行 Git commit）。
- 完成 Home、Our Story、Products、Product Detail、Contact 与 Not Found 页面。
- 主导航严格限定为 Home、Our Story、Products、Contact；完成桌面和移动折叠状态。
- 建立可维护的产品数据、分类筛选、统一联系配置与统一素材引用。
- 使用原始 Logo、无字 Banner 和故事配图；保留原件不修改。素材批准用于 V0.2 预览，正式权利待确认。
- 联系表单未接后端，清晰告知且禁用提交；产品卡和规格均标注为占位预览。
- 增加素材构建门禁和浏览器行为检查；类型、lint、build、路由及 375px 检查通过。
- 未执行生产部署、Git commit 或 push。

## 0.1.0 — 2026-11-13（准备阶段）
- 检查空仓库与远端引用，未修改配置、提交或推送。
- 创建基础文档、七页规划、素材规范与资料缺口清单。
- 保存原 ZIP、8 个原件副本、联系表与 SHA-256 清单。
- 建立 4 个稳定资源 ID，复制候选网页素材，均待审核发布。
- 核对参考站首页信息组织及 Vite 官方构建说明。
- 未创建正式页面、安装依赖、构建或部署；网站主页预想.psd 已由用户手动删除，不纳入项目。
## 2026-11-18 — Products page visual refinement

- Replaced the Products banner image with the user-provided Pet Toys banner and kept its heading, subtitle, yellow underline, and heart as separate HTML/assets.
- Updated Products page category labels to the confirmed five display names; Daily Essentials is an explicit empty preview state until products are verified.
- Adjusted product cards to contain images without cropping and gave the product-name/details area the warm cream panel treatment.

## 2026-11-18 — Contact page three-section refresh

- Rebuilt Contact as three focused modules: Our Story, Our Factory, and Contact Us.
- Replaced the story banner and contact decorations with the user-provided assets, and added section/contact-channel icons.
- Kept all business contact values as explicit unverified placeholders; no form or direct contact links were enabled.
- Removed “Browse previews” and the decorative heart from the Products banner area.

## 2026-11-18 — Site-wide content and asset cleanup

- Positioned the Our Story underline from the complete icon/title lockup, fixing the persistent right offset at its source.
- Removed visible placeholder, preview, pending-contact and unconfirmed-specification copy from the active three-page experience.
- Redirected legacy story and product-detail URLs to the active Contact and Products pages and removed their unused page components.
- Renamed product image files and stable asset IDs by business category, removed superseded public assets and archived sources, and documented the exact image-replacement workflow in `docs/IMAGE_REPLACEMENT.md`.
- Applied Context7 guidance: unavailable values are conditionally omitted, decorative images keep empty alt text, and meaningful product images use descriptive alt text and fixed dimensions.

## 2026-11-18 — Home introduction illustration

- Replaced the home introduction image with the user-provided white-dog-and-flower illustration.
- Archived the original JPEG and published a stripped, resized high-quality WebP through the stable `home.introduction` asset ID.
- Added the exact future replacement path and dimensions to `docs/IMAGE_REPLACEMENT.md`.

## 2026-11-18 — Product and contact content refinement

- Removed both Our Story buttons from the home page without changing the story module itself.
- Removed the Products banner underline, added supporting copy, and converted the four reference cards to named products with the prices shown in the supplied design reference.
- Restored the five Contact Us channel rows, icons, dividers and decorative artwork while leaving unconfirmed values empty.
- Shifted the Contact Our Story underline to the right and documented the evidence-based product addition workflow.

## 2026-11-19 — Section kicker and contact underline refinement

- Unified small section labels with the orange, handwritten-style Our Story treatment used on the home page.
- Shortened the Our Factory and Contact Us underline ornaments and aligned them to the left edge of their headings.

## 2026-11-19 — Product slots and homepage heading cleanup

- Removed the “Browse by category” and “Collection” kicker labels while keeping both homepage modules and their content.
- Added four editable product slots for each Products page category, using existing category imagery until real product photos are supplied.
- Enlarged the Our Factory and Contact Us underline ornaments while retaining left alignment.

## 2026-11-19 — Footer contact labels restored

- Restored the footer Contact column and its Business Email / Company Address labels while keeping unknown values empty.
- Confirmed the legacy Product Detail component was `src/pages/ProductDetailPage.tsx` in V0.2 commit `30f0c96`; the current showcase intentionally redirects `/products/:slug` to `/products`.

## 2026-11-19 — Codebase handoff cleanup

- Applied Context7-guided React/TypeScript cleanup: removed an unnecessary memoization around static product filtering and kept data, configuration, components and styles separated.
- Formatted source files and CSS with the checked-in Prettier configuration, and added concise Chinese comments at shared mapping, layout and data boundaries.
- Added `docs/MAINTAINER_GUIDE.md` with directory responsibilities, safe edit order, validation commands and current page boundaries.
- Added `docs/REPOSITORY_WORKFLOW.md` with the complete local repository workflow for the next maintainer.

