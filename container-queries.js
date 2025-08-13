/**
 * Container Queries Demo
 */

document.addEventListener('DOMContentLoaded', function() {
    const containerSizeSlider = document.getElementById('container-size');
    const containerDemo = document.getElementById('container-demo-wrapper');
    const containerSizeDisplay = document.getElementById('container-size-display');
    
    if (containerSizeSlider && containerDemo && containerSizeDisplay) {
        containerSizeSlider.addEventListener('input', function() {
            const size = this.value;
            containerDemo.style.width = `${size}px`;
            containerSizeDisplay.textContent = `${size}px`;
        });
        
        // Initialize with default value
        containerDemo.style.width = `${containerSizeSlider.value}px`;
        containerSizeDisplay.textContent = `${containerSizeSlider.value}px`;
    }
});
