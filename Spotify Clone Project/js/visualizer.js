export class Visualizer {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.animationId = null;
    this.isPlaying = false;
    this.bars = 32;
  }

  start() {
    this.isPlaying = true;
    this.animate();
  }

  stop() {
    this.isPlaying = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    this.clear();
  }

  animate() {
    if (!this.isPlaying) return;

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    const barWidth = this.canvas.width / this.bars;
    const gap = 2;

    for (let i = 0; i < this.bars; i++) {
      const barHeight = Math.random() * this.canvas.height * 0.8 + this.canvas.height * 0.1;
      const x = i * barWidth;
      const y = this.canvas.height - barHeight;

      const gradient = this.ctx.createLinearGradient(0, y, 0, this.canvas.height);
      gradient.addColorStop(0, '#1DB954');
      gradient.addColorStop(1, '#1A91FF');

      this.ctx.fillStyle = gradient;
      this.ctx.fillRect(x + gap / 2, y, barWidth - gap, barHeight);
    }

    this.animationId = requestAnimationFrame(() => this.animate());
  }

  clear() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }
}