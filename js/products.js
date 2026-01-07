// Product Data
const products = [
    {
        id: 1,
        name: "Classic Oxford",
        category: "Oxford",
        price: 299,
        image: "https://images.pexels.com/photos/292999/pexels-photo-292999.jpeg?auto=compress&cs=tinysrgb&w=800",
        description: "Timeless oxford shoes crafted from premium leather. Perfect for formal occasions and business meetings.",
        sizes: ["7", "8", "9", "10", "11", "12"],
        featured: true
    },
    {
        id: 2,
        name: "Executive Loafer",
        category: "Loafer",
        price: 249,
        image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800",
        description: "Sophisticated loafers with exceptional comfort. Ideal for long business days and professional settings.",
        sizes: ["7", "8", "9", "10", "11", "12"],
        featured: true
    },
    {
        id: 3,
        name: "Premium Derby",
        category: "Derby",
        price: 329,
        image: "https://images.pexels.com/photos/1240892/pexels-photo-1240892.jpeg?auto=compress&cs=tinysrgb&w=800",
        description: "Elegant derby shoes with superior craftsmanship. A versatile choice for any professional wardrobe.",
        sizes: ["7", "8", "9", "10", "11", "12"],
        featured: true
    },
    {
        id: 4,
        name: "Wingtip Brogue",
        category: "Brogue",
        price: 359,
        image: "https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=800",
        description: "Distinguished brogue shoes with intricate detailing. Perfect for making a sophisticated statement.",
        sizes: ["7", "8", "9", "10", "11", "12"],
        featured: true
    },
    {
        id: 5,
        name: "Modern Oxford",
        category: "Oxford",
        price: 279,
        image: "https://images.pexels.com/photos/1240893/pexels-photo-1240893.jpeg?auto=compress&cs=tinysrgb&w=800",
        description: "Contemporary oxford design with traditional craftsmanship. Ideal for the modern professional.",
        sizes: ["7", "8", "9", "10", "11", "12"],
        featured: false
    },
    {
        id: 6,
        name: "Business Loafer",
        category: "Loafer",
        price: 229,
        image: "https://images.pexels.com/photos/1598506/pexels-photo-1598506.jpeg?auto=compress&cs=tinysrgb&w=800",
        description: "Comfortable business loafers for everyday wear. Combines style with exceptional comfort.",
        sizes: ["7", "8", "9", "10", "11", "12"],
        featured: false
    },
    {
        id: 7,
        name: "Formal Derby",
        category: "Derby",
        price: 309,
        image: "https://images.pexels.com/photos/1240894/pexels-photo-1240894.jpeg?auto=compress&cs=tinysrgb&w=800",
        description: "Classic derby shoes with modern comfort features. Perfect for formal events and business occasions.",
        sizes: ["7", "8", "9", "10", "11", "12"],
        featured: false
    },
    {
        id: 8,
        name: "Elegant Brogue",
        category: "Brogue",
        price: 339,
        image: "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=800",
        description: "Refined brogue shoes with exceptional attention to detail. A statement piece for any wardrobe.",
        sizes: ["7", "8", "9", "10", "11", "12"],
        featured: false
    }
];

// Get product by ID
function getProductById(id) {
    return products.find(product => product.id === parseInt(id));
}

// Get featured products
function getFeaturedProducts() {
    return products.filter(product => product.featured);
}

// Filter products
function filterProducts(category = 'all', priceRange = 'all') {
    let filtered = products;

    if (category !== 'all') {
        filtered = filtered.filter(product => 
            product.category.toLowerCase() === category.toLowerCase()
        );
    }

    if (priceRange !== 'all') {
        const [min, max] = priceRange.split('-').map(p => p.replace('+', ''));
        filtered = filtered.filter(product => {
            if (max) {
                return product.price >= parseInt(min) && product.price <= parseInt(max);
            } else {
                return product.price >= parseInt(min);
            }
        });
    }

    return filtered;
}

// Sort products
function sortProducts(products, sortBy) {
    const sorted = [...products];
    
    switch(sortBy) {
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        case 'name':
        default:
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
}

// Create product card HTML
function createProductCard(product) {
    return `
        <div class="product-card" onclick="viewProduct(${product.id})">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://images.pexels.com/photos/292999/pexels-photo-292999.jpeg?auto=compress&cs=tinysrgb&w=800'">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-category">${product.category}</p>
                <div class="product-price">$${product.price}</div>
                <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i>
                    Add to Cart
                </button>
            </div>
        </div>
    `;
}

// View product details
function viewProduct(id) {
    window.location.href = `product.html?id=${id}`;
}