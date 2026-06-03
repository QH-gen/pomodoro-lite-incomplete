# 番茄钟界面重设计 — 现代玻璃态风格

## 概述

将番茄钟应用的视觉风格从暖色系（琥珀金 + 深棕黑）改为现代玻璃态（紫粉渐变 + 深紫黑）。保留现有布局和导航结构，仅更改视觉风格。

## 设计决策

- **设计方向**：现代玻璃态（Glassmorphism）
- **主渐变**：紫→粉 `#a855f7` → `#ec4899`
- **风格统一**：计时器、统计、设置三个页面全部采用同一风格
- **主题**：保留深色和浅色双主题
- **范围**：仅视觉风格，不改布局、导航、功能逻辑

## 色彩系统

### 深色主题

| Token | 旧值 | 新值 | 用途 |
|-------|------|------|------|
| `--primary` | `#e8a849` | `#a855f7` | 主色（紫） |
| `--primary-dim` | `#c4893a` | `#9333ea` | 主色暗态 |
| `--primary-glow` | `rgba(232,168,73,0.25)` | `rgba(168,85,247,0.2)` | 发光效果 |
| `--primary-glow-strong` | `rgba(232,168,73,0.45)` | `rgba(168,85,247,0.35)` | 强发光 |
| `--accent` | `#d4956b` | `#ec4899` | 强调色（粉） |
| `--bg` | `#161210` | `#0c0a14` | 背景（深紫黑） |
| `--bg-warm` | `#1a1613` | `#13101f` | 次背景 |
| `--surface` | `#1e1a17` | `rgba(255,255,255,0.03)` | 表面（半透明） |
| `--card` | `#231f1b` | `rgba(255,255,255,0.03)` | 卡片（玻璃态） |
| `--card-hover` | `#2a2520` | `rgba(255,255,255,0.05)` | 卡片悬停 |
| `--text` | `#f0e6da` | `#f5f0ff` | 主文字（冷白） |
| `--text-2` | `#b0a090` | `rgba(255,255,255,0.5)` | 次文字 |
| `--text-3` | `#786858` | `rgba(255,255,255,0.3)` | 辅助文字 |
| `--border` | `rgba(176,160,144,0.1)` | `rgba(255,255,255,0.06)` | 边框 |
| `--border-strong` | `rgba(176,160,144,0.18)` | `rgba(255,255,255,0.1)` | 强边框 |
| `--shadow` | `rgba(0,0,0,0.4)` | `rgba(0,0,0,0.3)` | 阴影 |
| `--danger` | `#e06050` | `#ef4444` | 危险色 |
| `--danger-dim` | `#c04838` | `#dc2626` | 危险暗态 |
| `--ring-track` | `rgba(176,160,144,0.08)` | `rgba(255,255,255,0.04)` | 环形轨道 |
| `--nav-bg` | `rgba(30,26,23,0.85)` | `rgba(15,10,26,0.85)` | 导航背景 |
| `--grain-opacity` | `0.03` | `0` | 去掉噪点纹理 |

新增 token：

| Token | 值 | 用途 |
|-------|------|------|
| `--gradient-primary` | `linear-gradient(135deg, #a855f7, #ec4899)` | 主渐变（按钮、进度条） |
| `--glass-bg` | `rgba(255,255,255,0.03)` | 玻璃卡片背景 |
| `--glass-border` | `rgba(255,255,255,0.06)` | 玻璃卡片边框 |
| `--bg-glow-1` | `radial-gradient(circle, rgba(168,85,247,0.08), transparent 70%)` | 背景光晕 1 |
| `--bg-glow-2` | `radial-gradient(circle, rgba(236,72,153,0.06), transparent 70%)` | 背景光晕 2 |

### 浅色主题

| Token | 旧值 | 新值 |
|-------|------|------|
| `--primary` | `#c4715c` | `#a855f7` |
| `--primary-dim` | `#a85e4b` | `#9333ea` |
| `--primary-glow` | `rgba(196,113,92,0.2)` | `rgba(168,85,247,0.15)` |
| `--primary-glow-strong` | `rgba(196,113,92,0.35)` | `rgba(168,85,247,0.25)` |
| `--accent` | `#d4956b` | `#ec4899` |
| `--bg` | `#f5f0ea` | `#f8f5ff` |
| `--bg-warm` | `#f0ebe4` | `#f3eefa` |
| `--surface` | `#faf7f3` | `rgba(255,255,255,0.6)` |
| `--card` | `#ffffff` | `rgba(255,255,255,0.7)` |
| `--card-hover` | `#f8f5f0` | `rgba(255,255,255,0.85)` |
| `--text` | `#2a1f17` | `#1e1428` |
| `--text-2` | `#6b5d50` | `rgba(30,20,40,0.5)` |
| `--text-3` | `#a89888` | `rgba(30,20,40,0.35)` |
| `--border` | `rgba(42,31,23,0.08)` | `rgba(168,85,247,0.08)` |
| `--border-strong` | `rgba(42,31,23,0.14)` | `rgba(168,85,247,0.14)` |
| `--ring-track` | `rgba(42,31,23,0.06)` | `rgba(168,85,247,0.06)` |
| `--nav-bg` | `rgba(250,247,243,0.9)` | `rgba(248,245,255,0.9)` |

