# 素材管理

原件 assets/originals/2026-11-13/，保留原 ZIP 与解包副本，文件名按 ZIP CP437→GBK 恢复，字节未改。网站主页预想.psd 已由用户手动删除，明确不纳入项目，不作为待补素材。不要把原始目录、参考图、内部截图打进 dist。V0.2 使用 Logo、无字 Hero 和故事配图；其 `approval` 为预览批准，正式商用权仍待确认。

网页候选目录 public/assets/brand、home/hero、home/story。后续扩展 products/<slug>/{gallery,thumb}、about/story、manufacturing/<process>、oem-odm/<step>；没有真实素材不建虚假图片。内部布局与路线图仅供研究。

英文 kebab-case 文件名，扩展名小写；新版本加 -v2，禁止覆写原件。产品图命名 <slug>-<view>-<width>.<format>；原件保留原中文名。

统一映射 config/assets.json，ID 稳定，src 可替换，包含来源、宽高、alt、审核、权利状态、publish 与 variants。组件只解析 ID；替换图片修改映射并重新核对焦点、alt、比例。`npm run build` 在素材未发布、alt 为空或文件缺失时失败。V0.2 保留 PNG fallback，并为 Hero 与故事图提供 1200px WebP（约 64KB 与 142KB）；原件保持不变。

衍生策略：保留源图，按实际展示尺寸与 DPR 导出 480/768/1200/1774 宽（不放大），比较 WebP/AVIF 与原图画质，picture/srcset/sizes 加 fallback；Logo 保留原版 PNG，未经批准不优化变形或重绘。单张 Hero 建议争取 <300KB，卡片 <100KB，画质优先，实际结果记录。透明图须保留 alpha；校验色彩与文字清晰度。首屏 Hero eager，可设置 fetchpriority；非首屏 lazy，尺寸固定。

入库流程：接收→CRC/解码/尺寸/哈希→人工用途检查→版权和品牌审核→生成衍生图→更新映射→页面预览→发布白名单检查。python3 scripts/validate_assets.py 只读验证完整性和映射，不替代品牌审核。

重复检查：8 个 SHA-256 均不同，无完全重复。Banner 两版场景相关但不同构图/文字，不能声称只是可移除文字层；两张首页稿为衍生设计方案；配图1为独立插图。不删任何版本。
