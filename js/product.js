// Product details page functionality
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (productId) {
        loadProductDetails(productId);
        loadRelatedProducts(productId);
    } else {
        // Redirect to shop if no product ID
        window.location.href = 'shop.html';
    }
});

function loadProductDetails(productId) {
    const product = getProductById(productId);
    const container = document.getElementById('product-container');
    const breadcrumb = document.getElementById('product-breadcrumb');
    
    if (!product) {
        container.innerHTML = `
            <div class="product-not-found">
                <h2>Product Not Found</h2>
                <p>The product you're looking for doesn't exist.</p>
                <a href="shop.html" class="cta-button">Back to Shop</a>
            </div>
        `;
        return;
    }

    // Update breadcrumb
    if (breadcrumb) {
        breadcrumb.textContent = product.name;
    }

    // Update page title
    document.title = `${product.name} - Elite Business Shoes`;

    container.innerHTML = `
        <div class="product-images">
            <div class="main-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
        </div>
        <div class="product-details-info">
            <h1>${product.name}</h1>
            <p class="category">${product.category}</p>
            <div class="price">$${product.price}</div>
            <div class="product-description">
                <p>${product.description}</p>
            </div>
            
            <div class="size-selector">
                <h4>Size</h4>
                <div class="size-options">
                    ${product.sizes.map(size => `
                        <div class="size-option" data-size="${size}">${size}</div>
                    `).join('')}
                </div>
            </div>
            
            <div class="quantity-selector">
                <h4>Quantity</h4>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="changeQuantity(-1)">-</button>
                    <input type="number" class="quantity-input" value="1" min="1" max="10" id="quantity">
                    <button class="quantity-btn" onclick="changeQuantity(1)">+</button>
                </div>
            </div>
            
            <button class="add-to-cart-detail" onclick="addProductToCart()">
                <i class="fas fa-shopping-cart"></i>
                Add to Cart
            </button>
        </div>
    `;

    // Add size selection functionality
    const sizeOptions = container.querySelectorAll('.size-option');
    sizeOptions.forEach(option => {
        option.addEventListener('click', function() {
            sizeOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
        });
    });

    // Select first size by default
    if (sizeOptions.length > 0) {
        sizeOptions[0].classList.add('selected');
    }
}

function loadRelatedProducts(currentProductId) {
    const currentProduct = getProductById(currentProductId);
    const container = document.getElementById('related-products');
    
    if (!currentProduct || !container) return;

    // Get products from the same category, excluding current product
    const relatedProducts = products
        .filter(product => 
            product.category === currentProduct.category && 
            product.id !== currentProductId
        )
        .slice(0, 4); // Limit to 4 products

    if (relatedProducts.length === 0) {
        container.style.display = 'none';
        return;
    }

    container.innerHTML = relatedProducts.map(product => createProductCard(product)).join('');
}

function changeQuantity(change) {
    const quantityInput = document.getElementById('quantity');
    if (!quantityInput) return;

    let currentValue = parseInt(quantityInput.value) || 1;
    let newValue = currentValue + change;
    
    if (newValue < 1) newValue = 1;
    if (newValue > 10) newValue = 10;
    
    quantityInput.value = newValue;
}

function addProductToCart() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const selectedSize = document.querySelector('.size-option.selected');
    const quantityInput = document.getElementById('quantity');
    
    if (!selectedSize) {
        alert('Please select a size');
        return;
    }
    
    const size = selectedSize.dataset.size;
    const quantity = parseInt(quantityInput.value) || 1;
    
    addToCart(productId, size, quantity);
}

// Add styles for product not found
const style = document.createElement('style');
style.textContent = `
    .product-not-found {
        grid-column: 1 / -1;
        text-align: center;
        padding: 4rem 2rem;
    }
    
    .product-not-found h2 {
        font-size: 2rem;
        color: #1a1a1a;
        margin-bottom: 1rem;
    }
    
    .product-not-found p {
        color: #666;
        font-size: 1.1rem;
        margin-bottom: 2rem;
    }
`;
document.head.appendChild(style);