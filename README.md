# 在线资料库

一个零依赖的静态资料库。搜索、分类、标签筛选、浏览器本地收藏与新增，全部在浏览器里完成。推送到 GitHub 后，用 GitHub Pages 免费拿到一个公开网址。

## 文件结构

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面骨架 |
| `styles.css` | 样式 |
| `app.js` | 搜索、筛选、收藏、新增、导出逻辑 |
| `data.js` | 所有人可见的条目数据，改这里 |
| `.nojekyll` | 让 GitHub Pages 原样发布文件 |

浏览器里点「新增条目」产生的数据只存当前浏览器 localStorage，不会写进仓库。点「导出数据」拿到 JSON，把内容合并进 `data.js` 的 `window.LIBRARY_DATA` 数组，推送后所有人都能看到。

## 本地预览

```bash
cd E:/Workbuddy/PVD/github-library
python -m http.server 8000
```

浏览器打开 `http://localhost:8000`。直接双击 `index.html` 也能看，但部分浏览器会限制本地脚本，推荐用上面的方式。

## 修改数据

打开 `data.js`，在数组里加一个对象：

```js
{
  id: "unique-id",
  title: "条目标题",
  url: "https://example.com/",
  category: "教程文档",
  description: "一句话说明",
  tags: ["标签一", "标签二"],
  createdAt: "2026-12-03"
}
```

字段说明：

- `id`：唯一标识，不能和已有条目重复。
- `title`、`url`：必填。`url` 只支持 http/https。
- `category`：分类名，分类筛选按钮自动生成。
- `tags`：标签数组，标签筛选自动生成。
- `createdAt`：`YYYY-MM-DD` 格式，用于排序。

删掉某个对象即可移除条目。保存后刷新页面生效。

## 部署到 GitHub Pages

1. 打开 <https://github.com/new> 新建仓库。仓库名随意，例如 `my-library`。可见性选 Public（免费账户的 Pages 只支持公开仓库）。**不要**勾选 README、.gitignore、license，保持空仓库。
2. 在本目录执行：

```bash
git init
git add .
git commit -m "init online library"
git branch -M main
git remote add origin https://github.com/你的用户名/my-library.git
git push -u origin main
```

3. 在 GitHub 仓库页面进入 `Settings` → `Pages` → `Build and deployment`，Source 选 `Deploy from a branch`，Branch 选 `main` 和 `/ (root)`，点 Save。
4. 等 1 到 2 分钟，访问 `https://你的用户名.github.io/my-library/`。

如果你想做个人主页站，仓库名必须叫 `你的用户名.github.io`，网址就是 `https://你的用户名.github.io/`。每个账号只能有一个这种站点；项目站每个仓库一个，数量不限。

以后改完文件：

```bash
git add .
git commit -m "update library"
git push
```

Pages 会自动重新发布。

## 费用

GitHub Free 计划 $0：无限公开仓库、无限私有仓库、无限私有仓库协作者。GitHub Pages 在公开仓库上免费。限制是站点不超过 1 GB、带宽软限 100 GB/月、构建软限 10 次/小时。个人资料库远用不到这些额度。

可选支出：自定义域名需要自己买域名（通常几十元一年），GitHub 托管本身仍然免费。私有仓库的 Pages、更多 Actions 时长、团队高级权限才需要付费计划。

## 技术说明

纯静态：没有后端、没有数据库、没有第三方 CDN 依赖。离线可用，GitHub Pages 上直接跑。收藏和浏览器内新增用 localStorage，不上传任何数据。
