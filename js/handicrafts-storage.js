// Handicrafts storage system with localStorage
const handicraftsData = {
    products: [
        {
            id: 1,
            name: "Terracotta Elephant Candle Holder",
            description: "Handcrafted terracotta elephant figurine with intricate spiral designs, featuring a candle holder on top. Traditional Indian craftsmanship with decorative patterns.",
            price: 100,
            category: "Home Decor",
            image: "images/a.jpg"
        },
        {
            id: 2,
            name: "Wooden Ganesha Figurine",
            description: "Beautifully carved wooden Lord Ganesha statue with detailed craftsmanship. Features vibrant orange and brown tones with traditional ornamental designs.",
            price: 200,
            category: "Religious Artifacts",
            image: "images/b.jpg"
        },
        {
            id: 3,
            name: "Turtle Candle Holder",
            description: "Colorful handpainted wooden turtle-shaped candle holder with orange and red accents. Unique decorative piece with green rim detailing.",
            price: 150,
            category: "Home Decor",
            image: "images/c.jpg"
        },
        {
            id: 4,
            name: "Large Decorative Bull Figurine",
            description: "Traditional Nandi bull statue with ornate decorations, jewelry, and saddle work. Hand-painted in orange and green with intricate detailing. Perfect for festive decor.",
            price: 120,
            category: "Religious Artifacts",
            image: "images/d.jpg"
        },
        {
            id: 5,
            name: "Wooden Tribal Woman Figurine",
            description: "Handcarved wooden statue of a woman in traditional attire with turban. Features detailed clothing patterns and seated posture. Natural wood finish with fine craftsmanship.",
            price: 220,
            category: "Decorative Figurines",
            image: "images/e.jpg"
        },
        {
            id: 6,
            name: "Shankh Conch Shell Diya",
            description: "Elegant white conch shell design diya mounted on yellow sunflower base. Decorated with golden beads and traditional ornaments. Perfect for auspicious occasions and temple decor.",
            price: 250,
            category: "Religious Artifacts",
            image: "images/f.jpg"
        },
        {
            id: 7,
            name: "Wooden Elephant Set",
            description: "Hand-painted wooden elephant figurines featuring intricate tribal patterns in earthy tones. Set includes multiple pieces with detailed carved designs and colorful accents.",
            price: 290,
            category: "Decorative Figurines",
            image: "images/g.jpg"
        },
        {
            id: 8,
            name: "Large Carved Wooden Elephants",
            description: "Majestic life-sized wooden elephant sculptures with elaborate saddle decorations and jewelry. Rich terracotta finish with detailed trunk and ear carvings. Statement pieces for grand spaces.",
            price: 185,
            category: "Decorative Figurines",
            image: "images/h.jpg"
        },
        {
            id: 9,
            name: "Peacock Diya Holder",
            description: "Exquisite wooden peacock figurine with feather detailing and lamp holder. Natural wood carving with delicate peacock posture. Combines artistic beauty with functional lighting.",
            price: 400,
            category: "Home Decor",
            image: "images/i.jpg"
        },
        {
            id: 10,
            name: "Wooden Musician Figurines Set",
            description: "Charming collection of carved wooden musicians in traditional dress. Features detailed turbans and musical instruments. Natural finish showcasing skilled artisan workmanship.",
            price: 450,
            category: "Decorative Figurines",
            image: "images/j.jpg"
        },
        {
            id: 11,
            name: "Snake God Diya Stand",
            description: "Ceramic multi-tiered diya holder adorned with five cobra hoods. Glazed finish in brown and yellow with decorative eye detailing. Ideal for puja ceremonies and festive lighting.",
            price: 300,
            category: "Religious Artifacts",
            image: "images/k.jpg"
        },
        {
            id: 12,
            name: "Lakshmi Goddess Wall Diya",
            description: "Terracotta wall-mounted diya featuring Goddess Lakshmi in relief. Green and golden archway with five decorative flame holders. Traditional design perfect for prosperity blessings.",
            price: 300,
            category: "Religious Artifacts",
            image: "images/p.jpg"
        },
        {
            id: 13,
            name: "Buddha Under Bodhi Tree",
            description: "Serene Buddha statue in meditation pose beneath sacred Bodhi tree canopy. Vibrant yellow-green glazed finish with detailed leaf patterns. Peaceful spiritual centerpiece for any space.",
            price: 120,
            category: "Religious Artifacts",
            image: "images/l.jpg"
        }
    ],
    cart: [],
    wishlist: []
};

