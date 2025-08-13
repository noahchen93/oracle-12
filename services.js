/**
 * This file simulates backend services for various demos
 */

// Simulate API endpoints for HTMX demo
const mockApiEndpoints = {
    '/api/users': [
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Administrator' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Editor' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' }
    ],
    '/api/products': [
        { id: 1, name: 'Product A', price: 49.99 },
        { id: 2, name: 'Product B', price: 99.99 },
        { id: 3, name: 'Product C', price: 149.99 }
    ]
};

// Mock HTMX requests
document.addEventListener('htmx:configRequest', function(event) {
    // Prevent actual HTTP requests
    event.preventDefault();
    
    const url = event.detail.path;
    const method = event.detail.verb;
    const target = event.detail.target;
    
    // Show loading state
    if (target) {
        target.classList.add('loading');
    }
    
    // Simulate network delay
    setTimeout(() => {
        handleMockRequest(url, method, target);
    }, 800);
});

function handleMockRequest(url, method, target) {
    if (target) {
        target.classList.remove('loading');
    }
    
    if (method === 'get') {
        if (url === '/api/users') {
            const usersHTML = `
                <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead class="bg-gray-100 dark:bg-gray-800">
                        <tr>
                            <th class="px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">ID</th>
                            <th class="px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</th>
                            <th class="px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Email</th>
                            <th class="px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Role</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
                        ${mockApiEndpoints[url].map(user => `
                            <tr>
                                <td class="px-3 py-2 whitespace-nowrap text-sm">${user.id}</td>
                                <td class="px-3 py-2 whitespace-nowrap text-sm">${user.name}</td>
                                <td class="px-3 py-2 whitespace-nowrap text-sm">${user.email}</td>
                                <td class="px-3 py-2 whitespace-nowrap text-sm">${user.role}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            `;
            
            target.innerHTML = usersHTML;
        }
    }
}

// Simulate voice search results based on query
function getVoiceSearchResults(query) {
    // Simulate search results based on query content
    const lowerQuery = query.toLowerCase();
    let results = [];
    
    if (lowerQuery.includes('web') && lowerQuery.includes('development')) {
        results = [
            { title: 'Modern Web Development Trends', url: '#' },
            { title: 'The Future of Frontend Development', url: '#' },
            { title: 'Web Development Best Practices 2023', url: '#' }
        ];
    } else if (lowerQuery.includes('javascript') || lowerQuery.includes('js')) {
        results = [
            { title: 'JavaScript Framework Comparison', url: '#' },
            { title: 'Modern JavaScript Features You Should Know', url: '#' },
            { title: 'JavaScript Performance Optimization Tips', url: '#' }
        ];
    } else if (lowerQuery.includes('css') || lowerQuery.includes('style')) {
        results = [
            { title: 'CSS Container Queries Explained', url: '#' },
            { title: 'Modern CSS Layout Techniques', url: '#' },
            { title: 'Advanced CSS Animation Tutorials', url: '#' }
        ];
    } else {
        // Generic results
        results = [
            { title: 'Search Results for: ' + query, url: '#' },
            { title: 'Frontend Development Resources', url: '#' },
            { title: 'Web Technologies in 2023', url: '#' }
        ];
    }
    
    return results;
}

// Mock search results for island architecture demo
function getIslandSearchResults(query) {
    if (!query.trim()) return [];
    
    // Simulate search results
    const mockResults = [
        { title: 'Island Architecture Overview', url: '#' },
        { title: 'Building with Partial Hydration', url: '#' },
        { title: 'Advantages of Islands Architecture', url: '#' },
        { title: 'Islands vs. Traditional SPAs', url: '#' }
    ];
    
    // Filter results based on query
    return mockResults.filter(result => 
        result.title.toLowerCase().includes(query.toLowerCase())
    );
}
