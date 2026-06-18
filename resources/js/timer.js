'use strict';

(function () {
  const CIRCLE_CIRCUMFERENCE = 678.58;

  const MODE_LABELS = {
    work: '专注中',
    shortBreak: '短休息',
    longBreak: '长休息',
  };

  class Timer {
    constructor({ storage, onTick, onComplete }) {
      this.storage = storage;
      this.onTick = onTick;
      this.onComplete = onComplete;

      this.mode = 'work';
      this.isRunning = false;
      this.timeLeft = 0;
      this.totalTime = 0;
      this._intervalId = null;
      this._startedAt = null;
      this._pausedRemaining = null;

      this._restoreState();
    }

    get settings() {
      return this.storage.getSettings();
    }

    _getModeSeconds(mode) {
      const s = this.settings;
      switch (mode) {
        case 'work': return s.workDuration * 60;
        case 'shortBreak': return s.shortBreakDuration * 60;
        case 'longBreak': return s.longBreakDuration * 60;
        default: return s.workDuration * 60;
      }
    }

    _restoreState() {
      const saved = this.storage.getTimerState();
      if (saved && saved.startedAt) {
        const elapsed = Math.floor((Date.now() - saved.startedAt) / 1000);
        const remaining = saved.timeLeft - elapsed;
        if (remaining > 0) {
          this.mode = saved.mode;
          this.timeLeft = remaining;
          this.totalTime = this._getModeSeconds(this.mode);
          this._notify();
          return;
        }
      }
      this.reset();
    }

    reset() {
      this.stop();
      this.totalTime = this._getModeSeconds(this.mode);
      this.timeLeft = this.totalTime;
      this._notify();
    }

    setMode(mode) {
      if (this.isRunning) return;
      this.mode = mode;
      this.reset();
    }

    start() {
      if (this.isRunning) return;
      this.isRunning = true;
      this._startedAt = Date.now();
      this._pausedRemaining = this.timeLeft;

      this._intervalId = setInterval(() => {
        const elapsed = Math.floor((Date.now() - this._startedAt) / 1000);
        this.timeLeft = Math.max(0, this._pausedRemaining - elapsed);
        this._notify();

        if (this.timeLeft <= 0) {
          this._complete();
        }
      }, 250);

      this._saveState();
      this._notify();
    }

    pause() {
      if (!this.isRunning) return;
      this.isRunning = false;
      clearInterval(this._intervalId);
      this._intervalId = null;

      const elapsed = Math.floor((Date.now() - this._startedAt) / 1000);
      this.timeLeft = Math.max(0, this._pausedRemaining - elapsed);
      this._pausedRemaining = null;
      this._startedAt = null;

      this._saveState();
      this._notify();
    }

    toggle() {
      if (this.isRunning) this.pause();
      else this.start();
    }

    stop() {
      this.isRunning = false;
      if (this._intervalId) {
        clearInterval(this._intervalId);
        this._intervalId = null;
      }
      this._startedAt = null;
      this._pausedRemaining = null;
      this.storage.clearTimerState();
    }

    _complete() {
      this.stop();

      if (this.mode === 'work') {
        this.storage.addPomodoro(this.settings.workDuration);
        const count = this.storage.getPomodoroCount() + 1;
        this.storage.savePomodoroCount(count);
      }

      this._playSound();

      if (this.onComplete) {
        this.onComplete(this.mode);
      }

      this._autoSwitch();
    }

    _autoSwitch() {
      if (!this.settings.autoSwitch) return;

      if (this.mode === 'work') {
        const count = this.storage.getPomodoroCount();
        if (count % this.settings.longBreakInterval === 0) {
          this.mode = 'longBreak';
        } else {
          this.mode = 'shortBreak';
        }
      } else {
        this.mode = 'work';
      }

      this.reset();
      this.start();
    }

    _playSound() {
      try {
        const audio = new Audio('sounds/notification.mp3');
        audio.volume = this.settings.volume;
        audio.play().catch(() => {});
      } catch {}
    }

    _saveState() {
      if (this.isRunning) {
        this.storage.saveTimerState({
          mode: this.mode,
          timeLeft: this.timeLeft,
          startedAt: this._startedAt,
        });
      } else {
        this.storage.clearTimerState();
      }
    }

    _notify() {
      const progress = this.totalTime > 0 ? (this.totalTime - this.timeLeft) / this.totalTime : 0;
      if (this.onTick) {
        this.onTick({
          mode: this.mode,
          label: MODE_LABELS[this.mode],
          timeLeft: this.timeLeft,
          totalTime: this.totalTime,
          progress,
          isRunning: this.isRunning,
        });
      }
    }

    getDisplay() {
      const m = Math.floor(this.timeLeft / 60);
      const s = this.timeLeft % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
  }

  window.Timer = Timer;
})();
