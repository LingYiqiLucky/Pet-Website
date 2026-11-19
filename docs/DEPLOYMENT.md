# 部署与预览

网站是纯展示站，联系方式由访客通过外部平台沟通，不包含在线购物、提交表单或后端服务。

## 本地预览

```bash
npm ci
npm run dev
```

开发地址为 `http://localhost:5173/`。生产构建可使用 `npm run build && npm run preview`，发布目录只能是 `dist`。

## Sites 预览

项目当前使用 Sites 作为受控预览。提交前运行 `npm run typecheck`、`npm run lint`、`npm run build` 和 `npm run test:browser`，确认提交 SHA 后再通过既有 Sites 流程发布。不要直接把仓库根目录或 `public` 目录作为网站根目录。

静态托管必须支持 React Router 的 SPA 回退到 `index.html`，并在预览环境启用 noindex。正式域名、TLS、访问权限和生产发布需要另行确认。

流程：审核内容/素材→npm ci→类型/lint/测试→npm run build→检查 dist 无原 ZIP、PSD、参考图和待审核内容→本地 preview→经授权发布受控预览→真实后端联调→品牌审核→获得生产授权→发布。发布目录只能 dist，不能仓库根或 public 的完整内部档案。

React Router 需子路径回退 index.html（静态资源和实际 API 路由除外），验证 /products/<slug> 刷新、缺失资源和 404 的 HTTP/页面行为。若使用静态预渲染则按实际产物设置规则，不能盲目 catch-all。预览 noindex，若材料保密须访问控制；robots 不等于保密措施。

域名由负责人提供并核实控制权；配置 DNS/TLS、选定 www 或裸域、统一重定向、canonical/sitemap/robots；切换前保存旧记录。配置 CSP 等安全响应头须兼容实际字体、图片和表单端点。

当前不启用表单、邮件投递或询盘后端；Contact 页面仅展示待确认联系方式，访客通过外部平台联系。

回滚：记录 Git 提交、锁文件、构建产物和 Sites 发布版本 ID，保留上一稳定产物；出现故障使用 Sites 回滚并复测导航、联系方式和图片。当前 V0.5 Demo 发布版本由 Sites 记录维护。
