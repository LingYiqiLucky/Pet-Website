# V0.4 三页展示站开发计划

状态：2026-11-18 产品页第一版已实施，咨询页仍待开发。开发分支 `feature/v0.4-showcase`，基于合并提交 `68d3651`。

## 目标与边界

网站用于向国际客户展示产品、工厂与联系方式。客户通过邮箱、电话、微信、WhatsApp 等外部渠道联系并开展业务。网站不提供购物、价格结算、账户或提交表单，也不建设询盘后端。

主导航为 Home、Products、Contact（咨询页）。咨询页包含 Our Story、Our Factory、Contact Us。两张用户提供的效果图只作为页面结构、信息层次和视觉方向参考，采用响应式 HTML 实现，不以整张截图代替网页。字号、容器宽度、图片比例、间距、断点、按钮和交互继续沿用现有 BOBOTale 设计 token 与原网站统一规范；效果图的价格、24 Products 等示意数量不作为业务数据。

用户允许设计稿内容暂作占位；故事、工厂描述、联系值必须标记为 Preview / pending verification，不视为事实或正式授权。示例邮箱、电话、账号不启用 mailto、tel 或外部平台链接。真实图片待用户提供，先使用明确图片占位框，不从整张效果图裁切商品或工厂图片冒充原图。

## 开发步骤

1. 整理共享页头、页脚及三项导航；保留现有首页设计，只调整必要链接。旧 `/our-story` 规划重定向到 `/contact#our-story`，产品详情保留为产品页下级内容，不列入主导航。
2. 产品页按效果图实现分类导航风格、Banner、筛选工具条与四列产品网格。当前已接入用户提供的 Banner 和四张产品图占位；分类名称与现有 ID 建立显式映射。Daily Essentials 的业务归属待确认，不能擅自归入环保属性或重分类现有产品。保留可用筛选，未实现的示意排序不呈现为可操作控件。
3. 咨询页按效果图实现故事图文、工厂简介、三张工厂图片、联系信息和装饰布局；彻底移除表单及提交按钮。联系渠道集中配置，占位值与已确认值明确区分。
4. 用户提供原始图片后，按现有资产规范登记和接入；图片未到位时保留对应尺寸占位。保留现有品牌色、字体和已确认素材，不新增未经授权的品牌图案。
5. 更新浏览器回归：三项导航、旧链接跳转、分类筛选、详情、外部联系方式、无表单与无购物功能；检查 1440/1024/768/375px、键盘、图片和横向溢出。执行素材校验、typecheck、lint、build、test:browser。
6. 审阅 diff 与截图、确认真实内容后提交。停止使用 Netlify；后续另选静态托管，当前不部署、不自动推送旧预览分支。

## 后续替换真实图片

完整的逐项路径、稳定资源 ID、建议尺寸和验证命令见 `docs/IMAGE_REPLACEMENT.md`。

1. 在当前会话上传原图，并说明用途：产品横幅、商品（名称/ID/视角）、故事、工厂外观、生产车间、仓储或联系装饰；同时说明图片来源、可公开范围及商用权。资料库文件名本身不代表工作区可读取。
2. 先比较现有目录与 SHA-256，重复素材复用。新原图归档到 `assets/originals/<接收日期>/`，不覆盖旧文件；不要把网页压缩版冒充原图。
3. 网页版本沿用 `public/assets/products/items/<slug>/`、`products/categories/`、`our-story/`；工厂和联系专用图使用 `public/assets/contact/`，可按 factory 等模块细分。英文 kebab-case，新版本另命名，保留原比例及透明度。
4. 在 `docs/ASSET_INVENTORY.json` 登记原图和衍生图的来源、用途、尺寸、字节数、SHA-256、衍生关系和权利状态；在 `config/assets.json` 更新稳定资源 ID 的 src、variants、宽高、alt、source 与预览批准状态，再同步 `src/config/assets.ts` 类型映射。
5. 页面始终通过稳定资源 ID 引用。替换时修改映射，不在多个组件散改路径；同步全部 variants，避免仍加载旧图。首次接入工厂/商品图时再创建对应稳定 ID，不预登记不存在的文件。
6. 校验素材完整性并构建，在四种宽度检查主体、清晰度、裁切、加载及 alt。得到真实资料确认后移除相应占位提示并启用正确外部联系链接。

## 咨询页联系方式手动修改

打开 `src/config/site.ts`，修改 `businessEmail`、`phone`、`wechat`、`whatsapp` 和 `companyAddress` 五个字段。只填写品牌负责人确认可公开的值；保存后运行 `npm run typecheck`、`npm run lint`、`npm run build` 和 `npm run test:browser`。如果需要让邮箱、电话或外部平台可点击，再由开发者根据确认后的账号单独加入链接，不直接启用示例值。

咨询页图片统一在 `config/assets.json` 管理：Banner 使用 `contact.banner`，工厂图使用 `contact.factory-1` 至 `contact.factory-3`，爪子装饰使用 `contact.paw-envelope`、`contact.paw-decoration`、`contact.paw-stamp`。替换真实图片时只更新这些稳定 ID 的 `src`、尺寸、alt、`derivedFrom`、SHA-256 和权利状态。

咨询页当前固定为三个模块：Our Story（文字叠加在 `contact.banner` 左侧留白区）、Our Factory（标题图标、右侧爪印及三张工厂预览）、Contact Us（渠道图标、标签和值同一行并由竖线分隔、右侧信封与印章装饰）。模块标题图标使用 `contact.icon.story`、`contact.icon.factory`、`contact.icon.contact`，联系方式图标使用 `contact.icon.email`、`contact.icon.phone`、`contact.icon.wechat`、`contact.icon.whatsapp`、`contact.icon.address`。

## 本轮图片位置

- 原始归档：`assets/originals/2026-11-18/products/`，保留 1 张产品页参考图、1 张 Banner PNG 和 4 张产品占位 PNG。
- 网站 Banner：`public/assets/products/banner/product-banner-toys.webp`；标题、副标题、黄色线和爱心由独立 HTML 与既有素材渲染，未写入图片。
- 网站产品图：`public/assets/products/items/pet-toys.webp`、`feeding-hydration.webp`、`beds-comfort.webp`、`collars-apparel.webp`。
- 运行时映射：`config/assets.json` 中的 `products.banner.toys`、`products.pet-toys`、`products.feeding-hydration`、`products.beds-comfort`、`products.collars-apparel`；组件访问统一经过 `src/config/assets.ts`。产品页分类文案为 Pet Toys、Feeding & Hydration、Beds & Comfort、Collars & Apparel、Daily Essentials。
- 目前 WebP 发布文件约 6–10 KB/张，原始 PNG 仅保存在归档目录，不进入页面发布目录。
- 咨询页发布文件位于 `public/assets/contact/banner/`、`public/assets/contact/factory/` 和 `public/assets/contact/decorations/`；三张爪子装饰已使用透明背景 WebP，原始 PNG 保存在归档目录。

待提供：各产品独立原图与正式资料、产品横幅、三张工厂原图及合作关系说明、故事图片、正式邮箱/电话/微信/WhatsApp/地址、Daily Essentials 分类定义、非 Netlify 托管选择。
