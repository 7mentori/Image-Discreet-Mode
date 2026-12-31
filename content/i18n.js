(() => {
  const IDM = window.__IMAGE_DISCREET_MODE__;
  if (!IDM || IDM.I18n) return;

  const messages = {
    "en": {
      "name": "English",
      "hideImages": "Hide images",
      "imageOpacity": "Image opacity",
      "imageBlur": "Blur",
      "imageScale": "Scale",
      "resetDefault": "Reset image effects",
      "grayscale": "Grayscale page",
      "theme": "Switch theme",
      "lightTheme": "Light mode",
      "darkTheme": "Dark mode",
      "panelOpacity": "Panel opacity",
      "disableSite": "Disable on this site",
      "collapse": "Collapse panel",
      "holdPreview": "Hold to preview",
      "rightClickPin": "Right-click to pin or unpin",
      "quickOpacity": "Quick opacity",
      "quickOpacityClose": "Close quick controls",
      "decreaseImageOpacity": "Decrease opacity",
      "increaseImageOpacity": "Increase opacity",
      "scrollToAdjustOpacity": "Scroll to adjust image opacity",
      "language": "Language",
      "auto": "Browser default"
    },
    "zh-TW": {
      "name": "繁體中文",
      "hideImages": "隱藏圖片",
      "imageOpacity": "圖片不透明度",
      "imageBlur": "模糊程度",
      "imageScale": "圖片縮放",
      "resetDefault": "重設圖片效果",
      "grayscale": "網頁灰階",
      "theme": "切換主題",
      "lightTheme": "淺色模式",
      "darkTheme": "深色模式",
      "panelOpacity": "面板不透明度",
      "disableSite": "在此網站停用",
      "collapse": "收合面板",
      "holdPreview": "按住左鍵預覽",
      "rightClickPin": "右鍵固定或取消固定",
      "quickOpacity": "快速調整不透明度",
      "quickOpacityClose": "關閉快捷視窗",
      "decreaseImageOpacity": "降低不透明度",
      "increaseImageOpacity": "提高不透明度",
      "scrollToAdjustOpacity": "滾動滑鼠滾輪調整這張圖片的不透明度",
      "language": "語言",
      "auto": "跟隨瀏覽器"
    },
    "zh-CN": {
      "name": "简体中文",
      "hideImages": "隐藏图片",
      "imageOpacity": "图片不透明度",
      "imageBlur": "模糊程度",
      "imageScale": "图片缩放",
      "resetDefault": "重置图片效果",
      "grayscale": "网页灰度",
      "theme": "切换主题",
      "lightTheme": "浅色模式",
      "darkTheme": "深色模式",
      "panelOpacity": "面板不透明度",
      "disableSite": "在此网站停用",
      "collapse": "收起面板",
      "holdPreview": "按住左键预览",
      "rightClickPin": "右键固定或取消固定",
      "quickOpacity": "快速调整不透明度",
      "quickOpacityClose": "关闭快捷窗口",
      "decreaseImageOpacity": "降低不透明度",
      "increaseImageOpacity": "提高不透明度",
      "scrollToAdjustOpacity": "滚动鼠标滚轮调整这张图片的不透明度",
      "language": "语言",
      "auto": "跟随浏览器"
    },
    "ja": {
      "name": "日本語",
      "hideImages": "画像を隠す",
      "imageOpacity": "画像の不透明度",
      "imageBlur": "ぼかし",
      "imageScale": "拡大率",
      "resetDefault": "画像効果をリセット",
      "grayscale": "ページを白黒にする",
      "theme": "テーマを変更",
      "lightTheme": "ライトモード",
      "darkTheme": "ダークモード",
      "panelOpacity": "パネルの不透明度",
      "disableSite": "このサイトで無効にする",
      "collapse": "パネルを折りたたむ",
      "holdPreview": "長押しでプレビュー",
      "rightClickPin": "右クリックで固定・解除",
      "quickOpacity": "不透明度の調整",
      "quickOpacityClose": "クイック操作を閉じる",
      "decreaseImageOpacity": "不透明度を下げる",
      "increaseImageOpacity": "不透明度を上げる",
      "scrollToAdjustOpacity": "ホイールでこの画像の不透明度を調整",
      "language": "言語",
      "auto": "ブラウザに合わせる"
    },
    "ko": {
      "name": "한국어",
      "hideImages": "이미지 숨기기",
      "imageOpacity": "이미지 불투명도",
      "imageBlur": "흐림 효과",
      "imageScale": "이미지 크기",
      "resetDefault": "이미지 효과 초기화",
      "grayscale": "페이지 흑백 모드",
      "theme": "테마 전환",
      "lightTheme": "라이트 모드",
      "darkTheme": "다크 모드",
      "panelOpacity": "패널 불투명도",
      "disableSite": "이 사이트에서 사용 중지",
      "collapse": "패널 접기",
      "holdPreview": "길게 눌러 미리 보기",
      "rightClickPin": "마우스 오른쪽 버튼으로 고정 또는 해제",
      "quickOpacity": "불투명도 빠른 조절",
      "quickOpacityClose": "빠른 조절 닫기",
      "decreaseImageOpacity": "불투명도 낮추기",
      "increaseImageOpacity": "불투명도 높이기",
      "scrollToAdjustOpacity": "휠로 이 이미지의 불투명도 조절",
      "language": "언어",
      "auto": "브라우저 기본값"
    },
    "es": {
      "name": "Español",
      "hideImages": "Ocultar imágenes",
      "imageOpacity": "Opacidad de imagen",
      "imageBlur": "Desenfoque",
      "imageScale": "Escala",
      "resetDefault": "Restablecer efectos",
      "grayscale": "Página en escala de grises",
      "theme": "Cambiar tema",
      "lightTheme": "Modo claro",
      "darkTheme": "Modo oscuro",
      "panelOpacity": "Opacidad del panel",
      "disableSite": "Desactivar en este sitio",
      "collapse": "Contraer panel",
      "holdPreview": "Mantén pulsado para ver",
      "rightClickPin": "Clic derecho para fijar o soltar",
      "quickOpacity": "Ajuste rápido de opacidad",
      "quickOpacityClose": "Cerrar ajuste rápido",
      "decreaseImageOpacity": "Reducir opacidad",
      "increaseImageOpacity": "Aumentar opacidad",
      "scrollToAdjustOpacity": "Usa la rueda para ajustar la opacidad de esta imagen",
      "language": "Idioma",
      "auto": "Según el navegador"
    }
  };

  function resolveLocale(preference) {
    if (Object.hasOwn(messages, preference)) return preference;
    const tag = (chrome.i18n?.getUILanguage?.() || navigator.language || 'en').toLowerCase();
    const language = tag.split('-')[0];
    if (language === 'zh') return /-(hans|cn|sg)(-|$)/.test(tag) ? 'zh-CN' : 'zh-TW';
    return Object.hasOwn(messages, language) ? language : 'en';
  }

  let locale = resolveLocale('auto');
  IDM.I18n = {
    languages: Object.entries(messages).map(([code, { name }]) => ({ code, name })),
    get locale() { return locale; },
    select(preference) { locale = resolveLocale(preference); },
    t(key) {
      if (key === 'title') return 'Image Discreet Mode';
      return messages[locale][key] || messages.en[key] || key;
    }
  };
})();
