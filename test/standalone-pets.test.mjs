import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createPetsConfigStore, DEFAULT_CONFIG } from '../src/core/config.js';
import { createStandalonePetsRuntime } from '../src/client-entry.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

test('standalone pets bundle stays pure MIT with zero theme/shader/GPL modules', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert.equal(pkg.name, 'dsh-pixel-companions');
  assert.equal(pkg.license, 'MIT');
  const bundle = fs.readFileSync(path.join(ROOT, 'lib/client.js'), 'utf8');
  assert.ok(bundle.includes("const PLUGIN_ID = 'dsh-pixel-companions';"), 'bundle must register dsh-pixel-companions');
  for (const forbidden of [
    'src/theme/palettes.js',
    'src/engines/ripple-matrix.js',
    'src/engines/horizon-aurora.js',
    'src/engines/prism-rim.js',
    'src/engines/context-vial.js',
    'src/engines/crystal-slider.js',
    'src/engines/home-stage.js',
    'agy-mascot-rig',
    'mountDualMascotStage',
    'ces-energy__sweep',
    'ag-codex-effort-slider-styles',
    'data-gpl-agy-optics',
  ]) {
    assert.ok(!bundle.includes(forbidden), `standalone bundle should not contain: ${forbidden}`);
  }
  assert.ok(bundle.includes('src/engines/whale-companions.js'));
  assert.ok(bundle.includes('src/engines/seasonal-decor.js'));
  assert.ok(bundle.includes('src/engines/companion-props.js'));
  assert.ok(bundle.includes('src/engines/pixel-companions-art.js'));
});

test('standalone config store defaults to 1.4x pixel companions, speech bubble off, and clamps petScale', () => {
  assert.equal(DEFAULT_CONFIG.petScale, 1.4);
  assert.equal(DEFAULT_CONFIG.petSpeechBubble, false);
  assert.equal(DEFAULT_CONFIG.floatingToggle, true);
  assert.equal(DEFAULT_CONFIG.modules.whaleCompanions, true);
  const store = createPetsConfigStore({ storage: null, doc: null, win: null });
  store.set({ petScale: 9, seasonalTheme: 'spring', decorStyle: 'painted' });
  const cfg = store.get();
  assert.equal(cfg.petScale, 2.2);
  assert.equal(cfg.seasonalTheme, 'spring');
  assert.equal(cfg.decorStyle, 'painted');
  store.set({ petScale: 0.1 });
  assert.equal(store.get().petScale, 0.6);
});

test('standalone runtime mounts and disposes cleanly without DOM', () => {
  const rt = createStandalonePetsRuntime({ doc: null, win: null });
  assert.equal(rt.getStats().enabled, true);
  rt.handleAction('ev:session-start');
  rt.handleAction('emo:tantrum');
  rt.handleAction('skit:tail-pinch');
  rt.dispose();
  assert.equal(rt.getStats().enabled, false);
});

test('standalone v1.3.0 supports non-teleport mount leap, emotions, skits & dsh-pet exclusion', async () => {
  const { createCompanionRig, isForeignPetElement } = await import('../src/engines/whale-companions.js');
  const rig = createCompanionRig({ railWidth: 640, rng: () => 0.5 });
  const whale = rig.actors.find((a) => a.id === 'whale-chan');
  const mini = rig.actors.find((a) => a.id === 'mini-whale');
  whale.x = 160;
  mini.x = 420;
  assert.equal(rig.startMountApproach(mini, whale, 15), true);
  assert.equal(mini.riderOf, null);
  let sawLeap = false;
  for (let i = 0; i < 240; i += 1) {
    rig.step(1 / 60);
    if (mini.mountIntent?.phase === 'leap') sawLeap = true;
    if (mini.riderOf === whale.id) break;
  }
  assert.equal(sawLeap, true);
  assert.equal(mini.riderOf, whale.id);
  assert.equal(rig.triggerEmotion('shy', 'coral-crab'), true);
  assert.equal(rig.triggerSkit('gossip-huddle'), true);
  assert.equal(isForeignPetElement({ className: 'pet-chat-composer', closest: () => ({}) }), true);
});

