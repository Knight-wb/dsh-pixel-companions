<p align="center">
  <img src="assets/icon-256.png" width="96" alt="像素桌宠图标" />
</p>

<h1 align="center">像素桌宠 · dsh-pixel-companions</h1>

<p align="center">
  <strong>保留原生 DSH 外观的高互动像素桌宠插件（零主题侵入 · 零依赖 · MIT）</strong>
</p>

<p align="center">
  中文 | <a href="README.en.md">English</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-v1.3.4-38bdf8" alt="version" />
  <img src="https://img.shields.io/badge/license-MIT-34d399" alt="license" />
  <img src="https://img.shields.io/badge/deps-0-a78bfa" alt="zero deps" />
  <img src="https://img.shields.io/badge/DeepSeek%20Harness-0.2.x-4d6bfe" alt="dsh" />
</p>

**像素桌宠（`dsh-pixel-companions`）** 在完全不改动 DeepSeek Harness 原生主题、配色、字体与背景的前提下，在输入框顶边养了 **4 只软阴影像素小宠**：内置 2D 物理引擎、粒子特效、**11 种互动花样、7 种情境道具、5 种情绪表情、5 段互动小剧场、12 种会话状态联动**，以及 **3 套季节装饰 × 2 种画风**。

> 本包**零主题侵入**，可单独安装，也可与纯光学主题 [`dsh-prism-theme`](https://github.com/Knight-wb/dsh-prism-theme) 同时安装；如果希望一步装齐主题 + 桌宠，请使用 [`dsh-prism-suite`](https://github.com/Knight-wb/dsh-prism-suite)。

<p align="center">
  <img src="docs/images/pets-hero.png" width="100%" alt="像素桌宠在原生 DSH 界面的效果" />
</p>

## 三件套怎么选？

| 仓库 / 插件 ID | 包含内容 | 适合场景 |
| :--- | :--- | :--- |
| **[`dsh-pixel-companions`](https://github.com/Knight-wb/dsh-pixel-companions)**（本仓库） | 纯像素桌宠、四季装饰、道具、情绪小剧场与 12 种会话联动 | 保留原生 DSH 外观，只想养 4 只可爱小宠 |
| **[`dsh-prism-theme`](https://github.com/Knight-wb/dsh-prism-theme)** | 纯光学主题、4 套色板、涟漪 / 极光 / 边框 / 推理滑块 | 只想要光学主题，不需要桌宠 |
| **[`dsh-prism-suite`](https://github.com/Knight-wb/dsh-prism-suite)** | 光学主题 + 像素桌宠一体化全量版 | 一步到位，一次安装获得全部体验 |

## 4 位像素成员图鉴

<p align="center">
  <img src="docs/images/pets-roster.png" width="100%" alt="4 位像素成员图鉴" />
</p>

| 角色 | ID | 性格与日常动作 | 双击专属绝技 |
| :--- | :--- | :--- | :--- |
| **星鲸** | `whale-chan` | 皇家蓝无脚小鲸鱼，爱喷水柱、游行与彩虹跃迁 | 彩虹腾跃 |
| **珊瑚蟹** | `coral-crab` | 元气方盒珊瑚蟹，横着走路、咔哒挥钳冒火花 | 后空翻闪钳 |
| **奶泡小鲸** | `mini-whale` | 软萌奶泡蓝小鲸，最爱骑在大鲸鱼背上叠高高 | 反重力浮游 |
| **钳钳小蟹** | `mini-crab` | 机灵迷你珊瑚蟹，经常偷跑被大蟹追着夹 | 涡轮疾跑 |

## 动态演示与物理花样实拍

<p align="center">
  <img src="docs/images/pets-actions.gif" width="84%" alt="像素桌宠叠塔、彩虹派对与狂欢动态演示" />
</p>

<p align="center">
  <img src="docs/images/pets-tricks-live.png" width="100%" alt="4 层叠高高塔与反重力齐飞实拍" />
</p>

### 11 种「花样」快捷动作
| 动作 | 效果说明 |
| :--- | :--- |
| **逗** | 戳一戳星鲸，触发跳跃、表情与粒子反馈 |
| **飞** | 全员开启反重力悬浮齐飞，在输入框上方漂浮巡游 |
| **彩虹** | 触发彩虹极光派对，彩屑与光环绽放 |
| **叠塔** | 严格按 `1-2-3-4` 顺序从下往上叠成 4 层小塔 |
| **解散** | 一键散开叠塔，小宠各自轻跳落地 |
| **游行** | 全员排成一列横穿输入框排队巡游 |
| **击掌** | 两两奔跑靠近跃起击掌并溅出星花 |
| **泡泡圈** | 喷出连串漂浮闪烁的泡泡环 |
| **空翻** | 集体原地翻跟头炫技 |
| **睡 / 醒** | 切换小宠打盹（冒 `Zzz`）与清醒状态 |
| **狂欢** | 全场彩纸 + 跳舞 + 霓虹光环大狂欢 |

### 隐藏互动彩蛋
- **连点 5 次**：触发涡轮暴走（Zoomies）高速冲刺！
- **拖拽抛甩**：按住任意小宠拖动甩出，落地会晕头转向冒金星。
- **高空轻放**：把小宠提到高处轻轻放下，会自动撑开**降落伞**缓降。
- **压顶弹飞返场**：小宠被大宠压顶时会飞向高空，3–5 秒内背着降落伞飘回输入框。
- **打字陪写 & 时段问候**：输入文字时陪伴互动，深夜与清晨有专属问候语。
- **Konami 秘籍**：键盘输入 **`↑ ↑ ↓ ↓ ← → ← → B A`** 直接开启隐藏彩虹大狂欢。

## 7 种情境道具 & 纸飞机特效

<p align="center">
  <img src="docs/images/pets-props.png" width="100%" alt="情境道具一览" />
</p>

除设置面板里可一键预览外，道具还会在日常互动和会话状态中**自动切换**：发消息折出**纸飞机**起飞、深夜端起**热饮**、高空缓降撑开**降落伞**、暴走加速喷出**喷射冲刺**、狂欢戴上**墨镜**并挥舞**荧光棒 / 星光魔杖**，会话报错或限流时弹出**感叹提示**。

## 5 种情绪表情 & 5 段互动小剧场

<p align="center">
  <img src="docs/images/pets-emotions.png" width="100%" alt="5 种情绪表情与 5 段小剧场" />
</p>

- **情绪表情**：`气鼓鼓` · `害羞` · `伸懒腰` · `震惊` · `炫耀`
- **互动小剧场**：`蟹夹鲸尾` · `贴贴撞头` · `偷跑追逐` · `举高高` · `吃瓜吐槽`

## 12 种 DSH 会话状态联动

在右侧栏 **`会话`** 页签中可逐一预览：
`开始` · `思考` · `输出` · `工具调用` · `发送` · `完成` · `中断` · `报错` · `新建` · `切换` · `长文` · `限流`。

## 3 套季节装饰 × 2 种画风对比

默认按公历与农历日期**自动切换**（圣诞 / 元旦 / 春节），也可以手动锁定或彻底关闭；提供 **精绘像素** 与 **柔光手绘** 两种画风，输入框左右角标（圣诞树 / 雪人 / 倒计时牌 / 气球 / 元宝小宫灯 / 鞭炮宫灯）均可点击交互。

<p align="center">
  <img src="docs/images/pets-seasons-styles.png" width="100%" alt="三套季节装饰与两种画风对比" />
</p>

## 设置面板与可拖动悬浮按钮

<p align="center">
  <img src="docs/images/pets-settings-panel.png" width="350" alt="像素桌宠设置面板" />
</p>

- **安静陪伴**：对话气泡**默认关闭**，可在设置里随时开启；宠物大小支持 **`60% – 220%`** 实时缩放。
- **可拖动悬浮按钮**：默认停靠右下角（不遮挡右上角侧栏按钮），可拖动到任意位置并自动记忆；设置中可关闭「显示悬浮按钮」，之后仍可用 **`Alt + Shift + C`** 或 DSH 系统设置打开面板。
- **多窗迁移 & 共存避让**：双输入框/分屏时装饰共享、宠物跟随输入焦点迁移；自动避让第三方 `dsh-pet`。

## 安装方式

### 方式一：DSH CLI 一键安装（推荐）

```sh
dsh plugin --profile web add github:Knight-wb/dsh-pixel-companions
```

重启 `dsh web` 后按 `Ctrl + Shift + R` 强制刷新即可看到输入框上的 4 只像素小宠。

### 方式二：从 GitHub Release 离线安装（`.tgz` / `.zip`）

前往 [Releases](https://github.com/Knight-wb/dsh-pixel-companions/releases) 下载 `dsh-pixel-companions-1.3.4.tgz`：

```sh
dsh plugin --profile web add ./dsh-pixel-companions-1.3.4.tgz
```

### 方式三：DSH 插件市场

本仓库已按 `awesome-dsh-plugin` 规范提供 `dsh.bundle` 清单与 PNG 商店图标，提交收录并通过审核后即可在市场内一键搜索安装。

## 开源协议与致谢

- 协议：**MIT License**（见 [LICENSE](./LICENSE)、[NOTICE](./NOTICE)、[THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)）。
- 零运行时依赖，零 GPL-3.0 代码引入。
- 框架基线：[xzjhhh/dsh-obsidian-prism](https://github.com/xzjhhh/dsh-obsidian-prism)（v1.1.0，MIT）。
- 创意灵感：[RMvdesi/obsidian-prism](https://github.com/RMvdesi/obsidian-prism)（`@RMvdesi` / Bilibili `@泷MvI-ng`）、[wp3171216237/dsh-TUI](https://github.com/wp3171216237/dsh-TUI)（MIT）与 [claudenoshujin/claude-web](https://github.com/claudenoshujin/claude-web)。
