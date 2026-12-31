# Image Discreet Mode v1.3.1-rc.1 · 測試報告

## 自動化檢查

| 項目 | 結果 | 驗證範圍 |
| --- | --- | --- |
| Node 設定測試 | 通過 | 預設值、主機隔離、數值邊界、重設時保留灰階、全域設定、語言保存及回退 |
| Chrome DOM 測試 | 通過 | 原生滑桿的 100% 縮放及 88% 面板不透明度、六語切換、介面標籤、主題及快捷按鈕 |
| 圖片引擎回歸測試 | 通過 | 一次設定觸發一次更新、局部不透明度重設、非線性不透明度、img src 與 CSS 背景更換時解除固定、滾輪數值提示 |
| 預覽 | 已檢視 | Chrome 渲染的繁中淺色與深色面板並排展示，頁面主機名稱使用範例值 |

執行方式（Node.js 24、Chrome 或 Chromium）：

```sh
node tests/settings.test.cjs
node tests/browser.cjs
```

可設定 `CHROME_PATH` 指定瀏覽器路徑。設定 `IDM_SCREENSHOT` 為絕對 PNG 路徑可輸出預覽。測試使用本機回環伺服器、臨時瀏覽器設定檔、模擬的 Chrome Storage 與 Runtime，並開放測試頁的 Shadow DOM 供斷言使用。並排預覽會複製面板，實際擴充功能同時只顯示一種主題。

## 預發布版本仍待實機驗收

- 載入 ZIP 解壓後的擴充功能，驗證 Chrome 語系說明、工具列按鈕、網站停用與重新啟用。
- 雙分頁同時操作，驗證語言、網站設定和浮動視窗位置同步。
- 實際滑鼠拖曳、鍵盤焦點、不同螢幕縮放倍率、響應式圖片與無限捲動網站。
- 大型網站的 CPU、記憶體及首次顯示時機。此版本未宣稱量化效能增益或完全消除圖片閃現。

## 已知限制

- 圖片來源判斷以 img 的 src、srcset 或已追蹤元素的 CSS 背景宣告為準。僅變更 picture 內的 source 或伺服器在同一網址替換內容，可能不會清除單張例外。
- 不處理 iframe、Closed Shadow DOM、Canvas、影片或網頁最外層畫布背景。已使用 ::before、特殊定位或裁切的背景可能跳過。
- 全頁灰階屬於視覺效果。隱藏圖片不會阻止網路下載。

## Test scope

The Node settings suite and Chrome DOM regression suite passed. The latter runs the content scripts on a local fixture with mocked extension APIs and open shadow roots. Installed-extension behavior, cross-tab synchronization, real pointer gestures and performance on live sites still require manual verification.
