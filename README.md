# SIPS · 微醺手册

**The Cocktail Handbook** · [简体中文](#简体中文) · [English](#english) · [本地运行 / Setup](#setup) · [102 款像素插画总览](docs/images/all-102.png)

今晚喝点什么？勾选家里的材料，或回答三个问题，从 102 款经典鸡尾酒中挑一杯。每款配方都有一张可以收集和分享的像素酒卡。

Find a cocktail from what you have at home, or take a three-question taste quiz. Explore 102 illustrated recipes in Chinese and English.

![SIPS 桌面首页，随机抽到龙舌兰日出，下方展示酒单、基酒筛选和搜索框](docs/images/home.png)

## 简体中文

### 从三道题到第一张酒卡

打开 **今晚口味小测试**，依次选「苦甜浓郁」「金酒」「3 分钟快调」，就会得到一杯尼格罗尼。点「查看配方」，再点「解锁卡面」，这张编号 001 的酒卡就会收入图鉴。

<p align="center">
  <img src="docs/images/quiz.png" width="32%" alt="口味测试第一题，选择喜欢的风味">
  <img src="docs/images/match.png" width="32%" alt="测试结果推荐尼格罗尼，可查看配方或换一杯">
  <img src="docs/images/unlock.png" width="32%" alt="尼格罗尼酒卡已解锁，可分享或保存图片">
</p>

[查看配方界面](docs/images/recipe.png) · [查看尼格罗尼原图（1080 × 1350 PNG）](docs/images/negroni.png)

### 用自己的酒柜选酒

- **我的酒柜**　按分类或中英文搜索材料。勾选金酒、金巴利和甜味美思，再选「只看现在能调的配方」，就能找到尼格罗尼。点其他酒款的「还差」标签，可以看到缺哪些材料。
- **探索配方**　浏览 20 款编辑之选，按基酒和风味筛选，或随机换一杯。同一轮抽选不重复。电脑上移动鼠标控制酒瓶，手机上按住酒瓶向右拖动倒酒。
- **调制与故事**　按 1–8 杯换算用量，跟着分步教学调酒。轻点配方中的插画，翻到背面阅读这杯酒的故事。
- **收藏图鉴**　按已解锁、未解锁或爱心收藏筛选。取消收藏会保留已解锁的酒卡。酒卡在浏览器中生成，支持系统分享，不支持文件分享的浏览器会下载 PNG。

界面默认中文，点击右上角的 **EN / 中文** 切换语言。酒柜、收藏、解锁进度和语言偏好保存在当前浏览器，清除网站数据会重置这些记录。

## English

### Collect your first card

In **Tonight’s taste quiz**, choose **Bold & bittersweet → Gin → A quick 3 minutes**. Open the Negroni recipe and tap **Unlock card** to add No. 001 to your album. Save the [full-size PNG](docs/images/negroni.png) or share it through your device’s share sheet. Browsers without file sharing download the image instead.

![SIPS card album with 13 of 102 cards unlocked, locked silhouettes and favorite hearts](docs/images/album.png)

### Explore the handbook

- **My bar** lets you search ingredients in either language. Add gin, Campari and sweet vermouth, then select **Only show drinks I can make** to find the Negroni. Open a missing-ingredient badge to see what else you need.
- **Discover** includes 20 editor’s picks, spirit and flavor filters, and random draws without repeats in a round. Move the mouse to steer the bottle on desktop or drag it right to pour on mobile.
- **Recipes** scale from 1 to 8 servings. Follow the steps one at a time or flip the illustration to read the story behind the drink.
- **Card album** filters by unlock status or favorites. Removing a favorite keeps its card unlocked. [See all 102 pixel illustrations](docs/images/all-102.png).

The interface starts in Chinese. Select **EN** in the header for English. Ingredients, favorites, unlocks and language preferences stay in the current browser. Clearing site data resets them.

## Setup

在项目根目录使用 **Node.js 22+** 和 **npm**。无需后端服务或 API 密钥。

Use **Node.js 22+** and **npm** in the project root. No backend or API keys are required.

```bash
npm ci
npm run dev
```

打开终端显示的本地地址。若 Windows PowerShell 拦截 `npm`，可改用 `npm.cmd`。

Open the local URL printed in the terminal. On Windows, use `npm.cmd` if PowerShell blocks `npm`.

### Checks

| 命令 / Command | 用途 / Purpose |
| --- | --- |
| `npm run build` | 类型检查并生成生产包 · Type-check and build for production |
| `npm test` | 单元测试 · Run the Vitest suite |
| `npx playwright install chromium` | 首次安装测试浏览器 · Install Chromium for Playwright |
| `npm run test:e2e` | 桌面与触屏测试 · Run desktop and touch tests |

若已安装 Chromium，可跳过下载，指定本机的可执行文件路径。以下为 Linux 示例。

If Chromium is already installed, skip the browser download and use its executable path. On Linux, the command might look like this.

```bash
CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e
```

### 技术栈 / Stack

React 19 · TypeScript · Vite · CSS · Lucide · Vitest · Playwright

- [像素插画 / Pixel art](src/pixel-art.ts) · 64 × 64 Canvas
- [倒酒互动 / Interactive pouring](src/MixStudio.tsx) · SVG
- [酒卡导出 / Card export](src/Collectible.tsx) · 1080 × 1350 PNG

## 配方来源 / Recipe sources

酒单采用 2025 年 9 月的 IBA 名单快照，共 102 款，尚未与最新官方名单逐项核对。每款配方都附有对应版本的来源链接。

The catalog uses a September 2025 snapshot of the 102-entry IBA list. It has not been verified against the latest official list. Each recipe links to its versioned source.

- [matt-parish/iba-cocktails](https://github.com/matt-parish/iba-cocktails/tree/cb781316c6a9579648ba54360917b8a35ea975b2)
- [teijo/iba-cocktails](https://github.com/teijo/iba-cocktails/tree/5f1e5dd4a2189adc3854a51d7b48640bd86e9f76)
- [来源记录与许可 / Source records and licenses](data/sources/)
