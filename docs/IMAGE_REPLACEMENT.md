# 图片素材替换操作

网站页面只引用 `public/assets/` 中的发布文件，组件统一通过 `config/assets.json` 的稳定资源 ID 获取路径。不要直接在 JSX 中写文件路径，也不要覆盖原文件。

## 1. 准备图片

1. 保留相机或设计软件导出的原图，放入 `assets/originals/<YYYY-MM-DD>/<模块>/`。
2. 文件名使用小写英文 kebab-case，例如 `factory-workshop-2026.webp`。
3. 照片优先输出 WebP；透明插画使用透明 WebP 或 SVG；不要把 PNG 改后缀冒充 WebP。
4. 保留原比例。网页图建议使用 sRGB，删除不必要的 EXIF；不要放大低分辨率图片。
5. 新版本使用新文件名，不覆盖旧文件。确认页面已切换且清单已更新后，才移除旧的发布副本。

## 2. 发布目录与推荐尺寸

| 用途 | 发布目录 | 建议尺寸/比例 | 稳定资源 ID |
|---|---|---|---|
| 首页 Hero | `public/assets/home/hero/` | 1774×887，约 2:1；同时准备 1200px WebP | `home.hero` |
| 首页故事图 | `public/assets/home/story/` | 1774×887；同时准备 1200px WebP | `home.story` |
| 首页品牌介绍右图 | `public/assets/home/introduction/` | 建议至少 1200px，当前使用 1200×1096；组件内按 4:3 留白完整展示 | `home.introduction` |
| 产品页 Banner | `public/assets/products/banner/` | 2172×724，3:1 | `products.banner.toys` |
| 四张产品分类图 | `public/assets/products/items/` | 当前 330×238，保持统一比例 | `products.pet-toys` 等四项 |
| 咨询页 Story Banner | `public/assets/contact/banner/` | 1920×640，3:1 | `contact.banner` |
| 工厂照片 | `public/assets/contact/factory/` | 4:3，三张尺寸一致 | `contact.factory-1` 至 `contact.factory-3` |
| 标题及联系图标 | `public/assets/contact/icons/` | 透明 WebP 或 48×48 SVG | `contact.icon.*` |

## 3. 更新映射

在 `config/assets.json` 找到对应稳定 ID，只更新以下字段：

- `src`：浏览器路径，以 `/assets/` 开头；
- `source`：仓库内发布文件路径；
- `derivedFrom`：原图归档路径；
- `width`、`height`、`alt`；
- `sha256`、`bytes`；
- `rightsStatus` 和 `approval`。

如果只是替换同一用途的图片，不修改稳定 ID，也不需要修改 React 组件。只有新增用途时，才同步更新 `src/config/assets.ts`。

SHA-256 和字节数可用：

```bash
sha256sum public/assets/<目录>/<文件>
stat -c '%s' public/assets/<目录>/<文件>
```

## 4. 更新清单并验证

在 `docs/ASSET_INVENTORY.json` 同步文件名、路径、尺寸、字节数、SHA-256、来源、用途、衍生关系和权利状态。用户提供图片仍使用 `pending-formal-confirmation`，除非已有明确的商用授权记录。

运行：

```bash
npm run typecheck
npm run lint
npm run build
npm run test:browser
```

在 1440、1024、768、375px 检查裁切、清晰度、透明背景、替代文字和横向溢出。确认新文件已被映射引用后，再删除不再使用的 `public/assets/` 发布副本；原图归档仅在有独立备份且明确授权清理时删除。

## 5. 联系方式

真实联系信息在 `src/config/site.ts` 中填写。当前未知值使用 `null`，React 不渲染对应行；不要填写示例邮箱、电话号码或地址。填写后重新执行全部检查，再更新 Site。
