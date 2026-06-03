// storage.js — localStorage 读写封装
const STORAGE_KEY = 'pomodoro-lite'

const DEFAULT_SETTINGS = {
  workDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  dailyGoal: 8,
  autoSwitch: true,
  volume: 0.8,
  theme: 'dark'
}

function getLocalDate(date) {
  const d = date || new Date()
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {
    console.warn('Failed to load data:', e)
  }
  return { settings: { ...DEFAULT_SETTINGS }, history: [] }
}

function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (e) {
    console.warn('Failed to save data:', e)
  }
}

function getSettings() {
  return { ...DEFAULT_SETTINGS, ...loadData().settings }
}

function saveSettings(settings) {
  const data = loadData()
  data.settings = { ...DEFAULT_SETTINGS, ...settings }
  saveData(data)
}

function getHistory() {
  return loadData().history || []
}

function addPomodoro(workMinutes) {
  const data = loadData()
  const today = getLocalDate()
  const history = data.history || []

  const existing = history.find(h => h.date === today)
  if (existing) {
    existing.pomodoros += 1
    existing.totalMinutes += workMinutes
  } else {
    history.push({ date: today, pomodoros: 1, totalMinutes: workMinutes })
  }

  // 保留最近 90 天
  data.history = history.slice(-90)
  saveData(data)
}

function getTodayRecord() {
  const today = getLocalDate()
  const history = getHistory()
  return history.find(h => h.date === today) || { date: today, pomodoros: 0, totalMinutes: 0 }
}

function getRecentDays(days) {
  const history = getHistory()
  const result = []
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const dateStr = getLocalDate(d)
    const record = history.find(h => h.date === dateStr)
    result.push({
      date: dateStr,
      label: `${d.getMonth() + 1}/${d.getDate()}`,
      pomodoros: record ? record.pomodoros : 0,
      totalMinutes: record ? record.totalMinutes : 0
    })
  }
  return result
}

function getStatsSummary() {
  const history = getHistory()
  const today = getTodayRecord()
  const totalPomodoros = history.reduce((sum, h) => sum + h.pomodoros, 0)
  const totalMinutes = history.reduce((sum, h) => sum + h.totalMinutes, 0)
  return {
    todayPomodoros: today.pomodoros,
    todayMinutes: today.totalMinutes,
    totalPomodoros,
    totalMinutes
  }
}

function resetSettings() {
  saveSettings({ ...DEFAULT_SETTINGS })
}
