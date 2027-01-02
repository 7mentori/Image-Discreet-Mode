<p align="center">
  <a href="../README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <strong>简体中文</strong> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a>
</p>

<p align="center">
  <img src="../icons/icon128.png" width="84" height="84" alt="Image Discreet Mode · 图标">
</p>

<h1 align="center">Image Discreet Mode</h1>

<p align="center">
  让整页图片变淡，只看清你想看的那一张。Image Discreet Mode 会记住每个网站的显示偏好。
</p>

<p align="center">
  <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0"><img src="https://img.shields.io/github/v/release/7mentori/Image-Discreet-Mode" alt="正式版 v1.3.0"></a> <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1"><img src="https://img.shields.io/github/v/release/7mentori/Image-Discreet-Mode?include_prereleases&amp;label=preview" alt="预发布版 v1.3.1-rc.1"></a>
</p>

<p align="center">
  <strong><a href="https://github.com/7mentori/Image-Discreet-Mode/releases/download/v1.3.0/Image-Discreet-Mode.v1.3.0.7z">正式版 · v1.3.0 · 7z</a></strong> &nbsp; · &nbsp; <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/download/v1.3.1-rc.1/Image-Discreet-Mode-v1.3.1-rc.1.zip">预发布版 · v1.3.1-rc.1 · ZIP</a> &nbsp; · &nbsp; <a href="https://github.com/7mentori/Image-Discreet-Mode/releases">所有版本</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="screenshots/stable-dark-chrome-zh-cn.png">
    <img src="screenshots/stable-light-chrome-zh-cn.png" width="920" alt="正式版面板将图片不透明度设为 30%，并打开了快捷窗口">
  </picture>
</p>

<p align="center">
  <em>正式版 v1.3.0 · 左侧山景已固定显示，右侧海景保持 30% 不透明度。截图来自在 Chrome for Testing 中实际运行的扩展程序，示例文章和原创插图都在本地加载。</em>
</p>

