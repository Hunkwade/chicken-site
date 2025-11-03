// Checkout Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const checkoutForm = document.getElementById('checkoutForm');
    const orderItemsContainer = document.getElementById('orderItems');
    const placeOrderBtn = document.getElementById('placeOrderBtn');

    // Load order items
    function loadOrderItems() {
        if (cart.length === 0) {
            window.location.href = 'cart.html';
            return;
        }

        orderItemsContainer.innerHTML = cart.map(item => `
            <div class="summary-order-item">
                <div>
                    <strong>${item.name}</strong>
                    <div style="font-size: 0.9rem; color: var(--text-light);">Qty: ${item.quantity}</div>
                </div>
                <div style="font-weight: bold; color: var(--primary-color);">
                    ₹${item.price * item.quantity}
                </div>
            </div>
        `).join('');

        const subtotal = getCartTotal();
        const delivery = 50;
        const total = subtotal + delivery;

        document.getElementById('orderSubtotal').textContent = `₹${subtotal}`;
        document.getElementById('orderDelivery').textContent = `₹${delivery}`;
        document.getElementById('orderTotal').textContent = `₹${total}`;
    }

    // Form submission
    checkoutForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        placeOrderBtn.disabled = true;
        placeOrderBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Placing Order...';

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            pincode: document.getElementById('pincode').value,
            instructions: document.getElementById('instructions').value,
            payment: document.querySelector('input[name="payment"]:checked').value,
            items: cart.map(item => ({
                name: item.name,
                quantity: item.quantity,
                price: item.price
            })),
            subtotal: getCartTotal(),
            delivery: 50,
            total: getCartTotal() + 50,
            orderDate: new Date().toISOString(),
            orderId: 'ORD' + Date.now()
        };

        try {
            // Submit to Google Sheets
            await submitToGoogleSheets(formData);
            
            // Show success modal
            const orderId = formData.orderId;
            document.getElementById('orderId').textContent = orderId;
            document.getElementById('successModal').classList.add('show');
            
            // Clear cart
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            
        } catch (error) {
            console.error('Error placing order:', error);
            alert('There was an error placing your order. Please try again or contact us.');
            placeOrderBtn.disabled = false;
            placeOrderBtn.innerHTML = '<i class="fas fa-check"></i> Place Order';
        }
    });

    // Submit to Google Sheets
    async function submitToGoogleSheets(data) {
        // Google Apps Script Web App URL
        // Replace this with your Google Apps Script deployment URL
        const scriptURL = 'YOUR_GOOGLE_APPS_SCRIPT_URL';
        
        if (scriptURL === 'YOUR_GOOGLE_APPS_SCRIPT_URL') {
            // Fallback: Store in localStorage for now
            const orders = JSON.parse(localStorage.getItem('orders') || '[]');
            orders.push(data);
            localStorage.setItem('orders', JSON.stringify(orders));
            console.log('Order stored locally. Please set up Google Sheets integration.');
            return;
        }

        try {
            const response = await fetch(scriptURL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            
            // Note: no-cors mode doesn't allow reading response
            // The script should handle the submission
        } catch (error) {
            // If Google Sheets fails, store locally as backup
            const orders = JSON.parse(localStorage.getItem('orders') || '[]');
            orders.push(data);
            localStorage.setItem('orders', JSON.stringify(orders));
            throw error;
        }
    }

    loadOrderItems();
});