test('standalone v1.3.0 has distinct locale title, matching dock version, and no destination-out decor cutout', async () => {
  const zh = JSON.parse(fs.readFileSync(path.join(ROOT, 'locale/zh.json'), 'utf8'));
  assert.equal(zh.meta?.title, '像素桌宠', `expected clean title, got ${zh.meta?.title}`);
  const dockSrc = fs.readFileSync(path.join(ROOT, 'src/ui/pets-dock.js'), 'utf8');
  assert.equal(/Knight-wb|独立/.test(dockSrc), false, 'pets-dock must not duplicate author credits or 独立 wording');
  assert.ok(dockSrc.includes('🐳 像素桌宠'), 'pets-dock header should display 🐳 像素桌宠');
  assert.ok(dockSrc.includes('toggle-pos:v1'), 'pets-dock floating toggle must persist dragged position');
  assert.ok(dockSrc.includes('floatingToggle'), 'pets-dock floating toggle must respect settings toggle');
  assert.ok(dockSrc.includes('bottom: 66px'), 'pets-dock default floating pill should offset above prism-theme pill');
  assert.equal(dockSrc.includes('top: 96px'), false, 'pets dock button must not float at top: 96px');
  const viewGuardSrc = fs.readFileSync(path.join(ROOT, 'src/core/view-guard.js'), 'utf8');
  assert.ok(viewGuardSrc.includes("NON_CHAT_VIEW_ATTR = 'data-dsh-pets-non-chat-view'"), 'view-guard must use isolated pets attr');
  assert.ok(fs.existsSync(path.join(ROOT, 'scripts/install-dsh.mjs')), 'install-dsh.mjs must exist');
  assert.ok(fs.existsSync(path.join(ROOT, 'scripts/uninstall-dsh.mjs')), 'uninstall-dsh.mjs must exist');
  const settingsSrc = fs.readFileSync(path.join(ROOT, 'src/ui/pets-settings-panel.js'), 'utf8');
  assert.ok(settingsSrc.includes('petSpeechBubble'), 'standalone settings panel must expose petSpeechBubble switch');
  assert.ok(settingsSrc.includes('floatingToggle'), 'standalone settings panel must expose floatingToggle switch');
  assert.ok(settingsSrc.includes('@Knight-wb'), 'standalone settings panel must show minimal @Knight-wb link');
  assert.ok(settingsSrc.includes('v1.3.4'), 'standalone settings panel must show v1.3.4');
  for (const unwanted of ['定制维护', '独立版', '独立纯 MIT', '零主题侵入', '原创']) {
    assert.equal(settingsSrc.includes(unwanted), false, `standalone settings panel must not include: ${unwanted}`);
  }
  const { createSeasonalDecorState, renderSeasonalDecorBack } = await import('../src/engines/seasonal-decor.js');
  const noop = () => {};
  const makeSpyCtx = (ops) => {
    const ctx = {
      globalCompositeOperation: 'source-over',
      globalAlpha: 1,
      fillStyle: '',
      strokeStyle: '',
      lineWidth: 1,
      font: '',
      textAlign: 'center',
      textBaseline: 'middle',
      save: noop,
      restore: noop,
      translate: noop,
      rotate: noop,
      scale: noop,
      fillRect: () => ops.push(ctx.globalCompositeOperation),
      strokeRect: noop,
      clearRect: noop,
      fillText: noop,
      beginPath: noop,
      closePath: noop,
      moveTo: noop,
      lineTo: noop,
      quadraticCurveTo: noop,
      arc: noop,
      ellipse: noop,
      fill: () => ops.push(ctx.globalCompositeOperation),
      stroke: noop,
      createLinearGradient: () => ({ addColorStop: noop }),
      createRadialGradient: () => ({ addColorStop: noop }),
    };
    return ctx;
  };
  let seed = 3;
  const rng = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 0x100000000);
  const decor = createSeasonalDecorState({ width: 640, height: 136, rng });
  for (const theme of ['christmas', 'newyear', 'spring']) {
    const opsNoAvoid = [];
    renderSeasonalDecorBack(makeSpyCtx(opsNoAvoid), decor, 640, 136, 128, theme, true, 'pixel');
    const opsWithAvoid = [];
    renderSeasonalDecorBack(makeSpyCtx(opsWithAvoid), decor, 640, 136, 128, theme, true, 'pixel', {
      avoidZones: [{ x0: 0, x1: 640 }],
    });
    assert.equal(opsWithAvoid.includes('destination-out'), false, `${theme} must never punch destination-out holes into fxCanvas`);
    assert.equal(opsWithAvoid.length, opsNoAvoid.length, `${theme} corner decor and snow must stay intact when dsh-pet overlaps`);
  }

  // Verify drawEmotionBadge renders all 5 emotions (including tantrum safeScale) with balanced save/restore
  const { drawEmotionBadge, EMOTION_IDS } = await import('../src/engines/companion-props.js');
  const { createCompanionRig } = await import('../src/engines/whale-companions.js');
  let depth = 0;
  const ctx = {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    lineCap: 'round',
    save() { depth += 1; },
    restore() { depth -= 1; },
    translate: noop,
    scale: noop,
    beginPath: noop,
    moveTo: noop,
    lineTo: noop,
    quadraticCurveTo: noop,
    arc: noop,
    stroke: noop,
    fillRect: noop,
  };
  const whale = createCompanionRig({ railWidth: 640 }).actors.find((a) => a.id === 'whale-chan');
  for (const emotion of EMOTION_IDS) {
    assert.doesNotThrow(() => drawEmotionBadge(ctx, whale, emotion, 1.25), `emotion ${emotion} must not throw`);
    assert.equal(depth, 0, `emotion ${emotion} must balance save/restore`);
  }
});
