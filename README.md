# Image Discreet Mode

**v1.3.1-rc.1** · Chrome Manifest V3 · [Download ZIP](https://github.com/7mentori/Image-Discreet-Mode/releases/download/v1.3.1-rc.1/Image-Discreet-Mode-v1.3.1-rc.1.zip) · [Tests](TEST_REPORT.md)

[繁體中文](#繁體中文) · [简体中文](#简体中文) · [English](#english) · [日本語](#日本語) · [한국어](#한국어) · [Español](#español)

![淺色與深色面板及快捷視窗 / Light and dark panels with quick opacity controls](preview.png)

## 繁體中文

依網站隱藏、淡化、模糊或縮放圖片，保留圖片原本的版面空間。需要看清楚某張圖片時，按住圖片右上角的圓鈕就能預覽。灰階開關會影響整個網頁。

**安裝**　下載並解壓縮上方 ZIP，在 `chrome://extensions/` 開啟「開發人員模式」，點選「載入未封裝項目」，選擇含有 `manifest.json` 的資料夾。安裝或更新後請重新整理原本開啟的網頁。

| 操作 | 效果 |
| --- | --- |
| 移到右側把手／拖曳標題列 | 展開／移動面板。點工具列圖示可隱藏或顯示入口，亦可重新啟用已停用的網站。 |
| 點 ◐，再按 − 或 + | 開啟可拖曳的快捷視窗，降低或提高本站圖片不透明度。 |
| 在圖片圓鈕上按住左鍵／點右鍵／滾動 | 暫時預覽／固定或解除顯示／只調整這張圖片。請先開啟隱藏、淡化或模糊效果。 |
| 重設圖片效果 | 還原隱藏、不透明度、模糊及縮放，清除單張例外，保留網頁灰階。 |
| 語言 | 預設跟隨瀏覽器，可手動選擇六種語言之一。 |

不透明度採非線性刻度，顯示的是調整比例，50 的滑桿位置對應 8%。變更本站不透明度或重新載入會清除單張不透明度。網站設定依主機名稱分開儲存，面板語言、主題、不透明度及快捷視窗的位置和開啟狀態則跨網站共用，皆存於本機。

**限制**　圖片仍可能下載或在載入時短暫顯示。只處理最上層網頁的一般圖片、圖片輸入按鈕及部分 CSS 背景，不涵蓋 iframe、影片或 Canvas。

**本次更新**　新增六語介面、明暗主題新外觀與百分比提示，修正換圖、重設、滑桿預設值及重複更新問題，減少調整效果時的全頁掃描。

## 简体中文

按网站隐藏、淡化、模糊或缩放图片，保留原有布局。灰度模式作用于整个网页。

**安装**　下载并解压上方 ZIP，在 `chrome://extensions/` 开启“开发者模式”，点击“加载已解压的扩展程序”，选择包含 `manifest.json` 的文件夹。安装或更新后请刷新已打开的网页。

- 将鼠标移到右侧把手展开面板，拖动标题栏移动面板。点击工具栏图标可切换面板显示，或重新启用已停用的网站。
- 点击 ◐ 打开可拖动的快捷窗口，用 − 或 + 降低或提高本站图片不透明度。滑块采用非线性刻度，位置 50 对应 8%。
- 启用隐藏、淡化或模糊后，在图片圆钮上按住左键预览，右键固定或取消固定，滚动滚轮单独调整不透明度。更改本站不透明度或刷新页面会清除单张调整。
- 重置图片效果会清除单张例外并保留网页灰度。语言默认跟随浏览器，也可手动选择六种语言之一。
- 网站设置按主机名保存在本机。语言、主题、面板不透明度及快捷窗口位置和开关状态跨网站共用。

**限制**　图片仍可能下载或短暂显示。仅处理顶层网页中的普通图片、图片输入按钮和部分 CSS 背景，不涵盖 iframe、视频或 Canvas。

**本次更新**　新增六种语言、明暗主题新外观及百分比提示，修复换图、重置、滑块默认值和重复更新问题，减少全页扫描。

## English

Hide, fade, blur or scale images per site while keeping their layout space. Grayscale applies to the whole page.

**Install** the ZIP linked above by extracting it, opening `chrome://extensions/`, enabling **Developer mode**, choosing **Load unpacked** and selecting the folder containing `manifest.json`. Refresh open pages after installing or updating.

- Hover over the right-edge handle to expand the panel. Drag the header to move it. Click the toolbar icon to toggle the panel or re-enable a disabled site.
- Click ◐ for a draggable quick control. Press − to reduce opacity or + to increase it. The nonlinear scale maps position 50 to 8% opacity.
- With hiding, fading or blur active, hold the round button on an image to preview it, right-click to pin or unpin it, or scroll over it to change its opacity. Changing site opacity or reloading clears individual adjustments.
- Reset clears image effects and exceptions while preserving grayscale. Language follows the browser by default. Choose any of the six languages manually in the panel.
- Settings are stored locally by hostname. Language, theme, panel opacity, quick control position and visibility are shared across sites.

**Limits** Images may still download or appear briefly during loading. Processing covers images, image inputs and eligible CSS backgrounds in the top-level page. Frames, video and canvas are outside its scope.

**In this release** Six languages, refreshed themes, opacity readouts, fixes for image replacement, reset and slider defaults, fewer duplicate updates and fewer full-page scans.

## 日本語

サイトごとにレイアウトを保ったまま画像を隠したり、不透明度、ぼかし、拡大率を調整したりできます。白黒表示はページ全体に適用されます。

**インストール**　上の ZIP を展開し、`chrome://extensions/` で「デベロッパー モード」を有効にします。「パッケージ化されていない拡張機能を読み込む」から `manifest.json` のあるフォルダーを選択します。インストール後や更新後にページを再読み込みしてください。

- 右端のハンドルにカーソルを合わせるとパネルが開きます。タイトルをドラッグして移動できます。ツールバーのアイコンで表示を切り替えたり、無効にしたサイトで再度有効にしたりできます。
- ◐ で移動可能なクイック操作を開きます。− で不透明度が下がり、+ で上がります。非線形の目盛りで、位置 50 は 8% に相当します。
- 非表示、不透明度の低下、ぼかしのいずれかが有効なとき、画像の丸いボタンを長押ししてプレビュー、右クリックで固定・解除、ホイールで個別に調整できます。サイトの不透明度を変えるか再読み込みすると個別の調整は解除されます。
- リセットすると画像の効果と例外が消え、白黒表示は維持されます。言語はブラウザに合わせて自動選択され、6 言語から手動でも選べます。
- 設定はホスト名ごとに端末に保存されます。言語、テーマ、パネルの不透明度、クイック操作の位置と表示状態は全サイト共通です。

**制限**　画像のダウンロードや読み込み時の一時的な表示は防げません。対象は最上位ページの画像、画像入力ボタン、一部の CSS 背景です。iframe、動画、Canvas は対象外です。

**今回の変更**　6 言語、ライト・ダーク両テーマの刷新、不透明度表示を追加しました。画像の差し替え、リセット、スライダーの初期値を修正し、重複更新とページ全体の走査を減らしました。

## 한국어

사이트별로 레이아웃을 유지하면서 이미지를 숨기거나 불투명도, 흐림 효과, 크기를 조절할 수 있습니다. 흑백 모드는 페이지 전체에 적용됩니다.

**설치**　위 ZIP 파일의 압축을 풀고 `chrome://extensions/`에서 개발자 모드를 켜세요. **압축해제된 확장 프로그램을 로드합니다**를 눌러 `manifest.json`이 있는 폴더를 선택하세요. 설치 또는 업데이트 후 열어 둔 페이지를 새로고침하세요.

- 오른쪽 손잡이에 마우스를 올려 패널을 열고 제목 표시줄을 끌어 이동하세요. 도구 모음 아이콘으로 패널 표시를 전환하거나 사용 중지한 사이트에서 다시 켤 수 있습니다.
- ◐ 버튼으로 이동 가능한 빠른 조절 창을 여세요. − 를 누르면 불투명도가 낮아지고 + 를 누르면 높아집니다. 비선형 눈금의 위치 50은 불투명도 8%에 해당합니다.
- 숨기기, 불투명도 낮추기 또는 흐림 효과가 적용된 이미지의 원형 버튼을 길게 누르면 미리 볼 수 있습니다. 오른쪽 클릭으로 고정하거나 해제하고 휠로 개별 조절하세요. 사이트 불투명도를 바꾸거나 새로고침하면 개별 조절값이 사라집니다.
- 이미지 효과를 초기화하면 개별 예외가 사라지고 흑백 모드는 유지됩니다. 언어는 기본적으로 브라우저를 따르며 6개 언어 중 직접 선택할 수 있습니다.
- 설정은 호스트 이름별로 기기에 저장됩니다. 언어, 테마, 패널 불투명도와 빠른 조절 창의 위치 및 표시 상태는 사이트 간에 공유됩니다.

**제한 사항**　이미지가 다운로드되거나 로딩 중 잠깐 보일 수 있습니다. 최상위 페이지의 이미지, 이미지 입력 버튼 및 일부 CSS 배경만 처리합니다. iframe, 동영상, Canvas는 제외됩니다.

**이번 변경 사항**　6개 언어 지원, 새 라이트·다크 테마와 불투명도 표시를 추가했습니다. 이미지 교체, 초기화 및 슬라이더 기본값 문제를 해결하고 중복 업데이트와 전체 페이지 탐색을 줄였습니다.

## Español

Oculta, atenúa, desenfoca o cambia el tamaño de las imágenes por sitio sin perder su espacio en la página. La escala de grises afecta a toda la página.

**Instalación**　Descarga y descomprime el ZIP del enlace superior. Abre `chrome://extensions/`, activa el modo de desarrollador, pulsa **Cargar descomprimida** y elige la carpeta que contiene `manifest.json`. Recarga las páginas abiertas después de instalar o actualizar.

- Pasa el cursor por el borde derecho para abrir el panel y arrastra el encabezado para moverlo. El icono de la barra de herramientas permite mostrar u ocultar el panel y reactivar un sitio desactivado.
- Pulsa ◐ para abrir el control flotante. Usa − para reducir la opacidad o + para aumentarla. La escala no es lineal. La posición 50 equivale al 8 %.
- Con las imágenes ocultas, atenuadas o desenfocadas, mantén pulsado el botón circular de una imagen para verla. Haz clic derecho para fijarla o soltarla. Usa la rueda para ajustar solo esa imagen. Al cambiar la opacidad del sitio o recargar la página se borran los ajustes individuales.
- Restablecer los efectos elimina las excepciones y conserva la escala de grises. El idioma sigue al navegador por defecto. Puedes elegir entre seis idiomas.
- Los ajustes se guardan localmente por nombre de host. El idioma, el tema, la opacidad del panel y la posición y visibilidad del control flotante se comparten entre sitios.

**Límites**　Las imágenes pueden descargarse o verse brevemente durante la carga. Se procesan imágenes, botones de imagen y algunos fondos CSS de la página principal. Se excluyen iframe, vídeos y canvas.

**Novedades**　Seis idiomas, temas renovados e indicadores de opacidad. Se corrigen los problemas de sustitución de imágenes, restablecimiento y valores iniciales. Se reducen las actualizaciones duplicadas y los recorridos de toda la página.

---

### Opacity · 不透明度 · 불투명도 · Opacidad

| Slider | 0 | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| % | 0 | 1 | 2 | 4 | 6 | 8 | 10 | 20 | 30 | 50 | 100 |
