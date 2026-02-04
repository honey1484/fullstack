// ===================================
// ROUGE - Fashion Store JavaScript
// Cart, Filters, Dynamic Price Updates
// ===================================

// Product Data (Prices in Indian Rupees - All below ₹5000)
// Using Unsplash placeholder images - Replace with your actual product images
const products = [
    {
        id: 1,
        name: 'Velvet Evening Gown',
        category: 'women',
        price: 3499,
        oldPrice: 4299,
        badge: 'Sale',
        image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500&h=600&fit=crop',
        description: 'Luxurious velvet with elegant draping'
    },
    {
        id: 2,
        name: 'Silk Cocktail Dress',
        category: 'women',
        price: 2899,
        oldPrice: null,
        badge: 'New',
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=600&fit=crop',
        description: 'Premium silk in timeless design'
    },
    {
        id: 3,
        name: 'Cashmere Blazer',
        category: 'women',
        price: 4199,
        oldPrice: null,
        badge: null,
        image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500&h=600&fit=crop',
        description: 'Tailored cashmere perfection'
    },
    {
        id: 4,
        name: 'Italian Wool Suit',
        category: 'men',
        price: 4899,
        oldPrice: null,
        badge: 'Premium',
        image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=600&fit=crop',
        description: 'Hand-tailored Italian excellence'
    },
    {
        id: 5,
        name: 'Leather Oxford Shoes',
        category: 'men',
        price: 2799,
        oldPrice: 3299,
        badge: 'Sale',
        image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500&h=600&fit=crop',
        description: 'Handcrafted leather footwear'
    },
    {
        id: 6,
        name: 'Black Blazer',
        category: 'men',
        price: 3299,
        oldPrice: null,
        badge: null,
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&h=600&fit=crop',
        description: 'Classic black blazer for every occasion'
    },
    {
        id: 7,
        name: 'Leather Handbag',
        category: 'accessories',
        price: 3899,
        oldPrice: null,
        badge: 'New',
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=600&fit=crop',
        description: 'Italian leather with gold hardware'
    },
    {
        id: 8,
        name: 'Designer Sunglasses',
        category: 'accessories',
        price: 1999,
        oldPrice: 2499,
        badge: 'Sale',
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=600&fit=crop',
        description: 'UV protection with style'
    },
    {
        id: 9,
        name: 'Silk Scarf',
        category: 'accessories',
        price: 1299,
        oldPrice: null,
        badge: null,
        image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500&h=600&fit=crop',
        description: 'Hand-rolled Italian silk'
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('rougeCart')) || [];
let currentFilter = 'all';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const newsletterForm = document.getElementById('newsletterForm');

// ===================================
// PRODUCT RENDERING
// ===================================

function renderProducts(filter = 'all') {
    currentFilter = filter;
    productsGrid.innerHTML = '';

    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);

    filteredProducts.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        const priceHTML = product.oldPrice 
            ? `<span class="product-price old-price">₹${product.oldPrice.toLocaleString('en-IN')}</span>
               <span class="product-price">₹${product.price.toLocaleString('en-IN')}</span>`
            : `<span class="product-price">₹${product.price.toLocaleString('en-IN')}</span>`;

        const badgeHTML = product.badge 
            ? `<div class="product-badge">${product.badge}</div>` 
            : '';

        card.innerHTML = `
            <div class="product-image">
                ${badgeHTML}
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price-container" id="price-container-${product.id}">
                    ${priceHTML}
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
        
        productsGrid.appendChild(card);
    });

    updateProductPrices();
}

// ===================================
// FILTER FUNCTIONALITY
// ===================================

function filterCategory(category) {
    // Update active filter button in products section
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase() === category || 
            (category === 'all' && btn.textContent.toLowerCase() === 'all')) {
            btn.classList.add('active');
        }
    });

    // Add visual feedback to category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.style.transform = 'scale(1)';
        card.style.opacity = '0.7';
        
        if (card.getAttribute('data-category') === category) {
            card.style.transform = 'scale(1.05)';
            card.style.opacity = '1';
            card.style.borderColor = 'var(--gold-accent)';
            
            // Reset after animation
            setTimeout(() => {
                card.style.transform = '';
                card.style.borderColor = '';
            }, 1000);
        }
    });

    // Reset all category cards opacity after delay
    setTimeout(() => {
        document.querySelectorAll('.category-card').forEach(card => {
            card.style.opacity = '1';
        });
    }, 500);

    // Render filtered products with fade effect
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.style.opacity = '0';
    
    setTimeout(() => {
        renderProducts(category);
        productsGrid.style.opacity = '1';
    }, 200);

    // Scroll to products section smoothly
    document.getElementById('new-arrivals').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });

    // Update section header text based on filter
    const sectionHeader = document.querySelector('.products-section .section-header h2');
    const headerTexts = {
        'all': 'New Arrivals',
        'women': "Women's Collection",
        'men': "Men's Collection",
        'accessories': 'Accessories Collection'
    };
    
    sectionHeader.style.opacity = '0';
    setTimeout(() => {
        sectionHeader.textContent = headerTexts[category] || 'New Arrivals';
        sectionHeader.style.opacity = '1';
    }, 200);
}

// ===================================
// CART FUNCTIONS
// ===================================

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();
    updateProductPrices();
    showCartFeedback(event.target);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    updateProductPrices();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
            updateProductPrices();
        }
    }
}

function saveCart() {
    localStorage.setItem('rougeCart', JSON.stringify(cart));
}

function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Trigger animation
    cartCount.style.animation = 'none';
    setTimeout(() => {
        cartCount.style.animation = 'pop 0.3s ease';
    }, 10);

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
                <p>Your bag is empty</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
        `).join('');
    }

    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `₹${total.toLocaleString('en-IN')}`;
}

