# 项目交接简明指南

## 目录职责

- `src/pages/`：三个实际页面：`HomePage`、`ProductsPage`、`ContactPage`，以及 `NotFoundPage`。
- `src/components/`：页头、页脚、布局、SEO、标题和产品卡等可复用组件。
- `src/data/`：产品分类、筛选和产品槽位数据；不在 JSX 中硬编码产品列表。
- `src/config/`：站点联系方式和类型化素材入口。
- `src/styles/global.css`：设计令牌、共享组件样式、页面样式和响应式断点；中文注释标出主要区域。
- `config/assets.json`：唯一运行时素材映射；`docs/ASSET_INVENTORY.json` 是素材登记清单。
- `public/assets/`：网站实际发布的优化图片和 SVG；`assets/originals/` 只保存原件归档，不进入发布包。
- `scripts/`：素材门禁和浏览器回归检查。

## 日常修改顺序

1. 先读取 `AGENTS.md`、本指南和对应页面文档，确认修改范围。
2. 图片先按 `docs/IMAGE_REPLACEMENT.md` 入库并更新稳定资源 ID，再改页面。
3. 产品先改 `src/data/products.ts`；联系方式只改 `src/config/site.ts`。
4. 共享视觉改 `src/styles/global.css`，页面只保留结构和内容，不复制颜色、间距或资源路径。
5. 运行 `npm run typecheck`、`npm run lint`、`npm run build`、`npm run test:browser`。
6. 使用项目根目录的 `.prettierrc.json` 格式化 `src/`：

   ```bash
   npm_config_cache=/tmp/bobotale-npm-cache npx --yes prettier@3.5.3 --write "src/**/*.{ts,tsx,css}"
   ```

## 当前页面边界

网站只有 Home、Products、Contact 三个主页面，不包含购物车、支付、账户或表单后端。`/products/:slug` 是历史详情路由，目前重定向到 Products；原详情组件曾位于 `src/pages/ProductDetailPage.tsx`。

更完整的分支、提交、推送、合并、冲突处理和恢复命令见 [REPOSITORY_WORKFLOW.md](REPOSITORY_WORKFLOW.md)。
