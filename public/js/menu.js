// Menu Page JavaScript - Enhanced Version
let currentCategory = 'all';
let filteredItems = [];

document.addEventListener('DOMContentLoaded', function() {
    const menuContainer = document.getElementById('menuItems');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const itemCount = document.getElementById('itemCount');
    const emptyState = document.getElementById('emptyState');
    
    // Update filter counts
    updateFilterCounts();

    // Check URL parameters for category
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam) {
        currentCategory = categoryParam;
        // Activate the corresponding filter button
        filterButtons.forEach(btn => {
            if (btn.dataset.category === categoryParam) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    // Update filter button counts
    function updateFilterCounts() {
        const categories = ['all', 'curry', 'biryani', 'tandoori', 'starter'];
        categories.forEach(category => {
            const count = category === 'all' 
                ? menuItems.length 
                : menuItems.filter(item => item.category === category).length;
            
            const btn = document.querySelector(`.filter-btn[data-category="${category}"]`);
            if (btn) {
                const countSpan = btn.querySelector('.filter-count');
                if (countSpan) {
                    countSpan.textContent = count;
                }
            }
        });
    }

    // Load and display menu items
    function loadMenuItems() {
        // Filter by category
        let items = currentCategory === 'all' 
            ? [...menuItems] 
            : menuItems.filter(item => item.category === currentCategory);
        
        filteredItems = items;
        updateItemCount(items.length);
        
        // Show empty state if no items
        if (items.length === 0) {
            menuContainer.innerHTML = '';
            emptyState.style.display = 'flex';
            return;
        }
        
        emptyState.style.display = 'none';
        
        // Render items with animation
        menuContainer.innerHTML = items.map((item, index) => `
            <div class="item-card" data-id="${item.id}" style="animation-delay: ${index * 0.05}s">
                <div class="item-image-wrapper">
                    <div class="item-image">${item.image}</div>
                    ${item.popular ? '<span class="popular-badge"><i class="fas fa-star"></i> Popular</span>' : ''}
                </div>
                <div class="item-info">
                    <div class="item-header">
                        <h3>${item.name}</h3>
                        <span class="item-category">${getCategoryLabel(item.category)}</span>
                    </div>
                    <p class="item-description">${item.description}</p>
                    <div class="item-footer">
                        <span class="item-price">₹${item.price}</span>
                        <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${item.id}); animateAddToCart(event)">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Attach click listeners
        menuContainer.querySelectorAll('.item-card').forEach(card => {
            const itemId = card.dataset.id;
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.add-to-cart')) {
                    window.location.href = `product-detail.html?id=${itemId}`;
                }
            });
        });
    }

    function getCategoryLabel(category) {
        const labels = {
            'curry': 'Curry',
            'biryani': 'Biryani',
            'tandoori': 'Tandoori',
            'starter': 'Starter'
        };
        return labels[category] || category;
    }

    function updateItemCount(count) {
        if (itemCount) {
            itemCount.textContent = `${count} ${count === 1 ? 'item' : 'items'} found`;
        }
    }

    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            
            // Smooth scroll to items
            const menuItemsSection = document.querySelector('.menu-items');
            if (menuItemsSection) {
                setTimeout(() => {
                    menuItemsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            }
            
            loadMenuItems();
            
            // Update URL without page reload
            const url = new URL(window.location);
            if (currentCategory === 'all') {
                url.searchParams.delete('category');
            } else {
                url.searchParams.set('category', currentCategory);
            }
            window.history.pushState({}, '', url);
        });
    });

    // Initial load
    loadMenuItems();
    updateCartCount();
});

// Clear all filters function (called from empty state button)
function clearAllFilters() {
    currentCategory = 'all';
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        if (btn.dataset.category === 'all') {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Reload items by dispatching a custom event or calling the function directly
    const menuContainer = document.getElementById('menuItems');
    const emptyState = document.getElementById('emptyState');
    const itemCount = document.getElementById('itemCount');
    
    if (menuContainer) {
        let items = [...menuItems];
        
        if (itemCount) {
            itemCount.textContent = `${items.length} ${items.length === 1 ? 'item' : 'items'} found`;
        }
        
        if (emptyState) {
            emptyState.style.display = 'none';
        }
        
        menuContainer.innerHTML = items.map((item, index) => `
            <div class="item-card" data-id="${item.id}" style="animation-delay: ${index * 0.05}s">
                <div class="item-image-wrapper">
                    <div class="item-image">${item.image}</div>
                    ${item.popular ? '<span class="popular-badge"><i class="fas fa-star"></i> Popular</span>' : ''}
                </div>
                <div class="item-info">
                    <div class="item-header">
                        <h3>${item.name}</h3>
                        <span class="item-category">${getCategoryLabel(item.category)}</span>
                    </div>
                    <p class="item-description">${item.description}</p>
                    <div class="item-footer">
                        <span class="item-price">₹${item.price}</span>
                        <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${item.id}); animateAddToCart(event)">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        
        menuContainer.querySelectorAll('.item-card').forEach(card => {
            const itemId = card.dataset.id;
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.add-to-cart')) {
                    window.location.href = `product-detail.html?id=${itemId}`;
                }
            });
        });
    }
}

function getCategoryLabel(category) {
    const labels = {
        'curry': 'Curry',
        'biryani': 'Biryani',
        'tandoori': 'Tandoori',
        'starter': 'Starter'
    };
    return labels[category] || category;
}

// Add to cart animation
function animateAddToCart(event) {
    const button = event.currentTarget;
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check"></i> Added!';
    button.style.background = 'var(--success-color)';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = '';
        button.disabled = false;
    }, 1500);
}
