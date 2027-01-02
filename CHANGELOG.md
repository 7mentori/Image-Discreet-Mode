# Changelog

Dates follow the public [GitHub releases](https://github.com/7mentori/Image-Discreet-Mode/releases) in UTC. Choose one build and keep its extracted folder in place. To update an unpacked copy, replace the files there, reload the extension and refresh open tabs.

## Unreleased

- Documentation only. Seven linked guides now distinguish release downloads from source archives, show both stable themes and demonstrate the preview’s per-image opacity readout.

## [v1.3.1-rc.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1) · 2026-12-31 · Pre-release

- Choose English, Traditional Chinese, Simplified Chinese, Japanese, Korean or Spanish in the redesigned panel. Other browser languages fall back to English.
- See the opacity percentage on the quick control and briefly over the image when using the wheel.
- Reset now clears temporary opacity adjustments. Replacing an image’s declared source or a tracked background clears its old display exceptions. A change to a nested `picture` source alone can still escape detection.
- The sliders can now represent the 100% scale and 88% panel opacity defaults. Adjustments avoid duplicate effect updates and repeated full-page scans.

## [v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0) · 2026-12-01

- A movable −/+ control adjusts site opacity while the panel is collapsed. Its position and open state are shared between sites.
- Scroll over an image’s round button to adjust just that image. Changing site opacity or reloading the page clears those adjustments.

## [v1.2.2](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.2.2) · 2026-12-01

- Fixed the round button disappearing when the pointer returned from the button to its image.

## [v1.2.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.2.1) · 2026-11-30

- Switched to nonlinear opacity steps for finer control near zero. The middle position now applies 8% of the original opacity. Check saved values after upgrading from a linear scale.

## [v1.2.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.2.0) · 2026-11-27

- Added wheel control and 11 positions to all four sliders. Consecutive wheel events are grouped for 50 ms before applying the result.
- Blur now displays a percentage, with 100% corresponding to 20 px.

## [v1.1.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.1.0) · 2026-11-26

- Added per-site grayscale for the whole page while keeping the controls in color. Image reset preserves grayscale.

## [v1.0.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.0.0) · 2026-11-26

- Initial Chrome Manifest V3 release with controls to hide, fade, blur and scale images while preserving their layout space.
