# 本地开发与仓库管理

本文给接手项目的开发者使用。默认工作目录为 `/workspace/Pet-Website`，当前开发分支为 `feature/v0.4-showcase`。

## 第一次准备

```bash
git clone https://github.com/LingYiqiLucky/Pet-Website.git
cd Pet-Website
npm ci
git branch --show-current
git remote -v
```

如果需要从远端创建开发分支：

```bash
git fetch origin --prune
git switch -c feature/<short-name> origin/feature/v0.4-showcase
```

## 日常开发

开始修改前先确认工作区，避免覆盖他人内容：

```bash
git status --short
git branch --show-current
git log -5 --oneline
```

安装依赖并启动本地开发服务器：

```bash
npm ci
npm run dev
```

默认地址为 `http://localhost:5173/`。产品、联系方式和图片的修改入口见 [MAINTAINER_GUIDE.md](MAINTAINER_GUIDE.md) 与 [IMAGE_REPLACEMENT.md](IMAGE_REPLACEMENT.md)。

### 不要直接用 VS Code Live Server 打开 `index.html`

本项目使用 Vite + React + TypeScript。`index.html` 引用的 `/src/main.tsx` 需要由 Vite 转换，直接用 Live Server 提供静态文件时不会执行这一步，因此页面可能只有空白根节点。

推荐使用：

```bash
npm run dev
```

然后打开 `http://localhost:5173/`。如果只需要查看生产构建，可运行 `npm run build && npm run preview`，再打开 Vite 输出的地址。Live Server 仅适合把已经生成的 `dist/` 当作静态目录查看，不适合作为源码开发服务器。

## 格式化与验收

代码和 CSS 使用仓库根目录的 `.prettierrc.json`：

```bash
npm_config_cache=/tmp/bobotale-npm-cache npx --yes prettier@3.5.3 --write "src/**/*.{ts,tsx,css}"
npm_config_cache=/tmp/bobotale-npm-cache npx --yes prettier@3.5.3 --check "src/**/*.{ts,tsx,css}"
```

提交前运行完整检查：

```bash
npm run typecheck
npm run lint
npm run build
npm run test:browser
git diff --check
```

`test:browser` 需要先运行 `npm run dev -- --host 127.0.0.1 --port 5173`。测试覆盖路由、导航、筛选、联系方式、404、图片加载及 1440/1024/768/375px 响应式宽度。

## 提交与推送

只提交本次任务相关文件，先审阅 diff：

```bash
git diff --stat
git diff --check
git diff
git add <file>...
git commit -m "Describe the focused change"
git show --stat --oneline HEAD
git push -u origin feature/<short-name>
```

提交信息使用简短英文动词开头；不要提交 `node_modules/`、`dist/`、本地密钥、临时截图或原始资料库文件。

## 同步、合并与冲突

开始合并前先同步远端并确认工作区干净：

```bash
git fetch origin --prune
git status --short
git log --oneline --decorate -5
```

将开发分支合并到目标分支：

```bash
git switch <target-branch>
git pull --ff-only origin <target-branch>
git merge --no-ff feature/<short-name>
npm run typecheck && npm run lint && npm run build && npm run test:browser
git push origin <target-branch>
```

发生冲突时，先查看：

```bash
git status
git diff --name-only --diff-filter=U
```

人工解决并重新运行全部检查后：

```bash
git add <resolved-files>             # 标记已解决
git commit                            # 完成合并提交
```

如果判断不应继续合并，可安全取消当前合并：

```bash
git merge --abort
```

不要使用 `git reset --hard`、`git push --force` 或覆盖他人分支。

## 回退与恢复

先创建可追踪分支再处理历史：

```bash
git switch -c backup/<date>-before-recovery
git log --oneline --all --decorate -20
```

优先使用 `git revert <commit>` 生成可审阅的反向提交，不改写共享分支历史。V0.2 恢复点为 `37485107c38c8a08092fb829cded9f32fc26484d`，使用前先确认目标和用户授权。

## 发布边界

本项目当前使用 Sites 预览，不使用 Netlify。普通开发只推送 Git 分支，不自动发布生产站点；需要更新 Sites 预览时，应确认构建检查通过、提交 SHA 与远端源分支一致，并使用项目既有 Sites 流程。任何正式生产发布、共享权限变更或删除素材都必须另行确认。
