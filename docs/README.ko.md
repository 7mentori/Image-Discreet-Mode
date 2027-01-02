<p align="center">
  <a href="../README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <strong>한국어</strong> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a>
</p>

<p align="center">
  <img src="../icons/icon128.png" width="84" height="84" alt="Image Discreet Mode · 아이콘">
</p>

<h1 align="center">Image Discreet Mode</h1>

<p align="center">
  페이지의 이미지를 흐리게 하고 보고 싶은 한 장만 선명하게 보세요. Image Discreet Mode가 사이트별로 표시 설정을 기억합니다.
</p>

<p align="center">
  <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0"><img src="https://img.shields.io/github/v/release/7mentori/Image-Discreet-Mode" alt="안정 버전 v1.3.0"></a> <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1"><img src="https://img.shields.io/github/v/release/7mentori/Image-Discreet-Mode?include_prereleases&amp;label=preview" alt="미리 보기 버전 v1.3.1-rc.1"></a>
</p>

<p align="center">
  <strong><a href="https://github.com/7mentori/Image-Discreet-Mode/releases/download/v1.3.0/Image-Discreet-Mode.v1.3.0.7z">안정 버전 · v1.3.0 · 7z</a></strong> &nbsp; · &nbsp; <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/download/v1.3.1-rc.1/Image-Discreet-Mode-v1.3.1-rc.1.zip">미리 보기 버전 · v1.3.1-rc.1 · ZIP</a> &nbsp; · &nbsp; <a href="https://github.com/7mentori/Image-Discreet-Mode/releases">전체 릴리스</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="screenshots/stable-dark-chrome-ko.png">
    <img src="screenshots/stable-light-chrome-ko.png" width="920" alt="이미지 불투명도를 30%로 설정하고 빠른 조절 창을 연 안정 버전 패널">
  </picture>
</p>

<p align="center">
  <em>안정 버전 v1.3.0 · 왼쪽 산은 고정되어 선명하고 오른쪽 바다는 불투명도가 30%입니다. 직접 그린 삽화를 넣은 로컬 예시 페이지에서 Chrome for Testing으로 확장 프로그램을 실행해 촬영했습니다.</em>
</p>

