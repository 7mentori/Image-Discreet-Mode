<p align="center">
  <a href="README.md">English</a> · <strong>繁體中文</strong> · <a href="docs/README.zh-CN.md">简体中文</a> · <a href="docs/README.ja.md">日本語</a> · <a href="docs/README.ko.md">한국어</a> · <a href="docs/README.fr.md">Français</a> · <a href="docs/README.es.md">Español</a>
</p>

<p align="center">
  <img src="icons/icon128.png" width="84" height="84" alt="Image Discreet Mode · 圖示">
</p>

<h1 align="center">Image Discreet Mode</h1>

<p align="center">
  讓整頁圖片淡下來，只看清楚你想看的那一張。Image Discreet Mode 會記住每個網站的顯示偏好。
</p>

<p align="center">
  <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0"><img src="https://img.shields.io/github/v/release/7mentori/Image-Discreet-Mode" alt="正式版 v1.3.0"></a> <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1"><img src="https://img.shields.io/github/v/release/7mentori/Image-Discreet-Mode?include_prereleases&amp;label=preview" alt="預發布版 v1.3.1-rc.1"></a>
</p>

<p align="center">
  <strong><a href="https://github.com/7mentori/Image-Discreet-Mode/releases/download/v1.3.0/Image-Discreet-Mode.v1.3.0.7z">正式版 · v1.3.0 · 7z</a></strong> &nbsp; · &nbsp; <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/download/v1.3.1-rc.1/Image-Discreet-Mode-v1.3.1-rc.1.zip">預發布版 · v1.3.1-rc.1 · ZIP</a> &nbsp; · &nbsp; <a href="https://github.com/7mentori/Image-Discreet-Mode/releases">所有版本</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/stable-dark-chrome-zh-tw.png">
    <img src="docs/screenshots/stable-light-chrome-zh-tw.png" width="920" alt="正式版面板將圖片不透明度設為 30%，並開啟快捷視窗">
  </picture>
</p>

<p align="center">
  <em>正式版 v1.3.0 · 左側的山景已固定顯示，右側海景維持 30% 不透明度。截圖使用 Chrome for Testing 實際執行擴充功能，示範網頁與原創插圖皆在本機載入。</em>
</p>

