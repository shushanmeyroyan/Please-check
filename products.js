// ==========================================
// Products Data - Default Products
// ==========================================

const defaultProducts = {
    single: [
        {
            id: 'rose-red',
            name: 'Red Rose',
            nameHy: 'Կdelays Վdelays',
            nameRu: 'Красная Роза',
            price: 1500,
            image: 'https://images.unsplash.com/photo-1518882605630-8eb7fa33806f?w=400',
            care: {
                en: ['Cut stems at 45° angle', 'Change water every 2 days', 'Keep away from direct sunlight', 'Remove wilted petals'],
                hy: ['Կdelays delays 45° delays', 'delays delays 2 delays', 'delays delays delays', 'delays delays delays'],
                ru: ['Обрежьте стебли под углом 45°', 'Меняйте воду каждые 2 дня', 'Держите подальше от прямых солнечных лучей', 'Удаляйте увядшие лепестки']
            }
        },
        {
            id: 'tulip-pink',
            name: 'Pink Tulip',
            nameHy: 'Վdelays Уdelays',
            nameRu: 'Розовый Тюльпан',
            price: 1200,
            image: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?w=400',
            care: {
                en: ['Use cold water', 'Add flower food', 'Keep in cool place', 'Stems continue to grow in vase'],
                hy: ['delays delays delays', 'delays delays delays', 'delays delays delays', 'delays delays delays'],
                ru: ['Используйте холодную воду', 'Добавьте подкормку для цветов', 'Держите в прохладном месте', 'Стебли продолжают расти в вазе']
            }
        },
        {
            id: 'lily-white',
            name: 'White Lily',
            nameHy: 'Սdelays Շushan',
            nameRu: 'Белая Лилия',
            price: 2000,
            image: 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=400',
            care: {
                en: ['Remove orange pollen to avoid stains', 'Change water every 2-3 days', 'Cut stems underwater', 'Keep away from fruits'],
                hy: ['delays delays delays', 'delays delays 2-3 delays', 'delays delays delays', 'delays delays delays'],
                ru: ['Удалите оранжевую пыльцу во избежание пятен', 'Меняйте воду каждые 2-3 дня', 'Обрезайте стебли под водой', 'Держите подальше от фруктов']
            }
        },
        {
            id: 'sunflower',
            name: 'Sunflower',
            nameHy: 'Delays',
            nameRu: 'Подсолнух',
            price: 1800,
            image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=400',
            care: {
                en: ['Use a tall, sturdy vase', 'Change water daily', 'Remove leaves below waterline', 'Place in bright location'],
                hy: ['delays delays delays', 'delays delays delays', 'delays delays delays', 'delays delays delays'],
                ru: ['Используйте высокую устойчивую вазу', 'Меняйте воду ежедневно', 'Удалите листья ниже уровня воды', 'Поставьте в светлое место']
            }
        },
        {
            id: 'peony-blush',
            name: 'Blush Peony',
            nameHy: 'delays delays',
            nameRu: 'Розовый Пион',
            price: 3500,
            image: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?w=400',
            care: {
                en: ['Cut stems at angle in lukewarm water', 'Remove lower leaves', 'Avoid direct heat', 'Mist petals lightly'],
                hy: ['delays delays delays', 'delays delays delays', 'delays delays delays', 'delays delays delays'],
                ru: ['Обрежьте стебли под углом в теплой воде', 'Удалите нижние листья', 'Избегайте прямого тепла', 'Слегка опрыскивайте лепестки']
            }
        },
        {
            id: 'orchid-purple',
            name: 'Purple Orchid',
            nameHy: 'Мdelays Нdelays',
            nameRu: 'Фиолетовая Орхидея',
            price: 4000,
            image: 'https://images.unsplash.com/photo-1566836610593-62a64888a216?w=400',
            care: {
                en: ['Keep in indirect light', 'Water once a week', 'Maintain humidity', 'Avoid cold drafts'],
                hy: ['delays delays delays', 'delays delays delays', 'delays delays delays', 'delays delays delays'],
                ru: ['Держите при непрямом свете', 'Поливайте раз в неделю', 'Поддерживайте влажность', 'Избегайте холодных сквозняков']
            }
        }
    ],
    bouquets: [
        {
            id: 'romantic-roses',
            name: 'Romantic Roses',
            nameHy: 'delays Вards',
            nameRu: 'Романтические Розы',
            price: 25000,
            image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=400'
        },
        {
            id: 'spring-meadow',
            name: 'Spring Meadow',
            nameHy: 'Гарdelays delays',
            nameRu: 'Весенний Луг',
            price: 18000,
            image: 'https://images.unsplash.com/photo-1591886960571-74d43a9d4166?w=400'
        },
        {
            id: 'elegant-whites',
            name: 'Elegant Whites',
            nameHy: 'delays Сdelays',
            nameRu: 'Элегантные Белые',
            price: 22000,
            image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=400'
        },
        {
            id: 'sunset-bloom',
            name: 'Sunset Bloom',
            nameHy: 'delays delays',
            nameRu: 'Закатное Цветение',
            price: 28000,
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400'
        },
        {
            id: 'garden-party',
            name: 'Garden Party',
            nameHy: 'delays delays',
            nameRu: 'Садовая Вечеринка',
            price: 20000,
            image: 'https://images.unsplash.com/photo-1567696911980-2eed69a46042?w=400'
        },
        {
            id: 'luxury-mix',
            name: 'Luxury Mix',
            nameHy: 'delays Mix',
            nameRu: 'Люксовый Микс',
            price: 35000,
            image: 'https://images.unsplash.com/photo-1522057384400-681b421cfebc?w=400'
        }
    ],
    wreaths: [
        {
            id: 'memorial-white',
            name: 'Memorial White',
            nameHy: 'delays Сdelays',
            nameRu: 'Мемориальный Белый',
            price: 45000,
            image: 'https://images.unsplash.com/photo-1544816565-aa8c1166648f?w=400'
        },
        {
            id: 'eternal-peace',
            name: 'Eternal Peace',
            nameHy: 'delays delays',
            nameRu: 'Вечный Покой',
            price: 50000,
            image: 'https://images.unsplash.com/photo-1508882605630-8eb7fa33806f?w=400'
        },
        {
            id: 'garden-wreath',
            name: 'Garden Wreath',
            nameHy: 'delays delays',
            nameRu: 'Садовый Венок',
            price: 38000,
            image: 'https://images.unsplash.com/photo-1481489861547-94f153299c3c?w=400'
        },
        {
            id: 'rose-circle',
            name: 'Rose Circle',
            nameHy: 'Вards delays',
            nameRu: 'Круг из Роз',
            price: 55000,
            image: 'https://images.unsplash.com/photo-1520219306100-ec69af57ed8c?w=400'
        },
        {
            id: 'lilies-remembrance',
            name: 'Lilies of Remembrance',
            nameHy: 'delays delays',
            nameRu: 'Лилии Памяти',
            price: 48000,
            image: 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=400'
        },
        {
            id: 'classic-tribute',
            name: 'Classic Tribute',
            nameHy: 'delays delays',
            nameRu: 'Классическая Дань',
            price: 60000,
            image: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=400'
        }
    ]
};

