/**
 * Voice Search Implementation
 */

document.addEventListener('DOMContentLoaded', function() {
    // Main header voice search
    const voiceSearchTrigger = document.getElementById('voice-search-trigger');
    const voiceSearchPanel = document.getElementById('voice-search-panel');
    const voiceSearchButton = document.getElementById('voice-search-button');
    const voiceSearchStatus = document.getElementById('voice-search-status');
    const voiceResults = document.getElementById('voice-results');
    
    // Browser voice search demo
    const browserVoiceButton = document.getElementById('browser-voice-button');
    const voiceSearchInput = document.getElementById('voice-search-input');
    const voiceSearchContent = document.getElementById('voice-search-content');

    // Check if browser supports speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition;
    let isRecording = false;
    
    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';
        
        // Configure recognition
        recognition.onstart = function() {
            isRecording = true;
            updateRecordingUI(true);
        };
        
        recognition.onend = function() {
            isRecording = false;
            updateRecordingUI(false);
        };
        
        recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            handleVoiceResult(transcript);
        };
        
        recognition.onerror = function(event) {
            console.error('Speech recognition error', event.error);
            updateVoiceStatus('Error: ' + event.error);
            isRecording = false;
            updateRecordingUI(false);
        };
    } else {
        // Speech recognition not supported
        if (voiceSearchStatus) {
            voiceSearchStatus.textContent = 'Speech recognition not supported in this browser';
        }
        if (voiceSearchButton) {
            voiceSearchButton.disabled = true;
        }
        if (browserVoiceButton) {
            browserVoiceButton.disabled = true;
        }
    }
    
    // Initialize voice search UI elements
    if (voiceSearchTrigger && voiceSearchPanel) {
        voiceSearchTrigger.addEventListener('click', function() {
            voiceSearchPanel.classList.toggle('hidden');
        });
        
        // Close panel when clicking outside
        document.addEventListener('click', function(event) {
            if (!voiceSearchPanel.contains(event.target) && !voiceSearchTrigger.contains(event.target) && !voiceSearchPanel.classList.contains('hidden')) {
                voiceSearchPanel.classList.add('hidden');
            }
        });
    }
    
    if (voiceSearchButton) {
        voiceSearchButton.addEventListener('click', toggleVoiceRecording);
    }
    
    if (browserVoiceButton) {
        browserVoiceButton.addEventListener('click', function() {
            if (isRecording) {
                recognition.stop();
            } else {
                // Set target for browser demo
                recognition.onresult = function(event) {
                    const transcript = event.results[0][0].transcript;
                    voiceSearchInput.value = transcript;
                    
                    // Show search results
                    displayBrowserSearchResults(transcript);
                };
                
                recognition.start();
            }
        });
    }
    
    function toggleVoiceRecording() {
        if (isRecording) {
            recognition.stop();
        } else {
            // Reset UI
            voiceResults.innerHTML = '';
            updateVoiceStatus('Listening...');
            
            // Set target for main voice search
            recognition.onresult = function(event) {
                const transcript = event.results[0][0].transcript;
                handleMainVoiceResult(transcript);
            };
            
            recognition.start();
        }
    }
    
    function updateRecordingUI(recording) {
        // Update main voice search UI
        if (voiceSearchButton) {
            if (recording) {
                voiceSearchButton.classList.add('recording');
                updateVoiceStatus('Listening...');
            } else {
                voiceSearchButton.classList.remove('recording');
                updateVoiceStatus('Click to start speaking');
            }
        }
        
        // Update browser demo UI
        if (browserVoiceButton) {
            if (recording) {
                browserVoiceButton.classList.add('text-red-500');
            } else {
                browserVoiceButton.classList.remove('text-red-500');
            }
        }
    }
    
    function updateVoiceStatus(message) {
        if (voiceSearchStatus) {
            const isEnglish = !document.querySelector('.lang-en').classList.contains('hidden');
            const statusText = isEnglish ? message : translateStatus(message);
            voiceSearchStatus.textContent = statusText;
        }
    }
    
    function translateStatus(message) {
        // Simple translation for status messages
        switch (message) {
            case 'Click to start speaking':
                return '点击开始语音输入';
            case 'Listening...':
                return '正在聆听...';
            default:
                return message.includes('Error') ? '错误: ' + message.split('Error: ')[1] : message;
        }
    }
    
    function handleMainVoiceResult(transcript) {
        // Display the transcript
        voiceResults.innerHTML = `<div class="font-medium mb-2">You said: "${transcript}"</div>`;
        
        // Get search results based on transcript
        const results = getVoiceSearchResults(transcript);
        
        // Display results
        if (results.length > 0) {
            const resultsHtml = results.map(result => 
                `<div class="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                    <a href="${result.url}" class="block">${result.title}</a>
                </div>`
            ).join('');
            
            voiceResults.innerHTML += `<div class="mt-3">${resultsHtml}</div>`;
        }
    }
    
    function displayBrowserSearchResults(query) {
        const results = getVoiceSearchResults(query);
        
        if (voiceSearchContent) {
            const isEnglish = !document.querySelector('.lang-en').classList.contains('hidden');
            
            let html = `
                <div class="text-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 mx-auto mb-2 text-teal-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <div class="font-medium">${isEnglish ? 'Search results for' : '搜索结果'}: "${query}"</div>
                </div>
                <div class="space-y-4">
            `;
            
            results.forEach(result => {
                html += `
                    <div class="p-3 bg-white dark:bg-gray-800 rounded-lg shadow">
                        <a href="${result.url}" class="font-medium hover:text-blue-600">${result.title}</a>
                        <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">${isEnglish ? 'Relevant result for your search query' : '与您的搜索查询相关的结果'}</p>
                    </div>
                `;
            });
            
            html += '</div>';
            voiceSearchContent.innerHTML = html;
        }
    }
});
