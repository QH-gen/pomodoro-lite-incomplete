// app.js — 入口，Tab 导航，主题管理
;(function () {
  'use strict'

  // ===== Tab 导航 =====
  const tabs = document.querySelectorAll('.tab')
  const views = document.querySelectorAll('.view')

  function switchTab(name) {
    tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === name))
    views.forEach(v => v.classList.toggle('active', v.id === `view-${name}`))
    // 切换到统计时刷新图表
    if (name === 'stats' && typeof window.renderStats === 'function') {
      window.renderStats()
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab))
  })

  // ===== 主题管理 =====
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme)
  }

  function initTheme() {
    const settings = getSettings()
    applyTheme(settings.theme)
  }

  // 暴露给 settings.js 使用
  window.applyTheme = applyTheme

  // ===== 初始化 =====
  function init() {
    initTheme()
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
})()
