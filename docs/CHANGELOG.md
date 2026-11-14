# Changelog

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
