// settings.js — 设置页面渲染和交互
;(function () {
  'use strict'

  const inputs = {
    work: document.getElementById('setting-work'),
    short: document.getElementById('setting-short'),
    long: document.getElementById('setting-long'),
    interval: document.getElementById('setting-interval'),
    goal: document.getElementById('setting-goal'),
    auto: document.getElementById('setting-auto'),
    volume: document.getElementById('setting-volume')
  }

  const btnThemeDark = document.getElementById('btn-theme-dark')
  const btnThemeLight = document.getElementById('btn-theme-light')
  const btnResetSettings = document.getElementById('btn-reset-settings')

  function loadSettingsToUI() {
    const s = getSettings()
    inputs.work.value = s.workDuration
    inputs.short.value = s.shortBreakDuration
    inputs.long.value = s.longBreakDuration
    inputs.interval.value = s.longBreakInterval
    inputs.goal.value = s.dailyGoal
    inputs.auto.checked = s.autoSwitch
    inputs.volume.value = Math.round(s.volume * 100)
    updateThemeButtons(s.theme)
  }

  function saveFromUI() {
    saveSettings({
      workDuration: clamp(parseInt(inputs.work.value) || 25, 1, 120),
      shortBreakDuration: clamp(parseInt(inputs.short.value) || 5, 1, 60),
      longBreakDuration: clamp(parseInt(inputs.long.value) || 15, 1, 60),
      longBreakInterval: clamp(parseInt(inputs.interval.value) || 4, 1, 10),
      dailyGoal: clamp(parseInt(inputs.goal.value) || 8, 1, 20),
      autoSwitch: inputs.auto.checked,
      volume: parseInt(inputs.volume.value) / 100,
      theme: document.documentElement.getAttribute('data-theme')
    })
    if (typeof window.timerReset === 'function') window.timerReset()
    if (typeof window.timerUpdateProgress === 'function') window.timerUpdateProgress()
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val))
  }

  function updateThemeButtons(theme) {
    btnThemeDark.classList.toggle('active', theme === 'dark')
    btnThemeLight.classList.toggle('active', theme === 'light')
  }

  // 数字输入步进按钮
  document.querySelectorAll('.step-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target)
      const dir = parseInt(btn.dataset.dir)
      const min = parseInt(target.min)
      const max = parseInt(target.max)
      target.value = clamp(parseInt(target.value) + dir, min, max)
      saveFromUI()
    })
  })

  // 输入框变化
  Object.values(inputs).forEach(input => {
    if (input.type === 'checkbox' || input.type === 'range') {
      input.addEventListener('change', saveFromUI)
    } else {
      input.addEventListener('change', saveFromUI)
    }
  })

  // 音量滑块实时保存
  inputs.volume.addEventListener('input', saveFromUI)

  // 主题切换
  btnThemeDark.addEventListener('click', () => {
    document.documentElement.setAttribute('data-theme', 'dark')
    updateThemeButtons('dark')
    saveFromUI()
    if (typeof window.applyTheme === 'function') window.applyTheme('dark')
  })

  btnThemeLight.addEventListener('click', () => {
    document.documentElement.setAttribute('data-theme', 'light')
    updateThemeButtons('light')
    saveFromUI()
    if (typeof window.applyTheme === 'function') window.applyTheme('light')
  })

  // 重置设置
  btnResetSettings.addEventListener('click', () => {
    if (confirm('确定要恢复默认设置吗？')) {
      resetSettings()
      loadSettingsToUI()
      const s = getSettings()
      document.documentElement.setAttribute('data-theme', s.theme)
      if (typeof window.applyTheme === 'function') window.applyTheme(s.theme)
      if (typeof window.timerReset === 'function') window.timerReset()
      if (typeof window.timerUpdateProgress === 'function') window.timerUpdateProgress()
    }
  })

  // 初始化
  function init() {
    loadSettingsToUI()
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
})()
