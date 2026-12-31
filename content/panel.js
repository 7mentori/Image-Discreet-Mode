(() => {
  const IDM = window.__IMAGE_DISCREET_MODE__;
  if (!IDM || IDM.Panel) return;

  let quickOpacityToggleButton = null;
  let quickOpacityWindow = null;
  let languageSelect = null;
  let quickValue = null;
  
  let quickOpacityDragging = false;
  let quickOpacityPointerId = null;
  
  let quickOpacityDragStartX = 0;
  let quickOpacityDragStartY = 0;
  let quickOpacityDragStartLeft = 0;
  let quickOpacityDragStartTop = 0;
  let quickOpacityDragMoved = false;
  
  let host = null;
  let shadow = null;
  let panel = null;
  let handle = null;
  let header = null;
  let collapseButton = null;
  let hideCheckbox = null;
  let opacityRange = null;
  let blurRange = null;
  let scaleRange = null;
  let grayscaleCheckbox = null;
  let themeButton = null;
  let panelOpacityRange = null;
  let disableButton = null;
  let resetButton = null;
  let collapseTimer = null;
  let panelVisible = true;
  let collapsed = true;
  let pointerInside = false;
  let dragging = false;
  let dragPointerId = null;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartLeft = 0;
  let dragStartTop = 0;
  let topPosition = 90;
  let siteSettings = { ...IDM.Settings.SITE_DEFAULTS };
  let globalSettings = { ...IDM.Settings.GLOBAL_DEFAULTS };
  let callbacks = {};
  let created = false;

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text != null) element.textContent = text;
    return element;
  }

  function createSwitch(labelText, id) {
    const row = createElement('div', 'idm-toggle-row');
    const label = createElement('label', 'idm-label', labelText);
    label.htmlFor = id;
    const wrapper = createElement('label', 'idm-switch');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.id = id;
    const track = createElement('span', 'idm-switch-track');
    wrapper.append(input, track);
    row.append(label, wrapper);
    return { row, input };
  }

  function createRange(labelText, id, min, max, step, value, suffix, options = {}) {
    const block = createElement('div', 'idm-range-block');
    const heading = createElement('div', 'idm-range-heading');
    const label = createElement('label', 'idm-label', labelText);
    label.htmlFor = id;
    const output = createElement('span', 'idm-value', '');
    const input = document.createElement('input');
    input.type = 'range';
    input.className = 'idm-range';
    input.id = id;
    input.min = String(min);
    input.max = String(max);
    input.step = String(step);
    input.value = String(options.fromStored ? options.fromStored(value) : value);
    const fromStored = options.fromStored || ((stored) => stored);
    const toStored = options.toStored || ((sliderValue) => sliderValue);
    const format = options.format || ((sliderValue) => `${sliderValue}${suffix}`);
    let wheelTimer = null;
    input.addEventListener('input', updateOutput);

    function updateOutput() {
      const value = Number(input.value);
      output.textContent = format(value);
      input.setAttribute('aria-valuetext', output.textContent);
      input.style.setProperty('--fill', ((value - min) / (max - min) * 100) + '%');
    }
    updateOutput();
    heading.append(label, output);
    block.append(heading, input);

    // Wheel changes are accumulated immediately in the control, but the expensive
    // settings/effect update is committed only after 50 ms without another wheel event.
    block.addEventListener('wheel', (event) => {
      if (input.disabled || !event.deltaY) return;
      event.preventDefault();
      const direction = event.deltaY < 0 ? 1 : -1;
      const stepSize = options.wheelStep || Number(input.step) || 1;
      const minValue = Number(input.min);
      const maxValue = Number(input.max);
      const currentIndex = Math.round((Number(input.value) - minValue) / stepSize);
      const maxIndex = Math.round((maxValue - minValue) / stepSize);
      const nextIndex = Math.max(0, Math.min(maxIndex, currentIndex + direction));
      const next = Math.min(maxValue, minValue + nextIndex * stepSize);
      if (next === Number(input.value)) return;

      input.value = String(next);
      updateOutput();
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(() => {
        wheelTimer = null;
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }, 50);
    }, { passive: false });

    return { block, input, fromStored, toStored, updateOutput };
  }

  function setRangeValue(control, storedValue) {
    const sliderValue = control.fromStored(storedValue);
    control.input.value = String(sliderValue);
    control.updateOutput();
  }
  
  function clampQuickOpacityPosition(x, y) {
    const width = 156;
    const height = 50;
  
    return {
      x: Math.max(
        0,
        Math.min(
          Math.max(0, window.innerWidth - width),
          Math.round(x)
        )
      ),
  
      y: Math.max(
        0,
        Math.min(
          Math.max(0, window.innerHeight - height),
          Math.round(y)
        )
      )
    };
  }
  
  function getQuickOpacityPosition() {
    const saved = globalSettings.quickOpacityPosition || {};
  
    if (
      Number.isFinite(saved.x) &&
      Number.isFinite(saved.y)
    ) {
      return clampQuickOpacityPosition(saved.x, saved.y);
    }
  
    // 第一次開啟時，預設放在右側 Panel 左邊。
    return clampQuickOpacityPosition(
      window.innerWidth - 300 - 168,
      120
    );
  }

  function applyQuickOpacityPosition() {
    if (!quickOpacityWindow) return;
  
    const position = getQuickOpacityPosition();
  
    quickOpacityWindow.style.left = `${position.x}px`;
    quickOpacityWindow.style.top = `${position.y}px`;
    quickOpacityWindow.style.right = 'auto';
  }
  
  function updateQuickOpacityWindow() {
    if (!quickOpacityWindow) return;
    quickValue.textContent = IDM.ImageEngine.getOpacityPercent(siteSettings.imageOpacity) + '%';
    quickOpacityToggleButton.setAttribute('aria-pressed', String(globalSettings.quickOpacityOpen));
  
    quickOpacityWindow.classList.toggle(
      'light',
      globalSettings.theme === 'light'
    );
  
    quickOpacityWindow.classList.toggle(
      'dark',
      globalSettings.theme === 'dark'
    );
  
    quickOpacityWindow.style.display =
      globalSettings.quickOpacityOpen ? 'flex' : 'none';
  
    if (globalSettings.quickOpacityOpen) {
      applyQuickOpacityPosition();
    }
  
    quickOpacityToggleButton?.classList.toggle(
      'is-active',
      globalSettings.quickOpacityOpen
    );
  }
  
  function persistGlobalPatch(patch) {
    globalSettings = IDM.Settings.validateGlobal({
      ...globalSettings,
      ...patch
    });
  
    applyTheme();
    updateQuickOpacityWindow();
  
    callbacks.onGlobalPatch?.(patch);
  }
  
  function setQuickOpacityOpen(isOpen) {
    const open = Boolean(isOpen);
  
    if (globalSettings.quickOpacityOpen === open) return;
  
    persistGlobalPatch({
      quickOpacityOpen: open
    });
  }  
  
  function changeGlobalOpacityByStep(stepCount) {
    const current = Number(siteSettings.imageOpacity);
  
    const next = IDM.ImageEngine.stepOpacitySliderValue(
      current,
      stepCount
    );
  
    if (next === current) return;
  
    setRangeValue(opacityRange, next);
  
    callbacks.onSitePatch?.({
      imageOpacity: next
    });
  }

  function applyTheme() {
    if (!panel || !handle) return;
    panel.classList.toggle('light', globalSettings.theme === 'light');
    panel.classList.toggle('dark', globalSettings.theme === 'dark');
    handle.classList.toggle('dark', globalSettings.theme === 'dark');
    themeButton.textContent = globalSettings.theme === 'light'
      ? IDM.I18n.t('darkTheme')
      : IDM.I18n.t('lightTheme');
    themeButton.title = IDM.I18n.t('theme');
	quickOpacityWindow?.classList.toggle(
	  'light',
	  globalSettings.theme === 'light'
	);

	quickOpacityWindow?.classList.toggle(
	  'dark',
	  globalSettings.theme === 'dark'
	);	
    host.style.setProperty('opacity', String(globalSettings.panelOpacity / 100), 'important');
  }

  function updateLanguage() {
    const { t } = IDM.I18n;
    IDM.I18n.select(globalSettings.language);
    languageSelect.value = globalSettings.language;
    if (panel.lang === IDM.I18n.locale) return;
    panel.lang = quickOpacityWindow.lang = IDM.I18n.locale;
    for (const [id, key] of Object.entries({
      'idm-hide-images': 'hideImages', 'idm-image-opacity': 'imageOpacity',
      'idm-image-blur': 'imageBlur', 'idm-image-scale': 'imageScale',
      'idm-grayscale': 'grayscale', 'idm-panel-opacity': 'panelOpacity',
      'idm-language': 'language'
    })) {
      shadow.querySelector('label[for="' + id + '"]').textContent = t(key);
    }
    languageSelect.options[0].textContent = t('auto');
    resetButton.textContent = t('resetDefault');
    disableButton.textContent = t('disableSite');
    const [minus, plus] = quickOpacityWindow.querySelectorAll('.idm-quick-opacity-step');
    quickOpacityWindow.setAttribute('aria-label', t('quickOpacity'));
    for (const [button, key] of [
      [quickOpacityToggleButton, 'quickOpacity'], [collapseButton, 'collapse'],
      [quickOpacityWindow.querySelector('.idm-quick-opacity-close'), 'quickOpacityClose'],
      [minus, 'decreaseImageOpacity'], [plus, 'increaseImageOpacity']
    ]) {
      button.title = t(key);
      button.setAttribute('aria-label', t(key));
    }
    IDM.SingleImage.updateLanguage();
  }

  function updateControls() {
    if (!created) return;
    updateLanguage();
    hideCheckbox.checked = siteSettings.hideImages;
    setRangeValue(opacityRange, siteSettings.imageOpacity);
    setRangeValue(blurRange, siteSettings.imageBlur);
    setRangeValue(scaleRange, siteSettings.imageScale);
    grayscaleCheckbox.checked = siteSettings.grayscale;
    setRangeValue(panelOpacityRange, globalSettings.panelOpacity);
    applyTheme();
	updateQuickOpacityWindow();
  }

  function clearCollapseTimer() {
    clearTimeout(collapseTimer);
    collapseTimer = null;
  }

  function expand() {
    if (!panelVisible || !created) return;
    clearCollapseTimer();
    collapsed = false;
    pointerInside = true;
    host.setAttribute('expanded', '');
    panel.inert = false;
    handle.setAttribute('aria-expanded', 'true');
    const top = Math.max(0, Math.min(topPosition, window.innerHeight - panel.offsetHeight - 8));
    host.style.setProperty('top', top + 'px', 'important');
  }

  function collapse() {
    if (!panelVisible || !created || dragging) return;
    clearCollapseTimer();
    collapsed = true;
    pointerInside = false;
    host.removeAttribute('expanded');
    panel.inert = true;
    handle.setAttribute('aria-expanded', 'false');
    // A collapsed panel always returns to the right edge; keep only its vertical coordinate.
    host.style.setProperty('left', 'auto', 'important');
    host.style.setProperty('right', '0px', 'important');
    host.style.setProperty('top', `${Math.max(0, Math.min(window.innerHeight - 74, topPosition))}px`, 'important');
  }

  function scheduleCollapse() {
    clearCollapseTimer();
    if (collapsed || dragging || !panelVisible) return;
    collapseTimer = setTimeout(() => {
      collapseTimer = null;
      const actuallyHovered = Boolean(panel?.matches(':hover') || handle?.matches(':hover'));
      if (panel.querySelector(':focus-visible') ||
          (CSS.supports('selector(:open)') && languageSelect.matches(':open'))) return;
      if (!pointerInside && !actuallyHovered && !dragging) collapse();
      else if (actuallyHovered) pointerInside = true;
    }, 300);
  }

  function onPanelEnter() {
    if (!panelVisible || collapsed) return;
    pointerInside = true;
    clearCollapseTimer();
  }

  function onPanelLeave() {
    pointerInside = false;
    scheduleCollapse();
  }

  function onHandleEnter() {
    if (!panelVisible) return;
    if (collapsed) expand();
    else {
      pointerInside = true;
      clearCollapseTimer();
    }
  }

  function onHandleLeave() {
    if (collapsed || !panelVisible) return;
    pointerInside = false;
    scheduleCollapse();
  }

  function onDragStart(event) {
    if (event.button !== 0 || event.target.closest?.('button')) return;
    if (collapsed || !panelVisible) return;
    dragging = true;
    dragPointerId = event.pointerId;
    clearCollapseTimer();
    pointerInside = true;
    dragStartX = event.clientX;
    dragStartY = event.clientY;
    const rect = host.getBoundingClientRect();
    dragStartLeft = rect.left;
    dragStartTop = rect.top;
    try { header.setPointerCapture(event.pointerId); } catch { /* pointer capture may fail during navigation */ }
    event.preventDefault();
  }

  function onDragMove(event) {
    if (!dragging || event.pointerId !== dragPointerId) return;
    const dx = event.clientX - dragStartX;
    const dy = event.clientY - dragStartY;
    const rect = panel.getBoundingClientRect();
    const width = rect.width || 300;
    const height = rect.height || 420;
    const left = Math.max(0, Math.min(window.innerWidth - width, dragStartLeft + dx));
    const top = Math.max(0, Math.min(window.innerHeight - Math.min(height, window.innerHeight), dragStartTop + dy));
    host.style.setProperty('left', `${left}px`, 'important');
    host.style.setProperty('right', 'auto', 'important');
    host.style.setProperty('top', `${top}px`, 'important');
    topPosition = top;
  }

  function onDragEnd(event) {
    if (!dragging) return;
    if (event?.pointerId != null && dragPointerId != null && event.pointerId !== dragPointerId) return;
    dragging = false;
    dragPointerId = null;
    const rect = panel.getBoundingClientRect();
    const x = event?.clientX ?? -1;
    const y = event?.clientY ?? -1;
    pointerInside = x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
    if (!pointerInside) scheduleCollapse();
  }

  function onQuickOpacityDragStart(event) {
    if (event.button !== 0) return;
    if (event.target.closest?.('button')) return;
    if (!globalSettings.quickOpacityOpen) return;
  
    quickOpacityDragging = true;
    quickOpacityPointerId = event.pointerId;
    quickOpacityDragMoved = false;
  
    quickOpacityDragStartX = event.clientX;
    quickOpacityDragStartY = event.clientY;
  
    const rect = quickOpacityWindow.getBoundingClientRect();
  
    quickOpacityDragStartLeft = rect.left;
    quickOpacityDragStartTop = rect.top;
  
    try {
      quickOpacityWindow.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture may fail during page teardown.
    }
  
    event.preventDefault();
  }
  
  function onQuickOpacityDragMove(event) {
    if (!quickOpacityDragging) return;
    if (event.pointerId !== quickOpacityPointerId) return;
  
    const dx = event.clientX - quickOpacityDragStartX;
    const dy = event.clientY - quickOpacityDragStartY;
  
    if (Math.abs(dx) + Math.abs(dy) > 2) {
      quickOpacityDragMoved = true;
    }
  
    const position = clampQuickOpacityPosition(
      quickOpacityDragStartLeft + dx,
      quickOpacityDragStartTop + dy
    );
  
    quickOpacityWindow.style.left = `${position.x}px`;
    quickOpacityWindow.style.top = `${position.y}px`;
  }
  
  function onQuickOpacityDragEnd(event) {
    if (!quickOpacityDragging) return;
  
    if (
      event?.pointerId != null &&
      quickOpacityPointerId != null &&
      event.pointerId !== quickOpacityPointerId
    ) {
      return;
    }
  
    quickOpacityDragging = false;
    quickOpacityPointerId = null;
  
    if (!quickOpacityDragMoved) return;
  
    const rect = quickOpacityWindow.getBoundingClientRect();
  
    const position = clampQuickOpacityPosition(
      rect.left,
      rect.top
    );
  
    persistGlobalPatch({
      quickOpacityPosition: position
    });
  }
  
  function onQuickOpacityResize() {
    if (!quickOpacityWindow) return;
    if (!globalSettings.quickOpacityOpen) return;
    if (quickOpacityDragging) return;
  
    const current = getQuickOpacityPosition();
  
    const bounded = clampQuickOpacityPosition(
      current.x,
      current.y
    );
  
    quickOpacityWindow.style.left = `${bounded.x}px`;
    quickOpacityWindow.style.top = `${bounded.y}px`;
  
    if (
      globalSettings.quickOpacityPosition?.x !== bounded.x ||
      globalSettings.quickOpacityPosition?.y !== bounded.y
    ) {
      persistGlobalPatch({
        quickOpacityPosition: bounded
      });
    }
  }

  function show() {
    if (!created) create();
    panelVisible = true;
    host.style.setProperty('display', 'block', 'important');
    collapse();
  }

  function hide() {
    clearCollapseTimer();
    panelVisible = false;
    pointerInside = false;
    host.style.setProperty('display', 'none', 'important');
  }

  function toggleVisibility() {
    if (!panelVisible) show();
    else hide();
  }

  function create() {
    if (created && host?.isConnected) return;
    created = true;
    host = document.createElement('div');
    host.id = 'idm-panel-host';
    for (const [property, value] of Object.entries({
      all: 'initial', position: 'fixed', top: '90px', right: '0px', left: 'auto',
      width: 'min(300px, 100vw)', height: '0px', 'z-index': '2147483647', 'pointer-events': 'none',
      display: 'block', visibility: 'hidden', opacity: String(globalSettings.panelOpacity / 100)
    })) host.style.setProperty(property, value, 'important');
    shadow = host.attachShadow({ mode: 'closed' });

    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = chrome.runtime.getURL('content/panel.css');
    const revealHostAfterStylesheet = () => {
      if (host?.isConnected) host.style.setProperty('visibility', 'visible', 'important');
    };
    stylesheet.addEventListener('load', revealHostAfterStylesheet, { once: true });
    stylesheet.addEventListener('error', revealHostAfterStylesheet, { once: true });
    shadow.appendChild(stylesheet);

    panel = createElement('section', 'idm-panel light');
    panel.setAttribute('role', 'complementary');
    panel.setAttribute('aria-label', IDM.I18n.t('title'));

    header = createElement('div', 'idm-header');
    const title = createElement('h2', 'idm-title', IDM.I18n.t('title'));
    const identity = createElement('div', 'idm-identity');
    identity.append(title, createElement('div', 'idm-site', location.hostname));
    const headerActions = createElement('div', 'idm-header-actions');
    quickOpacityToggleButton = createElement(
      'button',
      'idm-icon-button idm-quick-opacity-toggle',
      '◐'
    );
    
    quickOpacityToggleButton.type = 'button';
    quickOpacityToggleButton.title = IDM.I18n.t('quickOpacity');
    
    quickOpacityToggleButton.setAttribute(
      'aria-label',
      IDM.I18n.t('quickOpacity')
    );
    
    quickOpacityToggleButton.addEventListener('click', () => {
      setQuickOpacityOpen(!globalSettings.quickOpacityOpen);
    });	
	
    collapseButton = createElement('button', 'idm-icon-button', '›');
    collapseButton.type = 'button';
    collapseButton.title = IDM.I18n.t('collapse');
    collapseButton.setAttribute('aria-label', IDM.I18n.t('collapse'));
    collapseButton.addEventListener('click', collapse);
	headerActions.append(
	  quickOpacityToggleButton,
	  collapseButton
	);
    header.append(createElement('span', 'idm-mark'), identity, headerActions);

    const controls = createElement('div', 'idm-controls');
    const hideControl = createSwitch(IDM.I18n.t('hideImages'), 'idm-hide-images');
    hideCheckbox = hideControl.input;
	const opacityControl = createRange(
	  IDM.I18n.t('imageOpacity'),
	  'idm-image-opacity',
	  0,
	  100,
	  10,
	  siteSettings.imageOpacity,
	  '%',
	  {
		format: (sliderValue) =>
			`${IDM.ImageEngine.getOpacityPercent(sliderValue)}%`
	  }
	);
    opacityRange = opacityControl;
    const blurControl = createRange(IDM.I18n.t('imageBlur'), 'idm-image-blur', 0, 100, 10, siteSettings.imageBlur, '%', {
      fromStored: (px) => Math.round((px / 20) * 100),
      toStored: (percent) => Math.round((percent / 100) * 20),
      format: (percent) => `${percent}%`
    });
    blurRange = blurControl;
    const scaleControl = createRange(IDM.I18n.t('imageScale'), 'idm-image-scale', 10, 200, 1, siteSettings.imageScale, '%', { wheelStep: 10 });
    scaleRange = scaleControl;

    resetButton = createElement('button', 'idm-button idm-reset', IDM.I18n.t('resetDefault'));
    resetButton.type = 'button';
    resetButton.addEventListener('click', () => callbacks.onReset?.());

    const grayscaleControl = createSwitch(IDM.I18n.t('grayscale'), 'idm-grayscale');
    grayscaleCheckbox = grayscaleControl.input;

    themeButton = createElement('button', 'idm-button idm-theme-button');
    themeButton.type = 'button';
    themeButton.addEventListener('click', () => {
      callbacks.onGlobalPatch?.({ theme: globalSettings.theme === 'light' ? 'dark' : 'light' });
    });

    const panelOpacityControl = createRange(IDM.I18n.t('panelOpacity'), 'idm-panel-opacity', 20, 100, 1, globalSettings.panelOpacity, '%', { wheelStep: 4 });
    panelOpacityRange = panelOpacityControl;

    const languageRow = createElement('div', 'idm-toggle-row');
    const languageLabel = createElement('label', 'idm-label');
    languageLabel.htmlFor = 'idm-language';
    languageSelect = createElement('select', 'idm-language');
    languageSelect.id = languageLabel.htmlFor;
    languageSelect.add(new Option('', 'auto'));
    for (const { code, name } of IDM.I18n.languages) {
      languageSelect.add(new Option(name, code));
    }
    languageSelect.addEventListener('change', () => callbacks.onGlobalPatch?.({ language: languageSelect.value }));
    languageSelect.addEventListener('change', scheduleCollapse);
    languageRow.append(languageLabel, languageSelect);

    disableButton = createElement('button', 'idm-button danger', IDM.I18n.t('disableSite'));
    disableButton.type = 'button';
    disableButton.addEventListener('click', () => callbacks.onDisableSite?.());

    controls.append(
      hideControl.row,
      opacityControl.block,
      blurControl.block,
      scaleControl.block,
      resetButton,
      createElement('div', 'idm-separator'),
      grayscaleControl.row,
      panelOpacityControl.block,
      languageRow,
      themeButton,
      disableButton
    );

    panel.append(header, controls);
    handle = createElement('button', 'idm-handle', '');
    handle.type = 'button';
    handle.title = IDM.I18n.t('title');
    handle.setAttribute('aria-label', IDM.I18n.t('title'));
    handle.addEventListener('pointerenter', onHandleEnter);
    handle.addEventListener('pointerleave', onHandleLeave);
    handle.addEventListener('click', (event) => {
      expand();
      if (!event.detail) quickOpacityToggleButton.focus();
    });
    panel.addEventListener('focusout', scheduleCollapse);
    panel.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        collapse();
        handle.focus();
      }
    });

    panel.addEventListener('pointerenter', onPanelEnter);
    panel.addEventListener('pointerleave', onPanelLeave);
    header.addEventListener('pointerdown', onDragStart);
    header.addEventListener('pointermove', onDragMove);
    header.addEventListener('pointerup', onDragEnd);
    header.addEventListener('pointercancel', onDragEnd);
    header.addEventListener('lostpointercapture', onDragEnd);
    window.addEventListener('blur', onDragEnd, true);
	
	quickOpacityWindow = createElement(
	'div',
	'idm-quick-opacity'
	);
	
	quickOpacityWindow.setAttribute('role', 'group');
	quickOpacityWindow.setAttribute(
	'aria-label',
	IDM.I18n.t('quickOpacity')
	);
	
	// 右上角 X
	const quickOpacityCloseButton = createElement(
	'button',
	'idm-quick-opacity-close',
	'×'
	);
	
	quickOpacityCloseButton.type = 'button';
	quickOpacityCloseButton.title = IDM.I18n.t('quickOpacityClose');
	
	quickOpacityCloseButton.setAttribute(
	'aria-label',
	IDM.I18n.t('quickOpacityClose')
	);
	
	quickOpacityCloseButton.addEventListener('click', () => {
	setQuickOpacityOpen(false);
	});
	
	// 兩個主要按鈕
	const quickOpacityButtons = createElement(
	'div',
	'idm-quick-opacity-buttons'
	);
	
	// Lower opacity.
	const quickOpacityMinusButton = createElement(
	'button',
	'idm-quick-opacity-step',
	'−'
	);
	
	quickOpacityMinusButton.type = 'button';
	quickOpacityMinusButton.title = IDM.I18n.t('decreaseImageOpacity');
	
	quickOpacityMinusButton.setAttribute(
	'aria-label',
	IDM.I18n.t('decreaseImageOpacity')
	);
	
	quickOpacityMinusButton.addEventListener('click', () => {
	changeGlobalOpacityByStep(-1);
	});
	
	// Raise opacity.
	const quickOpacityPlusButton = createElement(
	'button',
	'idm-quick-opacity-step',
	'+'
	);
	
	quickOpacityPlusButton.type = 'button';
	quickOpacityPlusButton.title = IDM.I18n.t('increaseImageOpacity');
	
	quickOpacityPlusButton.setAttribute(
	'aria-label',
	IDM.I18n.t('increaseImageOpacity')
	);
	
	quickOpacityPlusButton.addEventListener('click', () => {
	changeGlobalOpacityByStep(1);
	});
	
    quickValue = createElement('output', 'idm-quick-value');
    quickOpacityButtons.append(quickOpacityMinusButton, quickValue, quickOpacityPlusButton);
	
	quickOpacityWindow.append(
	quickOpacityCloseButton,
	quickOpacityButtons
	);
	
	// 拖曳事件
	quickOpacityWindow.addEventListener(
	'pointerdown',
	onQuickOpacityDragStart
	);
	
	quickOpacityWindow.addEventListener(
	'pointermove',
	onQuickOpacityDragMove
	);
	
	quickOpacityWindow.addEventListener(
	'pointerup',
	onQuickOpacityDragEnd
	);
	
	quickOpacityWindow.addEventListener(
	'pointercancel',
	onQuickOpacityDragEnd
	);
	
	quickOpacityWindow.addEventListener(
	'lostpointercapture',
	onQuickOpacityDragEnd
	);
	
	window.addEventListener(
	'blur',
	onQuickOpacityDragEnd,
	true
	);
	
	window.addEventListener(
	'resize',
	onQuickOpacityResize,
	{ passive: true }
	);

    hideCheckbox.addEventListener('change', () => callbacks.onSitePatch?.({ hideImages: hideCheckbox.checked }));
    opacityRange.input.addEventListener('input', () => {
      setRangeValue(opacityRange, Number(opacityRange.input.value));
      callbacks.onSitePatch?.({ imageOpacity: Number(opacityRange.input.value) });
    });
    blurRange.input.addEventListener('input', () => {
      callbacks.onSitePatch?.({ imageBlur: blurRange.toStored(Number(blurRange.input.value)) });
    });
    scaleRange.input.addEventListener('input', () => {
      setRangeValue(scaleRange, Number(scaleRange.input.value));
      callbacks.onSitePatch?.({ imageScale: Number(scaleRange.input.value) });
    });
    grayscaleCheckbox.addEventListener('change', () => callbacks.onSitePatch?.({ grayscale: grayscaleCheckbox.checked }));
    panelOpacityRange.input.addEventListener('input', () => {
      setRangeValue(panelOpacityRange, Number(panelOpacityRange.input.value));
      callbacks.onGlobalPatch?.({ panelOpacity: Number(panelOpacityRange.input.value) });
    });

    shadow.append(handle, panel, quickOpacityWindow);
    document.documentElement.appendChild(host);
    updateControls();
    show();
  }

  function initialize(site, global, handlers = {}) {
    siteSettings = IDM.Settings.validateSite(site);
    globalSettings = IDM.Settings.validateGlobal(global);
    callbacks = handlers;
    create();
    updateControls();
    show();
  }

  function updateSettings(site, global) {
    if (site) siteSettings = IDM.Settings.validateSite(site);
    if (global) globalSettings = IDM.Settings.validateGlobal(global);
    updateControls();
  }

  function destroy() {
    clearCollapseTimer();
    window.removeEventListener('blur', onDragEnd, true);
	window.removeEventListener(
	  'blur',
	  onQuickOpacityDragEnd,
	  true
	);

	window.removeEventListener(
	  'resize',
	  onQuickOpacityResize
	);

	quickOpacityDragging = false;
	quickOpacityPointerId = null;
    host?.remove();
    host = null;
    shadow = null;
    panel = null;
    handle = null;
    header = null;
    // 清除透明度快捷的 DOM 參照
    quickOpacityToggleButton = null;
    quickOpacityWindow = null;
    quickValue = null;
    languageSelect = null;
    created = false;
    panelVisible = false;
    collapsed = true;
    pointerInside = false;
    dragging = false;
  }

  IDM.Panel = {
    initialize,
    updateSettings,
    show,
    hide,
    toggleVisibility,
    collapse,
    destroy,
    isVisible: () => panelVisible,
    isCollapsed: () => collapsed
  };
})();
