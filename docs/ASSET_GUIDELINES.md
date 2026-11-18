# 素材管理

V0.4 三页展示站的逐步图片替换流程见 [SHOWCASE_PLAN.md](SHOWCASE_PLAN.md)。两张新效果图仅用于布局参考，真实商品与工厂图片待用户提供；不将整张效果图用作页面或裁出工厂照片冒充真实资料。未收到原图前使用页面占位框，无需新增素材清单记录。

原件 assets/originals/2026-11-13/，保留原 ZIP 与解包副本，文件名按 ZIP CP437→GBK 恢复，字节未改。网站主页预想.psd 已由用户手动删除，明确不纳入项目，不作为待补素材。不要把原始目录、参考图、内部截图打进 dist。V0.2 使用 Logo、无字 Hero 和故事配图；其 `approval` 为预览批准，正式商用权仍待确认。

网页实际使用目录为 public/assets/brand、home/hero、home/story。后续新增素材使用下列页面/模块规则；没有真实素材不预建空目录。内部布局与路线图仅供研究。

现有路径优先保留，不为统一命名而全面重组。`home/story` 配图目前也被 Our Story 复用，不再复制一份；新商品图以 products/items/<slug>/ 管理，必要时按 gallery/thumb 细分。

| 逻辑分类（相对于 public/assets/） | 现有路径与新增规则 |
|---|---|
| shared/logo/ | 已有 brand/logo.png，继续复用 brand/，不另建同类 Logo 目录 |
| home/hero/ | 沿用现有目录 |
| home/categories/ | 有新分类图时按此路径新增 |
| home/brand-story/ | 已有 home/story/，继续复用，不重复建目录 |
| home/featured/ | 仅放首页专用素材；商品本体图复用 products/items/ |
| our-story/ | 仅放独立品牌故事图；共用配图复用现有 home/story/ |
| products/categories/ | 正式产品分类图 |
| products/items/ | 按 <slug>/ 分商品管理 |
| contact/ | 联系页确有专用素材时使用 |

英文 kebab-case 文件名，扩展名小写；新版本加 -v2，禁止覆写原件。产品图命名 <slug>-<view>-<width>.<format>；原件保留原中文名。

统一映射 config/assets.json，ID 稳定，src 可替换，包含来源、宽高、alt、审核、权利状态、publish 与 variants。组件只解析 ID；替换图片修改映射并重新核对焦点、alt、比例。`npm run build` 在素材未发布、alt 为空或文件缺失时失败。V0.2 保留 PNG fallback，并为 Hero 与故事图提供 1200px WebP（约 64KB 与 142KB）；原件保持不变。

衍生策略：保留源图，按实际展示尺寸与 DPR 导出 480/768/1200/1774 宽（不放大），比较 WebP/AVIF 与原图画质，picture/srcset/sizes 加 fallback；Logo 保留原版 PNG，未经批准不优化变形或重绘。单张 Hero 建议争取 <300KB，卡片 <100KB，画质优先，实际结果记录。透明图须保留 alpha；校验色彩与文字清晰度。首屏 Hero eager，可设置 fetchpriority；非首屏 lazy，尺寸固定。

入库流程：接收→CRC/解码/尺寸/哈希→人工用途检查→版权和品牌审核→生成衍生图→更新映射→页面预览→发布白名单检查。python3 scripts/validate_assets.py 只读验证完整性和映射，不替代品牌审核。

重复检查：8 个 SHA-256 均不同，无完全重复。Banner 两版场景相关但不同构图/文字，不能声称只是可移除文字层；两张首页稿为衍生设计方案；配图1为独立插图。不删任何版本。

## 长期导入与替换规则

素材来源分工：ChatGPT 资料库项目文件夹 **Pet site** 保存原始品牌素材；仓库 `assets/originals/` 保留已经接收到工作区的原件档案，`public/assets/` 保存网站使用的图片。资料库中的文件不会自动同步到 Codex 或 GitHub。每次先验证目标文件实际可读，若不可读，明确说明所需文件名及用途，等待提供，不擅自寻找其他图片替代。

1. 接收前先核实文件可访问性。不假设 Codex 能直接读取 ChatGPT 的 Pet site 资料库；请在当前会话上传文件，或提供已授权、实际可读取的来源。说明素材用途、版本、是否替换、图片权利及内容审核状态。
2. 入库前搜索现有目录、`docs/ASSET_INVENTORY.json` 与 `config/assets.json`，计算新文件 SHA-256 并比较。哈希相同直接复用已有路径；文件名不同不代表新素材。跨格式、缩放、裁切和透明背景版本须比对尺寸、alpha 与画面，记录为衍生/替代版本，不能自动判为完全重复。
3. 原始素材不覆盖、不删除。确属新文件时按接收批次存入现有 `assets/originals/` 结构；在已有清单中追加来源、尺寸、格式、字节数、SHA-256、用途与审核状态，不新建平行目录或索引。ZIP 与解包副本的共存为归档设计。
4. 同一素材优先复用现有原件及网页版本。原件与 public 发布副本可以有相同哈希；不要因此自动删除。已优化 WebP 无需重复处理。
5. 网页优化版本在 `config/assets.json` 的同一稳定 ID 下记录 `source` 与 `variants`；新衍生版本记录路径、格式、尺寸及 SHA-256 到现有清单。透明 Logo 必须使用负责人提供的文件，不擅自抠图或重绘。
6. 获准替换后，优先只修改资源映射中的 src、尺寸、alt 和 variants；检查现有 PNG fallback 与 WebP 是否成套更新，避免旧 WebP 继续显示旧画面。保留原件，检查所有复用该 ID 的页面。