// Load data from localStorage
function loadFromStorage() {
    try {
        const cartData = localStorage.getItem('handicrafts-cart');
        if (cartData) {
            handicraftsData.cart = JSON.parse(cartData);
        }
    } catch (error) {
        console.log('No cart data found');
    }

    try {
        const wishlistData = localStorage.getItem('handicrafts-wishlist');
        if (wishlistData) {
            handicraftsData.wishlist = JSON.parse(wishlistData);
        }
    } catch (error) {
        console.log('No wishlist data found');
    }
}

// Save cart to localStorage
function saveCart() {
    try {
        localStorage.setItem('handicrafts-cart', JSON.stringify(handicraftsData.cart));
    } catch (error) {
        console.error('Error saving cart:', error);
    }
}

// Save wishlist to localStorage
function saveWishlist() {
    try {
        localStorage.setItem('handicrafts-wishlist', JSON.stringify(handicraftsData.wishlist));
    } catch (error) {
        console.error('Error saving wishlist:', error);
    }
}

// Handicrafts Storage API
const HandicraftsStorage = {
    // Products
    getProducts: function() {
        return handicraftsData.products;
    },

    getProductById: function(id) {
        return handicraftsData.products.find(p => p.id === parseInt(id));
    },

    // Cart
    getCart: function() {
        return handicraftsData.cart;
    },

    addToCart: function(productId, quantity = 1) {
        const product = this.getProductById(productId);
        if (!product) return false;

        const existingItem = handicraftsData.cart.find(item => item.productId === productId);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            handicraftsData.cart.push({
                productId: productId,
                quantity: quantity,
                product: product
            });
        }
        saveCart();
        return true;
    },

    updateCartQuantity: function(productId, quantity) {
        const item = handicraftsData.cart.find(item => item.productId === productId);
        if (item) {
            item.quantity = quantity;
            saveCart();
            return true;
        }
        return false;
    },

    removeFromCart: function(productId) {
        const index = handicraftsData.cart.findIndex(item => item.productId === productId);
        if (index !== -1) {
            handicraftsData.cart.splice(index, 1);
            saveCart();
            return true;
        }
        return false;
    },

    clearCart: function() {
        handicraftsData.cart = [];
        saveCart();
    },

    // Wishlist
    getWishlist: function() {
        return handicraftsData.wishlist;
    },

    addToWishlist: function(productId) {
        if (!handicraftsData.wishlist.includes(productId)) {
            handicraftsData.wishlist.push(productId);
            saveWishlist();
            return true;
        }
        return false;
    },

    removeFromWishlist: function(productId) {
        const index = handicraftsData.wishlist.indexOf(productId);
        if (index !== -1) {
            handicraftsData.wishlist.splice(index, 1);
            saveWishlist();
            return true;
        }
        return false;
    },

    isInWishlist: function(productId) {
        return handicraftsData.wishlist.includes(productId);
    }
};

// Update cart count
function updateHandicraftsCartCount() {
    const cartCountElements = document.querySelectorAll('#cart-count');
    const cart = HandicraftsStorage.getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElements.forEach(el => {
        el.textContent = totalItems;
    });
}

// Update wishlist count
function updateHandicraftsWishlistCount() {
    const wishlistCountElements = document.querySelectorAll('#wishlist-count');
    const wishlist = HandicraftsStorage.getWishlist();
    wishlistCountElements.forEach(el => {
        el.textContent = wishlist.length;
    });
}

// Initialize counts and load data
document.addEventListener('DOMContentLoaded', function() {
    loadFromStorage();
    updateHandicraftsCartCount();
    updateHandicraftsWishlistCount();
});