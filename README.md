# Image Discreet Mode

**English** · [繁體中文](docs/README.zh-TW.md) · [简体中文](docs/README.zh-CN.md) · [日本語](docs/README.ja.md) · [한국어](docs/README.ko.md) · [Français](docs/README.fr.md) · [Español](docs/README.es.md)

Dim a page of images, then bring just one back into focus. Image Discreet Mode remembers the look you choose for each site.

**[Stable build · v1.3.0 ZIP](https://github.com/7mentori/Image-Discreet-Mode/archive/refs/tags/v1.3.0.zip)**　 · 　[Preview build · v1.3.1-rc.1 ZIP](https://github.com/7mentori/Image-Discreet-Mode/releases/download/v1.3.1-rc.1/Image-Discreet-Mode-v1.3.1-rc.1.zip)　 · 　Chrome Manifest V3

![Stable panel with image opacity set to 30% and quick controls open](docs/images/stable-en.png)

_Chrome for Testing screenshots of the running extension on a local sample article with original illustrations. The example above uses v1.3.0._

## Install in Chrome

1. Download the **stable source ZIP** above and extract it to a folder you’ll keep. For the new panel, use the **preview ZIP** instead. Pick one build.
2. Open `chrome://extensions/` and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder that directly contains `manifest.json`. Reload open web pages.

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

![One photo pinned at full opacity beside a faded photo, with the floating opacity controls](docs/images/pin-en.png)

With fading, blur or hiding active, hover over an image and use the round button at its top right.

- **Hold the left button** to preview. Release to restore the effect.
- **Right-click** to pin the image in view. Right-click again to unpin.
- **Scroll** over the button to adjust that image alone. Turn off hiding and unpin first to see the change. Reloading or changing site opacity clears individual opacity adjustments.

### Opacity steps

The slider gives finer control near zero. The midpoint applies 8% of the original opacity.

| Slider position | 0 | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Applied % | 0 | 1 | 2 | 4 | 6 | 8 | 10 | 20 | 30 | 50 | 100 |

## Panel settings

The stable build follows the browser language, with Traditional Chinese for Chinese locales and English otherwise. The preview adds a language menu for English, Traditional Chinese, Simplified Chinese, Japanese, Korean and Spanish. French uses the English fallback.

Effects are saved locally per hostname. Theme, panel opacity, quick control position and visibility, and the preview language are shared across sites.

**Preview build · v1.3.1-rc.1**

![Dark preview panel with language selection, theme, panel opacity and a 30% readout](docs/images/panel-en.png)

## Limits

- Image effects cover ordinary images, image input buttons and some CSS backgrounds in the top-level page. They skip frames, video, canvas and some complex backgrounds.
- Images may still download or briefly appear before settings load. Use this for visual comfort, not to block network requests.

---

[Reproduce the screenshots](docs/capture.cjs) · [v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0) · [v1.3.1-rc.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1)
