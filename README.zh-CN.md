# 万象志 · Omnibus

[在线阅读](https://dexter-cuijian.github.io/omnibus/) · [English](README.md) · [贡献指南](CONTRIBUTING.md) · [素材与许可](THIRD_PARTY_NOTICES.md)

万象志是一个可以自托管的互动专题网站，收录历史、文学、影视及体育专题。

- **王冠纪年**呈现英国君王与大事的时间线、历史地图、君主家谱、人物对照和 3D 展厅。
- **百年孤独**收录布恩迪亚家族家谱、人物档案、剧情事件和按集数筛选的关系导读。
- **纳达尔**收录生涯时间线、经典比赛、交手档案、冠军展馆和夺冠照片。
- **王权之后、边界两侧、王冠与两岸、从城邦到共和国**分别呈现法国、德国、西班牙和意大利的时期索引、时间线、人物、文献和资料出处。

## 本地运行

需要 Git 和 Python 3。网站使用原生 HTML、CSS 和 JavaScript，第三方库与数据随仓库提供。

```sh
git clone https://github.com/dexter-cuijian/omnibus.git
cd omnibus
python3 -m http.server 8867 --bind 127.0.0.1
```

访问 [本地站点](http://127.0.0.1:8867/)。地图和 3D 展厅通过 HTTP 加载资源，展厅需要 WebGL 2。首页语言保存在当前浏览器，马孔多大事可按集数筛选。

## 自托管与检查

可以用任意静态服务器托管仓库根目录。资源使用相对路径，页面使用目录路由，章内状态使用 URL 片段，因此也能放在域名的子路径下。使用 GitHub Pages 时，选择从默认分支的根目录部署即可。

在仓库根目录运行 `python3 scripts/check.py`，需要 Python 3.9 或更新版本以及 Node.js 22 或更新版本。GitHub Actions 会在推送和拉取请求上运行相同检查。

## 项目结构

- `src/site/` 包含首页、专题目录、共用页面骨架和网站翻译。
- `src/shared/` 包含共用页头、页脚、布局及家谱与 PNG 导出。
- `src/topics/` 按专题存放代码、数据与译文。
- `index.html` 和各专题目录下的入口文件提供页面。纳达尔的公开数据地址是 `nadal/data.json`。
- `assets/` 和 `nadal/assets/` 存放图像及地图数据，`vendor/` 存放第三方库与许可。

专题范围、地图点位与边界的说明见[专题与资料说明](docs/topics.zh-CN.md)。

## 许可

自有代码和项目文档采用 [MIT](LICENSE)。第三方图像、地图数据和库分别沿用各自的许可，详见[素材与许可](THIRD_PARTY_NOTICES.md)。

新增专题可沿用目录路由、共用页头和首页专题配置，详见[新增专题](docs/adding-topics.md)。
