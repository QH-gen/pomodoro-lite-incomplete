'use strict';

(function () {
  const STORAGE_KEY = 'pomodoro-lite';

  const DEFAULT_SETTINGS = {
    workDuration: 25,
    shortBreakDuration: 5,
    longBreakDuration: 15,
    longBreakInterval: 4,
    dailyGoal: 8,
    autoSwitch: true,
    volume: 0.8,
    theme: 'light',
  };

  function getLocalDate() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  class Storage {
    constructor() {
      this._data = this._load();
    }

    _load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : {};
      } catch {
        return {};
      }
    }

    _save() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this._data));
    }

    getSettings() {
      return { ...DEFAULT_SETTINGS, ...(this._data.settings || {}) };
    }

    saveSettings(settings) {
      this._data.settings = { ...this.getSettings(), ...settings };
      this._save();
    }

    resetSettings() {
      this._data.settings = { ...DEFAULT_SETTINGS };
      this._save();
      return this.getSettings();
    }

    _ensureHistory() {
      if (!Array.isArray(this._data.history)) {
        this._data.history = [];
      }
    }

    addPomodoro(minutes) {
      this._ensureHistory();
      const today = getLocalDate();
      let record = this._data.history.find(r => r.date === today);
      if (!record) {
        record = { date: today, pomodoros: 0, totalMinutes: 0 };
        this._data.history.push(record);
      }
      record.pomodoros += 1;
      record.totalMinutes += minutes;
      if (this._data.history.length > 90) {
        this._data.history = this._data.history.slice(-90);
      }
      this._save();
    }

    getTodayRecord() {
      this._ensureHistory();
      const today = getLocalDate();
      return this._data.history.find(r => r.date === today) || { date: today, pomodoros: 0, totalMinutes: 0 };
    }

    getStatsSummary() {
      this._ensureHistory();
      let totalPomodoros = 0;
      let totalMinutes = 0;
      for (const r of this._data.history) {
        totalPomodoros += r.pomodoros;
        totalMinutes += r.totalMinutes;
      }
      return { totalPomodoros, totalMinutes };
    }

    getRecentDays(n) {
      this._ensureHistory();
      const result = [];
      for (let i = n - 1; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const record = this._data.history.find(r => r.date === dateStr);
        result.push({
          date: dateStr,
          pomodoros: record ? record.pomodoros : 0,
          totalMinutes: record ? record.totalMinutes : 0,
        });
      }
      return result;
    }

    saveTimerState(state) {
      this._data.timerState = state;
      this._save();
    }

    getTimerState() {
      return this._data.timerState || null;
    }

    clearTimerState() {
      delete this._data.timerState;
      this._save();
    }

    savePomodoroCount(count) {
      this._data.pomodoroCount = count;
      this._data.pomodoroCountDate = getLocalDate();
      this._save();
    }

    getPomodoroCount() {
      const today = getLocalDate();
      if (this._data.pomodoroCountDate === today) {
        return this._data.pomodoroCount || 0;
      }
      return 0;
    }
  }

  window.Storage = Storage;
})();
