<p align="center">
  <a href="../README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.zh-CN.md">简体中文</a> · <strong>日本語</strong> · <a href="README.ko.md">한국어</a> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a>
</p>

<p align="center">
  <img src="../icons/icon128.png" width="84" height="84" alt="Image Discreet Mode · アイコン">
</p>

<h1 align="center">Image Discreet Mode</h1>

<p align="center">
  ページの画像を薄くして、見たい一枚だけをはっきり表示。Image Discreet Mode はサイトごとに好みの表示を記憶します。
</p>

<p align="center">
  <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0"><img src="https://img.shields.io/github/v/release/7mentori/Image-Discreet-Mode" alt="安定版 v1.3.0"></a> <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1"><img src="https://img.shields.io/github/v/release/7mentori/Image-Discreet-Mode?include_prereleases&amp;label=preview" alt="プレビュー版 v1.3.1-rc.1"></a>
</p>

<p align="center">
  <strong><a href="https://github.com/7mentori/Image-Discreet-Mode/releases/download/v1.3.0/Image-Discreet-Mode.v1.3.0.7z">安定版 · v1.3.0 · 7z</a></strong> &nbsp; · &nbsp; <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/download/v1.3.1-rc.1/Image-Discreet-Mode-v1.3.1-rc.1.zip">プレビュー版 · v1.3.1-rc.1 · ZIP</a> &nbsp; · &nbsp; <a href="https://github.com/7mentori/Image-Discreet-Mode/releases">全リリース</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="screenshots/stable-dark-chrome-ja.png">
    <img src="screenshots/stable-light-chrome-ja.png" width="920" alt="不透明度を 30% に設定し、クイック操作を開いた安定版のパネル">
  </picture>
</p>

<p align="center">
  <em>安定版 v1.3.0 · 左の山は固定表示、右の海の不透明度は 30% です。Chrome for Testing で拡張機能を実行し、オリジナルのイラストを使ったローカルのサンプル記事で撮影しました。</em>
</p>

