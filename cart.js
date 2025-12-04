// ==========================================
// Cart Functionality
// ==========================================

// Open Cart
function openCart() {
    document.getElementById('cartOverlay').classList.add('active');
    document.getElementById('cartSidebar').classList.add('active');
    document.body.style.overflow = 'hidden';
    renderCartItems();
}

// Close Cart
function closeCart() {
    document.getElementById('cartOverlay').classList.remove('active');
    document.getElementById('cartSidebar').classList.remove('active');
    document.body.style.overflow = '';
}

// Update Cart UI (count badge)
function updateCartUI() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    const countElements = document.querySelectorAll('.cart-count, #cartCount');
    countElements.forEach(el => {
        el.textContent = totalItems;
        el.style.display = totalItems > 0 ? 'flex' : 'none';
    });
}

// Render Cart Items
function renderCartItems() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const lang = localStorage.getItem('lang') || 'en';
    const cartItemsContainer = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
                <p>${lang === 'ru' ? 'Ваша корзина пуста' : (lang === 'hy' ? 'Ձdelays delays delays' : 'Your cart is empty')}</p>
            </div>
        `;
        if (cartFooter) cartFooter.style.display = 'none';
        return;
    }
    
    if (cartFooter) cartFooter.style.display = 'block';
    
    cartItemsContainer.innerHTML = cart.map(item => {
        const name = lang === 'ru' ? item.nameRu : (lang === 'hy' ? item.nameHy : item.name);
        return `
            <div class="cart-item" data-item-id="${item.id}">
                <img src="${item.image}" alt="${name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${name}</div>
                    <div class="cart-item-price">֏${item.price.toLocaleString()}</div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateCartItemQty('${item.id}', -1)">−</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateCartItemQty('${item.id}', 1)">+</button>
                    </div>
                    <button class="cart-item-remove" onclick="removeCartItem('${item.id}')">
                        ${lang === 'ru' ? 'Удалить' : (lang === 'hy' ? 'delays' : 'Remove')}
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const cartTotal = document.getElementById('cartTotal');
    if (cartTotal) {
        cartTotal.textContent = `֏${total.toLocaleString()}`;
    }
}

// Update Cart Item Quantity
function updateCartItemQty(itemId, delta) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(i => i.id === itemId);
    
    if (item) {
        item.quantity = Math.max(1, item.quantity + delta);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCartItems();
        updateCartUI();
    }
}

// Remove Cart Item
function removeCartItem(itemId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCartItems();
    updateCartUI();
}

// Clear Cart
function clearCart() {
    localStorage.removeItem('cart');
    renderCartItems();
    updateCartUI();
}

// Go to Checkout
function goToCheckout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) return;
    
    closeCart();
    window.location.href = 'checkout.html';
}

// Calculate Cart Total
function getCartTotal() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Initialize cart UI on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
});

