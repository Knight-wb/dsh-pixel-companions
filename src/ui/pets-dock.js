/**
 * Compact standalone right-edge toggle dock for DSH Pixel Companions (Alt+Shift+C).
 * Anchors cleanly inside DSH's top-right header utility slot (`conversation.session.header.utilities`,
 * dynamically ordered alongside other plugins) with a smart header-aligned fallback on blank views.
 */
export const PETS_DOCK_STYLE_ID = 'dsh-pixel-companions-dock-style';
const OPEN_KEY = 'dsh-pixel-companions:dock-open:v1';
const TOGGLE_POS_KEY = 'dsh-pixel-companions:toggle-pos:v1';
const HEADER_SLOT_SELECTOR = '[data-dsh-pets-header-slot="true"]';
const HEADER_ITEM_ID = 'dsh-pixel-companions';

const DOCK_CSS = `
.dsh-pets-dock-toggle,
.dsh-pets-header-slot-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 28px;
  padding: 0 9px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: #CBD5E1;
  font: 550 12px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  cursor: pointer;
  white-space: nowrap;
  flex: none;
  -webkit-app-region: no-drag;
  transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease, opacity 160ms ease;
}
.dsh-pets-dock-toggle:hover,
.dsh-pets-header-slot-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(148, 163, 184, 0.24);
  color: #F8FAFC;
}
.dsh-pets-dock-toggle[data-open="true"],
.dsh-pets-header-slot-btn[data-open="true"] {
  background: rgba(77, 107, 254, 0.20);
  border-color: rgba(77, 107, 254, 0.56);
  color: #F8FAFC;
}
.dsh-pets-dock-toggle[data-dark="false"],
.dsh-pets-header-slot-btn[data-dark="false"] {
  color: #334155;
}
.dsh-pets-dock-toggle[data-dark="false"]:hover,
.dsh-pets-header-slot-btn[data-dark="false"]:hover {
  background: rgba(15, 23, 42, 0.06);
  border-color: rgba(15, 23, 42, 0.12);
  color: #0F172A;
}
.dsh-pets-dock-toggle {
  position: fixed;
  right: 20px;
  bottom: 24px;
  z-index: 40;
  height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.24);
  background: rgba(18, 21, 29, 0.84);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(16px) saturate(1.3);
  -webkit-backdrop-filter: blur(16px) saturate(1.3);
  cursor: grab;
  user-select: none;
  touch-action: none;
}
.dsh-pets-dock-toggle[data-dragging="true"] {
  cursor: grabbing;
  transition: none;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.44), 0 0 14px rgba(77, 107, 254, 0.34);
}
.dsh-pets-dock-toggle[data-dark="false"] {
  border-color: rgba(15, 23, 42, 0.14);
  background: rgba(250, 252, 255, 0.88);
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.92);
}
.dsh-pets-dock {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 45;
  width: min(372px, 90vw);
  min-width: 300px;
  display: flex;
  flex-direction: column;
  background: rgba(18, 21, 29, 0.88);
  color: #E8ECF4;
  border-left: 1px solid rgba(148, 163, 184, 0.18);
  box-shadow: -20px 0 52px rgba(0, 0, 0, 0.36);
  backdrop-filter: blur(24px) saturate(1.3);
  -webkit-backdrop-filter: blur(24px) saturate(1.3);
  transform: translateX(0);
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
  overflow: hidden;
}
.dsh-pets-dock::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1.5px;
  pointer-events: none;
  background: linear-gradient(90deg, transparent 0%, #38BDF8 40%, #818CF8 72%, transparent 100%);
  opacity: 0.72;
}
.dsh-pets-dock[data-dark="false"] {
  background: rgba(250, 252, 255, 0.90);
  color: #0F172A;
  border-left: 1px solid rgba(15, 23, 42, 0.10);
  box-shadow: -16px 0 42px rgba(15, 23, 42, 0.12);
}
.dsh-pets-dock[data-open="false"] {
  transform: translateX(calc(100% + 12px));
  pointer-events: none;
}
.dsh-pets-dock-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 15px 12px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.16);
  font: 600 13px/1.2 -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  flex-shrink: 0;
}
.dsh-pets-dock-close {
  appearance: none;
  border: 1px solid transparent;
  background: rgba(148, 163, 184, 0.10);
  color: inherit;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
}
.dsh-pets-dock-close:hover {
  background: rgba(148, 163, 184, 0.22);
}
.dsh-pets-dock-body {
  flex: 1 1 auto;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 14px;
  scrollbar-width: thin;
  scrollbar-color: rgba(148, 163, 184, 0.25) transparent;
}
.dsh-pets-dock-foot {
  padding: 9px 14px 10px;
  border-top: 1px solid rgba(148, 163, 184, 0.16);
  font: 500 11px/1.2 -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  opacity: 0.72;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  white-space: nowrap;
  flex-shrink: 0;
}
`;

