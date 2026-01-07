// Cart page functionality
document.addEventListener('DOMContentLoaded', function() {
    loadCartPage();
});

function loadCartPage() {
    const container = document.getElementById('cart-container');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some products to your cart to see them here.</p>
                <a href="shop.html" class="cta-button" style="margin-top: 2rem;">Continue Shopping</a>
            </div>
        `;
        return;
    }

    const cartItemsHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>Size: ${item.size || 'N/A'}</p>
            </div>
            <div class="cart-item-price">$${item.price}</div>
            <div class="cart-item-quantity">
                <button onclick="updateCartQuantity(${item.id}, '${item.size}', ${item.quantity - 1})">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateCartQuantity(${item.id}, '${item.size}', ${item.quantity + 1})">+</button>
            </div>
            <button class="cart-item-remove" onclick="removeCartItem(${item.id}, '${item.size}')">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');

    const subtotal = getCartTotal();
    const shipping = subtotal > 100 ? 0 : 15;
    const total = subtotal + shipping;

    container.innerHTML = `
        <div class="cart-items">
            ${cartItemsHTML}
        </div>
        <div class="cart-summary">
            <h3>Order Summary</h3>
            <div class="summary-row">
                <span>Subtotal (${getCartItemCount()} items)</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Shipping</span>
                <span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Total</span>
                <span>$${total.toFixed(2)}</span>
            </div>
            <button class="checkout-btn" onclick="proceedToCheckout()">
                <i class="fas fa-credit-card"></i>
                Proceed to Checkout
            </button>
            <div style="text-align: center; margin-top: 1rem;">
                <a href="shop.html" style="color: #007bff; text-decoration: none;">
                    <i class="fas fa-arrow-left"></i> Continue Shopping
                </a>
            </div>
        </div>
    `;
}

function updateCartQuantity(productId, size, newQuantity) {
    updateQuantity(productId, size, newQuantity);
    loadCartPage(); // Reload the cart page
}

function removeCartItem(productId, size) {
    if (confirm('Remove this item from your cart?')) {
        removeFromCart(productId, size);
        loadCartPage(); // Reload the cart page
        showCartNotification('Item removed from cart');
    }
}

function proceedToCheckout() {
    // In a real application, this would redirect to a checkout page
    alert('Checkout functionality would be implemented here. This is a demo version.');
}

// Add styles for cart page specific elements
const style = document.createElement('style');
style.textContent = `
    .cart-item-quantity {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background: #f8f9fa;
        border-radius: 8px;
        padding: 0.5rem;
    }
    
    .cart-item-quantity button {
        background: #007bff;
        color: white;
        border: none;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        cursor: pointer;
        font-weight: bold;
        transition: background 0.3s ease;
    }
    
    .cart-item-quantity button:hover {
        background: #0056b3;
    }
    
    .cart-item-quantity span {
        min-width: 30px;
        text-align: center;
        font-weight: 600;
    }
`;
document.head.appendChild(style);