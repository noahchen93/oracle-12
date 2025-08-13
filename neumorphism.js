/**
 * Neumorphism UI Controls
 */

document.addEventListener('DOMContentLoaded', function() {
    const modeToggle = document.getElementById('neu-mode-toggle');
    const intensitySlider = document.getElementById('neu-intensity');
    const neuButton = document.querySelector('.neu-button');
    const root = document.documentElement;
    
    if (modeToggle) {
        modeToggle.addEventListener('change', function() {
            if (this.checked) {
                // Dark mode
                root.style.setProperty('--neu-bg', '#222');
                root.style.setProperty('--neu-shadow-dark', '#1a1a1a');
                root.style.setProperty('--neu-shadow-light', '#2a2a2a');
            } else {
                // Light mode
                root.style.setProperty('--neu-bg', '#f0f0f0');
                root.style.setProperty('--neu-shadow-dark', '#d0d0d0');
                root.style.setProperty('--neu-shadow-light', '#ffffff');
            }
        });
    }
    
    if (intensitySlider) {
        intensitySlider.addEventListener('input', function() {
            const intensity = this.value / 100;
            root.style.setProperty('--neu-intensity', intensity);
        });
    }
    
    if (neuButton) {
        neuButton.addEventListener('click', function() {
            this.classList.add('active');
            setTimeout(() => {
                this.classList.remove('active');
            }, 200);
        });
    }
});
