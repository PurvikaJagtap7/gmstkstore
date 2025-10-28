// Load order summary
function loadOrderSummary() {
    const cart = HandicraftsStorage.getCart();
    
    if (cart.length === 0) {
        alert('Your cart is empty!');
        window.location.href = 'handicrafts.html';
        return;
    }
    
    const orderItems = document.getElementById('order-items');
    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const shipping = 50.00;
    const total = subtotal + shipping;
    
    orderItems.innerHTML = cart.map(item => `
        <div class="order-item">
            <div>
                <strong>${item.product.name}</strong>
                <br>
                <small>Quantity: ${item.quantity}</small>
            </div>
            <div>₹${(item.product.price * item.quantity).toFixed(2)}</div>
        </div>
    `).join('');
    
    document.getElementById('order-subtotal').textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById('order-total').textContent = `₹${total.toFixed(2)}`;
}

// Format card number
function formatCardNumber(value) {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    
    for (let i = 0, len = match.length; i < len; i += 4) {
        parts.push(match.substring(i, i + 4));
    }
    
    if (parts.length) {
        return parts.join(' ');
    } else {
        return value;
    }
}

// Format expiry date
function formatExpiry(value) {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    
    if (v.length >= 2) {
        return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    
    return v;
}

// Handle checkout form
document.addEventListener('DOMContentLoaded', function() {
    loadOrderSummary();
    
    const cardNumberInput = document.getElementById('card-number');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            this.value = formatCardNumber(this.value);
        });
    }
    
    const expiryInput = document.getElementById('expiry');
    if (expiryInput) {
        expiryInput.addEventListener('input', function(e) {
            this.value = formatExpiry(this.value);
        });
    }
    
    const cvvInput = document.getElementById('cvv');
    if (cvvInput) {
        cvvInput.addEventListener('input', function(e) {
            this.value = this.value.replace(/[^0-9]/gi, '');
        });
    }
    
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const cart = HandicraftsStorage.getCart();
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            
            const formData = new FormData(this);
            const customerName = formData.get('fullName');
            const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) + 50.00;
            
            // Clear cart
            HandicraftsStorage.clearCart();
            updateHandicraftsCartCount();
            
            // Show success message
            alert(`🎉 Order placed successfully!\n\nThank you ${customerName} for your purchase!\nTotal Amount: ₹${total.toFixed(2)}\n\nYour handcrafted items will be delivered soon!`);
            
            // Redirect to handicrafts page
            window.location.href = 'handicrafts.html';
        });
    }
});