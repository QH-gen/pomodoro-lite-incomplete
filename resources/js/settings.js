'use strict';

(function () {
  class Settings {
    constructor({ storage, timer }) {
      this.storage = storage;
      this.timer = timer;
      this._bindUI();
      this.loadToUI();
    }

    _bindUI() {
      // Stepper buttons - data-target contains the full element ID
      document.querySelectorAll('.step-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetId = btn.dataset.target;
          const dir = parseInt(btn.dataset.dir, 10);
          this._step(targetId, dir);
        });
      });

      // Volume slider
      const vol = document.getElementById('setting-volume');
      if (vol) {
        vol.addEventListener('input', () => this._saveFromUI());
      }

      // Auto-switch toggle
      const auto = document.getElementById('setting-auto');
      if (auto) {
        auto.addEventListener('change', () => this._saveFromUI());
      }

      // Theme switch - buttons with class .theme-btn and data-theme
      document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const theme = btn.dataset.theme;
          document.documentElement.setAttribute('data-theme', theme);
          this.storage.saveSettings({ theme });
        });
      });

      // Reset button
      const resetBtn = document.getElementById('btn-reset-settings');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          if (confirm('确定要重置所有设置吗？')) {
            this.storage.resetSettings();
            this.loadToUI();
            this.timer.reset();
          }
        });
      }
    }

    loadToUI() {
      const s = this.storage.getSettings();
      document.getElementById('setting-work').value = s.workDuration;
      document.getElementById('setting-shortBreak').value = s.shortBreakDuration;
      document.getElementById('setting-longBreak').value = s.longBreakDuration;
      document.getElementById('setting-longBreakInterval').value = s.longBreakInterval;
      document.getElementById('setting-dailyGoal').value = s.dailyGoal;
      document.getElementById('setting-auto').checked = s.autoSwitch;
      document.getElementById('setting-volume').value = Math.round(s.volume * 100);

      // Theme buttons
      document.querySelectorAll('.theme-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.theme === s.theme);
      });
      document.documentElement.setAttribute('data-theme', s.theme);
    }

    _saveFromUI() {
      const settings = {
        workDuration: this._clamp('setting-work', 1, 120),
        shortBreakDuration: this._clamp('setting-shortBreak', 1, 30),
        longBreakDuration: this._clamp('setting-longBreak', 1, 60),
        longBreakInterval: this._clamp('setting-longBreakInterval', 2, 10),
        dailyGoal: this._clamp('setting-dailyGoal', 1, 20),
        autoSwitch: document.getElementById('setting-auto').checked,
        volume: parseInt(document.getElementById('setting-volume').value, 10) / 100,
      };
      this.storage.saveSettings(settings);
      this.timer.reset();
    }

    _step(targetId, dir) {
      const input = document.getElementById(targetId);
      if (!input) return;
      const min = parseInt(input.min, 10) || 1;
      const max = parseInt(input.max, 10) || 120;
      const current = parseInt(input.value, 10) || 0;
      input.value = Math.max(min, Math.min(max, current + dir));
      this._saveFromUI();
    }

    _clamp(id, min, max) {
      const el = document.getElementById(id);
      if (!el) return min;
      const val = parseInt(el.value, 10);
      return Math.max(min, Math.min(max, isNaN(val) ? min : val));
    }

    updateDailyProgress() {
      const s = this.storage.getSettings();
      const today = this.storage.getTodayRecord();
      const pct = s.dailyGoal > 0 ? Math.min(100, (today.pomodoros / s.dailyGoal) * 100) : 0;

      const fill = document.getElementById('progress-fill');
      const count = document.getElementById('progress-count');
      if (fill) fill.style.width = `${pct}%`;
      if (count) count.textContent = `${today.pomodoros} / ${s.dailyGoal}`;
    }
  }

  window.Settings = Settings;
})();
