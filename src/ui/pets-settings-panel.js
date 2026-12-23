/**
 * Refined standalone pure-MIT settings panel for DSH Pixel Companions.
 * Matches the Obsidian Glass Studio density: capsule switches, optical scale
 * slider, speech bubble toggle (default OFF), seasonal decor, action sub-tabs,
 * and Knight-wb About card — zero host theme overrides.
 */
export const PETS_SETTINGS_STYLE_ID = 'dsh-pixel-companions-settings-style';

const SEASONAL_OPTIONS = Object.freeze([
  { id: 'auto', label: '自动' },
  { id: 'off', label: '关闭' },
  { id: 'christmas', label: '圣诞' },
  { id: 'newyear', label: '元旦' },
  { id: 'spring', label: '春节' },
]);

const DECOR_STYLE_OPTIONS = Object.freeze([
  { id: 'pixel', label: '精绘像素' },
  { id: 'painted', label: '柔光手绘' },
]);

const PLAYGROUND_ACTIONS = Object.freeze([
  { id: 'poke', label: '逗' },
  { id: 'flight', label: '飞' },
  { id: 'rainbow', label: '彩虹' },
  { id: 'stack', label: '叠塔' },
  { id: 'unstack', label: '解散' },
  { id: 'conga', label: '游行' },
  { id: 'highFive', label: '击掌' },
  { id: 'bubbleRing', label: '泡泡圈' },
  { id: 'somersault', label: '空翻' },
  { id: 'sleep', label: '睡/醒' },
  { id: 'carnival', label: '狂欢' },
]);

const PROP_PREVIEW_ACTIONS = Object.freeze([
  { id: 'prop:parachute', label: '降落伞' },
  { id: 'prop:shades', label: '墨镜' },
  { id: 'prop:mug', label: '热饮' },
  { id: 'prop:jetpack', label: '冲刺' },
  { id: 'prop:paperPlane', label: '纸飞机' },
  { id: 'prop:glowstick', label: '荧光棒' },
  { id: 'prop:wand', label: '魔杖' },
  { id: 'prop:none', label: '清空' },
]);

const THEATER_ACTIONS = Object.freeze([
  { id: 'emo:tantrum', label: '气鼓鼓' },
  { id: 'emo:shy', label: '害羞' },
  { id: 'emo:stretch', label: '伸懒腰' },
  { id: 'emo:shock', label: '震惊' },
  { id: 'emo:smug', label: '炫耀' },
  { id: 'skit:tail-pinch', label: '蟹夹鲸尾' },
  { id: 'skit:bump-boop', label: '贴贴撞头' },
  { id: 'skit:mini-chase', label: '偷跑追逐' },
  { id: 'skit:toss-catch', label: '举高高' },
  { id: 'skit:gossip-huddle', label: '吃瓜吐槽' },
]);

const SESSION_EVENT_ACTIONS = Object.freeze([
  { id: 'ev:session-start', label: '开始' },
  { id: 'ev:thinking', label: '思考' },
  { id: 'ev:streaming', label: '输出' },
  { id: 'ev:tool-call', label: '工具' },
  { id: 'ev:composer-send', label: '发送' },
  { id: 'ev:session-end', label: '完成' },
  { id: 'ev:session-abort', label: '中断' },
  { id: 'ev:session-error', label: '报错' },
  { id: 'ev:session-new', label: '新建' },
  { id: 'ev:session-switch', label: '切换' },
  { id: 'ev:long-reply', label: '长文' },
  { id: 'ev:rate-limit', label: '限流' },
]);

