# 开发环境与工作流（V0.5 Demo）

V0.5 Demo 使用 Node v24.22.1、npm 11.9.0、React 19.3、TypeScript 6.0、Vite 8.3 与 React Router 8.5。Vite 8 官方要求 Node 20.19+ 或 22.12+；当前环境满足。TypeScript 采用 6.0，因为当前 `typescript-eslint` 稳定版的 peer range 尚未覆盖 TypeScript 7，不使用强制安装绕过兼容性检查。

```bash
npm ci                 # 按 package-lock.json 安装
npm run dev            # Vite 开发服务，默认 http://localhost:5173
npm run typecheck      # TypeScript project references
npm run lint           # ESLint + React Hooks 规则
npm run test:browser   # 路由、导航、筛选、表单、404、移动端行为
npm run build          # 素材门禁 + 类型检查 + Vite 静态构建
npm run preview        # 本地检查 dist；不是生产服务器
npm_config_cache=/tmp/bobotale-npm-cache npx --yes prettier@3.5.3 --write "src/**/*.{ts,tsx,css}"  # 统一格式
```

`test:browser` 使用系统 Chromium 和 `playwright-core`，默认要求 5173 开发服务已运行；可通过 `PREVIEW_URL` 指向其他本地预览地址。测试截图仅写入 `/tmp/bobotale-mobile-preview.png`。

目录职责：`src/components` 公共组件；`src/pages` 路由页；`src/data/products.ts` 产品、分类和规格类型；`src/config/site.ts` 联系配置；`config/assets.json` 唯一素材清单；`src/styles/global.css` token、布局和组件样式。

新增产品：先确认名称、价格、分类、图片和图片权利，把原图归档到 `assets/originals/<日期>/products/<slug>/`，网页衍生图放到 `public/assets/products/items/<slug>/`；依次更新 `config/assets.json`、`src/config/assets.ts`、`src/data/products.ts` 和 `docs/ASSET_INVENTORY.json`。当前 Products 页为 Pet Toys、Feeding & Hydration、Beds & Comfort、Collars & Apparel、Daily Essentials 五类各保留 4 个可编辑产品槽位；替换槽位时只改对应数据和素材映射。未知值保持空值或不提供，不写入猜测值。完整步骤见 `docs/IMAGE_REPLACEMENT.md` 的“添加产品”。更换 Logo/Hero/故事图只改素材清单路径，页面不直接硬编码路径。

构建门禁 `scripts/check-public-assets.mjs` 会拒绝 `publish=false`、空 alt 或缺失文件；`scripts/validate_assets.py` 检查原 ZIP、原图哈希和网页副本。V0.2 素材仅批准用于预览，正式权利仍待确认。

官方依据：https://vite.dev/guide/ 、https://vite.dev/guide/build 、https://reactrouter.com/api/declarative-routers/BrowserRouter 、https://reactrouter.com/api/components/NavLink 。
