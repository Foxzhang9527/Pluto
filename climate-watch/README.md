# 全球气候与灾害实时监测台（Climate Watch）

浅色新拟态风格的单文件实时监测大屏：3D 地球（中文全球地名、深缩放卫星影像与街道注记）、九大行星启动动画、中国 359 个地级市与全球 239 国天气监测、国内实时事件流，以及当前位置天气 / 空气污染指数 / 空气质量（PM2.5）/ 海拔四张指标卡。

## 目录

| 路径 | 说明 |
| --- | --- |
| `index.html` | 完整应用（单文件、零构建，可直接用浏览器打开） |
| `desktop/main.js` | Electron 桌面封装主进程（启动即最大化、允许定位、外链走系统浏览器） |
| `desktop/package.json` | Electron 项目配置 |
| `desktop/icon.png` / `desktop/icon.ico` | 圆形应用图标 |

## 直接使用

- 在线打开：`index.html` 通过 GitHub Pages 访问（仓库根目录下的 `climate-watch/`）。
- 本地使用：双击 `index.html` 即可，需联网获取天气、空气质量、海拔、预警与卫星瓦片数据。

## 桌面版运行

```bash
cd desktop
npm install
npm start
```

打包为可执行文件可使用 `electron-builder` 或 `electron-packager`。

## 数据来源

- 天气 / 气温 / 降水：Open-Meteo
- 空气质量、PM2.5、海拔：Open-Meteo Air Quality & Elevation API
- 逆地理（当前位置城市名）：BigDataCloud
- 国内预警事件：中央气象台
- 地震 / 自然事件：USGS、GDACS、EONET
- 卫星影像底图：Bing Maps，回退 Esri World Imagery
- 中文注记：高德地图 style=8 透明注记层（WGS84 → GCJ-02 校正）

> 数据仅作信息展示，不作为专业预警或决策依据。
