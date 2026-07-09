# 宋图强 AI 实用文档精选版

纯静态文档站，保留 00-12 共 13 个一级模块，每个模块 5-8 个核心 HTML。

## 入口

- 首页：`index.html`
- 内容声明：`内容声明.html`
- 个人声明：`宋图强个人声明.html`

## 本地预览

```bash
python -m http.server 8080
```

访问 `http://127.0.0.1:8080/index.html`。

## GitHub Pages 发布

本项目是纯静态站，浏览不依赖后端，也不依赖 Node。

发布步骤：

1. 将本目录作为仓库根目录上传到 GitHub。
2. 进入仓库 `Settings` → `Pages`。
3. 在 `Build and deployment` 中选择 `GitHub Actions`。
4. 推送到 `main` 分支后，`.github/workflows/deploy.yml` 会自动发布。
5. 发布完成后，在 Pages 页面查看站点地址。

项目已包含 `.nojekyll`，可避免中文目录和下划线目录在 Pages 上被错误处理。

© 2026 宋图强 AI 实用文档精选版
