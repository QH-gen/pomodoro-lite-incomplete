# 番茄钟界面重设计 — 现代玻璃态 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将番茄钟视觉风格从暖色系改为紫粉渐变玻璃态，保留布局和功能不变。

**Architecture:** 纯 CSS 变量驱动的主题系统，修改 `:root` 和 `[data-theme="light"]` 中的设计令牌即可全局生效。Canvas 图表需要在 JS 中读取 CSS 变量创建渐变。新增背景光晕元素需修改 HTML。

**Tech Stack:** HTML5, CSS3 (custom properties), Vanilla JS, Canvas 2D API, Neutralinojs v6.8.0

---

## 文件结构

| 文件 | 职责 | 操作 |
|------|------|------|
| `resources/css/style.css` | 全部样式、设计令牌、组件样式 | 修改 |
| `resources/index.html` | 页面结构、背景光晕元素 | 修改 |
| `resources/js/stats.js` | Canvas 图表绘制 | 修改 |

---

### Task 1: 更新深色主题设计令牌

**Files:**
- Modify: `resources/css/style.css:1-24`（`:root` 块）

- [ ] **Step 1: 替换 `:root` 中的全部 CSS 变量**

将 `style.css` 第 2-24 行的 `:root` 块替换为：

```css
:root {
  --primary: #a855f7;
  --primary-dim: #9333ea;
  --primary-glow: rgba(168, 85, 247, 0.2);
  --primary-glow-strong: rgba(168, 85, 247, 0.35);
  --accent: #ec4899;
  --bg: #0c0a14;
  --bg-warm: #13101f;
  --surface: rgba(255, 255, 255, 0.03);
  --card: rgba(255, 255, 255, 0.03);
  --card-hover: rgba(255, 255, 255, 0.05);
  --text: #f5f0ff;
  --text-2: rgba(255, 255, 255, 0.5);
  --text-3: rgba(255, 255, 255, 0.3);
  --border: rgba(255, 255, 255, 0.06);
  --border-strong: rgba(255, 255, 255, 0.1);
  --shadow: rgba(0, 0, 0, 0.3);
  --danger: #ef4444;
  --danger-dim: #dc2626;
  --ring-track: rgba(255, 255, 255, 0.04);
  --nav-bg: rgba(15, 10, 26, 0.85);
  --grain-opacity: 0;
  --gradient-primary: linear-gradient(135deg, #a855f7, #ec4899);
  --glass-bg: rgba(255, 255, 255, 0.03);
  --glass-border: rgba(255, 255, 255, 0.06);
}
```

- [ ] **Step 2: 验证**

运行 `npm run dev`，确认深色主题下整体色调变为深紫黑，主色变为紫色。

- [ ] **Step 3: 提交**

```bash
git add resources/css/style.css
git commit -m "feat: 更新深色主题设计令牌为紫粉玻璃态"
```

---

### Task 2: 更新浅色主题设计令牌

**Files:**
- Modify: `resources/css/style.css`（`[data-theme="light"]` 块）

- [ ] **Step 1: 替换浅色主题变量**

将 `[data-theme="light"]` 块替换为：

```css
[data-theme="light"] {
  --primary: #a855f7;
  --primary-dim: #9333ea;
  --primary-glow: rgba(168, 85, 247, 0.15);
  --primary-glow-strong: rgba(168, 85, 247, 0.25);
  --accent: #ec4899;
  --bg: #f8f5ff;
  --bg-warm: #f3eefa;
  --surface: rgba(255, 255, 255, 0.6);
  --card: rgba(255, 255, 255, 0.7);
  --card-hover: rgba(255, 255, 255, 0.85);
  --text: #1e1428;
  --text-2: rgba(30, 20, 40, 0.5);
  --text-3: rgba(30, 20, 40, 0.35);
  --border: rgba(168, 85, 247, 0.08);
  --border-strong: rgba(168, 85, 247, 0.14);
  --shadow: rgba(30, 20, 40, 0.08);
  --danger: #ef4444;
  --danger-dim: #dc2626;
  --ring-track: rgba(168, 85, 247, 0.06);
  --nav-bg: rgba(248, 245, 255, 0.9);
  --grain-opacity: 0;
  --gradient-primary: linear-gradient(135deg, #a855f7, #ec4899);
  --glass-bg: rgba(255, 255, 255, 0.7);
  --glass-border: rgba(168, 85, 247, 0.08);
}
```