[Chrome에 설치하기](#chrome에-설치하기) · [사이트 전체 조절](#사이트-전체-조절) · [이미지 한 장만 보기](#이미지-한-장만-보기) · [패널 설정](#패널-설정) · [제한 사항](#제한-사항) · [자주 묻는 질문](#자주-묻는-질문) · [개발 및 테스트](#개발-및-테스트) · [변경 기록](#변경-기록) · [작성자 및 라이선스](#작성자-및-라이선스)

## Chrome에 설치하기

Manifest V3를 지원하고 압축 해제한 확장 프로그램을 로드할 수 있는 데스크톱 Chrome이 필요합니다. 두 버전 모두 CPU 종류에 관계없이 JavaScript와 CSS로 실행되며 일반 사용 시 컴파일이나 Node.js 설치가 필요 없습니다.

1. 7z 지원 도구로 **안정 버전 7z** 를 풀거나 **소스 ZIP** 을 사용하세요. 새 패널을 써 보려면 대신 **미리 보기 ZIP** 을 받으세요. 한 버전만 골라 계속 사용할 폴더에 압축을 푸세요.
2. `chrome://extensions/`에서 **개발자 모드**를 켜세요.
3. **압축해제된 확장 프로그램을 로드합니다**를 클릭하고 바로 아래에 `manifest.json`이 있는 폴더를 선택하세요. 열려 있는 페이지를 새로고침하세요.

[소스 ZIP · v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/archive/refs/tags/v1.3.0.zip) · [릴리스 노트 · v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0) · [릴리스 노트 · v1.3.1-rc.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1)

> 업데이트하려면 기존 폴더의 파일을 교체하고 확장 프로그램 카드에서 새로고침을 누른 뒤 웹페이지도 새로고침하세요.

## 사이트 전체 조절

오른쪽 손잡이에 마우스를 올려 패널을 열고 제목 표시줄을 끌어 이동하세요. Chrome 도구 모음 아이콘으로 패널을 표시하거나 숨길 수 있습니다.

| 조작 | 효과 |
| --- | --- |
| **숨기기, 불투명도, 흐림, 크기** | 레이아웃의 공간을 그대로 두고 이미지의 모습만 바꿉니다. 흑백 모드는 페이지 전체에 적용됩니다. |
| **불투명도 빠른 조절** | 안정 버전은 **♦**, 미리 보기 버전은 **◐** 를 누르세요. 창을 원하는 곳으로 끌어 놓고 패널을 접은 뒤에도 **−** 로 더 흐리게, **+** 로 더 선명하게 조절할 수 있습니다. |
| **초기화** | 표시 여부, 불투명도, 흐림 효과와 크기를 복원합니다. 흑백 설정은 유지됩니다. |
| **이 사이트에서 사용 중지** | 이 호스트의 효과와 패널을 끕니다. 도구 모음 아이콘을 누르면 다시 켜집니다. |

## 이미지 한 장만 보기

**사진 목록에서 사용해 보세요.** 이미지 불투명도를 **30%** 로 맞추고 첫 번째 이미지의 원형 버튼을 마우스 오른쪽 버튼으로 클릭하세요. 그 사진만 선명해지고 나머지는 그대로 유지됩니다.

<p align="center">
  <img src="screenshots/pin-chrome-ko.png" width="660" alt="첫 번째 이미지만 고정해 선명하게 표시하고 옆의 이미지는 흐리게 유지한 화면과 불투명도 빠른 조절 창">
  <br><em>패널을 접은 상태에서 사이트 이미지 불투명도 조절</em>
</p>

이미지 숨기기, 불투명도 낮추기 또는 흐림 효과를 적용하고 이미지에 마우스를 올리면 오른쪽 위에 원형 버튼이 나타납니다.

- **왼쪽 버튼을 길게 눌러** 미리 보고 놓으면 원래 효과로 돌아갑니다.
- **오른쪽 클릭**으로 고정하거나 다시 눌러 해제합니다.
- **휠을 돌려** 해당 이미지의 불투명도만 조절하세요. 변화를 보려면 숨기기와 고정을 먼저 해제하세요. 새로고침하거나 사이트 불투명도를 변경하면 개별 조절값이 지워집니다.

<p align="center">
  <img src="screenshots/preview-wheel-chrome-ko.png" width="660" alt="미리 보기 버전에서 바다 이미지의 불투명도는 50%, 사이트는 30%로 표시되는 화면">
  <br><em>미리 보기 버전에서 휠을 위로 한 칸 돌리면 바다 이미지만 30%에서 50%로 바뀝니다. 빠른 조절 창에는 사이트 설정인 30%가 그대로 표시됩니다.</em>
</p>

### 불투명도 눈금

0에 가까울수록 미세하게 조절할 수 있습니다. 가운데 눈금은 원래 불투명도의 8%입니다.

| 슬라이더 위치 | 0 | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 적용 비율 % | 0 | 1 | 2 | 4 | 6 | 8 | 10 | 20 | 30 | 50 | 100 |

## 패널 설정

안정 버전은 브라우저 언어가 중국어이면 중국어 번체로, 그 외에는 영어로 표시됩니다. 미리 보기 버전에서는 영어, 중국어 번체와 간체, 일본어, 한국어, 스페인어를 선택할 수 있습니다. 프랑스어 환경에서는 영어로 표시됩니다.

이미지 효과는 호스트 이름별로 기기에 저장됩니다. 테마, 패널 불투명도, 빠른 조절 창의 위치와 표시 상태, 미리 보기 버전의 언어는 사이트 간에 공유됩니다.

<p align="center">
  <img src="screenshots/preview-settings-chrome-ko.png" width="850" alt="언어 선택, 테마, 패널 불투명도와 이미지 불투명도 30%가 표시된 미리 보기 버전의 다크 모드">
  <br><em>미리 보기 버전 · v1.3.1-rc.1</em>
</p>

## 제한 사항

- 최상위 페이지의 일반 이미지, 이미지 입력 버튼, 일부 CSS 배경에 적용됩니다. 프레임, 동영상, Canvas 및 일부 복잡한 배경은 제외됩니다.
- 이미지가 다운로드되거나 설정이 로드되기 전에 잠깐 보일 수 있습니다. 화면을 편하게 보는 기능이며 네트워크 요청을 차단하지 않습니다.

## 자주 묻는 질문

**패널이 보이지 않아요.**

일반 HTTP 또는 HTTPS 페이지에서 도구 모음 아이콘으로 패널을 열거나 사이트에서 다시 사용하도록 설정하세요. 설치 전에 열어 둔 탭은 새로고침하세요.

**이전 이미지 설정이 다시 적용되는 이유는 무엇인가요?**

v1.3.0은 이미지 요소를 재사용하면 고정 상태가 남거나 초기화 후에 개별 불투명도가 다시 적용될 수 있습니다. 새로고침하면 둘 다 해제됩니다. 미리 보기 버전은 감지된 이미지 교체와 초기화 문제를 해결했습니다.

## 개발 및 테스트

서비스 워커가 도구 모음 명령을 현재 탭에 전달합니다. 콘텐츠 스크립트가 새 이미지를 감지해 효과를 적용하고 Shadow DOM으로 패널을 표시합니다. 설정은 Chrome 로컬 저장소에 보관합니다.

저장소 루트에서 Node.js 24로 설정을 테스트하세요. 두 번째 명령은 미리 보기 버전 전용이며 Chrome과 모의 확장 프로그램 API를 사용합니다.

```sh
node tests/settings.test.cjs
node tests/browser.cjs
```

[스크린샷 재현하기](capture.cjs)

## 변경 기록

- [v1.3.1-rc.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1) · 미리 보기 버전 — 6개 언어와 백분율 표시를 지원하고 초기화와 슬라이더 문제를 해결했으며 전체 페이지 탐색을 줄였습니다.
- [v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0) · 안정 버전 — 빠른 조절 창과 개별 이미지 휠 조절을 추가했습니다.

[전체 변경 기록](../CHANGELOG.md) · [전체 릴리스](https://github.com/7mentori/Image-Discreet-Mode/releases)

## 작성자 및 라이선스

Git 커밋 작성자는 Ronnie입니다. 저장소 소유자 · [7mentori](https://github.com/7mentori)

저장소에 명시된 라이선스가 없습니다.