[在 Chrome 安裝](#在-chrome-安裝) · [調整整個網站](#調整整個網站) · [只看一張圖片](#只看一張圖片) · [面板設定](#面板設定) · [使用限制](#使用限制) · [常見問題](#常見問題) · [開發與測試](#開發與測試) · [版本紀錄](#版本紀錄) · [作者與授權](#作者與授權)

## 在 Chrome 安裝

需要支援 Manifest V3 且允許載入未封裝擴充功能的桌面版 Chrome。兩版都使用 JavaScript 和 CSS，不分處理器架構。一般使用不必編譯或安裝 Node.js。

1. 請用支援 7z 的工具解壓縮**正式版 7z**，也可選用**原始碼 ZIP**。若要試用新版面板，請改下載並解壓縮**預發布版 ZIP**。擇一放在會長期保留的資料夾。
2. 開啟 `chrome://extensions/`，啟用「開發人員模式」。
3. 點選「載入未封裝項目」，選擇直接包含 `manifest.json` 的資料夾，再重新整理已開啟的網頁。

[原始碼 ZIP · v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/archive/refs/tags/v1.3.0.zip) · [版本說明 · v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0) · [版本說明 · v1.3.1-rc.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1)

> 更新已載入的版本時，請在原資料夾替換檔案，按擴充功能卡片上的「重新載入」，再重新整理網頁。

## 調整整個網站

滑鼠移到右側把手即可展開面板，拖曳標題列可移動面板。點 Chrome 工具列上的擴充功能圖示可以顯示或隱藏面板。

| 操作 | 效果 |
| --- | --- |
| **隱藏、淡化、模糊或縮放** | 保留原本的排版空間，只改變圖片外觀。灰階則會套用到整個網頁。 |
| **快速調整不透明度** | 點正式版標題列的 **♦** 或預發布版的 **◐** 開啟快捷視窗，拖曳到順手的位置。按 **−** 淡化圖片，按 **+** 讓圖片更清晰。主面板收合後仍可使用。 |
| **重設圖片效果** | 還原圖片顯示、不透明度、模糊和縮放，保留灰階設定。 |
| **在此網站停用** | 關閉這個主機名稱下的效果和面板。點工具列圖示即可重新啟用。 |

## 只看一張圖片

**在相簿試試看。** 把圖片不透明度調到 **30%**，再用右鍵點第一張圖片上的圓鈕。這張圖片會恢復清晰，其他圖片依然淡化。

<p align="center">
  <img src="docs/screenshots/pin-chrome-zh-tw.png" width="660" alt="第一張圖片已固定顯示，旁邊的圖片保持淡化，右上方是浮動快捷視窗">
  <br><em>面板收合後仍可調整網站圖片不透明度</em>
</p>

啟用淡化、模糊或隱藏後，將滑鼠移到圖片上，操作右上角的小圓鈕。

- **按住左鍵**暫時預覽，放開即恢復效果。
- **點右鍵**固定顯示，再點一次即可解除。
- **滾動滾輪**只調整這張圖片的不透明度。先關閉隱藏並解除固定，才看得到變化。重新整理網頁或更改本站不透明度會清除單張調整。

<p align="center">
  <img src="docs/screenshots/preview-wheel-chrome-zh-tw.png" width="660" alt="預發布版滾輪提示顯示海景為 50%，本站仍為 30%">
  <br><em>預發布版向上滾一格，就能把這張海景從 30% 調到 50%。快捷視窗仍顯示全站的 30%。</em>
</p>

### 不透明度刻度

越接近零，調整越細。滑桿在正中央時，圖片會保留原始不透明度的 8%。

| 滑桿位置 | 0 | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 套用比例 % | 0 | 1 | 2 | 4 | 6 | 8 | 10 | 20 | 30 | 50 | 100 |

## 面板設定

正式版跟隨瀏覽器語言，中文語系顯示繁體中文，其他語系顯示英文。預發布版可在面板選擇繁中、簡中、英文、日文、韓文和西班牙文。法文環境會顯示英文。

圖片效果依主機名稱分開儲存在本機。主題、面板不透明度、快捷視窗位置與開關狀態，以及預發布版的語言偏好，均跨網站共用。

<p align="center">
  <img src="docs/screenshots/preview-settings-chrome-zh-tw.png" width="850" alt="預發布版深色面板，顯示語言選單、主題、面板不透明度及 30% 的圖片不透明度">
  <br><em>預發布版 · v1.3.1-rc.1</em>
</p>

## 使用限制

- 處理最上層網頁的一般圖片、圖片輸入按鈕及部分 CSS 背景。內嵌框架、影片、Canvas 和某些複雜背景不在處理範圍內。
- 圖片仍可能下載，或在設定載入前短暫出現。這項功能適合減少視覺干擾，無法阻擋網路請求。

## 常見問題

**找不到面板怎麼辦？**

請開啟一般 HTTP 或 HTTPS 網頁，點工具列圖示以顯示面板或重新啟用本站。安裝時已開啟的分頁需要重新整理。

**為什麼之前的圖片設定又出現了？**

在 v1.3.0，網站重用圖片元素時可能沿用固定狀態，重設後也可能殘留單張不透明度。重新整理網頁可清除兩者。預發布版已修正可偵測的換圖與重設情境。

## 開發與測試

背景服務工作者將工具列指令傳到目前分頁。內容指令碼監看新圖片、套用效果，並用 Shadow DOM 呈現面板。網站與面板偏好存放在 Chrome 本機儲存空間。

請在專案根目錄用 Node.js 24 執行設定測試。第二個指令只適用於預發布版，使用 Chrome 和模擬的擴充功能 API 測試互動。

```sh
node tests/settings.test.cjs
node tests/browser.cjs
```

[重現截圖](docs/capture.cjs)

## 版本紀錄

- [v1.3.1-rc.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1) · 預發布版 — 提供六語介面和百分比提示，修正重設與滑桿問題，減少全頁掃描。
- [v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0) · 正式版 — 新增浮動快捷視窗與單張圖片滾輪調整。

[完整變更紀錄](CHANGELOG.md) · [所有版本](https://github.com/7mentori/Image-Discreet-Mode/releases)

## 作者與授權

Git 提交署名為 Ronnie。儲存庫擁有者 · [7mentori](https://github.com/7mentori)

儲存庫未提供授權條款。
