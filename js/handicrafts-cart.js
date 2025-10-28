// Load cart items
function loadCart() {
    const cart = HandicraftsStorage.getCart();
    const cartItems = document.getElementById('cart-items');
    const cartEmpty = document.getElementById('cart-empty');
    const cartContent = document.getElementById('cart-content');
    
    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartContent.style.display = 'none';
        return;
    }
    
    cartEmpty.style.display = 'none';
    cartContent.style.display = 'grid';
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/100x100?text=Handicraft'">
            <div class="cart-item-info">
                <h3>${item.product.name}</h3>
                <div class="product-category">${item.product.category}</div>
                <div class="cart-item-price">₹${item.product.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.productId}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.productId}, ${item.quantity + 1})">+</button>
                </div>
                <button class="btn btn-danger btn-small" onclick="removeFromCart(${item.productId})">Remove</button>
            </div>
        </div>
    `).join('');
    
    updateCartSummary();
}

// Update quantity
function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    HandicraftsStorage.updateCartQuantity(productId, newQuantity);
    updateHandicraftsCartCount();
    loadCart();
}

// Remove from cart
function removeFromCart(productId) {
    const product = HandicraftsStorage.getProductById(productId);
    if (confirm(`Remove ${product.name} from cart?`)) {
        HandicraftsStorage.removeFromCart(productId);
        updateHandicraftsCartCount();
        loadCart();
    }
}

// Update cart summary
function updateCartSummary() {
    const cart = HandicraftsStorage.getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const shipping = 50.00;
    const total = subtotal + shipping;
    
    document.getElementById('cart-subtotal').textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById('cart-total').textContent = `₹${total.toFixed(2)}`;
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
});