- [ ] **Step 2: 验证**

切换到浅色主题，确认背景变为淡紫色，卡片为半透明白色。

- [ ] **Step 3: 提交**

```bash
git add resources/css/style.css
git commit -m "feat: 更新浅色主题设计令牌为紫粉玻璃态"
```

---

### Task 3: 计时器页组件样式更新

**Files:**
- Modify: `resources/css/style.css`（timer-hero、ring、pills、button 相关规则）

- [ ] **Step 1: 更新 `.timer-hero` 样式**

找到 `.timer-hero` 规则块，确保 `justify-content` 为 `center`（移除 `safe` 前缀，因为 `safe center` 兼容性差）：

```css
.timer-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 24px 24px 16px;
  min-height: calc(100vh - 64px);
  position: relative;
  overflow: hidden;
}
```

注意：添加 `position: relative` 和 `overflow: hidden` 用于背景光晕定位。

- [ ] **Step 2: 更新 `.mode-pills` 容器样式**

```css
.mode-pills {
  display: flex;
  gap: 6px;
  background: var(--glass-bg);
  padding: 4px;
  border-radius: 28px;
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
```

- [ ] **Step 3: 更新 `.pill.active` 样式**

```css
.pill.active {
  background: var(--gradient-primary);
  color: #fff;
  font-weight: 600;
  box-shadow: 0 2px 12px var(--primary-glow);
}
```

注意：active 文字颜色从 `#1a1208` 改为 `#fff`，因为紫色渐变上白色更协调。

- [ ] **Step 4: 更新 `.ring-progress` 为渐变**

SVG 的 `stroke` 不支持 CSS `linear-gradient`。需要在 HTML 中使用 SVG `<defs>` 定义渐变。先更新 CSS：

```css
.ring-progress {
  fill: none;
  stroke: url(#ring-gradient);
  stroke-width: 6;
  stroke-linecap: round;
  stroke-dasharray: 722.57;
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 0.5s ease;
  filter: drop-shadow(0 0 8px var(--primary-glow));
}
```

同时更新 `.ring-track`：

```css
.ring-track {
  fill: rgba(255, 255, 255, 0.02);
  stroke: var(--ring-track);
  stroke-width: 6;
}
```

- [ ] **Step 5: 更新 `.btn-start` 按钮**

```css
.btn-start {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 36px;
  background: var(--gradient-primary);
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  border-radius: 40px;
  letter-spacing: 0.5px;
  transition: all 0.25s ease;
  box-shadow: 0 4px 24px var(--primary-glow-strong);
}
.btn-start:hover {
  box-shadow: 0 4px 32px var(--primary-glow-strong);
  transform: translateY(-1px);
}
```

- [ ] **Step 6: 更新进度条为渐变**

```css
.progress-fill {
  height: 100%;
  background: var(--gradient-primary);
  border-radius: 2px;
  transition: width 0.4s ease;
  width: 0%;
}
```

- [ ] **Step 7: 验证**

运行 `npm run dev`，确认计时器页的药丸、环形、按钮、进度条均为紫粉渐变。

- [ ] **Step 8: 提交**

```bash
git add resources/css/style.css
git commit -m "feat: 计时器页组件样式改为玻璃态渐变"
```

---

### Task 4: 添加 SVG 渐变定义和背景光晕

**Files:**
- Modify: `resources/index.html`（ring-svg 内部和 timer-hero 内部）

- [ ] **Step 1: 在 SVG 中添加渐变定义**

找到 `resources/index.html` 中的 `<svg class="ring-svg"` 标签，在 `<circle class="ring-track"` 之前添加 `<defs>`：

```html
<svg class="ring-svg" viewBox="0 0 260 260">
  <defs>
    <linearGradient id="ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#a855f7"/>
      <stop offset="100%" stop-color="#ec4899"/>
    </linearGradient>
  </defs>
  <circle class="ring-track" cx="130" cy="130" r="115" />
  <circle class="ring-progress" id="ring-progress" cx="130" cy="130" r="115" />
</svg>
```

- [ ] **Step 2: 在 timer-hero 中添加背景光晕**

