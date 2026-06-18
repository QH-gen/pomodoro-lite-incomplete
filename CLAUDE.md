# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目简介

pomodoro-lite 是一个轻量番茄钟桌面应用，基于 Neutralinojs v6.8.0，前端为纯原生 HTML/CSS/JS（无框架、无打包工具）。

## 常用命令

```bash
npm install        # 安装依赖（仅 @neutralinojs/neu CLI）
npm run dev        # 开发模式运行（neu run）
npm run build      # 构建发布包（neu build），输出到 dist/pomodoro-lite/
```

无自动化测试，测试方式为手动运行验证。

## 架构概览

单页三视图应用（Timer / Stats / Settings），通过底部导航切换。JS 文件以 `<script>` 标签按顺序加载，均采用 IIFE + `'use strict'` 模式，通过 `window` 全局属性暴露类。

### 模块加载顺序与职责

1. **`resources/js/storage.js`** — `window.Storage`，数据层，封装 localStorage（key: `pomodoro-lite`）。提供设置读写、历史记录（保留 90 天）、统计汇总、计时器状态持久化、pomodoroCount 持久化。
2. **`resources/js/timer.js`** — `window.Timer`，计时器核心，基于 `Date.now()` 精准计时（每 250ms 轮询）。处理开始/暂停/重置、模式切换（work/shortBreak/longBreak）、自动切换、完成提示音。通过 `onTick` 和 `onComplete` 回调通知 UI。
3. **`resources/js/stats.js`** — `window.Stats`，统计页渲染，Canvas 2D 柱状图（最近 7 天），焦糖色渐变。
4. **`resources/js/settings.js`** — `window.Settings`，设置页 UI 绑定，步进器、音量滑块、主题切换、重置按钮、每日进度更新。
5. **`resources/js/app.js`** — 入口，从 `window` 读取各类并组装，绑定导航和计时器操作事件。

### 模块间通信

通过构造函数注入依赖和回调：
- `app.js` 创建 `Storage` → 传入 `Timer`、`Stats`、`Settings`
- `Timer` 通过 `onTick`/`onComplete` 回调通知 `app.js`
- `Settings` 持有 `Storage` 和 `Timer` 引用，通过方法调用通信
- `let settings` 延迟赋值解决 `Timer` ↔ `Settings` 循环依赖

### 样式

`resources/css/style.css` — 全部样式，暖棕/焦糖色调，使用 CSS 自定义属性（design tokens）实现深色/浅色主题切换（`data-theme` 属性在 `<html>` 上）。字体：Fraunces（显示）+ Nunito Sans（UI）+ Noto Sans SC（中文）。

### 配置

- `neutralino.config.json` — Neutralinojs 应用配置（窗口 480x720，可调整大小，最小 360x500，`enableNativeAPI: false`）
- 应用 ID: `com.pomodoro.lite`

## 注意事项

- 无 npm 运行时依赖，所有前端代码为原生 JS，无模块系统（ES modules）、无 TypeScript 编译
- Neutralinojs webview 不支持 ES Modules，必须使用 IIFE + `<script>` 标签加载
- `resources/js/neutralino.js` 和 `neutralino.d.ts` 是 Neutralinojs 客户端库（v6.8.0），不要手动修改
- 图标生成使用 `gen_icon.ps1`（PowerShell + System.Drawing）
- 提交信息使用中文，格式参照 conventional commits（如 `feat: 添加统计模块`）
