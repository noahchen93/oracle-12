/**
 * HTMX Demonstration
 */

document.addEventListener('DOMContentLoaded', function() {
    // Since we can't use real HTMX requests in a static demo,
    // we'll simulate the behavior of HTMX using event listeners
    
    const htmxButtons = document.querySelectorAll('[hx-trigger="click"]');
    
    htmxButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Parse HTMX attributes
            const url = this.getAttribute('hx-get');
            const targetSelector = this.getAttribute('hx-target');
            const swapMethod = this.getAttribute('hx-swap') || 'innerHTML';
            
            if (url && targetSelector) {
                const target = document.querySelector(targetSelector);
                
                if (target) {
                    // Create and dispatch a custom event to simulate htmx request
                    const event = new CustomEvent('htmx:configRequest', {
                        detail: {
                            path: url,
                            verb: 'get',
                            target: target
                        },
                        cancelable: true
                    });
                    
                    document.dispatchEvent(event);
                }
            }
        });
    });
});
