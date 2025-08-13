document.addEventListener('DOMContentLoaded', function() {
    // Language switching
    const enLangButton = document.getElementById('en-lang');
    const zhLangButton = document.getElementById('zh-lang');
    const enElements = document.querySelectorAll('.lang-en');
    const zhElements = document.querySelectorAll('.lang-zh');

    enLangButton.addEventListener('click', function() {
        enElements.forEach(el => el.classList.remove('hidden'));
        zhElements.forEach(el => el.classList.add('hidden'));
    });

    zhLangButton.addEventListener('click', function() {
        enElements.forEach(el => el.classList.add('hidden'));
        zhElements.forEach(el => el.classList.remove('hidden'));
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Showcase CTA button
    const showcaseCta = document.getElementById('showcase-cta');
    if (showcaseCta) {
        showcaseCta.addEventListener('click', function() {
            const aiDrivenSection = document.getElementById('ai-driven-design');
            if (aiDrivenSection) {
                window.scrollTo({
                    top: aiDrivenSection.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    }

    // AI-Driven Design Demo
    const generateUiBtn = document.getElementById('generate-ui-btn');
    const aiPrompt = document.getElementById('ai-prompt');
    const aiUiOutput = document.getElementById('ai-ui-output');

    if (generateUiBtn && aiPrompt && aiUiOutput) {
        generateUiBtn.addEventListener('click', function() {
            const prompt = aiPrompt.value.trim();
            
            if (prompt) {
                // Show loading state
                generateUiBtn.disabled = true;
                aiUiOutput.classList.remove('hidden');
                aiUiOutput.innerHTML = '<div class="flex items-center justify-center h-full"><div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>';
                
                // Simulate AI processing delay
                setTimeout(() => {
                    generateUIFromPrompt(prompt)
                        .then(html => {
                            aiUiOutput.innerHTML = html;
                            generateUiBtn.disabled = false;
                        })
                        .catch(error => {
                            aiUiOutput.innerHTML = `<div class="text-red-500">Error: ${error.message}</div>`;
                            generateUiBtn.disabled = false;
                        });
                }, 1500);
            }
        });
    }

    // Simulate AI-generated UI based on prompt
    function generateUIFromPrompt(prompt) {
        return new Promise((resolve) => {
            // This is a simplified simulation of AI-generated UI
            let html = '';
            const lowercasePrompt = prompt.toLowerCase();
            
            if (lowercasePrompt.includes('login') || lowercasePrompt.includes('sign in')) {
                html = `
                <div class="${lowercasePrompt.includes('dark') ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'} p-6 rounded-lg ${lowercasePrompt.includes('shadow') ? 'shadow-lg' : ''}">
                    <h2 class="text-2xl font-bold mb-6">Sign In</h2>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium mb-1">Email</label>
                            <input type="email" class="w-full px-4 py-2 ${lowercasePrompt.includes('round') ? 'rounded-lg' : 'rounded'} border bg-opacity-10 bg-white border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-1">Password</label>
                            <input type="password" class="w-full px-4 py-2 ${lowercasePrompt.includes('round') ? 'rounded-lg' : 'rounded'} border bg-opacity-10 bg-white border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        </div>
                        <div class="flex items-center justify-between">
                            <div class="flex items-center">
                                <input type="checkbox" id="remember" class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                                <label for="remember" class="ml-2 block text-sm">Remember me</label>
                            </div>
                            <a href="#" class="text-sm text-blue-600 hover:underline">Forgot password?</a>
                        </div>
                        <button class="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium ${lowercasePrompt.includes('round') ? 'rounded-lg' : 'rounded'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">Sign In</button>
                    </div>
                </div>
                `;
            } else if (lowercasePrompt.includes('card') || lowercasePrompt.includes('product')) {
                html = `
                <div class="${lowercasePrompt.includes('dark') ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'} ${lowercasePrompt.includes('shadow') ? 'shadow-lg' : ''} ${lowercasePrompt.includes('round') ? 'rounded-lg' : 'rounded'} overflow-hidden">
                    <div class="h-40 bg-gray-300 dark:bg-gray-700 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                            <circle cx="8.5" cy="8.5" r="1.5"></circle>
                            <polyline points="21 15 16 10 5 21"></polyline>
                        </svg>
                    </div>
                    <div class="p-4">
                        <h3 class="text-lg font-medium mb-2">Product Title</h3>
                        <p class="text-gray-500 dark:text-gray-400 text-sm mb-4">This is a description of the product with all its amazing features and benefits.</p>
                        <div class="flex justify-between items-center">
                            <span class="font-bold">$99.99</span>
                            <button class="px-3 py-1 bg-blue-600 text-white ${lowercasePrompt.includes('round') ? 'rounded-lg' : 'rounded'}">Add to Cart</button>
                        </div>
                    </div>
                </div>
                `;
            } else if (lowercasePrompt.includes('navbar') || lowercasePrompt.includes('navigation')) {
                html = `
                <nav class="${lowercasePrompt.includes('dark') ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'} ${lowercasePrompt.includes('shadow') ? 'shadow-lg' : ''} px-6 py-3">
                    <div class="flex justify-between items-center">
                        <div class="flex items-center space-x-4">
                            <div class="font-bold text-xl">Logo</div>
                            <div class="hidden md:flex space-x-4">
                                <a href="#" class="hover:text-blue-600">Home</a>
                                <a href="#" class="hover:text-blue-600">Products</a>
                                <a href="#" class="hover:text-blue-600">Features</a>
                                <a href="#" class="hover:text-blue-600">Pricing</a>
                                <a href="#" class="hover:text-blue-600">Contact</a>
                            </div>
                        </div>
                        <div class="flex items-center space-x-3">
                            <button class="px-3 py-1 ${lowercasePrompt.includes('round') ? 'rounded-lg' : 'rounded'} border border-gray-300 dark:border-gray-700">Sign In</button>
                            <button class="px-3 py-1 ${lowercasePrompt.includes('round') ? 'rounded-lg' : 'rounded'} bg-blue-600 text-white">Sign Up</button>
                            <button class="md:hidden">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </nav>
                `;
            } else {
                // Generic UI element based on text
                html = `
                <div class="${lowercasePrompt.includes('dark') ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'} p-6 ${lowercasePrompt.includes('round') ? 'rounded-lg' : 'rounded'} ${lowercasePrompt.includes('shadow') ? 'shadow-lg' : ''}">
                    <h2 class="text-xl font-bold mb-4">AI Generated UI</h2>
                    <p class="text-gray-600 dark:text-gray-400 mb-4">This UI was generated based on your prompt: "${prompt}"</p>
                    <div class="flex justify-end">
                        <button class="px-4 py-2 bg-blue-600 text-white ${lowercasePrompt.includes('round') ? 'rounded-lg' : 'rounded'} hover:bg-blue-700 transition-colors">Action Button</button>
                    </div>
                </div>
                `;
            }
            
            resolve(html);
        });
    }

    // HarmonyOS Device Switching
    const deviceButtons = document.querySelectorAll('#phone-preview, #tablet-preview, #watch-preview, #tv-preview');
    const deviceFrames = document.querySelectorAll('.device-frame');

    deviceButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            deviceButtons.forEach(btn => {
                btn.classList.remove('active', 'bg-blue-100', 'dark:bg-blue-900', 'text-blue-800', 'dark:text-blue-200');
                btn.classList.add('bg-gray-100', 'dark:bg-gray-800', 'text-gray-600', 'dark:text-gray-400');
            });
            
            // Add active class to clicked button
            this.classList.remove('bg-gray-100', 'dark:bg-gray-800', 'text-gray-600', 'dark:text-gray-400');
            this.classList.add('active', 'bg-blue-100', 'dark:bg-blue-900', 'text-blue-800', 'dark:text-blue-200');
            
            // Hide all device frames
            deviceFrames.forEach(frame => {
                frame.classList.remove('active');
            });
            
            // Show the selected device frame
            const deviceType = this.id.split('-')[0];
            document.querySelector(`.${deviceType}-frame`).classList.add('active');
        });
    });

    // WASM Image Processing Simulation
    const wasmButtons = document.querySelectorAll('#wasm-grayscale, #wasm-blur, #wasm-invert, #wasm-reset');
    const wasmImage = document.getElementById('wasm-image');
    const wasmTime = document.getElementById('wasm-time');
    
    if (wasmButtons.length && wasmImage && wasmTime) {
        const originalImageSrc = wasmImage.src;
        
        wasmButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filterType = this.id.replace('wasm-', '');
                
                // Reset to original image if reset button is clicked
                if (filterType === 'reset') {
                    wasmImage.style.filter = 'none';
                    wasmTime.textContent = '0ms';
                    return;
                }
                
                // Simulate processing time
                const startTime = performance.now();
                
                // Apply filter based on button clicked
                switch (filterType) {
                    case 'grayscale':
                        wasmImage.style.filter = 'grayscale(100%)';
                        break;
                    case 'blur':
                        wasmImage.style.filter = 'blur(5px)';
                        break;
                    case 'invert':
                        wasmImage.style.filter = 'invert(100%)';
                        break;
                }
                
                // Simulate WASM processing time (faster than JavaScript would be)
                setTimeout(() => {
                    const endTime = performance.now();
                    const processingTime = Math.round(endTime - startTime);
                    wasmTime.textContent = `${processingTime}ms`;
                }, 100);
            });
        });
    }
});