function updateProductPrices() {
    products.forEach(product => {
        const cartItem = cart.find(item => item.id === product.id);
        const priceContainer = document.getElementById(`price-container-${product.id}`);
        
        if (priceContainer) {
            if (cartItem && cartItem.quantity > 1) {
                const totalPrice = product.price * cartItem.quantity;
                const oldPriceHTML = product.oldPrice 
                    ? `<span class="product-price old-price">₹${(product.oldPrice * cartItem.quantity).toLocaleString('en-IN')}</span>` 
                    : '';
                
                priceContainer.innerHTML = `
                    ${oldPriceHTML}
                    <span class="product-price">₹${totalPrice.toLocaleString('en-IN')}</span>
                    <span style="font-size: 0.85rem; color: var(--gray-medium); margin-left: 0.5rem;">
                        (${cartItem.quantity}x)
                    </span>
                `;
            } else {
                const oldPriceHTML = product.oldPrice 
                    ? `<span class="product-price old-price">₹${product.oldPrice.toLocaleString('en-IN')}</span>` 
                    : '';
                
                priceContainer.innerHTML = `
                    ${oldPriceHTML}
                    <span class="product-price">₹${product.price.toLocaleString('en-IN')}</span>
                `;
            }
        }
    });
}

function showCartFeedback(button) {
    const originalText = button.textContent;
    button.textContent = 'Added!';
    button.style.background = 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)';
    button.style.borderColor = 'transparent';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
        button.style.borderColor = '';
    }, 1200);
}

// ===================================
// CART SIDEBAR CONTROLS
// ===================================

function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// ===================================
// MOBILE MENU
// ===================================

function toggleMenu() {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
}

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================

let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(74, 14, 14, 0.3)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// NEWSLETTER FORM
// ===================================

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input').value;
    
    // Show success message
    const button = newsletterForm.querySelector('button');
    const originalText = button.textContent;
    button.textContent = 'Subscribed! ✓';
    button.style.background = '#22c55e';
    button.style.borderColor = '#22c55e';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
        button.style.borderColor = '';
        newsletterForm.reset();
    }, 3000);
});

// ===================================
// SMOOTH SCROLL
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            }
        }
    });
});

// ===================================
// EVENT LISTENERS
// ===================================

cartBtn.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartSidebar);
cartOverlay.addEventListener('click', closeCartSidebar);
menuToggle.addEventListener('click', toggleMenu);

// Close mobile menu when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
    }
});

// ===================================
// INITIALIZE
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    
    // Add entrance animation to hero
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        setTimeout(() => {
            heroContent.style.transition = 'opacity 1s ease-out';
            heroContent.style.opacity = '1';
        }, 200);
    }
});

// ===================================
// KEYBOARD SHORTCUTS
// ===================================

document.addEventListener('keydown', (e) => {
    // Press 'C' to toggle cart
    if (e.key === 'c' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        if (cartSidebar.classList.contains('active')) {
            closeCartSidebar();
        } else {
            openCart();
        }
    }
    
    // Press 'Escape' to close cart
    if (e.key === 'Escape') {
        closeCartSidebar();
    }
});