function isRectVisible(el) {
  if (!el || typeof el.getBoundingClientRect !== 'function') return null;
  try {
    const r = el.getBoundingClientRect();
    if (!r || !Number.isFinite(r.width) || !Number.isFinite(r.height)) return null;
    return r.width > 0 && r.height > 0 ? r : null;
  } catch {
    return null;
  }
}

export function mountPetsDock({ doc, win, configStore, mountSettings, onOpenChange }) {
  if (!doc || !win || typeof doc.createElement !== 'function') {
    return { dispose() {}, setOpen() {}, isOpen: () => false, reposition() {} };
  }
  let disposed = false;
  let layoutRaf = 0;
  let open = false;
  try {
    open = win.localStorage?.getItem?.(OPEN_KEY) === '1';
  } catch {
    open = false;
  }

  const styleEl = doc.createElement('style');
  styleEl.id = PETS_DOCK_STYLE_ID;
  styleEl.textContent = DOCK_CSS;
  (doc.head || doc.documentElement)?.appendChild?.(styleEl);

  const toggle = doc.createElement('button');
  toggle.type = 'button';
  toggle.className = 'dsh-pets-dock-toggle';
  toggle.setAttribute('data-dsh-pets-dock-toggle', 'true');
  toggle.setAttribute('data-dsh-header-toolbar-item', HEADER_ITEM_ID);
  toggle.textContent = '🐳 桌宠';
  toggle.title = '像素桌宠 (Alt+Shift+C)';

  const dock = doc.createElement('div');
  dock.className = 'dsh-pets-dock';
  dock.setAttribute('data-dsh-pets-dock', 'true');
  dock.setAttribute('data-open', String(open));

  const head = doc.createElement('header');
  head.className = 'dsh-pets-dock-head';
  const title = doc.createElement('span');
  title.textContent = '🐳 像素桌宠';
  const close = doc.createElement('button');
  close.type = 'button';
  close.className = 'dsh-pets-dock-close';
  close.textContent = '×';
  head.appendChild(title);
  head.appendChild(close);

  const body = doc.createElement('div');
  body.className = 'dsh-pets-dock-body';
  const settings = mountSettings?.(body);

  const foot = doc.createElement('footer');
  foot.className = 'dsh-pets-dock-foot';
  const fL = doc.createElement('span');
  fL.textContent = 'Alt+Shift+C';
  foot.appendChild(fL);

  dock.appendChild(head);
  dock.appendChild(body);
  dock.appendChild(foot);
  (doc.body || doc.documentElement)?.appendChild?.(toggle);
  (doc.body || doc.documentElement)?.appendChild?.(dock);

  function syncTheme() {
    const dark = configStore?.resolveDark?.() ?? true;
    toggle.setAttribute('data-dark', String(dark));
    dock.setAttribute('data-dark', String(dark));
  }

  function readTogglePos() {
    try {
      const raw = win.localStorage?.getItem?.(TOGGLE_POS_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && Number.isFinite(parsed.x) && Number.isFinite(parsed.y)) {
        return { x: parsed.x, y: parsed.y };
      }
    } catch {
      // ignore
    }
    return null;
  }

  let savedTogglePos = readTogglePos();

  function clampTogglePos(pos) {
    const vw = Math.max(200, win.innerWidth || 1280);
    const vh = Math.max(200, win.innerHeight || 800);
    const rect = isRectVisible(toggle);
    const w = rect ? rect.width : 76;
    const h = rect ? rect.height : 32;
    return {
      x: Math.round(Math.max(8, Math.min(vw - w - 8, pos.x))),
      y: Math.round(Math.max(8, Math.min(vh - h - 8, pos.y))),
    };
  }

  function applyTogglePos() {
    if (!savedTogglePos) {
      toggle.style.left = '';
      toggle.style.top = '';
      toggle.style.right = '20px';
      toggle.style.bottom = '24px';
      return;
    }
    const clamped = clampTogglePos(savedTogglePos);
    toggle.style.right = 'auto';
    toggle.style.bottom = 'auto';
    toggle.style.left = `${clamped.x}px`;
    toggle.style.top = `${clamped.y}px`;
  }

  function positionToggle() {
    if (disposed || typeof doc.querySelectorAll !== 'function') return;
    const floatingEnabled = configStore?.get?.()?.floatingToggle !== false;
    if (!floatingEnabled) {
      toggle.style.display = 'none';
      toggle.setAttribute('data-floating-enabled', 'false');
      return;
    }
    toggle.setAttribute('data-floating-enabled', 'true');

    const slotBtns = doc.querySelectorAll(HEADER_SLOT_SELECTOR);
    for (const btn of slotBtns) {
      if (isRectVisible(btn)) {
        toggle.style.display = 'none';
        return;
      }
    }
    toggle.style.display = '';
    applyTogglePos();
  }

  function schedulePosition() {
    if (disposed || layoutRaf) return;
    if (typeof win.requestAnimationFrame === 'function') {
      layoutRaf = win.requestAnimationFrame(() => {
        layoutRaf = 0;
        positionToggle();
      });
    } else {
      positionToggle();
    }
  }

  function applyOpen(next) {
    open = Boolean(next);
    dock.setAttribute('data-open', String(open));
    toggle.setAttribute('data-open', String(open));
    toggle.setAttribute('aria-expanded', String(open));
    toggle.style.opacity = open ? '0' : '1';
    toggle.style.pointerEvents = open ? 'none' : '';
    try {
      win.localStorage?.setItem?.(OPEN_KEY, open ? '1' : '0');
    } catch {
      // ignore
    }
    if (typeof onOpenChange === 'function') {
      try {
        onOpenChange(open);
      } catch {
        // ignore
      }
    }
  }

  syncTheme();
  applyOpen(open);
  positionToggle();

  let toggleDrag = null;
  let suppressToggleClick = false;
  const onTogglePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    const rect = toggle.getBoundingClientRect?.() ?? { left: (win.innerWidth || 1280) - 96, top: (win.innerHeight || 800) - 56 };
    toggleDrag = {
      startX: e.clientX ?? 0,
      startY: e.clientY ?? 0,
      origX: rect.left,
      origY: rect.top,
      moved: false,
    };
    try {
      toggle.setPointerCapture?.(e.pointerId);
    } catch {
      // ignore
    }
  };
  const onTogglePointerMove = (e) => {
    if (!toggleDrag) return;
    const dx = (e.clientX ?? 0) - toggleDrag.startX;
    const dy = (e.clientY ?? 0) - toggleDrag.startY;
    if (!toggleDrag.moved && Math.hypot(dx, dy) < 4) return;
    toggleDrag.moved = true;
    toggle.setAttribute('data-dragging', 'true');
    savedTogglePos = clampTogglePos({ x: toggleDrag.origX + dx, y: toggleDrag.origY + dy });
    applyTogglePos();
  };
  const onTogglePointerUp = () => {
    if (!toggleDrag) return;
    const wasMoved = toggleDrag.moved;
    toggleDrag = null;
    toggle.setAttribute('data-dragging', 'false');
    if (wasMoved && savedTogglePos) {
      suppressToggleClick = true;
      try {
        win.localStorage?.setItem?.(TOGGLE_POS_KEY, JSON.stringify(savedTogglePos));
      } catch {
        // ignore
      }
    }
  };

  const onToggle = () => {
    if (suppressToggleClick) {
      suppressToggleClick = false;
      return;
    }
    applyOpen(!open);
  };
  const onClose = () => applyOpen(false);
  const onKey = (e) => {
    if (e?.altKey && e?.shiftKey && String(e.key || '').toLowerCase() === 'c') {
      e.preventDefault?.();
      applyOpen(!open);
    }
  };
  toggle.addEventListener('pointerdown', onTogglePointerDown);
  win.addEventListener('pointermove', onTogglePointerMove);
  win.addEventListener('pointerup', onTogglePointerUp);
  toggle.addEventListener('click', onToggle);
  close.addEventListener('click', onClose);
  win.addEventListener('keydown', onKey);
  win.addEventListener('resize', schedulePosition, { passive: true });

  let mo = null;
  if (typeof win.MutationObserver === 'function' && doc.body) {
    try {
      mo = new win.MutationObserver((records) => {
        if (disposed) return;
        for (const rec of records) {
          if (rec?.target === toggle || dock.contains?.(rec?.target)) continue;
          schedulePosition();
          return;
        }
      });
      mo.observe(doc.body, { childList: true, subtree: true });
    } catch {
      mo = null;
    }
  }

  return {
    setOpen: applyOpen,
    isOpen: () => open,
    syncTheme,
    reposition: positionToggle,
    dispose() {
      disposed = true;
      if (layoutRaf && typeof win.cancelAnimationFrame === 'function') {
        win.cancelAnimationFrame(layoutRaf);
        layoutRaf = 0;
      }
      mo?.disconnect?.();
      mo = null;
      toggle.removeEventListener('pointerdown', onTogglePointerDown);
      win.removeEventListener('pointermove', onTogglePointerMove);
      win.removeEventListener('pointerup', onTogglePointerUp);
      toggle.removeEventListener('click', onToggle);
      close.removeEventListener('click', onClose);
      win.removeEventListener('keydown', onKey);
      win.removeEventListener('resize', schedulePosition);
      settings?.dispose?.();
      dock.remove?.();
      toggle.remove?.();
      styleEl.remove?.();
    },
  };
}
