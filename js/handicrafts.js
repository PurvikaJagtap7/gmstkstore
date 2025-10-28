let currentCategory = 'all';
let searchQuery = '';

// Load all handicrafts with filters
function loadHandicrafts() {
    let products = HandicraftsStorage.getProducts();
    
    // Filter by category
    if (currentCategory !== 'all') {
        products = products.filter(p => p.category === currentCategory);
    }
    
    // Filter by search query
    if (searchQuery) {
        products = products.filter(p => 
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }
    
    const handicraftsGrid = document.getElementById('handicrafts-grid');
    const noProducts = document.getElementById('no-products');
    
    if (!handicraftsGrid) return;

    if (products.length === 0) {
        handicraftsGrid.innerHTML = '';
        noProducts.style.display = 'block';
        return;
    }

    noProducts.style.display = 'none';
    handicraftsGrid.innerHTML = products.map(product => createProductCard(product)).join('');
}

// Create product card
function createProductCard(product) {
    const isInWishlist = HandicraftsStorage.isInWishlist(product.id);
    return `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/500x500?text=Handicraft'">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">₹${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn btn-secondary" onclick="toggleWishlist(${product.id})">
                        ${isInWishlist ? '❤️ Remove' : '🤍 Wishlist'}
                    </button>
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
}

// Load category filter options
function loadCategoryFilter() {
    const products = HandicraftsStorage.getProducts();
    const categories = [...new Set(products.map(p => p.category))];
    
    const categoryFilter = document.getElementById('category-filter');
    if (!categoryFilter) return;

    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}

// Add to cart
function addToCart(productId) {
    if (HandicraftsStorage.addToCart(productId)) {
        updateHandicraftsCartCount();
        
        // Show nice notification
        const product = HandicraftsStorage.getProductById(productId);
        alert(`✅ ${product.name} added to cart!`);
    }
}

// Toggle wishlist
function toggleWishlist(productId) {
    const product = HandicraftsStorage.getProductById(productId);
    
    if (HandicraftsStorage.isInWishlist(productId)) {
        HandicraftsStorage.removeFromWishlist(productId);
        alert(`💔 ${product.name} removed from wishlist`);
    } else {
        HandicraftsStorage.addToWishlist(productId);
        alert(`❤️ ${product.name} added to wishlist!`);
    }
    
    updateHandicraftsWishlistCount();
    loadHandicrafts();
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    loadCategoryFilter();
    loadHandicrafts();

    // Category filter
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function() {
            currentCategory = this.value;
            loadHandicrafts();
        });
    }

    // Search input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            searchQuery = this.value;
            loadHandicrafts();
        });
    }
});