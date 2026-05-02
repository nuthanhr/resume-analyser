// particles.js - Dynamic Particle System reacting to Company Gravity Zones

const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];

// Default Config
let particleConfig = {
    count: 80,
    connectionDistance: 150,
    maxSpeed: 0.5,
    colors: ['#00f3ff', '#bc13fe', '#0047ff', '#ffffff']
};

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * particleConfig.maxSpeed * 2;
        this.vy = (Math.random() - 0.5) * particleConfig.maxSpeed * 2;
        this.radius = Math.random() * 2 + 1;
        this.color = particleConfig.colors[Math.floor(Math.random() * particleConfig.colors.length)];
        this.opacity = Math.random() * 0.5 + 0.1;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.fill();
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < particleConfig.count; i++) {
        particles.push(new Particle());
    }
}

function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < particleConfig.connectionDistance) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                
                const opacity = 1 - (distance / particleConfig.connectionDistance);
                ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.15})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    ctx.shadowBlur = 0;
    drawConnections();

    for (let particle of particles) {
        particle.update();
        particle.draw();
    }
    requestAnimationFrame(animate);
}

// Function to update particles based on selected company
window.updateParticleTheme = function(companyId) {
    switch(companyId) {
        case 'google':
            particleConfig.colors = ['#4285F4', '#DB4437', '#F4B400', '#0F9D58'];
            particleConfig.maxSpeed = 0.6;
            break;
        case 'microsoft':
            particleConfig.colors = ['#F25022', '#7FBA00', '#00A4EF', '#FFB900'];
            particleConfig.maxSpeed = 0.4;
            break;
        case 'apple':
            particleConfig.colors = ['#ffffff', '#e2e8f0', '#94a3b8'];
            particleConfig.maxSpeed = 0.2; // Slow, minimal
            break;
        case 'oracle':
            particleConfig.colors = ['#f80000', '#ff4d4d', '#ffffff'];
            particleConfig.maxSpeed = 0.7; // Fast energy
            break;
        case 'amazon':
            particleConfig.colors = ['#ffaa00', '#ff9900', '#ffffff'];
            particleConfig.maxSpeed = 0.5;
            break;
        case 'meta':
            particleConfig.colors = ['#0047ff', '#bc13fe', '#8a2be2'];
            particleConfig.maxSpeed = 0.5;
            break;
        default:
            particleConfig.colors = ['#00f3ff', '#bc13fe', '#0047ff', '#ffffff'];
    }
    
    // Re-initialize to apply new colors
    initParticles();
}

// Particle Explosion Effect
window.triggerExplosion = function() {
    for (let p of particles) {
        p.vx = (Math.random() - 0.5) * 15;
        p.vy = (Math.random() - 0.5) * 15;
    }
    setTimeout(() => {
        // Restore normal speed over time
        for (let p of particles) {
            p.vx *= 0.1;
            p.vy *= 0.1;
        }
    }, 1000);
}

initParticles();
animate();
