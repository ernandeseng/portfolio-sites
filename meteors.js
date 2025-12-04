// ============================================
// METEORS EFFECT - HERO SECTION
// Creates falling meteors animation
// ============================================

function createMeteorsEffect() {
    // Create meteors container if it doesn't exist
    const heroSection = document.querySelector('#hero');
    const heroBgElements = document.querySelector('.hero-bg-elements');

    if (!heroSection || !heroBgElements) {
        console.warn('Hero section not found for meteors effect');
        return;
    }

    // Create meteors container
    let meteorsContainer = document.querySelector('.meteors-container');
    if (!meteorsContainer) {
        meteorsContainer = document.createElement('div');
        meteorsContainer.classList.add('meteors-container');
        heroBgElements.appendChild(meteorsContainer);
    }

    // Configuration
    const numberOfMeteors = 25; // Number of meteors
    const variants = ['', 'variant-purple', 'variant-pink']; // Color variants

    // Create meteors
    for (let i = 0; i < numberOfMeteors; i++) {
        const meteor = document.createElement('span');
        meteor.classList.add('meteor');

        // Randomly assign color variant
        const randomVariant = variants[Math.floor(Math.random() * variants.length)];
        if (randomVariant) {
            meteor.classList.add(randomVariant);
        }

        // Random horizontal position
        const leftPosition = Math.floor(Math.random() * 800) - 400; // -400px to 400px
        meteor.style.left = leftPosition + 'px';

        // Random animation delay (stagger the meteors)
        const animationDelay = Math.random() * 0.8 + 0.2; // 0.2s to 1.0s
        meteor.style.animationDelay = animationDelay + 's';

        // Random animation duration (vary the speed)
        const animationDuration = Math.floor(Math.random() * 8) + 3; // 3s to 10s
        meteor.style.animationDuration = animationDuration + 's';

        // Add to container
        meteorsContainer.appendChild(meteor);
    }

    console.log('✨ Meteors effect created with', numberOfMeteors, 'meteors');
}

// Initialize meteors when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createMeteorsEffect);
} else {
    createMeteorsEffect();
}

// Export for manual initialization if needed
window.createMeteorsEffect = createMeteorsEffect;
