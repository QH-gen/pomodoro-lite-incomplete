'use strict';

import { Storage } from './storage.js';
import { Timer } from './timer.js';
import { Stats } from './stats.js';
import { Settings } from './settings.js';

const CIRCLE_CIRCUMFERENCE = 678.58;

// Init storage
const storage = new Storage();

// Init stats
const stats = new Stats({ storage });

// Declare settings first (circular dependency with timer)
let settings;

// Init timer with callbacks
const timer = new Timer({
  storage,
  onTick({ mode, label, timeLeft, totalTime, progress, isRunning }) {
    // Update display
    document.getElementById('timer-digits').textContent = timer.getDisplay();
    document.getElementById('timer-state').textContent = label;

    // Update ring
    const offset = CIRCLE_CIRCUMFERENCE * (1 - progress);
    document.getElementById('ring-fill').setAttribute('stroke-dashoffset', offset);
    document.getElementById('ring-glow').setAttribute('stroke-dashoffset', offset);

    // Running state
    const ringWrap = document.querySelector('.ring-wrap');
    const btnStart = document.getElementById('btn-start');
    ringWrap.classList.toggle('timer-running', isRunning);
    if (isRunning) {
      btnStart.textContent = '暂 停';
      btnStart.classList.add('running');
    } else {
      btnStart.textContent = '开 始';
      btnStart.classList.remove('running');
    }

    // Disable mode pills while running
    document.querySelectorAll('.mode-pill').forEach(pill => {
      pill.style.opacity = isRunning ? '0.4' : '';
      pill.style.cursor = isRunning ? 'not-allowed' : '';
    });
  },
  onComplete(mode) {
    if (mode === 'work') {
      // settings may not be initialized yet during timer restore
      if (settings) {
        settings.updateDailyProgress();
      }
      // Pulse animation
      const digits = document.getElementById('timer-digits');
      digits.classList.add('pulse');
      setTimeout(() => digits.classList.remove('pulse'), 600);
    }
  },
});

// Init settings (after timer, uses let assignment)
settings = new Settings({ storage, timer });

// Mode pill clicks
document.querySelectorAll('.mode-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    if (timer.isRunning) return;
    document.querySelectorAll('.mode-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    timer.setMode(pill.dataset.mode);
  });
});

// Start/pause button
document.getElementById('btn-start').addEventListener('click', () => {
  timer.toggle();
});

// Reset button
document.getElementById('btn-reset').addEventListener('click', () => {
  timer.stop();
  timer.reset();
  document.querySelectorAll('.mode-pill').forEach(p => {
    p.classList.toggle('active', p.dataset.mode === timer.mode);
  });
});

// Nav switching
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const viewName = btn.dataset.view;
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('view-' + viewName).classList.add('active');

    if (viewName === 'stats') {
      stats.render();
    }
    if (viewName === 'timer') {
      settings.updateDailyProgress();
    }
  });
});

// Initial display
settings.updateDailyProgress();
timer.reset();

// Theme init
const savedTheme = storage.getSettings().theme;
document.documentElement.setAttribute('data-theme', savedTheme);
