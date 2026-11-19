# 页面与导航（V0.2 实现）

2026-11-18 目标结构（待实施）：`/` Home、`/products` Products、`/contact` Contact。咨询页包含 `#our-story`、工厂和联系方式；旧 `/our-story` 将迁移至咨询页对应锚点。产品详情保留为下级页面，404 保留。主导航仅三项；无提交表单。以下为历史实现，迁移步骤见 [SHOWCASE_PLAN.md](SHOWCASE_PLAN.md)。

| 页面 | URL | 状态与主要去向 |
|---|---|---|
| Home | `/` | 已实现；Products、Our Story、Contact |
| Our Story | `/our-story` | 已实现；故事占位、设计方向、Products |
| Products | `/products` | 已实现；查询参数 `?category=` 分类筛选及详情入口 |
| Product Detail | `/products/:slug` | 已实现；占位图集、待确认规格、Contact inquiry |
| Contact | `/contact` | 已实现；统一联系占位值与禁用表单 |
| Not Found | `*` | 已实现；未知页面及未知产品均显示 404 内容 |

主导航严格为 `Home | Our Story | Products | Contact`。Logo 返回首页；桌面横向展示，移动端使用带 `aria-expanded` 状态的折叠菜单。当前页由 `NavLink` 显示黄色下划线或移动端背景状态。

分类筛选使用 `/products?category=toys|feeding|living|accessories`，无效分类回退至 All。详情页提供 Home → Products → 当前预览名面包屑。询盘链接可携带 `?product=:slug`，但表单未接入后端且保持禁用。

部署静态 SPA 时仍需配置子路径回退 `index.html`；实际静态资源和未来 API 路径应排除。域名、canonical、sitemap 和独立隐私页待后续确认。
