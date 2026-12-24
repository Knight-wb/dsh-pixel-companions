<p align="center">
  <img src="assets/icon-256.png" width="96" alt="Pixel Companions icon" />
</p>

<h1 align="center">Pixel Companions · dsh-pixel-companions</h1>

<p align="center">
  <strong>Interactive pixel desktop pets for DeepSeek Harness (Zero theme overrides · Zero deps · MIT)</strong>
</p>

<p align="center">
  <a href="README.md">中文</a> | English
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-v1.3.4-38bdf8" alt="version" />
  <img src="https://img.shields.io/badge/license-MIT-34d399" alt="license" />
  <img src="https://img.shields.io/badge/deps-0-a78bfa" alt="zero deps" />
  <img src="https://img.shields.io/badge/DeepSeek%20Harness-0.2.x-4d6bfe" alt="dsh" />
</p>

**Pixel Companions (`dsh-pixel-companions`)** keeps your native DeepSeek Harness appearance 100% untouched while placing **4 soft-shaded pixel companions** along the composer card — with 2D physics, particle VFX, **11 playground tricks, 7 situational props, 5 emotions, 5 skits, 12 session reactions**, and **3 seasonal themes × 2 art styles**.

> **Zero Theme Overrides**: Install standalone, pair freely with [`dsh-prism-theme`](https://github.com/Knight-wb/dsh-prism-theme), or choose the all-in-one [`dsh-prism-suite`](https://github.com/Knight-wb/dsh-prism-suite).

<p align="center">
  <img src="docs/images/pets-hero.png" width="100%" alt="Pixel Companions on native DSH" />
</p>

## Choose the Right Package

| Repository / Plugin ID | Contents | Best For |
| :--- | :--- | :--- |
| **[`dsh-pixel-companions`](https://github.com/Knight-wb/dsh-pixel-companions)** (this repo) | Pixel companions, seasonal decor, props, emotions, skits & 12 session reactions | Native DSH look + 4 playful companions |
| **[`dsh-prism-theme`](https://github.com/Knight-wb/dsh-prism-theme)** | Pure optical theme, 4 palettes, ripple / aurora / rim / crystal slider | Optics only without companions |
| **[`dsh-prism-suite`](https://github.com/Knight-wb/dsh-prism-suite)** | All-in-one optical theme + pixel companions | Complete experience in one install |

## Meet the 4 Companions

<p align="center">
  <img src="docs/images/pets-roster.png" width="100%" alt="4 Pixel Companions Roster" />
</p>

| Name | ID | Personality | Double-Click Signature |
| :--- | :--- | :--- | :--- |
| **Starwhale** | `whale-chan` | Royal-blue legless whale with water-spouts & rainbow leaps | Rainbow Breach |
| **Coral Crab** | `coral-crab` | Boxy coral crab that scuttles and snaps sparks | Backflip Spin-Snap |
| **Bubble Mini** | `mini-whale` | Baby blue whale that rides on Starwhale | Anti-Gravity Hover |
| **Pinch Mini** | `mini-crab` | Playful baby crab that races around | Turbo Zoomies |

## Live Motion & Tricks Showcase

<p align="center">
  <img src="docs/images/pets-actions.gif" width="84%" alt="Pixel companions live animation" />
</p>

<p align="center">
  <img src="docs/images/pets-tricks-live.png" width="100%" alt="4-tall stack tower and anti-gravity flight" />
</p>

- **11 Playground Tricks**: Poke, Flight, Rainbow Party, Strict 1-2-3-4 Stack Tower, Unstack, Conga Parade, High-Five, Bubble Ring, Somersault, Sleep/Wake, Carnival.
- **Hidden Easter Eggs**: 5-click zoomies combo, drag-and-fling dizzy stars, gentle high-drop parachute glide, sky-launch parachute return when squished, typing companion mode, time-of-day greetings, and the **Konami code (`↑ ↑ ↓ ↓ ← → ← → B A`)** carnival.

## 7 Situational Props & Paper Plane

<p align="center">
  <img src="docs/images/pets-props.png" width="100%" alt="Situational props gallery" />
</p>

Parachute, Shades, Hot Mug, Jetpack Dash, Paper Plane (auto-launched on send), Glowstick, and Star Wand — plus an Alert Sign for errors or rate limits.

## 5 Emotions & 5 Interactive Skits

<p align="center">
  <img src="docs/images/pets-emotions.png" width="100%" alt="5 emotions and 5 skits" />
</p>

- **Emotions**: Tantrum, Shy, Stretch, Shock, Smug.
- **Skits**: Tail-Pinch, Bump-Boop, Mini-Chase, Toss-Catch, Gossip-Huddle.
- **12 Session Reactions**: Start, Thinking, Streaming, Tool Call, Send, End, Abort, Error, New, Switch, Long Reply, Rate Limit.

## 3 Seasonal Themes × 2 Art Styles

<p align="center">
  <img src="docs/images/pets-seasons-styles.png" width="100%" alt="Seasonal decor and art styles matrix" />
</p>

Auto-switches between **Christmas**, **New Year**, and **Spring Festival** by Gregorian/Lunar date (or lock/disable manually) in **Pixel** or **Painted** style. Corner props are clickable!

## Settings Drawer & Draggable Floating Pill

<p align="center">
  <img src="docs/images/pets-settings-panel.png" width="350" alt="Pixel Companions settings drawer" />
</p>

- Quiet mode by default (speech bubbles OFF, toggleable anytime) and `60%–220%` scale slider.
- **Draggable frosted-glass floating pill** parked at the bottom-right by default with a **Show Floating Button** toggle (fallback shortcut: **`Alt + Shift + C`**).
- Multi-composer focus migration and non-destructive `dsh-pet` avoidance.

## Installation

```sh
# Via DSH CLI (recommended)
dsh plugin --profile web add github:Knight-wb/dsh-pixel-companions

# Or install the prebuilt .tgz from GitHub Releases
dsh plugin --profile web add ./dsh-pixel-companions-1.3.4.tgz
```

Restart `dsh web` and hard-refresh (`Ctrl + Shift + R`).

## License & Credits

- **MIT License** — see [LICENSE](./LICENSE), [NOTICE](./NOTICE), and [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).
- Zero runtime dependencies and zero GPL-3.0 code.
- Plugin baseline: [xzjhhh/dsh-obsidian-prism](https://github.com/xzjhhh/dsh-obsidian-prism) (v1.1.0, MIT).
- Inspiration: [RMvdesi/obsidian-prism](https://github.com/RMvdesi/obsidian-prism) (`@RMvdesi` / Bilibili `@泷MvI-ng`), [wp3171216237/dsh-TUI](https://github.com/wp3171216237/dsh-TUI) (MIT), and [claudenoshujin/claude-web](https://github.com/claudenoshujin/claude-web).