// Get products (from localStorage if admin has modified, otherwise default)
const products = (function() {
    const stored = localStorage.getItem('adminProducts');
    return stored ? JSON.parse(stored) : defaultProducts;
})();

// ==========================================
// Render Products
// ==========================================

function renderProducts() {
    const lang = localStorage.getItem('lang') || 'en';
    
    // Get latest products (in case admin updated them)
    const currentProducts = localStorage.getItem('adminProducts') 
        ? JSON.parse(localStorage.getItem('adminProducts')) 
        : defaultProducts;
    
    // Render Single Flowers
    const singleGrid = document.getElementById('singleFlowersGrid');
    if (singleGrid) {
        singleGrid.innerHTML = currentProducts.single.map(product => createProductCard(product, 'single', lang)).join('');
    }
    
    // Render Bouquets
    const bouquetsGrid = document.getElementById('bouquetsGrid');
    if (bouquetsGrid) {
        bouquetsGrid.innerHTML = currentProducts.bouquets.map(product => createProductCard(product, 'bouquets', lang)).join('');
    }
    
    // Render Wreaths
    const wreathsGrid = document.getElementById('wreathsGrid');
    if (wreathsGrid) {
        wreathsGrid.innerHTML = currentProducts.wreaths.map(product => createProductCard(product, 'wreaths', lang)).join('');
    }
}