对于未登记关系但视觉相同的跨格式/跨尺寸图片，先标记为疑似重复并说明差异；只有来源与转换关系得到确认后才标记为衍生版本。新文件若是更新版，先报告替换范围与所有受影响页面，按用户本轮授权决定是否启用，不自动覆盖、移动或删除旧原件。

## 唯一素材索引与字段规范

继续扩展 `docs/ASSET_INVENTORY.json`，不另建冲突索引；`docs/ASSET_INVENTORY.md` 是便于阅读的摘要，`config/assets.json` 是网站运行时映射。以实际 JSON 映射核对使用状态，不能根据摘要或文件存在性推断已使用。当前 Markdown 摘要中的“含字 Hero 的映射”是历史描述：实际映射仅有 home.hero、brand.logo、home.story，含字 Hero 只保留原件。

未来新增或更新索引记录采用以下字段；已有 name/source/sha256/width/height 等字段保留并逐步扩展，不改写历史哈希：

| 字段 | 含义 |
|---|---|
| id | 稳定素材 ID；发布版本关联同一原件 ID |
| name、source | 文件名、仓库文件位置（沿用既有字段） |
| sha256 | 文件内容 SHA-256；每个物理版本分别记录 |
| width、height、format、bytes | 尺寸、格式、文件大小 |
| pageModules | 使用页面/模块列表，支持同图多处复用 |
| isOriginal | 是否原件；WebP 等优化版本必须为 false |
| usedOnSite | 是否已由当前页面引用；不能只看 public 中是否有文件 |
| duplicateStatus、duplicateOf、differenceNotes | none/exact/suspected/derived；关联 ID/路径及格式、尺寸、alpha、画面差异 |
| rightsStatus | pending-formal-confirmation/confirmed/restricted；确认时记录依据、审核人和日期 |
| derivedFrom、variants | 原件对应关系与网页版本；与运行时映射的 source/variants 保持一致 |

当前原件索引已具备文件名、路径、哈希、尺寸、格式、用途和接收状态，尚未逐条回填上述全部字段。本轮仅制定扩展规范；下次实际入库时在原索引补齐相应记录，不把网页优化文件当新原件。

## 每次新增素材的执行顺序

读取指定文件并核实可访问性 → 查现有索引和目录 → SHA-256 去重 → 跨格式/尺寸视觉比较 → 完全重复则复用 → 新素材按模块归类，更新版先报告差异和影响范围 → 保留原件并按用途生成必要 WebP（复用已优化版本） → 更新现有索引与资源映射 → 只修改获授权的使用页面 → 校验哈希、映射、构建及相关页面效果。

网页版本采用清晰英文 kebab-case 名称；转换保持主体、颜色和比例，透明背景保留 alpha，不无故裁切或放大。无法取得原件时，不把下载到的优化图冒认为原始文件。

## 项目原创 SVG

项目生成的装饰 SVG 直接作为可发布原始矢量文件保存在对应的 `public/assets/<page>/<module>/` 目录，并通过 `config/assets.json` 的稳定 ID 引用。文件使用小写 kebab-case、正确 `viewBox`、精简 path/shape，不嵌入脚本、远程资源、字体或 Base64 内容。颜色优先由 CSS 控制；通过 `img` 引用时可写入设计系统的明确色值。纯装饰图片在组件中使用空 `alt` 和 `aria-hidden="true"`，CSS 设置 `pointer-events: none`。每个文件必须在 `docs/ASSET_INVENTORY.json` 登记尺寸、字节数、SHA-256、页面模块、创建日期和 `project-original-pending-internal-confirmation` 权利状态。

## V0.3 前检查记录（2026-11-14）

V0.2 保存点 `37485107c38c8a08092fb829cded9f32fc26484d` 与远端一致。原 ZIP CRC、8 张原图 SHA-256 及 3 个资源映射校验通过。

全目录发现 3 组字节完全重复，均为有意保留的原件/网页副本：

| 原件 | 网页副本 |
|---|---|
| LOGO-商标.png | public/assets/brand/logo.png |
| Banner-无文字.png | public/assets/home/hero/banner.png |
| 配图1.png | public/assets/home/story/illustration.png |

8 张原始图片彼此哈希均不同。2 组跨格式图片是已登记的优化衍生版本（1774×887 PNG → 1200×600 WebP），并非新商品素材：

| WebP | SHA-256 |
|---|---|
| home/hero/banner-1200.webp | 9e23943e00b4bef956b380f5b4e7673c651a0059842679b4171230342bcf18e9 |
| home/story/illustration-1200.webp | d299e0c9b3c4ee1767a3d29bd7405aa7db34f0e57c8520e714ccce7deb0d5d61 |

WebP 路径相对于 public/assets/。本轮仅检查并记录，不转换、不删除、不迁移图片，也不修改资源映射。
