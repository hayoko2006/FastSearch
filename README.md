# FastSearch

一个轻量的个人起始页：搜索、站点导航，纯静态、无后端，数据保存在浏览器本地。

## 功能

- 搜索框：多引擎切换（Google / Bing / 百度 / DuckDuckGo / 知乎 / 哔哩哔哩），输入网址可直接打开
- 待选窗：搜索历史、站点直达、关键词建议、后缀联想，支持键盘上下选择、Tab 补全、回车打开
- 站点导航：分类筛选、添加 / 编辑 / 删除、拖拽排序、自动获取 favicon
- 外观：浅色 / 深色 / 跟随系统
- 设置：默认搜索引擎、新标签页打开、配置导入导出、恢复默认站点、清除搜索历史
- 键盘：`/` 或 `Ctrl/⌘ + K` 聚焦搜索，`↑ ↓` 选择，`Enter` 打开，`Esc` 关闭

## 使用

直接双击 `index.html` 即可。更推荐起一个静态服务器：

```bash
python -m http.server 8000
# 或任意静态服务器，然后访问 http://localhost:8000
```

## 数据结构

站点和设置存在 `localStorage`，键名以 `fastsearch.` 开头：

- `fastsearch.sites`：站点数组，每项含 `id/name/url/cat/color/aliases/icon`
- `fastsearch.history`：`{ q, t }[]`
- `fastsearch.settings`：`{ engine, theme, newTab }`

设置面板里的「导出配置」会生成同结构的 JSON，可用于备份或迁移。

## 部署

托管在 GitHub Pages，自定义域名 `hp.hayoko.cn`（见仓库根目录的 `CNAME` 文件）。仓库 Settings → Pages 中选择「Deploy from a branch」→ `main` / `(root)` 即可上线；DNS 侧需要一条 `hp → hayoko2006.github.io` 的 CNAME 记录，生效后 GitHub 会自动签发 HTTPS 证书。