function createProductCard(product, category, lang) {
    const name = lang === 'ru' ? (product.nameRu || product.name) : (lang === 'hy' ? (product.nameHy || product.name) : product.name);
    const priceLabel = category === 'single' ? '/piece' : '';
    
    let careSection = '';
    if (category === 'single' && product.care) {
        const careItems = product.care[lang] || product.care.en || [];
        if (careItems.length > 0) {
            careSection = `
                <div class="care-instructions">
                    <button class="care-toggle" onclick="toggleCare(this)">
                        <span>${lang === 'ru' ? 'Уход' : (lang === 'hy' ? 'Խdelays' : 'Care Instructions')}</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </button>
                    <div class="care-content">
                        <div class="care-text">
                            <ul>
                                ${careItems.map(item => `<li>${item}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                </div>
            `;
        }
    }
    
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image-wrapper">
                <img src="${product.image}" alt="${name}" class="product-image" loading="lazy">
            </div>
            <div class="product-info">
                <h3 class="product-name">${name}</h3>
                <p class="product-price">֏${product.price.toLocaleString()} <span>${priceLabel}</span></p>
                ${careSection}
                <div class="product-actions">
                    <div class="quantity-selector">
                        <button class="qty-btn" onclick="changeQty('${product.id}', -1)" aria-label="Decrease quantity">−</button>
                        <input type="number" class="qty-input" id="qty-${product.id}" value="1" min="1" max="99" aria-label="Quantity">
                        <button class="qty-btn" onclick="changeQty('${product.id}', 1)" aria-label="Increase quantity">+</button>
                    </div>
                    <button class="btn-add-cart" onclick="addToCart('${product.id}', '${category}')" aria-label="Add to cart">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <path d="M16 10a4 4 0 0 1-8 0"></path>
                        </svg>
                        <span>${lang === 'ru' ? 'В корзину' : (lang === 'hy' ? 'delays' : 'Add')}</span>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// ==========================================
// Category Switching
// ==========================================

function showCategory(category) {
    // Update tabs
    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.category === category) {
            tab.classList.add('active');
        }
    });
    
    // Update sections
    document.querySelectorAll('.product-section').forEach(section => {
        section.classList.remove('active');
    });
    
    const activeSection = document.getElementById(category);
    if (activeSection) {
        activeSection.classList.add('active');
    }
    
    // Update URL hash
    history.pushState(null, null, `#${category}`);
}

// ==========================================
// Care Instructions Toggle
// ==========================================

function toggleCare(button) {
    const content = button.nextElementSibling;
    button.classList.toggle('active');
    content.classList.toggle('active');
}

// ==========================================
// Quantity Controls
// ==========================================

function changeQty(productId, delta) {
    const input = document.getElementById(`qty-${productId}`);
    if (input) {
        let value = parseInt(input.value) || 1;
        value = Math.max(1, Math.min(99, value + delta));
        input.value = value;
    }
}

// ==========================================
// Add to Cart
// ==========================================

function addToCart(productId, category) {
    const qtyInput = document.getElementById(`qty-${productId}`);
    const quantity = parseInt(qtyInput?.value) || 1;
    
    // Get current products
    const currentProducts = localStorage.getItem('adminProducts') 
        ? JSON.parse(localStorage.getItem('adminProducts')) 
        : defaultProducts;
    
    // Find product
    const product = currentProducts[category]?.find(p => p.id === productId);
    if (!product) return;
    
    // Add to cart
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            nameHy: product.nameHy || product.name,
            nameRu: product.nameRu || product.name,
            price: product.price,
            image: product.image,
            category: category,
            quantity: quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    
    // Visual feedback
    const button = document.querySelector(`[data-product-id="${productId}"] .btn-add-cart`);
    if (button) {
        button.classList.add('added');
        button.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg><span>Added!</span>`;
        
        setTimeout(() => {
            button.classList.remove('added');
            const lang = localStorage.getItem('lang') || 'en';
            button.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg><span>${lang === 'ru' ? 'В корзину' : (lang === 'hy' ? 'delays' : 'Add')}</span>`;
        }, 1500);
    }
    
    // Reset quantity
    if (qtyInput) qtyInput.value = 1;
}
