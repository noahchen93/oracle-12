/**
 * Signals Demonstration
 */

document.addEventListener('DOMContentLoaded', function() {
    if (window.preactSignals) {
        const { signal, computed } = window.preactSignals;
        
        // Elements
        const countElement = document.getElementById('signals-count');
        const doubledElement = document.getElementById('signals-doubled');
        const squaredElement = document.getElementById('signals-squared');
        const incrementButton = document.getElementById('signals-increment');
        const decrementButton = document.getElementById('signals-decrement');
        
        if (countElement && doubledElement && squaredElement && incrementButton && decrementButton) {
            // Create signals
            const count = signal(0);
            
            // Create computed signals
            const doubled = computed(() => count.value * 2);
            const squared = computed(() => count.value * count.value);
            
            // Update DOM when signals change
            function updateUI() {
                countElement.textContent = count.value;
                doubledElement.textContent = doubled.value;
                squaredElement.textContent = squared.value;
            }
            
            // Subscribe to changes
            count.subscribe(() => {
                updateUI();
                // Add highlight animation
                highlightElement(countElement);
                highlightElement(doubledElement);
                highlightElement(squaredElement);
            });
            
            // Initialization
            updateUI();
            
            // Button handlers
            incrementButton.addEventListener('click', () => {
                count.value++;
            });
            
            decrementButton.addEventListener('click', () => {
                count.value--;
            });
        }
    }
});

function highlightElement(element) {
    element.classList.add('bg-blue-100', 'dark:bg-blue-900');
    setTimeout(() => {
        element.classList.remove('bg-blue-100', 'dark:bg-blue-900');
    }, 300);
}