[Chrome にインストール](#chrome-にインストール) · [サイト全体を調整する](#サイト全体を調整する) · [一枚だけを見る](#一枚だけを見る) · [パネルの設定](#パネルの設定) · [制限事項](#制限事項) · [よくある質問](#よくある質問) · [開発とテスト](#開発とテスト) · [変更履歴](#変更履歴) · [作者とライセンス](#作者とライセンス)

## Chrome にインストール

Manifest V3 に対応し、展開した拡張機能を読み込めるデスクトップ版 Chrome が必要です。どちらの版も CPU に依存しない JavaScript と CSS で動作し、通常の利用にコンパイルや Node.js は不要です。

1. 対応ツールで**安定版の 7z** を展開するか、**ソース ZIP** を使います。新しいパネルを試す場合は**プレビュー版の ZIP** を選びます。どちらか一つを常用するフォルダーに展開してください。
2. `chrome://extensions/` で「デベロッパー モード」をオンにします。
3. 「パッケージ化されていない拡張機能を読み込む」をクリックし、直下に `manifest.json` があるフォルダーを選びます。開いていたページを再読み込みします。

[ソース ZIP · v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/archive/refs/tags/v1.3.0.zip) · [リリースノート · v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0) · [リリースノート · v1.3.1-rc.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1)

> 更新時は元のフォルダー内のファイルを入れ替え、拡張機能のカードで再読み込みをクリックしてから、ページも再読み込みします。

## サイト全体を調整する

右端のハンドルにカーソルを合わせるとパネルが開きます。タイトルバーをドラッグして移動し、Chrome のツールバーアイコンで表示を切り替えます。

| 操作 | 効果 |
| --- | --- |
| **非表示・不透明度・ぼかし・拡大率** | レイアウト上のスペースを保ちながら画像の見た目を変えます。白黒表示はページ全体に適用されます。 |
| **不透明度のクイック操作** | 安定版では **♦**、プレビュー版では **◐** をクリックします。好きな場所へドラッグでき、パネルを閉じても **−** で薄く、**+** で濃くできます。 |
| **リセット** | 表示、不透明度、ぼかし、拡大率を元に戻します。白黒表示は維持されます。 |
| **このサイトで無効にする** | このホストの効果と操作パネルをオフにします。ツールバーのアイコンで再度有効にできます。 |

## 一枚だけを見る

**写真一覧で試してみましょう。** 画像の不透明度を **30%** にして、最初の画像の丸いボタンを右クリックします。その一枚だけが元の明るさに戻ります。

<p align="center">
  <img src="screenshots/pin-chrome-ja.png" width="660" alt="左の画像だけを固定表示し、右の画像を薄くした例。右上には不透明度のクイック操作が表示されている">
  <br><em>パネルを閉じたままサイトの不透明度を調整</em>
</p>

非表示、不透明度の低下、ぼかしのいずれかが有効なときに画像にカーソルを合わせ、右上の丸いボタンを使います。

- **左ボタンを長押し**するとプレビューが表示され、離すと元の効果に戻ります。
- **右クリック**で表示を固定します。もう一度右クリックすると解除されます。
- **ホイールを回す**とその画像の不透明度だけを調整できます。先に非表示と固定を解除してください。ページの再読み込みかサイトの不透明度の変更で個別の調整が消えます。

<p align="center">
  <img src="screenshots/preview-wheel-chrome-ja.png" width="660" alt="プレビュー版で海の不透明度が 50%、サイト全体が 30% と表示される様子">
  <br><em>プレビュー版ではホイールを上に一目盛り回すと、この画像だけが 30% から 50% に変わります。クイック操作はサイトの 30% のままです。</em>
</p>

### 不透明度の目盛り

ゼロに近いほど細かく調整できます。中央では元の不透明度の 8% が適用されます。

| スライダーの位置 | 0 | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 適用率 % | 0 | 1 | 2 | 4 | 6 | 8 | 10 | 20 | 30 | 50 | 100 |

## パネルの設定

安定版はブラウザの言語が中国語なら繁体字、それ以外なら英語で表示します。プレビュー版では英語、繁体字中国語、簡体字中国語、日本語、韓国語、スペイン語から選べます。フランス語の環境では英語で表示します。

画像効果はホスト名ごとに端末に保存されます。テーマ、パネルの不透明度、クイック操作の位置と表示状態、プレビュー版の言語設定は全サイト共通です。

<p align="center">
  <img src="screenshots/preview-settings-chrome-ja.png" width="850" alt="プレビュー版のダークテーマ。言語、テーマ、パネルの不透明度、画像の不透明度 30% を表示">
  <br><em>プレビュー版 · v1.3.1-rc.1</em>
</p>

## 制限事項

- 対象は最上位ページの通常の画像、画像入力ボタンと一部の CSS 背景です。フレーム、動画、Canvas、複雑な背景の一部には適用されません。
- 画像がダウンロードされたり、設定の読み込み前に一瞬表示されたりすることがあります。表示を調整する機能であり、通信は遮断しません。

## よくある質問

**パネルが見つかりません。**

通常の HTTP または HTTPS ページを開き、ツールバーのアイコンで表示するかサイトで再度有効にします。インストール前から開いていたタブを再読み込みしてください。

**以前の画像設定が戻るのはなぜですか？**

v1.3.0 では画像要素の再利用で固定が残ったり、リセット後も個別の不透明度が残ったりすることがあります。再読み込みで両方を解除できます。プレビュー版では検出した画像変更とリセット時の問題を修正しました。

## 開発とテスト

サービスワーカーがツールバーの操作を現在のタブに伝えます。コンテンツスクリプトが画像の追加を監視して効果を適用し、Shadow DOM に操作パネルを表示します。設定は Chrome のローカルストレージに保存されます。

リポジトリのルートで Node.js 24 を使って設定をテストします。2 番目のコマンドはプレビュー版専用で、Chrome と模擬拡張機能 API を使います。

```sh
node tests/settings.test.cjs
node tests/browser.cjs
```

[スクリーンショットを再現する](capture.cjs)

## 変更履歴

- [v1.3.1-rc.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1) · プレビュー版 — 6 言語と割合表示に対応し、リセットとスライダーの問題を修正。ページ全体の走査も削減。
- [v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0) · 安定版 — フローティング操作と画像別のホイール調整を追加。

[すべての変更履歴](../CHANGELOG.md) · [全リリース](https://github.com/7mentori/Image-Discreet-Mode/releases)

## 作者とライセンス

Git のコミット名義は Ronnie です。リポジトリ所有者 · [7mentori](https://github.com/7mentori)

リポジトリにライセンスの記載はありません。
