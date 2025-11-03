// App-wide JavaScript
// Menu Data
const menuItems = [
    {
        id: 1,
        name: "Butter Chicken",
        category: "curry",
        price: 280,
        image: "🍗",
        description: "Creamy tomato-based curry with tender chicken pieces, cooked in a rich buttery sauce with aromatic spices.",
        popular: true
    },
    {
        id: 2,
        name: "Chicken Biryani",
        category: "biryani",
        price: 320,
        image: "🍛",
        description: "Fragrant basmati rice layered with spiced chicken, herbs, and saffron. A royal Indian delicacy.",
        popular: true
    },
    {
        id: 3,
        name: "Tandoori Chicken",
        category: "tandoori",
        price: 350,
        image: "🔥",
        description: "Marinated chicken cooked in traditional clay oven, served with mint chutney and lemon wedges.",
        popular: true
    },
    {
        id: 4,
        name: "Chicken Tikka Masala",
        category: "curry",
        price: 290,
        image: "🥘",
        description: "Grilled chicken pieces in a creamy, spiced tomato sauce with a perfect blend of Indian spices.",
        popular: true
    },
    {
        id: 5,
        name: "Chicken Curry",
        category: "curry",
        price: 250,
        image: "🍲",
        description: "Classic Indian chicken curry with onions, tomatoes, and traditional spices. Comfort food at its best.",
        popular: true
    },
    {
        id: 6,
        name: "Chicken Korma",
        category: "curry",
        price: 300,
        image: "🍴",
        description: "Mild and creamy chicken curry with cashews, coconut, and aromatic spices. Perfect for mild spice lovers.",
        popular: true
    },
    {
        id: 7,
        name: "Hyderabadi Biryani",
        category: "biryani",
        price: 340,
        image: "🍱",
        description: "Authentic Hyderabadi-style biryani with dum-cooked chicken and long-grain basmati rice.",
        popular: true
    },
    {
        id: 8,
        name: "Chicken Tikka",
        category: "starter",
        price: 220,
        image: "🍢",
        description: "Boneless chicken pieces marinated in yogurt and spices, grilled to perfection.",
        popular: true
    },
    {
        id: 9,
        name: "Chicken 65",
        category: "starter",
        price: 200,
        image: "🌶️",
        description: "Spicy deep-fried chicken chunks with a crispy exterior and juicy interior. A popular South Indian starter.",
        popular: true
    },
    {
        id: 10,
        name: "Chicken Vindaloo",
        category: "curry",
        price: 270,
        image: "🌶",
        description: "Fiery Goan-style curry with vinegar, garlic, and hot spices. Not for the faint-hearted!",
        popular: true
    },
    {
        id: 11,
        name: "Reshmi Chicken Tikka",
        category: "starter",
        price: 240,
        image: "🍡",
        description: "Soft, melt-in-mouth chicken tikka marinated in cream, cashew paste, and mild spices.",
        popular: false
    },
    {
        id: 12,
        name: "Chicken Do Pyaza",
        category: "curry",
        price: 260,
        image: "🥘",
        description: "Chicken cooked with double the onions, creating a rich and flavorful gravy.",
        popular: false
    }
];

// Cart Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize cart count
function updateCartCount() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = cartCount;
    });
}

// Add to cart
function addToCart(itemId, quantity = 1) {
    const item = menuItems.find(i => i.id === itemId);
    if (!item) return;

    const existingItem = cart.find(i => i.id === itemId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...item, quantity });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${item.name} added to cart!`);
}

// Remove from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Update cart quantity
function updateCartQuantity(itemId, quantity) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(itemId);
        } else {
            item.quantity = quantity;
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
        }
    }
}

// Get cart total
function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--success-color);
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Item card HTML
function createItemCard(item) {
    return `
        <div class="item-card" data-category="${item.category}">
            <div class="item-image">${item.image}</div>
            <div class="item-info">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="item-footer">
                    <span class="item-price">₹${item.price}</span>
                    <button class="add-to-cart" onclick="addToCart(${item.id})">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });

    // Update cart count on page load
    updateCartCount();
});

// Initialize popular items on homepage
document.addEventListener('DOMContentLoaded', function() {
    const popularItemsContainer = document.getElementById('popularItems');
    if (popularItemsContainer) {
        const popularItems = menuItems.filter(item => item.popular).slice(0, 4);
        popularItemsContainer.innerHTML = popularItems.map(item => `
            <div class="item-card" data-id="${item.id}">
                <div class="item-image">${item.image}</div>
                <div class="item-info">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <div class="item-footer">
                        <span class="item-price">₹${item.price}</span>
                        <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${item.id})">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Make cards clickable
        popularItemsContainer.querySelectorAll('.item-card').forEach(card => {
            const itemId = card.dataset.id;
            card.style.cursor = 'pointer';
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.add-to-cart')) {
                    window.location.href = `product-detail.html?id=${itemId}`;
                }
            });
        });
    }
});