const PANEL_CSS = `
.dsh-pets-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
  font: 500 12px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  color: inherit;
}
.dsh-pets-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  background: rgba(148, 163, 184, 0.06);
}
.dsh-pets-list {
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  background: rgba(148, 163, 184, 0.06);
  overflow: hidden;
}
.dsh-pets-toggle-row {
  appearance: none;
  border: 0;
  border-bottom: 1px solid rgba(148, 163, 184, 0.14);
  background: transparent;
  color: inherit;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  text-align: left;
  width: 100%;
  cursor: pointer;
  transition: background-color 140ms ease;
}
.dsh-pets-toggle-row:last-child { border-bottom: 0; }
.dsh-pets-toggle-row:hover { background: rgba(148, 163, 184, 0.10); }
.dsh-pets-toggle-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.dsh-pets-toggle-name { font-size: 12.5px; font-weight: 600; }
.dsh-pets-toggle-desc { font-size: 11px; opacity: 0.68; }
.dsh-pets-sw {
  width: 34px;
  height: 19px;
  border-radius: 999px;
  background: rgba(148, 163, 184, 0.28);
  position: relative;
  flex-shrink: 0;
  transition: background 180ms ease;
}
.dsh-pets-sw[data-checked="true"] {
  background: linear-gradient(135deg, #38BDF8, #818CF8);
  box-shadow: 0 0 10px rgba(56, 189, 248, 0.35);
}
.dsh-pets-sw-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: #FFFFFF;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dsh-pets-sw[data-checked="true"] .dsh-pets-sw-knob {
  transform: translateX(15px);
}
.dsh-pets-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.dsh-pets-title {
  font-size: 12px;
  font-weight: 600;
  opacity: 0.80;
}
.dsh-pets-val {
  font-size: 11.5px;
  font-weight: 650;
  color: #60A5FA;
  font-variant-numeric: tabular-nums;
}
.dsh-pets-seg {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.dsh-pets-subtabs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 3px;
  padding: 2px;
  border-radius: 9px;
  background: rgba(148, 163, 184, 0.10);
  border: 1px solid rgba(148, 163, 184, 0.14);
}
.dsh-pets-subtab {
  appearance: none;
  border: 0;
  background: transparent;
  color: inherit;
  opacity: 0.72;
  font-size: 11px;
  font-weight: 600;
  padding: 5px 4px;
  border-radius: 7px;
  cursor: pointer;
}
.dsh-pets-subtab[data-active="true"] {
  opacity: 1;
  background: rgba(96, 165, 250, 0.22);
}
.dsh-pets-btn {
  appearance: none;
  padding: 5px 10px;
  border-radius: 8px;
  border: 1px solid rgba(148, 163, 184, 0.20);
  background: rgba(148, 163, 184, 0.08);
  color: inherit;
  font: 550 11.5px/1.25 inherit;
  cursor: pointer;
  transition: background-color 140ms ease, border-color 140ms ease;
}
.dsh-pets-btn:hover { background: rgba(96, 165, 250, 0.16); border-color: rgba(96, 165, 250, 0.48); }
.dsh-pets-btn[data-active="true"] {
  background: rgba(96, 165, 250, 0.22);
  border-color: rgba(96, 165, 250, 0.68);
  font-weight: 600;
}
.dsh-pets-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.dsh-pets-range {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 6px;
  border-radius: 999px;
  outline: none;
  cursor: pointer;
  background: linear-gradient(90deg, #38BDF8 0%, #818CF8 var(--pets-pct, 50%), rgba(148, 163, 184, 0.24) var(--pets-pct, 50%), rgba(148, 163, 184, 0.24) 100%);
}
.dsh-pets-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #FFFFFF;
  border: 2px solid #60A5FA;
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.3), 0 0 10px rgba(96, 165, 250, 0.36);
}
.dsh-pets-about {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 11px;
  border-radius: 10px;
  border: 1px solid rgba(148, 163, 184, 0.16);
  background: rgba(148, 163, 184, 0.06);
  font-size: 11px;
  line-height: 1.2;
  opacity: 0.90;
}
.dsh-pets-about-meta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.dsh-pets-about-name {
  font-weight: 600;
}
.dsh-pets-about-ver {
  font-size: 10.5px;
  opacity: 0.68;
  font-variant-numeric: tabular-nums;
}
.dsh-pets-about a {
  color: inherit;
  opacity: 0.72;
  font-weight: 550;
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
  transition: color 140ms ease, opacity 140ms ease;
}
.dsh-pets-about a:hover {
  color: #60A5FA;
  opacity: 1;
}
`;

function ensureStyle(doc) {
  if (!doc || typeof doc.createElement !== 'function') return;
  const existing = doc.getElementById?.(PETS_SETTINGS_STYLE_ID);
  if (existing) {
    existing.textContent = PANEL_CSS;
    return;
  }
  const el = doc.createElement('style');
  el.id = PETS_SETTINGS_STYLE_ID;
  el.textContent = PANEL_CSS;
  (doc.head || doc.documentElement)?.appendChild?.(el);
}

function makeSwitchRow(doc, name, desc, settingAttr, onClick) {
  const btn = doc.createElement('button');
  btn.type = 'button';
  btn.className = 'dsh-pets-toggle-row';
  btn.setAttribute('role', 'switch');
  btn.setAttribute('data-setting', settingAttr);
  const meta = doc.createElement('span');
  meta.className = 'dsh-pets-toggle-meta';
  const n = doc.createElement('span');
  n.className = 'dsh-pets-toggle-name';
  n.textContent = name;
  const d = doc.createElement('span');
  d.className = 'dsh-pets-toggle-desc';
  d.textContent = desc;
  meta.appendChild(n);
  meta.appendChild(d);
  const sw = doc.createElement('span');
  sw.className = 'dsh-pets-sw';
  sw.setAttribute('aria-hidden', 'true');
  const knob = doc.createElement('span');
  knob.className = 'dsh-pets-sw-knob';
  sw.appendChild(knob);
  btn.appendChild(meta);
  btn.appendChild(sw);
  btn.addEventListener('click', onClick);
  return { btn, sw };
}

