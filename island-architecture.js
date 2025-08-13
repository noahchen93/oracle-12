/**
 * Island Architecture Demo
 */

document.addEventListener('DOMContentLoaded', function() {
    const islandSearchInput = document.getElementById('island-search');
    const islandSearchButton = document.getElementById('island-search-button');
    const islandSearchResults = document.getElementById('island-search-results');
    
    if (islandSearchInput && islandSearchButton && islandSearchResults) {
        // Search button click
        islandSearchButton.addEventListener('click', function() {
            const query = islandSearchInput.value.trim();
            performIslandSearch(query);
        });
        
        // Enter key press in search input
        islandSearchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                const query = this.value.trim();
                performIslandSearch(query);
            }
        });
        
        function performIslandSearch(query) {
            // Clear previous results
            islandSearchResults.innerHTML = '';
            
            if (!query) return;
            
            // Show loading state
            islandSearchResults.innerHTML = '<div class="flex justify-center"><div class="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-500"></div></div>';
            
            // Simulate API delay
            setTimeout(() => {
                const results = getIslandSearchResults(query);
                displayIslandSearchResults(results);
            }, 500);
        }
        
        function displayIslandSearchResults(results) {
            islandSearchResults.innerHTML = '';
            
            if (results.length === 0) {
                islandSearchResults.innerHTML = '<div class="text-gray-500 dark:text-gray-400 text-sm">No results found</div>';
                return;
            }
            
            const resultsHtml = results.map(result => 
                `<div class="py-1">
                    <a href="${result.url}" class="text-indigo-600 dark:text-indigo-400 hover:underline">${result.title}</a>
                </div>`
            ).join('');
            
            islandSearchResults.innerHTML = resultsHtml;
        }
    }
});
