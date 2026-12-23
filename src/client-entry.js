/**
 * Standalone pure-MIT entry for DSH Pixel Companions.
 * Mounts ONLY the 4-pet companions stage (+ seasonal decor + props) and a
 * compact right-edge control dock. ZERO host theme, palette, wallpaper,
 * aurora, ripple, prism-rim, vial, or slider overrides.
 */
import { createPetsConfigStore } from './core/config.js';
import { clearNonChatViewAttribute } from './core/view-guard.js';
import { mountWhaleCompanions } from './engines/whale-companions.js';
import {
  mountPetsSettingsPanel,
  createReactPetsSettingsSection,
  PETS_SETTINGS_STYLE_ID,
} from './ui/pets-settings-panel.js';
import { mountPetsDock } from './ui/pets-dock.js';

const PLUGIN_ID = 'dsh-pixel-companions';

const registeredLoaders = new WeakSet();

export function createStandalonePetsRuntime(opts = {}) {
  const doc = 'doc' in opts ? opts.doc : typeof document !== 'undefined' ? document : null;
  const win = 'win' in opts ? opts.win : typeof window !== 'undefined' ? window : null;
  const configStore = opts.configStore ?? createPetsConfigStore({ ...opts, doc, win });
  const isDshHost = Boolean(win?.__ModuleLoader__);
  const allowSimulation =
    typeof opts.allowSimulation === 'boolean' ? opts.allowSimulation : !isDshHost;

  const companions = mountWhaleCompanions(configStore, {
    ...opts,
    doc,
    win,
    allowSimulation,
  });

  let disposed = false;

  function handleAction(action) {
    if (disposed) return;
    if (action === 'poke') companions.poke?.('whale-chan');
    else if (action === 'flight') companions.triggerFlight?.();
    else if (action === 'rainbow') companions.triggerRainbow?.();
    else if (action === 'stack') companions.triggerStackTower?.();
    else if (action === 'unstack') companions.triggerUnstack?.();
    else if (action === 'sleep') companions.triggerSleepToggle?.();
    else if (action === 'carnival') companions.triggerCarnival?.();
    else if (action === 'conga') companions.triggerConga?.();
    else if (action === 'highFive') companions.triggerHighFive?.();
    else if (action === 'bubbleRing') companions.triggerBubbleRing?.();
    else if (action === 'somersault') companions.triggerSomersault?.();
    else if (action === 'parachute') companions.triggerParachute?.();
    else if (typeof action === 'string' && action.startsWith('prop:')) {
      companions.setDemoProp?.(action.slice(5));
    } else if (typeof action === 'string' && action.startsWith('ev:')) {
      companions.notifySessionEvent?.(action.slice(3));
    } else if (typeof action === 'string' && action.startsWith('emo:')) {
      companions.triggerEmotion?.(action.slice(4));
    } else if (typeof action === 'string' && action.startsWith('skit:')) {
      companions.triggerSkit?.(action.slice(5));
    }
  }

  const getStats = () =>
    companions.getStats?.() ?? {
      active: false,
      companionCount: 0,
      maxStackHeight: 0,
    };

  const dock = mountPetsDock({
    doc,
    win,
    configStore,
    onOpenChange: opts.onDockOpenChange,
    mountSettings: (container) =>
      mountPetsSettingsPanel(container, configStore, getStats, handleAction),
  });

  const unsub = configStore.subscribe(() => {
    if (disposed) return;
    companions.refreshTarget?.();
    companions.update?.();
    dock.syncTheme?.();
    dock.reposition?.();
  });

  return {
    configStore,
    companions,
    dock,
    getStats,
    handleAction,
    dispose() {
      if (disposed) return;
      disposed = true;
      unsub();
      companions.dispose?.();
      dock.dispose?.();
      clearNonChatViewAttribute(doc);
      doc?.getElementById?.(PETS_SETTINGS_STYLE_ID)?.remove?.();
    },
  };
}

function registerSlotCompat(ctx, slotName, descriptor, component) {
  if (!ctx?.slots) return;
  const payload = { name: slotName, ...descriptor };
  if (typeof ctx.slots.inject === 'function' && typeof ctx.slots.register === 'function') {
    ctx.slots.inject(slotName, () => ctx.slots.register(payload, component));
  } else if (typeof ctx.slots.register === 'function') {
    ctx.slots.register(payload, component);
  }
}