export function mountPetsSettingsPanel(container, configStore, _getStats, onAction) {
  const doc = container?.ownerDocument ?? (typeof document !== 'undefined' ? document : null);
  if (!container || !doc) return { dispose() {} };
  ensureStyle(doc);

  let activeTab = 'tricks';
  const root = doc.createElement('div');
  root.className = 'dsh-pets-panel';
  root.setAttribute('data-pets-settings', 'true');

  // Grouped switches
  const swList = doc.createElement('div');
  swList.className = 'dsh-pets-list';
  const enableRow = makeSwitchRow(doc, '启用像素桌宠', '保留原生外观，不改动主题配色', 'whaleCompanions', () => {
    const cur = configStore.get().modules.whaleCompanions;
    configStore.setModule('whaleCompanions', !cur);
  });
  const bubbleRow = makeSwitchRow(doc, '宠物对话气泡', '关闭后宠物安静陪伴，不弹出文字气泡', 'petSpeechBubble', () => {
    const cur = Boolean(configStore.get().petSpeechBubble);
    configStore.set({ petSpeechBubble: !cur });
  });
  const floatingRow = makeSwitchRow(doc, '显示悬浮按钮', '可拖动定位；关闭后可用 Alt+Shift+C 或系统设置打开', 'floatingToggle', () => {
    const cur = configStore.get().floatingToggle !== false;
    configStore.set({ floatingToggle: !cur });
  });
  swList.appendChild(enableRow.btn);
  swList.appendChild(bubbleRow.btn);
  swList.appendChild(floatingRow.btn);
  root.appendChild(swList);

  // Size slider card
  const cScale = doc.createElement('div');
  cScale.className = 'dsh-pets-card';
  const rScale = doc.createElement('div');
  rScale.className = 'dsh-pets-row';
  const lScale = doc.createElement('span');
  lScale.className = 'dsh-pets-title';
  lScale.textContent = '宠物大小';
  const vScale = doc.createElement('span');
  vScale.className = 'dsh-pets-val';
  rScale.appendChild(lScale);
  rScale.appendChild(vScale);
  const scaleInput = doc.createElement('input');
  scaleInput.type = 'range';
  scaleInput.min = '60';
  scaleInput.max = '220';
  scaleInput.step = '5';
  scaleInput.className = 'dsh-pets-range';
  const setPct = (pct) => {
    const p = `${Math.min(100, Math.max(0, ((pct - 60) / 160) * 100)).toFixed(1)}%`;
    if (typeof scaleInput.style?.setProperty === 'function') scaleInput.style.setProperty('--pets-pct', p);
    else if (scaleInput.style) scaleInput.style['--pets-pct'] = p;
  };
  scaleInput.addEventListener('input', () => {
    const pct = Number(scaleInput.value) || 140;
    setPct(pct);
    configStore.set({ petScale: pct / 100 });
  });
  cScale.appendChild(rScale);
  cScale.appendChild(scaleInput);
  root.appendChild(cScale);

  // Seasonal Decor & Style
  const cDecor = doc.createElement('div');
  cDecor.className = 'dsh-pets-card';
  const lSeason = doc.createElement('span');
  lSeason.className = 'dsh-pets-title';
  lSeason.textContent = '季节装饰';
  const segSeason = doc.createElement('div');
  segSeason.className = 'dsh-pets-seg';
  const seasonBtns = SEASONAL_OPTIONS.map((opt) => {
    const b = doc.createElement('button');
    b.type = 'button';
    b.className = 'dsh-pets-btn';
    b.textContent = opt.label;
    b.addEventListener('click', () => configStore.set({ seasonalTheme: opt.id }));
    segSeason.appendChild(b);
    return { id: opt.id, el: b };
  });
  const lStyle = doc.createElement('span');
  lStyle.className = 'dsh-pets-title';
  lStyle.textContent = '装饰风格';
  const segStyle = doc.createElement('div');
  segStyle.className = 'dsh-pets-seg';
  const styleBtns = DECOR_STYLE_OPTIONS.map((opt) => {
    const b = doc.createElement('button');
    b.type = 'button';
    b.className = 'dsh-pets-btn';
    b.textContent = opt.label;
    b.addEventListener('click', () => configStore.set({ decorStyle: opt.id }));
    segStyle.appendChild(b);
    return { id: opt.id, el: b };
  });
  cDecor.appendChild(lSeason);
  cDecor.appendChild(segSeason);
  cDecor.appendChild(lStyle);
  cDecor.appendChild(segStyle);
  root.appendChild(cDecor);

  // Action Workshop Tabs
  const cActs = doc.createElement('div');
  cActs.className = 'dsh-pets-card';
  const tabRow = doc.createElement('div');
  tabRow.className = 'dsh-pets-subtabs';
  const grid = doc.createElement('div');
  grid.className = 'dsh-pets-grid';
  const tabs = [
    { id: 'tricks', label: '花样', list: PLAYGROUND_ACTIONS },
    { id: 'theater', label: '剧场', list: THEATER_ACTIONS },
    { id: 'props', label: '道具', list: PROP_PREVIEW_ACTIONS },
    { id: 'events', label: '会话', list: SESSION_EVENT_ACTIONS },
  ];
  const tabBtns = [];
  function renderGrid() {
    while (grid.firstChild) grid.removeChild(grid.firstChild);
    const cur = tabs.find((t) => t.id === activeTab) ?? tabs[0];
    for (const tb of tabBtns) tb.el.setAttribute('data-active', String(tb.id === cur.id));
    for (const item of cur.list) {
      const b = doc.createElement('button');
      b.type = 'button';
      b.className = 'dsh-pets-btn';
      b.textContent = item.label;
      b.addEventListener('click', () => onAction?.(item.id));
      grid.appendChild(b);
    }
  }
  for (const t of tabs) {
    const b = doc.createElement('button');
    b.type = 'button';
    b.className = 'dsh-pets-subtab';
    b.textContent = t.label;
    b.addEventListener('click', () => {
      activeTab = t.id;
      renderGrid();
    });
    tabRow.appendChild(b);
    tabBtns.push({ id: t.id, el: b });
  }
  cActs.appendChild(tabRow);
  cActs.appendChild(grid);
  root.appendChild(cActs);
  renderGrid();

  // Minimal single-line footer
  const about = doc.createElement('div');
  about.className = 'dsh-pets-about';
  about.setAttribute('data-pets-about', 'true');
  const aMeta = doc.createElement('span');
  aMeta.className = 'dsh-pets-about-meta';
  const aTitle = doc.createElement('span');
  aTitle.className = 'dsh-pets-about-name';
  aTitle.textContent = '像素桌宠';
  const aVer = doc.createElement('span');
  aVer.className = 'dsh-pets-about-ver';
  aVer.textContent = '· v1.3.3';
  aMeta.appendChild(aTitle);
  aMeta.appendChild(aVer);
  const aLink = doc.createElement('a');
  aLink.href = 'https://github.com/Knight-wb';
  aLink.target = '_blank';
  aLink.rel = 'noopener noreferrer';
  aLink.textContent = '@Knight-wb';
  about.appendChild(aMeta);
  about.appendChild(aLink);
  root.appendChild(about);

  container.appendChild(root);

  function sync() {
    const cfg = configStore.get();
    const enabled = Boolean(cfg.modules.whaleCompanions);
    enableRow.btn.setAttribute('aria-checked', String(enabled));
    enableRow.sw.setAttribute('data-checked', String(enabled));
    const bubbleOn = Boolean(cfg.petSpeechBubble);
    bubbleRow.btn.setAttribute('aria-checked', String(bubbleOn));
    bubbleRow.sw.setAttribute('data-checked', String(bubbleOn));
    const floatingOn = cfg.floatingToggle !== false;
    floatingRow.btn.setAttribute('aria-checked', String(floatingOn));
    floatingRow.sw.setAttribute('data-checked', String(floatingOn));
    const pct = Math.round(cfg.petScale * 100);
    scaleInput.value = String(pct);
    vScale.textContent = `${pct}%`;
    setPct(pct);
    for (const sb of seasonBtns) sb.el.setAttribute('data-active', String(cfg.seasonalTheme === sb.id));
    for (const tb of styleBtns) tb.el.setAttribute('data-active', String(cfg.decorStyle === tb.id));
  }

  sync();
  const unsub = configStore.subscribe(sync);
  return {
    dispose() {
      unsub();
      root.remove?.();
    },
  };
}

export function createReactPetsSettingsSection(react, configStore, getStats, onAction) {
  const { createElement: h, useEffect, useRef } = react;
  return function PetsSettingsSection() {
    const ref = useRef(null);
    useEffect(() => {
      const node = ref.current;
      if (!node) return undefined;
      const mounted = mountPetsSettingsPanel(node, configStore, getStats, onAction);
      return () => mounted?.dispose?.();
    }, []);
    return h('div', { ref, 'data-pets-settings-host': 'true' });
  };
}
