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

## 5. 添加产品

产品资料统一维护在 `src/data/products.ts`，卡片组件不要直接写产品内容。新增产品时：

1. 取得已确认的英文产品名、展示价格、所属分类和独立产品图；不要根据图片猜测材料、尺寸、认证或库存。
2. 将原图归档到 `assets/originals/<YYYY-MM-DD>/products/<slug>/`，优化后的 WebP 放入 `public/assets/products/items/<slug>/`。`slug` 使用小写英文 kebab-case。
3. 在 `config/assets.json` 新增稳定素材 ID，例如 `products.<slug>`，记录 `src`、`source`、`derivedFrom`、尺寸、alt、SHA-256、文件大小和权利状态。
4. 在 `src/config/assets.ts` 的 `productImages` 中加入该素材 ID 的类型化映射。
5. 在 `src/data/products.ts` 的 `products` 数组追加一项，填写唯一 `slug`、正式名称、正确分类、展示价格和图片素材 ID。没有证据的字段保持空数组或省略，不能填写猜测值。
6. 在 `docs/ASSET_INVENTORY.json` 登记原图和网页衍生图关系；如果产品价格或名称仍处于审核阶段，在内容审核记录中注明来源和状态。
7. 运行 `npm run typecheck`、`npm run lint`、`npm run build` 和 `npm run test:browser`，检查 All 与对应分类筛选、图片加载、价格位置和 1440/1024/768/375px 布局。

当前四张 Pet Toys 产品卡的名称与价格来自用户提供的产品页效果图；其余四个产品分类各保留 4 个可编辑槽位，暂沿用现有分类图片，不代表已确认商品。Sustainable Choice 仍为属性预览入口，没有可靠属性数据时保持空状态。替换或正式发布产品必须取得新的名称、价格和产品图片，不能复制现有卡片凑数。

## 6. 联系方式

真实联系信息在 `src/config/site.ts` 中填写。当前未知值使用 `null`；页面仍保留 Email、Phone、WeChat、WhatsApp、Address 五行结构、图标、分隔线和右侧字段名称，但不显示虚构的联系方式。将对应字段的 `null` 改为带引号的真实内容即可，例如 `businessEmail: 'name@example.com'`。填写后重新执行全部检查，再更新 Site。
