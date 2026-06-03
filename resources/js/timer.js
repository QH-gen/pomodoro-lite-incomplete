// timer.js — 计时器核心逻辑
;(function () {
  'use strict'

  let mode = 'work'
  let timeLeft = 0
  let isRunning = false
  let intervalId = null
  let pomodoroCount = 0

  const timerDisplay = document.getElementById('timer-time')
  const btnStart = document.getElementById('btn-start')
  const btnReset = document.getElementById('btn-reset')
  const modeBtns = document.querySelectorAll('.mode-btn')
  const progressText = document.getElementById('progress-text')
  const progressFill = document.getElementById('progress-fill')

  function getDuration(m) {
    const s = getSettings()
    if (m === 'work') return s.workDuration * 60
    if (m === 'shortBreak') return s.shortBreakDuration * 60
    return s.longBreakDuration * 60
  }

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0')
  }

  function updateDisplay() {
    timerDisplay.textContent = formatTime(timeLeft)
  }

  function updateProgress() {
    const settings = getSettings()
    const today = getTodayRecord()
    const count = today.pomodoros
    const goal = settings.dailyGoal
    progressText.textContent = `${count} / ${goal}`
    progressFill.style.width = Math.min(100, (count / goal) * 100) + '%'
  }

  function setMode(m) {
    if (isRunning) return
    mode = m
    timeLeft = getDuration(m)
    updateDisplay()
    modeBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.mode === m))
  }

  function playSound() {
    const settings = getSettings()
    if (settings.volume <= 0) return
    try {
      const audio = new Audio('sounds/notification.mp3')
      audio.volume = settings.volume
      audio.play().catch(() => {})
    } catch (e) {}
  }

  function onTimerComplete() {
    isRunning = false
    clearInterval(intervalId)
    intervalId = null
    btnStart.textContent = '开始'
    playSound()

    if (mode === 'work') {
      const settings = getSettings()
      addPomodoro(settings.workDuration)
      pomodoroCount++
      updateProgress()

      if (settings.autoSwitch) {
        if (pomodoroCount % settings.longBreakInterval === 0) {
          setMode('longBreak')
        } else {
          setMode('shortBreak')
        }
        start()
      }
    } else {
      const settings = getSettings()
      if (settings.autoSwitch) {
        setMode('work')
        start()
      }
    }
  }

  function tick() {
    if (timeLeft <= 0) {
      onTimerComplete()
      return
    }
    timeLeft--
    updateDisplay()
  }

  function start() {
    if (isRunning) return
    isRunning = true
    btnStart.textContent = '暂停'
    intervalId = setInterval(tick, 1000)
  }

  function pause() {
    isRunning = false
    clearInterval(intervalId)
    intervalId = null
    btnStart.textContent = '继续'
  }

  function reset() {
    isRunning = false
    clearInterval(intervalId)
    intervalId = null
    timeLeft = getDuration(mode)
    updateDisplay()
    btnStart.textContent = '开始'
  }

  // ===== 事件绑定 =====
  btnStart.addEventListener('click', () => {
    if (isRunning) pause()
    else start()
  })

  btnReset.addEventListener('click', reset)

  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode))
  })

  // ===== 初始化 =====
  function init() {
    timeLeft = getDuration('work')
    updateDisplay()
    updateProgress()
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }

  // 暴露给其他模块
  window.timerReset = reset
  window.timerUpdateProgress = updateProgress
})()
