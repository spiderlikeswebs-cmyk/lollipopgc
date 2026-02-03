document.addEventListener('DOMContentLoaded', () => {
    createParticles();
});

function createParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 20; // Number of floating bubbles
    
    const colors = ['#FFD1DC', '#E0BBE4', '#957DAD', '#D291BC', '#b5e2fa', '#ffffff'];

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Randomize properties
        const size = Math.random() * 40 + 20; // 20px to 60px
        const posX = Math.random() * 100; // 0% to 100%
        const delay = Math.random() * 10; // 0s to 10s delay
        const duration = Math.random() * 15 + 10; // 10s to 25s duration
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // Apply styles
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.background = color;
        
        // Add minimal blur to some particles for depth
        if (Math.random() > 0.5) {
            particle.style.filter = 'blur(2px)';
        }

        container.appendChild(particle);
    }
}
