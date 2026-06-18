'use strict';

(function () {
  class Stats {
    constructor({ storage }) {
      this.storage = storage;
    }

    render() {
      this._updateCards();
      this._drawChart();
    }

    _updateCards() {
      const today = this.storage.getTodayRecord();
      const summary = this.storage.getStatsSummary();

      const el = (id) => document.getElementById(id);
      el('stat-today-count').textContent = today.pomodoros;
      el('stat-today-minutes').textContent = today.totalMinutes;
      el('stat-total-count').textContent = summary.totalPomodoros;
      el('stat-total-hours').textContent = (summary.totalMinutes / 60).toFixed(1);
    }

    _drawChart() {
      const canvas = document.getElementById('chart-weekly');
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);

      const w = rect.width;
      const h = rect.height;
      const days = this.storage.getRecentDays(7);
      const maxVal = Math.max(...days.map(d => d.pomodoros), 1);

      // Read CSS variables
      const styles = getComputedStyle(document.documentElement);
      const textColor = styles.getPropertyValue('--text-3').trim() || '#a89a8c';
      const primaryColor = styles.getPropertyValue('--primary').trim() || '#a67c52';
      const primaryDeep = styles.getPropertyValue('--primary-deep').trim() || '#8b6534';

      ctx.clearRect(0, 0, w, h);

      const padTop = 20;
      const padBottom = 28;
      const padLeft = 4;
      const padRight = 4;
      const chartW = w - padLeft - padRight;
      const chartH = h - padTop - padBottom;
      const barCount = 7;
      const gap = chartW * 0.15 / barCount;
      const barW = (chartW - gap * (barCount + 1)) / barCount;
      const cornerR = Math.min(barW / 3, 6);

      // Grid lines
      ctx.strokeStyle = textColor;
      ctx.globalAlpha = 0.3;
      ctx.lineWidth = 0.5;
      ctx.setLineDash([3, 3]);
      for (let i = 0; i <= 4; i++) {
        const y = padTop + (chartH / 4) * i;
        ctx.beginPath();
        ctx.moveTo(padLeft, y);
        ctx.lineTo(w - padRight, y);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      // Bars
      days.forEach((day, i) => {
        const x = padLeft + gap + i * (barW + gap);
        const barH = maxVal > 0 ? (day.pomodoros / maxVal) * chartH : 0;
        const y = padTop + chartH - barH;

        if (barH > 0) {
          const grad = ctx.createLinearGradient(x, y, x, padTop + chartH);
          grad.addColorStop(0, primaryColor);
          grad.addColorStop(1, primaryDeep);
          ctx.fillStyle = grad;

          ctx.beginPath();
          ctx.moveTo(x, padTop + chartH);
          ctx.lineTo(x, y + cornerR);
          ctx.arcTo(x, y, x + cornerR, y, cornerR);
          ctx.lineTo(x + barW - cornerR, y);
          ctx.arcTo(x + barW, y, x + barW, y + cornerR, cornerR);
          ctx.lineTo(x + barW, padTop + chartH);
          ctx.closePath();
          ctx.fill();

          // Value label
          ctx.fillStyle = primaryColor;
          ctx.font = '10px "Nunito Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(day.pomodoros, x + barW / 2, y - 4);
        }

        // Date label
        ctx.fillStyle = textColor;
        ctx.font = '10px "Nunito Sans", sans-serif';
        ctx.textAlign = 'center';
        const date = new Date(day.date + 'T00:00:00');
        ctx.fillText(`${date.getMonth() + 1}/${date.getDate()}`, x + barW / 2, h - 8);
      });
    }
  }

  window.Stats = Stats;
})();