找到 `<div class="timer-hero">`，在其开头（`<div class="mode-pills">` 之前）添加：

```html
<div class="timer-hero">
  <div class="bg-glow bg-glow-1"></div>
  <div class="bg-glow bg-glow-2"></div>
  <div class="mode-pills">
  ...
```

- [ ] **Step 3: 添加背景光晕 CSS**

在 style.css 中找到 `/* Ring Glow` 注释之前，添加：

```css
/* Background Glows */
.bg-glow {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  filter: blur(60px);
  z-index: 0;
}
.bg-glow-1 {
  top: -80px;
  right: -60px;
  width: 260px;
  height: 260px;
  background: radial-gradient(circle, rgba(168, 85, 247, 0.12), transparent 70%);
}
.bg-glow-2 {
  bottom: -60px;
  left: -40px;
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, rgba(236, 72, 153, 0.08), transparent 70%);
}
```

同时确保 timer-hero 子元素（mode-pills、ring-wrap 等）有 `position: relative; z-index: 1` 以浮于光晕之上。给 `.mode-pills`、`.ring-wrap`、`.timer-actions`、`.daily-progress` 各加：

```css
position: relative;
z-index: 1;
```

- [ ] **Step 4: 验证**

确认环形进度条显示紫粉渐变，背景有两个柔和的紫色光晕。

- [ ] **Step 5: 提交**

```bash
git add resources/index.html resources/css/style.css
git commit -m "feat: 添加 SVG 渐变和背景光晕效果"
```

---

### Task 5: 统计页玻璃态样式

**Files:**
- Modify: `resources/css/style.css`（stat-card、chart-card 规则）

- [ ] **Step 1: 更新 `.stat-card` 样式**

```css
.stat-card {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 14px;
  padding: 16px 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  transition: border-color 0.2s;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
.stat-card:hover { border-color: var(--border-strong); }
```

- [ ] **Step 2: 更新 `.chart-card` 样式**

```css
.chart-card {
  margin: 12px 24px;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 14px;
  padding: 16px;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
```

- [ ] **Step 3: 验证**

切换到统计页，确认卡片有玻璃态半透明效果。

- [ ] **Step 4: 提交**

```bash
git add resources/css/style.css
git commit -m "feat: 统计页卡片改为玻璃态样式"
```

---

### Task 6: Canvas 图表渐变

**Files:**
- Modify: `resources/js/stats.js`（renderChart 函数）

- [ ] **Step 1: 修改 `renderChart` 函数中的柱状图颜色**

在 `stats.js` 的 `renderChart` 函数中，找到设置柱状图颜色的部分。将纯色填充改为渐变。

找到这段代码（在 `days.forEach` 循环内）：

```js
ctx.fillStyle = barColor
ctx.beginPath()
```

替换为创建渐变的逻辑：

```js
const grad = ctx.createLinearGradient(x, y, x, padding.top + chartH)
grad.addColorStop(0, barColor)
grad.addColorStop(1, style.getPropertyValue('--accent').trim())
ctx.fillStyle = grad
ctx.beginPath()
```

同时需要在函数开头获取 `--accent` 变量的值。在 `const barColor = ...` 行之后添加：

```js
const accentColor = style.getPropertyValue('--accent').trim()
```

然后将渐变中的 `style.getPropertyValue('--accent').trim()` 替换为 `accentColor`。

- [ ] **Step 2: 验证**

切换到统计页，确认柱状图显示从紫到粉的渐变效果。

- [ ] **Step 3: 提交**

```bash
git add resources/js/stats.js
git commit -m "feat: 统计图表柱状图改为紫粉渐变"
```

---

### Task 7: 设置页玻璃态样式

**Files:**
- Modify: `resources/css/style.css`（stepper、toggle、range、theme-toggle、btn-reset-all 规则）

- [ ] **Step 1: 更新 `.step-btn` 样式**

```css
.step-btn {
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 300;
  color: var(--text-2);
  background: var(--glass-bg);
  border-radius: 8px;
  transition: all 0.15s;
  border: 1px solid var(--glass-border);
}
.step-btn:hover {
  background: var(--card-hover);
  color: var(--text);
}
```

- [ ] **Step 2: 更新 `.toggle input:checked + .toggle-track` 样式**

