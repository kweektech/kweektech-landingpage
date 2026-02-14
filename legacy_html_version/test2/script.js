const canvas = document.getElementById('light-streaks');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Streak {
    constructor() {
        this.init();
    }

    init() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.height = Math.random() * 300 + 100;
        this.width = 1.5;
        this.speed = Math.random() * 0.5 + 0.1;
        this.alpha = 0;
        this.maxAlpha = Math.random() * 0.5;
        this.growing = true;
    }

    draw() {
        ctx.beginPath();
        const gradient = ctx.createLinearGradient(this.x, this.y, this.x, this.y + this.height);
        gradient.addColorStop(0, 'transparent');
        gradient.addColorStop(0.5, `rgba(168, 85, 247, ${this.alpha})`);
        gradient.addColorStop(1, 'transparent');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    update() {
        if (this.growing) {
            this.alpha += 0.005;
            if (this.alpha >= this.maxAlpha) this.growing = false;
        } else {
            this.alpha -= 0.005;
            if (this.alpha <= 0) this.init();
        }
        this.y -= this.speed; // Slow upward movement
    }
}

const streaks = Array.from({ length: 40 }, () => new Streak());

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    streaks.forEach(s => {
        s.update();
        s.draw();
    });
    requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

animate();