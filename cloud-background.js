/**
 * Animated Cloud Background Effect
 * Creates a mesmerizing cloud-like effect with swirling colors
 */

class CloudBackground {
    constructor(canvas, options = {}) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');

        // Configuration
        this.config = {
            blobCount: options.blobCount || 5,
            colors: options.colors || [
                'rgba(147, 51, 234, 0.3)',  // Purple
                'rgba(59, 130, 246, 0.3)',  // Blue
                'rgba(16, 185, 129, 0.3)',  // Green
                'rgba(236, 72, 153, 0.3)',  // Pink
                'rgba(251, 146, 60, 0.3)'   // Orange
            ],
            minSpeed: options.minSpeed || 0.2,
            maxSpeed: options.maxSpeed || 0.5,
            minRadius: options.minRadius || 150,
            maxRadius: options.maxRadius || 300,
            blur: options.blur || 40
        };

        this.blobs = [];
        this.animationId = null;

        this.init();
    }

    init() {
        this.resize();
        this.createBlobs();
        this.animate();

        // Handle window resize
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createBlobs() {
        this.blobs = [];

        for (let i = 0; i < this.config.blobCount; i++) {
            this.blobs.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                radius: this.config.minRadius + Math.random() * (this.config.maxRadius - this.config.minRadius),
                color: this.config.colors[i % this.config.colors.length],
                vx: (Math.random() - 0.5) * (this.config.maxSpeed - this.config.minSpeed) + this.config.minSpeed,
                vy: (Math.random() - 0.5) * (this.config.maxSpeed - this.config.minSpeed) + this.config.minSpeed,
                angle: Math.random() * Math.PI * 2,
                angleSpeed: (Math.random() - 0.5) * 0.02
            });
        }
    }

    updateBlobs() {
        this.blobs.forEach(blob => {
            // Update position
            blob.x += blob.vx;
            blob.y += blob.vy;

            // Update movement angle for organic motion
            blob.angle += blob.angleSpeed;
            blob.vx = Math.cos(blob.angle) * this.config.maxSpeed;
            blob.vy = Math.sin(blob.angle) * this.config.maxSpeed;

            // Bounce off edges with smooth transition
            if (blob.x < -blob.radius) blob.x = this.canvas.width + blob.radius;
            if (blob.x > this.canvas.width + blob.radius) blob.x = -blob.radius;
            if (blob.y < -blob.radius) blob.y = this.canvas.height + blob.radius;
            if (blob.y > this.canvas.height + blob.radius) blob.y = -blob.radius;
        });
    }

    drawBlobs() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Apply blur filter
        this.ctx.filter = `blur(${this.config.blur}px)`;

        // Draw each blob
        this.blobs.forEach(blob => {
            const gradient = this.ctx.createRadialGradient(
                blob.x, blob.y, 0,
                blob.x, blob.y, blob.radius
            );

            gradient.addColorStop(0, blob.color);
            gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.arc(blob.x, blob.y, blob.radius, 0, Math.PI * 2);
            this.ctx.fill();
        });

        // Reset filter
        this.ctx.filter = 'none';
    }

    animate() {
        this.updateBlobs();
        this.drawBlobs();
        this.animationId = requestAnimationFrame(() => this.animate());
    }

    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        window.removeEventListener('resize', () => this.resize());
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CloudBackground;
}
