// Product Detail Page JavaScript

// Helper function to get emoji fallback for dishes
function getEmojiForDish(name) {
    const nameLower = name.toLowerCase();
    if (nameLower.includes('butter') || nameLower.includes('chicken')) return '🍗';
    if (nameLower.includes('biryani')) return '🍛';
    if (nameLower.includes('tandoori')) return '🔥';
    if (nameLower.includes('tikka')) return '🥘';
    if (nameLower.includes('curry')) return '🍲';
    if (nameLower.includes('korma')) return '🍴';
    if (nameLower.includes('vindaloo')) return '🌶️';
    if (nameLower.includes('kabab') || nameLower.includes('kebab')) return '🍢';
    if (nameLower.includes('wings')) return '🍗';
    return '🍽️';
}

document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = menuItems.find(item => item.id === productId);

    if (!product) {
        window.location.href = 'menu.html';
        return;
    }

    const categoryLabels = {
        'curry': 'Curry',
        'biryani': 'Biryani',
        'tandoori': 'Tandoori',
        'starter': 'Starter'
    };

    // Check if image is a URL/path or emoji
    const isImageUrl = product.image && (product.image.startsWith('http') || product.image.includes('/') || product.image.endsWith('.jpg') || product.image.endsWith('.png') || product.image.endsWith('.webp') || product.image.endsWith('.jpeg'));
    
    const detailContainer = document.getElementById('productDetail');
    detailContainer.innerHTML = `
        <div class="detail-content">
            <div class="detail-image-wrapper">
                ${isImageUrl 
                    ? `<img src="${product.image}" alt="${product.name}" class="detail-image-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                       <div class="detail-image detail-image-fallback" style="display: none;">${getEmojiForDish(product.name)}</div>`
                    : `<div class="detail-image detail-image-emoji">${product.image}</div>`
                }
                ${product.popular ? '<span class="detail-badge popular-badge"><i class="fas fa-star"></i> Popular</span>' : ''}
                <span class="detail-category-badge">${categoryLabels[product.category] || product.category}</span>
            </div>
            <div class="detail-info">
                <div class="detail-header">
                    <h1>${product.name}</h1>
                    <div class="detail-rating">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star-half-alt"></i>
                        <span class="rating-text">4.8 (250+ reviews)</span>
                    </div>
                </div>
                
                <div class="detail-price-section">
                    <div class="detail-price">₹${product.price}</div>
                    <div class="detail-price-info">
                        <span class="price-label">per serving</span>
                        <span class="price-note"><i class="fas fa-info-circle"></i> Delivery charges may apply</span>
                    </div>
                </div>
                
                <div class="detail-description">
                    <h3><i class="fas fa-utensils"></i> About This Dish</h3>
                    <p>${product.description}</p>
                    <p class="detail-extended">Experience the authentic flavors of Indian cuisine with this traditional recipe, prepared with fresh ingredients and aromatic spices that will transport you to the streets of India. Each bite is a celebration of rich, complex flavors that have been perfected over generations.</p>
                </div>

                <div class="detail-features">
                    <div class="feature-item">
                        <i class="fas fa-seedling"></i>
                        <div>
                            <strong>100% Fresh</strong>
                            <span>Farm-fresh chicken</span>
                        </div>
                    </div>
                    <div class="feature-item">
                        <i class="fas fa-pepper-hot"></i>
                        <div>
                            <strong>Authentic Spices</strong>
                            <span>Traditional Indian spices</span>
                        </div>
                    </div>
                    <div class="feature-item">
                        <i class="fas fa-fire"></i>
                        <div>
                            <strong>Made to Order</strong>
                            <span>Fresh preparation</span>
                        </div>
                    </div>
                    <div class="feature-item">
                        <i class="fas fa-clock"></i>
                        <div>
                            <strong>30-45 min</strong>
                            <span>Preparation time</span>
                        </div>
                    </div>
                </div>

                <div class="detail-nutrition">
                    <h3><i class="fas fa-chart-line"></i> Nutritional Info</h3>
                    <div class="nutrition-grid">
                        <div class="nutrition-item">
                            <span class="nutrition-label">Calories</span>
                            <span class="nutrition-value">350-450</span>
                        </div>
                        <div class="nutrition-item">
                            <span class="nutrition-label">Protein</span>
                            <span class="nutrition-value">25-30g</span>
                        </div>
                        <div class="nutrition-item">
                            <span class="nutrition-label">Carbs</span>
                            <span class="nutrition-value">15-20g</span>
                        </div>
                        <div class="nutrition-item">
                            <span class="nutrition-label">Fat</span>
                            <span class="nutrition-value">12-18g</span>
                        </div>
                    </div>
                </div>

                <div class="detail-allergens">
                    <h3><i class="fas fa-exclamation-triangle"></i> Allergen Information</h3>
                    <p>Contains: Dairy, Spices</p>
                    <p class="allergen-note"><i class="fas fa-info-circle"></i> Please inform us of any allergies when ordering</p>
                </div>
                
                <div class="detail-actions">
                    <div class="quantity-section">
                        <label>Quantity:</label>
                        <div class="quantity-control">
                            <button class="quantity-btn" onclick="changeQuantity(-1)">-</button>
                            <input type="number" id="productQuantity" value="1" min="1" max="10">
                            <button class="quantity-btn" onclick="changeQuantity(1)">+</button>
                        </div>
                    </div>
                    <button class="btn btn-primary btn-add-cart">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                    <button class="btn btn-secondary btn-wishlist">
                        <i class="far fa-heart"></i> Save
                    </button>
                </div>

                <div class="detail-delivery-info">
                    <div class="delivery-item">
                        <i class="fas fa-shipping-fast"></i>
                        <div>
                            <strong>Free Delivery</strong>
                            <span>On orders above ₹500</span>
                        </div>
                    </div>
                    <div class="delivery-item">
                        <i class="fas fa-undo"></i>
                        <div>
                            <strong>Easy Returns</strong>
                            <span>30-day return policy</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Related items
    const relatedItems = menuItems
        .filter(item => item.category === product.category && item.id !== product.id)
        .slice(0, 4);

    const relatedContainer = document.getElementById('relatedItems');
    if (relatedContainer && relatedItems.length > 0) {
        relatedContainer.innerHTML = relatedItems.map(item => {
            const isRelatedImageUrl = item.image && (item.image.startsWith('http') || item.image.includes('/') || item.image.endsWith('.jpg') || item.image.endsWith('.png') || item.image.endsWith('.webp') || item.image.endsWith('.jpeg'));
            
            return `
            <div class="item-card" onclick="window.location.href='product-detail.html?id=${item.id}'">
                <div class="item-image-wrapper">
                    ${isRelatedImageUrl 
                        ? `<img src="${item.image}" alt="${item.name}" class="item-image-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                           <div class="item-image item-image-fallback" style="display: none;">${item.image}</div>`
                        : `<div class="item-image">${item.image}</div>`
                    }
                    ${item.popular ? '<span class="popular-badge"><i class="fas fa-star"></i> Popular</span>' : ''}
                </div>
                <div class="item-info">
                    <div class="item-header">
                        <h3>${item.name}</h3>
                        <span class="item-category">${categoryLabels[item.category] || item.category}</span>
                    </div>
                    <p class="item-description">${item.description}</p>
                    <div class="item-footer">
                        <span class="item-price">₹${item.price}</span>
                        <button class="add-to-cart" onclick="event.stopPropagation(); window.location.href='product-detail.html?id=${item.id}'">
                            <i class="fas fa-eye"></i> View Details
                        </button>
                    </div>
                </div>
            </div>
            `;
        }).join('');
    } else if (relatedContainer) {
        relatedContainer.parentElement.parentElement.style.display = 'none';
    }

    window.changeQuantity = function(delta) {
        const input = document.getElementById('productQuantity');
        const currentValue = parseInt(input.value) || 1;
        const newValue = Math.max(1, currentValue + delta);
        input.value = newValue;
    };

    // Update add to cart to use quantity
    const addToCartBtn = detailContainer.querySelector('.btn-add-cart');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const quantity = parseInt(document.getElementById('productQuantity').value) || 1;
            addToCart(product.id, quantity);
            showNotification(`${quantity} x ${product.name} added to cart!`);
            
            // Animate button
            addToCartBtn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                addToCartBtn.style.transform = 'scale(1)';
            }, 150);
        });
    }

    // Wishlist button
    const wishlistBtn = detailContainer.querySelector('.btn-wishlist');
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', function() {
            const icon = wishlistBtn.querySelector('i');
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                wishlistBtn.style.color = 'var(--primary-color)';
                showNotification(`${product.name} saved to favorites!`);
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                wishlistBtn.style.color = '';
                showNotification(`${product.name} removed from favorites`);
            }
        });
    }
});

