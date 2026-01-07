// Shop page functionality
document.addEventListener('DOMContentLoaded', function() {
    const productsContainer = document.getElementById('shop-products');
    const categoryFilter = document.getElementById('category');
    const priceFilter = document.getElementById('price');
    const sortFilter = document.getElementById('sort');

    let currentProducts = products;

    // Load all products initially
    loadProducts();

    // Add event listeners for filters
    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyFilters);
    }
    if (priceFilter) {
        priceFilter.addEventListener('change', applyFilters);
    }
    if (sortFilter) {
        sortFilter.addEventListener('change', applyFilters);
    }

    function loadProducts() {
        if (!productsContainer) return;

        showLoading(productsContainer);
        
        // Simulate loading delay for better UX
        setTimeout(() => {
            if (currentProducts.length === 0) {
                productsContainer.innerHTML = `
                    <div class="no-products">
                        <i class="fas fa-search" style="font-size: 3rem; color: #dee2e6; margin-bottom: 1rem;"></i>
                        <h3>No products found</h3>
                        <p>Try adjusting your filters to see more products.</p>
                    </div>
                `;
                return;
            }

            productsContainer.innerHTML = currentProducts.map(product => createProductCard(product)).join('');
            
            // Re-observe new elements for animations
            const newCards = productsContainer.querySelectorAll('.product-card');
            newCards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(card);
            });
        }, 300);
    }

    function applyFilters() {
        const category = categoryFilter ? categoryFilter.value : 'all';
        const priceRange = priceFilter ? priceFilter.value : 'all';
        const sortBy = sortFilter ? sortFilter.value : 'name';

        // Filter products
        let filtered = filterProducts(category, priceRange);
        
        // Sort products
        currentProducts = sortProducts(filtered, sortBy);
        
        // Reload products
        loadProducts();
    }

    function showLoading(container) {
        container.innerHTML = '<div class="loading">Loading products...</div>';
    }
});

// Add styles for no products message
const style = document.createElement('style');
style.textContent = `
    .no-products {
        grid-column: 1 / -1;
        text-align: center;
        padding: 4rem 2rem;
        color: #666;
    }
    
    .no-products h3 {
        font-size: 1.5rem;
        margin-bottom: 1rem;
        color: #1a1a1a;
    }
    
    .no-products p {
        color: #666;
        font-size: 1.1rem;
    }
`;
document.head.appendChild(style);