```css
.toggle input:checked + .toggle-track {
  background: var(--gradient-primary);
  border-color: transparent;
}
```

- [ ] **Step 3: 更新 range slider 样式**

```css
input[type="range"] {
  flex: 1;
  max-width: 160px;
  height: 4px;
  -webkit-appearance: none;
  appearance: none;
  background: var(--glass-border);
  border: none;
  border-radius: 2px;
  outline: none;
}
input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 16px;
  height: 16px;
  background: var(--primary);
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 0 8px var(--primary-glow);
}
```

- [ ] **Step 4: 更新 `.theme-toggle` 容器**

```css
.theme-toggle {
  display: flex;
  gap: 2px;
  background: var(--glass-bg);
  padding: 3px;
  border-radius: 10px;
  border: 1px solid var(--glass-border);
}
```

- [ ] **Step 5: 更新 `.theme-opt.active`**

```css
.theme-opt.active {
  background: var(--card-hover);
  color: var(--text);
  box-shadow: 0 1px 4px var(--shadow);
}
```

- [ ] **Step 6: 更新 `.btn-reset-all`**

```css
.btn-reset-all {
  width: 100%;
  padding: 14px;
  font-size: 14px;
  font-weight: 500;
  color: var(--danger);
  border: 1px solid rgba(239, 68, 68, 0.2);
  border-radius: 12px;
  margin-top: 14px;
  transition: all 0.2s;
  opacity: 0.7;
  background: rgba(239, 68, 68, 0.05);
}
.btn-reset-all:hover {
  opacity: 1;
  background: var(--danger);
  color: #fff;
}
```

- [ ] **Step 7: 验证**

切换到设置页，确认步进器、开关、滑块、主题切换、重置按钮均为玻璃态风格。

- [ ] **Step 8: 提交**

```bash
git add resources/css/style.css
git commit -m "feat: 设置页组件改为玻璃态样式"
```

---

### Task 8: 底部导航和全局细节调整

**Files:**
- Modify: `resources/css/style.css`（bottom-nav、grain-overlay、页面 header 等）

- [ ] **Step 1: 更新 `.bottom-nav` 背景色**

```css
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--nav-bg);
  backdrop-filter: blur(20px) saturate(1.4);
  -webkit-backdrop-filter: blur(20px) saturate(1.4);
  border-top: 1px solid var(--glass-border);
  z-index: 100;
  padding: 0 20px;
}
```

- [ ] **Step 2: 更新 `.nav-btn.active` 颜色和发光**

```css
.nav-btn.active {
  color: var(--primary);
}
.nav-btn.active svg {
  filter: drop-shadow(0 0 6px var(--primary-glow));
}
```

- [ ] **Step 3: 更新页面标题字体**

```css
.page-header h2 {
  font-family: 'DM Serif Display', Georgia, serif;
  font-size: 26px;
  font-weight: 400;
  letter-spacing: 0.5px;
  color: var(--text);
}
```

- [ ] **Step 4: 移除 grain overlay 的显示**

`--grain-opacity` 已在 Task 1 中设为 0，grain overlay 已不可见。如果想彻底移除 HTML 元素，可从 `index.html` 中删除 `<div class="grain-overlay"></div>`，但保留 CSS 规则不影响功能。建议保留 HTML 以备将来恢复。

- [ ] **Step 5: 全局验证**

运行 `npm run dev`，在深色和浅色主题下分别检查三个页面：
- 计时器页：渐变环、紫粉按钮、背景光晕、玻璃态药丸
- 统计页：玻璃卡片、渐变柱状图
- 设置页：玻璃态步进器、渐变开关、带数值的滑块
- 底部导航：毛玻璃背景、紫色 active 状态

- [ ] **Step 6: 提交**

```bash
git add resources/css/style.css
git commit -m "feat: 底部导航和全局样式调整为玻璃态"
```

---

### Task 9: 最终构建和验证

- [ ] **Step 1: 构建应用**

```bash
npm run build
```

- [ ] **Step 2: 运行并全面检查**

```bash
npm run dev
```

在两个主题下逐一检查每个页面的每个组件，确认无视觉异常。

- [ ] **Step 3: 最终提交（如有遗漏修复）**

```bash
git add -A
git commit -m "feat: 完成界面重设计为现代玻璃态风格"
```
