// Homepage specific JavaScript - Slide System
let currentSlideIndex = 0;
let slideItems = [];

// Initialize slide system
document.addEventListener('DOMContentLoaded', function() {
    initializeSlides();
    setupSearch();
});

// Slide functionality - Simple one product per slide
function initializeSlides() {
    const slideTrack = document.getElementById('carouselTrack');
    const slideDots = document.getElementById('carouselDots');
    
    if (!slideTrack) return;
    
    // Get 10 popular menu items
    slideItems = menuItems.filter(item => item.popular).slice(0, 10);
    
    // Create slide items
    const categoryLabels = {
        'curry': 'Curry',
        'biryani': 'Biryani',
        'tandoori': 'Tandoori',
        'starter': 'Starter'
    };
    
    slideTrack.innerHTML = slideItems.map((item, index) => `
        <div class="carousel-item slide-item ${index === 0 ? 'active' : ''}" data-id="${item.id}" data-slide="${index}">
            <div class="carousel-item-image">${item.image}</div>
            <div class="carousel-item-info">
                <div class="carousel-item-category">${categoryLabels[item.category] || item.category}</div>
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
                <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); addToCart(${item.id})">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
    
    // Create dots - one dot per product (10 dots for 10 products)
    // On desktop, dots will be hidden
    const isMobile = window.innerWidth < 768;
    slideDots.innerHTML = Array.from({ length: slideItems.length }, (_, i) => 
        `<span class="carousel-dot ${i === 0 ? 'active' : ''}" onclick="goToSlide(${i})"></span>`
    ).join('');
    
    // Hide dots on desktop
    if (!isMobile) {
        slideDots.style.display = 'none';
    }
    
    // Make slide items clickable
    slideTrack.querySelectorAll('.slide-item').forEach(item => {
        item.addEventListener('click', (e) => {
            if (!e.target.closest('button')) {
                const itemId = item.dataset.id;
                window.location.href = `product-detail.html?id=${itemId}`;
            }
        });
    });
    
    // Initialize first slide
    updateSlide();
    
    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    
    slideTrack.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    slideTrack.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            nextSlide();
        }
        if (touchEndX > touchStartX + 50) {
            prevSlide();
        }
    }
}

function nextSlide() {
    currentSlideIndex = (currentSlideIndex + 1) % slideItems.length;
    updateSlide();
}

function prevSlide() {
    currentSlideIndex = (currentSlideIndex - 1 + slideItems.length) % slideItems.length;
    updateSlide();
}

function goToSlide(index) {
    if (index >= 0 && index < slideItems.length) {
        currentSlideIndex = index;
        updateSlide();
    }
}

function updateSlide() {
    const slideTrack = document.getElementById('carouselTrack');
    const slideDots = document.getElementById('carouselDots');
    
    if (!slideTrack) return;
    
    const isMobile = window.innerWidth < 768;
    
    if (isMobile) {
        // Mobile: Hide all slides except the active one
        slideTrack.querySelectorAll('.slide-item').forEach((item, index) => {
            if (index === currentSlideIndex) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
        
        // Update dots
        if (slideDots) {
            slideDots.querySelectorAll('.carousel-dot').forEach((dot, index) => {
                dot.classList.toggle('active', index === currentSlideIndex);
            });
        }
    } else {
        // Desktop: Show all products
        slideTrack.querySelectorAll('.slide-item').forEach((item) => {
            item.classList.add('active');
        });
        
        // Hide dots on desktop since all products are visible
        if (slideDots) {
            slideDots.style.display = 'none';
        }
    }
}

// Make slide functions global
window.moveCarousel = function(direction) {
    // Only work on mobile
    if (window.innerWidth < 768) {
        if (direction > 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    }
};
window.goToSlide = function(index) {
    // Only work on mobile
    if (window.innerWidth < 768) {
        goToSlide(index);
    }
};

// Update on window resize
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        updateSlide();
    }, 250);
});

// Search functionality
function setupSearch() {
    const searchInput = document.getElementById('heroSearch');
    const searchResults = document.getElementById('searchResults');
    const searchBtn = document.querySelector('.search-btn');
    
    if (!searchInput || !searchResults) return;
    
    let searchTimeout;
    
    // Live search on input
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        const query = e.target.value.trim().toLowerCase();
        
        if (query.length < 2) {
            searchResults.innerHTML = '';
            searchResults.classList.remove('active');
            return;
        }
        
        searchTimeout = setTimeout(() => {
            performSearch(query);
        }, 300);
    });
    
    // Enter key to search
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const query = searchInput.value.trim().toLowerCase();
            if (query.length >= 2) {
                performSearch(query);
            } else {
                // If query is too short, navigate to menu page
                window.location.href = 'menu.html';
            }
        }
    });
    
    // Search button click
    if (searchBtn) {
        searchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const query = searchInput.value.trim().toLowerCase();
            if (query.length >= 2) {
                performSearch(query);
            } else {
                // If query is too short, navigate to menu page
                window.location.href = 'menu.html';
            }
        });
    }
    
    // Show results when input is focused and has value
    searchInput.addEventListener('focus', () => {
        if (searchInput.value.trim().length >= 2) {
            performSearch();
            searchResults.classList.add('active');
        }
    });
    
    // Hide results when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.hero-search')) {
            searchResults.classList.remove('active');
        }
    });
}

function performSearch(query = null) {
    const searchInput = document.getElementById('heroSearch');
    const searchResults = document.getElementById('searchResults');
    
    if (!searchInput || !searchResults) return;
    
    // Check if menuItems is available
    if (typeof menuItems === 'undefined' || !menuItems || menuItems.length === 0) {
        console.error('menuItems is not defined or empty');
        searchResults.innerHTML = `
            <div class="search-no-results">
                <i class="fas fa-exclamation-circle"></i>
                <p>Menu items not loaded. Please refresh the page.</p>
            </div>
        `;
        searchResults.classList.add('active');
        return;
    }
    
    const searchQuery = query || searchInput.value.trim().toLowerCase();
    
    if (searchQuery.length < 2) {
        searchResults.innerHTML = '';
        searchResults.classList.remove('active');
        return;
    }
    
    // Filter menu items - search in name, description, and category
    const results = menuItems.filter(item => {
        const nameMatch = item.name.toLowerCase().includes(searchQuery);
        const descMatch = item.description ? item.description.toLowerCase().includes(searchQuery) : false;
        const catMatch = item.category ? item.category.toLowerCase().includes(searchQuery) : false;
        return nameMatch || descMatch || catMatch;
    });
    
    if (results.length === 0) {
        searchResults.innerHTML = `
            <div class="search-no-results">
                <i class="fas fa-search"></i>
                <p>No dishes found matching "${searchQuery}"</p>
                <small>Try a different search term</small>
            </div>
        `;
    } else {
        searchResults.innerHTML = results.slice(0, 5).map(item => `
            <div class="search-result-item" onclick="window.location.href='product-detail.html?id=${item.id}'">
                <div class="search-result-image">${item.image}</div>
                <div class="search-result-info">
                    <h4>${item.name}</h4>
                    <p>₹${item.price}</p>
                </div>
                <i class="fas fa-chevron-right"></i>
            </div>
        `).join('');
        
        // If more than 5 results, add "View all" link
        if (results.length > 5) {
            searchResults.innerHTML += `
                <div class="search-view-all" onclick="window.location.href='menu.html?search=${encodeURIComponent(searchQuery)}'">
                    <i class="fas fa-list"></i>
                    <span>View all ${results.length} results</span>
                </div>
            `;
        }
    }
    
    // Ensure results are visible
    searchResults.classList.add('active');
    
    // Force display and visibility
    searchResults.style.display = 'block';
    searchResults.style.visibility = 'visible';
    searchResults.style.opacity = '1';
    
    // Force reflow to trigger animation
    setTimeout(() => {
        searchResults.offsetHeight;
    }, 10);
    
    // Scroll to top if needed
    searchResults.scrollTop = 0;
    
    // Debug log
    console.log('Search results:', results.length, 'items found');
    console.log('Search results element:', searchResults);
    console.log('Active class:', searchResults.classList.contains('active'));
}

// Make performSearch available globally for debugging
window.performSearch = performSearch;