## 计时器页

### 环形进度条
- 粗细：6px → 6px（不变）
- 颜色：纯色 → 紫粉渐变 `linear-gradient(135deg, #a855f7, #ec4899)`
- 发光：`drop-shadow(0 0 8px rgba(168,85,247,0.4))`
- 轨道背景：`rgba(255,255,255,0.04)`
- 环内加 `rgba(255,255,255,0.02)` 填充

### 计时数字
- 字体：保持 `DM Serif Display` 或改为等宽字体 `Courier New`
- 颜色：`#f5f0ff`（深色）/ `#1e1428`（浅色）

### 模式切换药丸
- 容器：`rgba(255,255,255,0.03)` + `1px solid rgba(255,255,255,0.06)` + `backdrop-filter:blur(10px)`
- Active：`linear-gradient(135deg, #a855f7, #ec4899)` + `box-shadow: 0 2px 12px rgba(168,85,247,0.3)`
- Inactive：`color: rgba(255,255,255,0.35)`

### 开始按钮
- 背景：`linear-gradient(135deg, #a855f7, #ec4899)`
- 阴影：`box-shadow: 0 4px 24px rgba(168,85,247,0.35)`
- 文字：白色

### 每日进度条
- 轨道：`rgba(255,255,255,0.04)`
- 填充：紫粉渐变

### 背景光晕
- 右上：`radial-gradient(circle, rgba(168,85,247,0.08), transparent 70%)`
- 左下：`radial-gradient(circle, rgba(236,72,153,0.06), transparent 70%)`

### 噪点纹理
- 移除 grain-overlay 层，或设置 `--grain-opacity: 0`

## 统计页

### 统计卡片
- 背景：`rgba(255,255,255,0.03)`（玻璃态）
- 边框：`1px solid rgba(255,255,255,0.06)`
- 圆角：14px
- `backdrop-filter: blur(10px)`
- 数字颜色：`#a855f7`

### 图表卡片
- 同样采用玻璃态背景
- 柱状图颜色：紫粉渐变，从 `#a855f7` 到 `#ec4899`
- Canvas 绘制时使用渐变填充替代纯色

## 设置页

### 步进器按钮
- 背景：`rgba(255,255,255,0.04)`
- 边框：`1px solid rgba(255,255,255,0.06)`
- 圆角：8px

### 开关（Toggle）
- 开启态：`linear-gradient(135deg, #a855f7, #ec4899)`
- 滑块：白色

### 音量滑块
- 轨道：`rgba(255,255,255,0.06)`
- 填充：紫粉渐变
- 滑块拇指：`#a855f7` + `box-shadow: 0 0 8px rgba(168,85,247,0.4)`
- 右侧显示当前音量百分比数值

### 主题切换
- 容器：玻璃态 `rgba(255,255,255,0.03)` + 边框
- Active 选项：`rgba(255,255,255,0.06)` 背景

### 重置按钮
- 边框和文字：`#ef4444`
- 背景：`rgba(239,68,68,0.05)`

## 底部导航

- 背景：`rgba(15,10,26,0.85)` + `backdrop-filter: blur(20px) saturate(1.4)`
- 边框：`1px solid rgba(255,255,255,0.06)`（上边框）
- Active 颜色：`#a855f7`
- Active 图标发光：`drop-shadow(0 0 6px rgba(168,85,247,0.3))`
- Inactive 颜色：`rgba(255,255,255,0.3)`

## 不变的部分

- HTML 结构和布局
- 底部导航方式（三个 tab）
- 组件排列和间距
- JavaScript 逻辑
- 动画时长和缓动函数
- 字体选择（DM Serif Display + Noto Sans SC）

## 实现要点

1. **CSS 变量驱动**：所有颜色通过 `:root` 和 `[data-theme="light"]` 变量控制，修改变量即可全局生效
2. **渐变按钮**：需要将 `background: var(--primary)` 改为 `background: var(--gradient-primary)`
3. **Canvas 图表**：`stats.js` 中需要读取 CSS 变量来创建 Canvas 渐变
4. **玻璃态效果**：卡片和表面元素添加 `backdrop-filter: blur(10px)`
5. **背景光晕**：在 timer-hero 中添加两个绝对定位的 radial-gradient div
6. **去除 grain**：将 `--grain-opacity` 设为 0 或删除 grain-overlay 元素
