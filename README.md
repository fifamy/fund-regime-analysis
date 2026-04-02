# Fund Regime GitHub Pages

这是根据 `/Users/menyao/Downloads/fund_regime_analysis.jsx` 整理出的静态发布版，目标是：

- 其他人可以直接在手机微信里打开链接
- 保留原始页面的切换、转场、图表动画感
- 不需要 React 构建环境，直接放到 GitHub Pages 就能用

## 文件说明

- `index.html`
- `styles.css`
- `app.js`
- `.nojekyll`

页面数据已经内嵌在 `app.js` 中，不需要再上传 CSV 或额外依赖。

## 推荐部署到 fifamy

你有两种最实用的发法。

### 方案 A：单独项目页

1. 在 `https://github.com/fifamy` 下新建仓库，例如：
   - `fund-regime-analysis`
2. 把当前目录中的 4 个文件上传到仓库根目录
3. 进入 GitHub 仓库 `Settings -> Pages`
4. `Build and deployment` 选择：
   - `Source: Deploy from a branch`
   - `Branch: main`
   - `Folder: / (root)`
5. 保存后等待发布

发布地址通常是：

- `https://fifamy.github.io/fund-regime-analysis/`

这个地址适合发给别人，微信里可以直接打开。

### 方案 B：个人主页根域名

如果你希望链接更短，可以新建仓库：

- `fifamy.github.io`

然后把这些文件直接放到仓库根目录。

发布地址会是：

- `https://fifamy.github.io/`

## 微信打开说明

- 当前版本不依赖外部 JS 框架 CDN，微信内置浏览器兼容性更稳
- 样式和交互都是本地静态文件，切换、卡片动画、图表过渡感都能保留
- 如果后面想让微信分享卡片显示封面图，可以再补一个 `og:image`

## 建议

- 如果只是发这个页面，优先用 `fund-regime-analysis`
- 如果你以后会长期用 GitHub Pages 放别的内容，再考虑 `fifamy.github.io`