[在 Chrome 中安装](#在-chrome-中安装) · [调整整个网站](#调整整个网站) · [只看一张图片](#只看一张图片) · [面板设置](#面板设置) · [使用限制](#使用限制) · [常见问题](#常见问题) · [开发与测试](#开发与测试) · [版本记录](#版本记录) · [作者与许可](#作者与许可)

## 在 Chrome 中安装

需要支持 Manifest V3 且允许加载已解压扩展程序的桌面版 Chrome。两个版本均使用 JavaScript 和 CSS，不区分处理器架构。日常使用无需编译或安装 Node.js。

1. 请用支持 7z 的工具解压**正式版 7z**，也可以使用**源代码 ZIP**。若要试用新版面板，请改用**预发布版 ZIP**。选择一个版本并解压到长期保留的文件夹。
2. 打开 `chrome://extensions/`，启用“开发者模式”。
3. 点击“加载已解压的扩展程序”，选择直接包含 `manifest.json` 的文件夹，再刷新已打开的网页。

[源代码 ZIP · v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/archive/refs/tags/v1.3.0.zip) · [版本说明 · v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0) · [版本说明 · v1.3.1-rc.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1)

> 更新已加载的版本时，请在原文件夹中替换文件，点击扩展程序卡片上的“重新加载”，再刷新网页。

## 调整整个网站

将鼠标移到右侧把手展开面板，拖动标题栏移动面板。点击 Chrome 工具栏上的扩展程序图标可以显示或隐藏面板。

| 操作 | 效果 |
| --- | --- |
| **隐藏、淡化、模糊或缩放** | 保留原有布局空间，只改变图片外观。灰度模式会应用到整个网页。 |
| **快速调整不透明度** | 点击正式版标题栏的 **♦** 或预发布版的 **◐** 打开快捷窗口，拖到合适的位置。按 **−** 淡化图片，按 **+** 让图片更清晰。主面板收起后仍可使用。 |
| **重置图片效果** | 恢复图片显示、不透明度、模糊和缩放，保留灰度设置。 |
| **在此网站停用** | 关闭此主机名下的效果和面板。点击工具栏图标即可重新启用。 |

## 只看一张图片

**在相册中试试。** 将图片不透明度调到 **30%**，再右键点击第一张图片上的圆形按钮。这张图片会恢复清晰，其他图片仍然淡化。

<p align="center">
  <img src="screenshots/pin-chrome-zh-cn.png" width="660" alt="第一张图片已固定显示，旁边的图片保持淡化，右上方是浮动快捷窗口">
  <br><em>面板收起后仍可调整网站图片不透明度</em>
</p>

启用淡化、模糊或隐藏后，将鼠标移到图片上，使用右上角的圆形按钮。

- **按住左键**临时预览，松开即恢复效果。
- **右键点击**固定显示，再点一次取消固定。
- **滚动滚轮**只调整这张图片的不透明度。请先关闭隐藏并取消固定以查看变化。刷新网页或更改网站不透明度会清除单张调整。

<p align="center">
  <img src="screenshots/preview-wheel-chrome-zh-cn.png" width="660" alt="预发布版滚轮提示显示海景为 50%，网站仍为 30%">
  <br><em>在预发布版中，向上滚一格即可把海景从 30% 调到 50%。快捷窗口仍显示全站的 30%。</em>
</p>

### 不透明度刻度

越接近零，调节越精细。滑块在中间时，图片会保留原始不透明度的 8%。

| 滑块位置 | 0 | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 应用比例 % | 0 | 1 | 2 | 4 | 6 | 8 | 10 | 20 | 30 | 50 | 100 |

## 面板设置

正式版跟随浏览器语言，中文环境显示繁体中文，其他语言环境显示英文。预发布版可在面板中选择简体中文、繁体中文、英语、日语、韩语和西班牙语。法语环境显示英文。

图片效果按主机名分别保存在本地。主题、面板不透明度、快捷窗口的位置和开关状态，以及预发布版的语言偏好均跨网站共用。

<p align="center">
  <img src="screenshots/preview-settings-chrome-zh-cn.png" width="850" alt="预发布版深色面板，显示语言菜单、主题、面板不透明度和 30% 的图片不透明度">
  <br><em>预发布版 · v1.3.1-rc.1</em>
</p>

## 使用限制

- 仅处理顶层网页中的普通图片、图片输入按钮和部分 CSS 背景。内嵌框架、视频、Canvas 和某些复杂背景不在处理范围内。
- 图片仍可能下载，或在设置加载前短暂出现。此功能适合减少视觉干扰，无法阻止网络请求。

## 常见问题

**找不到面板怎么办？**

请打开普通 HTTP 或 HTTPS 网页，点击工具栏图标来显示面板或重新启用本站。请刷新安装时已打开的标签页。

**为什么原来的图片设置又出现了？**

在 v1.3.0 中，网站重用图片元素时可能沿用固定状态，重置后也可能残留单张不透明度。刷新网页可清除两者。预发布版已修复可检测的换图与重置问题。

## 开发与测试

后台服务工作线程将工具栏指令发送到当前标签页。内容脚本监测新图片、应用效果并通过 Shadow DOM 显示面板。网站和面板偏好保存在 Chrome 本地存储中。

在项目根目录用 Node.js 24 运行设置测试。第二条命令只适用于预发布版，使用 Chrome 和模拟的扩展程序 API 测试交互。

```sh
node tests/settings.test.cjs
node tests/browser.cjs
```

[复现截图](capture.cjs)

## 版本记录

- [v1.3.1-rc.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1) · 预发布版 — 提供六种界面语言和百分比提示，修复重置和滑块问题，减少整页扫描。
- [v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0) · 正式版 — 新增浮动快捷窗口和单张图片滚轮调整。

[完整更新记录](../CHANGELOG.md) · [所有版本](https://github.com/7mentori/Image-Discreet-Mode/releases)

## 作者与许可

Git 提交署名为 Ronnie。仓库所有者 · [7mentori](https://github.com/7mentori)

仓库未声明许可证。
