# Image Discreet Mode

**Version: 1.3.0**

A lightweight Chrome extension that lets you control the appearance of images on websites.

A simple and flexible way to hide, fade, blur, resize, or grayscale images while browsing.

---

# 繁體中文

## 專案介紹

Image Discreet Mode 是一款 Chrome 擴充功能，讓使用者可以依照個人需求調整網頁圖片的顯示方式。

不需要修改網站本身，就能直接控制圖片的隱藏、透明度、模糊程度、縮放比例及灰階效果。

適合希望減少網頁圖片干擾，或自行控制圖片顯示程度的使用者。

## 功能特色

### 1. 圖片顯示控制

- 隱藏網頁圖片。
- 調整圖片透明度。
- 調整圖片模糊程度。
- 調整圖片縮放比例。
- 將圖片轉換為灰階。

### 2. 浮動控制面板

- 提供獨立的浮動控制面板。
- 支援面板展開與收合。
- 可透過滑鼠操作調整各項設定。
- 面板可在收合狀態下保留操作入口。

### 3. 透明度快捷浮動視窗（v1.3.0）

- 在主面板標題列新增透明度快捷按鈕。
- 點擊按鈕即可開啟或關閉快捷視窗。
- 提供 `−` 和 `+` 兩個按鈕，可快速調整全局圖片透明度。
- 每次點擊調整一個階段，與主面板透明度 Slider 同步。
- 支援拖曳移動視窗位置。
- 記憶視窗的位置及開啟狀態。
- 使用 Chrome Storage 保存設定，跨網站共用。
- 主面板收合時，快捷視窗仍可獨立顯示。

### 4. 單張圖片透明度滾輪調整（v1.3.0）

- 將滑鼠移至圖片右上角的小圓球。
- 滾輪向上：增加圖片不透明度。
- 滾輪向下：降低圖片不透明度。
- 只影響目前操作的圖片，不影響其他圖片。
- 單張圖片的調整僅在目前網頁有效。
- 重新整理或離開網頁後，恢復全局透明度設定。
- 透過主面板或快捷視窗修改全局透明度時，會清除所有單張圖片的暫時調整。

### 5. 圖片快捷操作

- 圖片受到效果影響時，右上角會顯示小圓球。
- 左鍵按住小圓球，可暫時顯示圖片。
- 右鍵點擊小圓球，可固定或解除固定狀態。
- 支援滑鼠操作，不需要開啟主面板即可操作單張圖片。

### 6. 設定保存

- 使用 Chrome Storage 保存相關設定。
- 支援跨網頁保存全局設定。
- 透明度快捷視窗的位置與開啟狀態會被記憶。
- 單張圖片的臨時透明度調整不會永久保存。

## 透明度調整

透明度 Slider 採用非線性對應，讓低透明度區間也能有較細緻的調整空間。

| Slider 數值 | 實際不透明度 |
|---:|---:|
| 0 | 0% |
| 10 | 1% |
| 20 | 2% |
| 30 | 4% |
| 40 | 6% |
| 50 | 8% |
| 60 | 10% |
| 70 | 20% |
| 80 | 30% |
| 90 | 50% |
| 100 | 100% |

透明度快捷視窗的 `−`、`+` 按鈕會沿用相同的 Slider 階段，不會另外使用不同的透明度計算方式。

## 安裝方式

1. 下載或 Clone 此 GitHub 專案。
2. 開啟 Chrome，進入 `chrome://extensions/`。
3. 開啟右上角的「開發人員模式」。
4. 點擊「載入未封裝項目」。
5. 選擇專案資料夾。
6. 完成安裝後即可使用。

## 技術

- Chrome Extension Manifest V3
- JavaScript
- CSS
- Chrome Storage API
- Shadow DOM

## 版本更新紀錄

### v1.3.0