export function registerDshPlugin(win = typeof window !== 'undefined' ? window : null) {
  if (!win?.__ModuleLoader__ || typeof win.__ModuleLoader__.load !== 'function') return false;
  if (registeredLoaders.has(win.__ModuleLoader__)) return true;
  registeredLoaders.add(win.__ModuleLoader__);

  win.__ModuleLoader__.load({
    id: PLUGIN_ID,
    factory: (require) => {
      const react = typeof require === 'function' ? require('react') : null;
      return {
        name: PLUGIN_ID,
        inject: ['slots'],
        apply(ctx) {
          const doc = win.document ?? (typeof document !== 'undefined' ? document : null);
          const configStore = createPetsConfigStore({ win, doc });
          let activeRuntime = null;
          let dockOpen = false;
          const dockListeners = new Set();
          const notifyDockListeners = (next) => {
            dockOpen = Boolean(next);
            for (const fn of [...dockListeners]) {
              try {
                fn(dockOpen);
              } catch {
                // ignore
              }
            }
          };

          const startRuntime = () => {
            activeRuntime?.dispose?.();
            activeRuntime = createStandalonePetsRuntime({
              configStore,
              win,
              doc,
              allowSimulation: false,
              onDockOpenChange: notifyDockListeners,
            });
            notifyDockListeners(activeRuntime.dock?.isOpen?.() ?? false);
            return () => {
              activeRuntime?.dispose?.();
              activeRuntime = null;
              notifyDockListeners(false);
            };
          };

          if (typeof ctx?.effect === 'function') {
            ctx.effect(startRuntime, `${PLUGIN_ID}: runtime`);
          } else {
            const stop = startRuntime();
            if (typeof ctx?.on === 'function') ctx.on('dispose', stop);
          }

          if (react && ctx?.slots) {
            const Section = createReactPetsSettingsSection(
              react,
              configStore,
              () => activeRuntime?.getStats?.() ?? null,
              (action) => activeRuntime?.handleAction?.(action),
            );
            registerSlotCompat(
              ctx,
              'settings.section',
              { id: 'pixel-companions', order: 42, label: () => '像素桌宠' },
              Section,
            );
            registerSlotCompat(ctx, 'plugins.bundle.config', { key: PLUGIN_ID }, Section);

            const h = react.createElement;
            const PetsHeaderToggle = () => {
              const [openState, setOpenState] = react.useState(() => dockOpen);
              const [dark, setDark] = react.useState(() => configStore.resolveDark());
              react.useEffect(() => {
                const onDock = (next) => setOpenState(Boolean(next));
                dockListeners.add(onDock);
                setOpenState(activeRuntime?.dock?.isOpen?.() ?? dockOpen);
                const unsub = configStore.subscribe(() => setDark(configStore.resolveDark()));
                setDark(configStore.resolveDark());
                activeRuntime?.dock?.reposition?.();
                return () => {
                  dockListeners.delete(onDock);
                  unsub?.();
                  activeRuntime?.dock?.reposition?.();
                };
              }, []);
              return h(
                'button',
                {
                  type: 'button',
                  className: 'dsh-pets-header-slot-btn',
                  'data-dsh-pets-header-slot': 'true',
                  'data-dsh-header-toolbar-item': 'dsh-pixel-companions',
                  'data-dark': String(Boolean(dark)),
                  'data-open': String(Boolean(openState)),
                  'aria-expanded': String(Boolean(openState)),
                  'aria-label': '打开/关闭像素桌宠面板',
                  title: '像素桌宠 (Alt+Shift+C)',
                  onClick: () => {
                    const apiDock = activeRuntime?.dock;
                    if (!apiDock) return;
                    apiDock.setOpen(!apiDock.isOpen());
                  },
                },
                '🐳 桌宠',
              );
            };
            registerSlotCompat(
              ctx,
              'conversation.session.header.utilities',
              { id: 'dsh-pixel-companions-dock-toggle', order: 82, label: () => '桌宠' },
              PetsHeaderToggle,
            );
          }
        },
      };
    },
  });
  return true;
}

const api = {
  createStandalonePetsRuntime,
  registerDshPlugin,
  createPetsConfigStore,
  mountPetsSettingsPanel,
};

if (typeof globalThis !== 'undefined') globalThis.__DSH_PIXEL_COMPANIONS__ = api;
if (typeof window !== 'undefined') {
  window.__DSH_PIXEL_COMPANIONS__ = api;
  registerDshPlugin(window);
}
