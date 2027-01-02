<p align="center">
  <strong>English</strong> · <a href="README.zh-TW.md">繁體中文</a> · <a href="docs/README.zh-CN.md">简体中文</a> · <a href="docs/README.ja.md">日本語</a> · <a href="docs/README.ko.md">한국어</a> · <a href="docs/README.fr.md">Français</a> · <a href="docs/README.es.md">Español</a>
</p>

<p align="center">
  <img src="icons/icon128.png" width="84" height="84" alt="Image Discreet Mode · Icon">
</p>

<h1 align="center">Image Discreet Mode</h1>

<p align="center">
  Dim a page of images, then bring just one back into focus. Image Discreet Mode remembers the look you choose for each site.
</p>

<p align="center">
  <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0"><img src="https://img.shields.io/github/v/release/7mentori/Image-Discreet-Mode" alt="Stable v1.3.0"></a> <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1"><img src="https://img.shields.io/github/v/release/7mentori/Image-Discreet-Mode?include_prereleases&amp;label=preview" alt="Preview v1.3.1-rc.1"></a>
</p>

<p align="center">
  <strong><a href="https://github.com/7mentori/Image-Discreet-Mode/releases/download/v1.3.0/Image-Discreet-Mode.v1.3.0.7z">Stable · v1.3.0 · 7z</a></strong> &nbsp; · &nbsp; <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/download/v1.3.1-rc.1/Image-Discreet-Mode-v1.3.1-rc.1.zip">Preview · v1.3.1-rc.1 · ZIP</a> &nbsp; · &nbsp; <a href="https://github.com/7mentori/Image-Discreet-Mode/releases">All releases</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/stable-dark-chrome-en.png">
    <img src="docs/screenshots/stable-light-chrome-en.png" width="920" alt="Stable panel with image opacity set to 30% and quick controls open">
  </picture>
</p>

<p align="center">
  <em>Stable v1.3.0 · The mountain is pinned at full opacity. The coast stays at 30%. Screenshots use the real extension in Chrome for Testing on a local demo article with original illustrations.</em>
</p>

[Install in Chrome](#install-in-chrome) · [Control a site](#control-a-site) · [Inspect one image](#inspect-one-image) · [Panel settings](#panel-settings) · [Limits](#limits) · [FAQ](#faq) · [Development and tests](#development-and-tests) · [Version history](#version-history) · [Author and license](#author-and-license)

## Install in Chrome

Desktop Chrome with Manifest V3 and permission to load unpacked extensions. Both builds use the same JavaScript and CSS on all CPU architectures. No compilation or Node.js installation is needed to browse.

1. Extract the **stable 7z** archive using a compatible tool, or use the **source ZIP**. To try the new panel, extract the **preview ZIP** instead. Keep one build in a permanent folder.
2. Open `chrome://extensions/` and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder that directly contains `manifest.json`. Reload open web pages.

[Source ZIP · v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/archive/refs/tags/v1.3.0.zip) · [Release notes · v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0) · [Release notes · v1.3.1-rc.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1)

> Updating an unpacked copy? Replace the files in its existing folder, click **Reload** on the extension card and refresh the page.

## Control a site

Hover over the handle on the right edge. Drag the title bar to move the panel. Click the Chrome toolbar icon to show or hide it.

| Control | What it does |
| --- | --- |
| **Hide, fade, blur or scale** | Change how images look while preserving their space in the layout. Grayscale affects the entire page. |
| **Quick opacity** | Click **♦** in the stable header or **◐** in the preview. Drag the floating control anywhere. **−** makes images fainter and **+** makes them clearer, even with the panel collapsed. |
| **Reset** | Restore visibility, opacity, blur and scale. Grayscale stays as you set it. |
| **Disable on this site** | Turn off effects and controls for this host. Click the toolbar icon to re-enable them. |

## Inspect one image

**Try it on a gallery.** Set image opacity to **30%**, then right-click the round button on the first photo. That photo stays clear while the others stay dim.

<p align="center">
  <img src="docs/screenshots/pin-chrome-en.png" width="660" alt="One photo pinned at full opacity beside a faded photo, with the floating opacity controls">
  <br><em>Change site opacity while the panel is collapsed</em>
</p>

With fading, blur or hiding active, hover over an image and use the round button at its top right.

- **Hold the left button** to preview. Release to restore the effect.
- **Right-click** to pin the image in view. Right-click again to unpin.
- **Scroll** over the button to adjust that image alone. Turn off hiding and unpin first to see the change. Reloading or changing site opacity clears individual opacity adjustments.

<p align="center">
  <img src="docs/screenshots/preview-wheel-chrome-en.png" width="660" alt="Preview wheel feedback showing 50% on the coast image while the site remains at 30%">
  <br><em>In the preview, one upward step takes this image from 30% to 50%. The floating control still shows the site setting.</em>
</p>

### Opacity steps

The slider gives finer control near zero. The midpoint applies 8% of the original opacity.

| Slider position | 0 | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Applied % | 0 | 1 | 2 | 4 | 6 | 8 | 10 | 20 | 30 | 50 | 100 |

## Panel settings

The stable build follows the browser language, with Traditional Chinese for Chinese locales and English otherwise. The preview adds a language menu for English, Traditional Chinese, Simplified Chinese, Japanese, Korean and Spanish. French uses the English fallback.

Effects are saved locally per hostname. Theme, panel opacity, quick control position and visibility, and the preview language are shared across sites.

<p align="center">
  <img src="docs/screenshots/preview-settings-chrome-en.png" width="850" alt="Dark preview panel with language selection, theme, panel opacity and a 30% readout">
  <br><em>Preview · v1.3.1-rc.1</em>
</p>

## Limits

- Image effects cover ordinary images, image input buttons and some CSS backgrounds in the top-level page. They skip frames, video, canvas and some complex backgrounds.
- Images may still download or briefly appear before settings load. The extension changes what you see. It cannot block network requests.

## FAQ

**Why is the panel missing?**

Open a regular HTTP or HTTPS page. Click the toolbar icon to show the panel or re-enable the site. Refresh tabs that were open during installation.

**Why does an old image setting come back?**

In v1.3.0 a reused image element can keep its pin, and reset can leave a local opacity adjustment behind. Reload the page to clear both. The preview fixes these cases for detected source changes and reset.

## Development and tests

The toolbar service worker sends commands to the active tab. Content scripts watch for new images, apply effects and render controls in Shadow DOM. Chrome local storage keeps site and panel preferences.

Run the settings tests from the repository root with Node.js 24. The second command exercises the preview only, using Chrome with simulated extension APIs.

```sh
node tests/settings.test.cjs
node tests/browser.cjs
```

[Reproduce the screenshots](docs/capture.cjs)

## Version history

- [v1.3.1-rc.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1) · Preview — Six interface languages, percentage readouts, reset and slider fixes, and fewer full-page scans.
- [v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0) · Stable — Floating controls and per-image wheel adjustments.

[Full changelog](CHANGELOG.md) · [All releases](https://github.com/7mentori/Image-Discreet-Mode/releases)

## Author and license

Git commits credit Ronnie. Repository owner · [7mentori](https://github.com/7mentori)

No license is declared in this repository.