**新增功能**
- 新增透明度快捷浮動視窗。
- 支援快捷視窗拖曳及位置記憶。
- 新增單張圖片滑鼠滾輪透明度調整。
- 單張圖片透明度調整不影響其他圖片。

**改善項目**
- 全局透明度變更時，自動清除單張圖片的暫時透明度設定。
- 修正透明度快捷視窗 `−`、`+` 按鈕功能相反的問題。
- 改善 `−`、`+` 符號在圓形按鈕中的對齊方式。

**測試結果**
- ALL TEST PASS

---

# English

## Overview

Image Discreet Mode is a Chrome extension that allows users to customize how images are displayed on websites.

Without modifying the websites themselves, users can control image visibility, opacity, blur, scaling, and grayscale effects.

It is designed for users who want to reduce visual distractions or customize image visibility while browsing.

## Features

### 1. Image Display Controls

- Hide website images.
- Adjust image opacity.
- Adjust image blur.
- Adjust image scale.
- Convert images to grayscale.

### 2. Floating Control Panel

- Provides an independent floating control panel.
- Supports expanding and collapsing the panel.
- Allows adjustments through mouse interactions.
- Keeps the panel accessible when collapsed.

### 3. Floating Opacity Quick Controls (v1.3.0)

- Adds an opacity shortcut button to the main panel's title bar.
- Click the button to show or hide the floating window.
- Provides `−` and `+` buttons for quick global opacity adjustments.
- Each click changes opacity by one slider step.
- Supports dragging and repositioning the floating window.
- Remembers the window's position and visibility state.
- Uses Chrome Storage to share settings across websites.
- Remains visible independently of the main panel's collapsed state.

### 4. Per-Image Mouse Wheel Opacity Adjustment (v1.3.0)

- Move the mouse over the small circular indicator at the top-right corner of an image.
- Scroll up to increase opacity.
- Scroll down to decrease opacity.
- Adjusts only the selected image without affecting other images.
- Temporary per-image adjustments apply only to the current webpage.
- Refreshing or leaving the webpage resets the image to the global opacity setting.
- Changing global opacity through the main panel or floating controls clears all temporary per-image adjustments.

### 5. Quick Image Actions

- Displays a small circular indicator on images affected by the extension.
- Hold the left mouse button on the indicator to temporarily reveal the image.
- Right-click the indicator to pin or unpin its state.
- Allows individual image controls without opening the main panel.

### 6. Settings Persistence

- Uses Chrome Storage to save relevant settings.
- Global settings are shared across websites.
- The floating opacity window remembers its position and visibility state.
- Temporary per-image opacity adjustments are not permanently saved.

## Opacity Adjustment

The opacity slider uses a non-linear mapping to provide finer control at lower opacity levels.

| Slider Value | Actual Opacity |
|---:|---:|
| 0 | 0% |
| 10 | 1% |
| 20 | 2% |
| 30 | 4% |
| 40 | 6% |
| 50 | 8% |
| 60 | 10% |
| 70 | 20% |
| 80 | 30% |
| 90 | 50% |
| 100 | 100% |

The `−` and `+` buttons in the floating opacity window use the same slider steps and opacity mapping.

## Installation

1. Download or clone this GitHub repository.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the project folder.
6. The extension is now installed and ready to use.

## Technologies

- Chrome Extension Manifest V3
- JavaScript
- CSS
- Chrome Storage API
- Shadow DOM

## Changelog

### v1.3.0

**New Features**
- Added floating opacity quick controls.
- Added draggable positioning and position persistence for the floating window.
- Added per-image opacity adjustment using the mouse wheel.
- Per-image opacity adjustments do not affect other images.

**Improvements**
- Automatically clears temporary per-image opacity adjustments when global opacity changes.
- Fixed reversed `−` and `+` opacity adjustment behavior.
- Improved the alignment of the `−` and `+` symbols inside their circular buttons.

**Testing**
- ALL TESTS PASSED

---

## License

See the repository's license file for details.