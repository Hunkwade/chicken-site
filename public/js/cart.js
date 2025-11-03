// Cart Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartSummary = document.getElementById('cartSummary');
    const checkoutBtn = document.getElementById('checkoutBtn');

    function renderCart() {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '';
            cartItemsContainer.appendChild(emptyCart);
            checkoutBtn.disabled = true;
            return;
        }

        emptyCart.style.display = 'none';
        checkoutBtn.disabled = false;

        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">${item.image}</div>
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <div class="cart-item-controls">
                        <div class="quantity-control">
                            <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        </div>
                        <div>
                            <span style="font-size: 1.2rem; font-weight: bold; color: var(--primary-color);">
                                ₹${item.price * item.quantity}
                            </span>
                        </div>
                        <button class="remove-item" onclick="removeFromCart(${item.id}); renderCart(); updateTotals();">
                            <i class="fas fa-trash"></i> Remove
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        updateTotals();
    }

    function updateTotals() {
        const subtotal = getCartTotal();
        const delivery = 50;
        const total = subtotal + delivery;

        document.getElementById('subtotal').textContent = `₹${subtotal}`;
        document.getElementById('delivery').textContent = `₹${delivery}`;
        document.getElementById('total').textContent = `₹${total}`;
    }

    // Make cart functions global for onclick handlers
    window.removeFromCart = function(itemId) {
        removeFromCart(itemId);
        renderCart();
        updateTotals();
    };

    window.updateCartQuantity = function(itemId, quantity) {
        updateCartQuantity(itemId, quantity);
        renderCart();
        updateTotals();
    };

    // Checkout button
    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            window.location.href = 'checkout.html';
        }
    });

    renderCart();
    updateTotals();
});

