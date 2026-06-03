// stats.js — 统计页面 + Canvas 柱状图
;(function () {
  'use strict'

  const canvas = document.getElementById('chart-weekly')
  const ctx = canvas.getContext('2d')

  function renderStats() {
    renderSummary()
    renderChart()
  }

  function renderSummary() {
    const summary = getStatsSummary()
    document.getElementById('stat-today-count').textContent = summary.todayPomodoros
    document.getElementById('stat-today-time').textContent = summary.todayMinutes
    document.getElementById('stat-total-count').textContent = summary.totalPomodoros
    document.getElementById('stat-total-time').textContent = summary.totalMinutes
  }

  function renderChart() {
    const days = getRecentDays(7)
    const maxVal = Math.max(...days.map(d => d.pomodoros), 1)

    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)

    const w = rect.width
    const h = rect.height
    const padding = { top: 16, right: 16, bottom: 32, left: 32 }
    const chartW = w - padding.left - padding.right
    const chartH = h - padding.top - padding.bottom

    ctx.clearRect(0, 0, w, h)

    const style = getComputedStyle(document.documentElement)
    const textColor = style.getPropertyValue('--text-3').trim()
    const barColor = style.getPropertyValue('--primary').trim()
    const accentColor = style.getPropertyValue('--accent').trim()
    const gridColor = style.getPropertyValue('--border').trim()

    const ySteps = 4
    ctx.strokeStyle = gridColor
    ctx.lineWidth = 1
    ctx.setLineDash([4, 4])
    for (let i = 0; i <= ySteps; i++) {
      const y = padding.top + (chartH / ySteps) * i
      ctx.beginPath()
      ctx.moveTo(padding.left, y)
      ctx.lineTo(w - padding.right, y)
      ctx.stroke()
    }
    ctx.setLineDash([])

    ctx.fillStyle = textColor
    ctx.font = '11px "Noto Sans SC", sans-serif'
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'
    for (let i = 0; i <= ySteps; i++) {
      const val = Math.round(maxVal - (maxVal / ySteps) * i)
      const y = padding.top + (chartH / ySteps) * i
      ctx.fillText(String(val), padding.left - 8, y)
    }

    const barGap = 12
    const barWidth = (chartW - barGap * (days.length + 1)) / days.length

    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    days.forEach((day, i) => {
      const x = padding.left + barGap + i * (barWidth + barGap)
      const barH = (day.pomodoros / maxVal) * chartH
      const y = padding.top + chartH - barH

      const grad = ctx.createLinearGradient(x, y, x, padding.top + chartH)
      grad.addColorStop(0, barColor)
      grad.addColorStop(1, accentColor)
      ctx.fillStyle = grad
      ctx.beginPath()
      const radius = 4
      if (barH > 0) {
        ctx.moveTo(x, y + radius)
        ctx.arcTo(x, y, x + barWidth, y, radius)
        ctx.arcTo(x + barWidth, y, x + barWidth, y + barH, radius)
        ctx.lineTo(x + barWidth, padding.top + chartH)
        ctx.lineTo(x, padding.top + chartH)
        ctx.closePath()
        ctx.fill()
      }

      ctx.fillStyle = textColor
      ctx.font = '11px "Noto Sans SC", sans-serif'
      ctx.fillText(day.label, x + barWidth / 2, padding.top + chartH + 8)
    })

    days.forEach((day, i) => {
      if (day.pomodoros > 0) {
        const x = padding.left + barGap + i * (barWidth + barGap)
        const barH = (day.pomodoros / maxVal) * chartH
        const y = padding.top + chartH - barH
        ctx.fillStyle = barColor
        ctx.font = 'bold 11px "Noto Sans SC", sans-serif'
        ctx.textBaseline = 'bottom'
        ctx.fillText(String(day.pomodoros), x + barWidth / 2, y - 4)
      }
    })
  }

  window.renderStats = renderStats
})()
