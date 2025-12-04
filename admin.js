// ==========================================
// Admin Panel JavaScript
// ==========================================

// Check authentication
function checkAuth() {
    const isLoggedIn = localStorage.getItem('adminLoggedIn');
    if (isLoggedIn !== 'true') {
        window.location.href = 'admin-login.html';
    }
}

// Logout
function logout() {
    localStorage.removeItem('adminLoggedIn');
    localStorage.removeItem('adminLoginTime');
    window.location.href = 'admin-login.html';
}

// Toggle sidebar on mobile
function toggleSidebar() {
    const sidebar = document.getElementById('adminSidebar');
    sidebar.classList.toggle('active');
    
    // Create overlay if doesn't exist
    let overlay = document.querySelector('.sidebar-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        overlay.onclick = toggleSidebar;
        document.body.appendChild(overlay);
    }
    overlay.classList.toggle('active');
}

// Show section
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const section = document.getElementById(`section-${sectionName}`);
    if (section) {
        section.classList.add('active');
    }
    
    // Update nav
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.section === sectionName) {
            item.classList.add('active');
        }
    });
    
    // Close sidebar on mobile
    const sidebar = document.getElementById('adminSidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    if (sidebar) sidebar.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    
    // Store current section
    currentSection = sectionName;
}

// Current section tracker
let currentSection = 'dashboard';
let editingProductId = null;
let deletingProductId = null;

// Initialize admin products from default or localStorage
function initAdminProducts() {
    // Check if products are already in localStorage
    if (!localStorage.getItem('adminProducts')) {
        // Save default products to localStorage
        localStorage.setItem('adminProducts', JSON.stringify(products));
    }
    
    // Load and render products
    loadProducts();
    updateStats();
}

// Get products from localStorage
function getAdminProducts() {
    const stored = localStorage.getItem('adminProducts');
    return stored ? JSON.parse(stored) : products;
}

// Save products to localStorage
function saveAdminProducts(data) {
    localStorage.setItem('adminProducts', JSON.stringify(data));
}

// Load products into tables
function loadProducts() {
    const adminProducts = getAdminProducts();
    
    // Single flowers
    renderTable('singleTable', adminProducts.single, 'single');
    
    // Bouquets
    renderTable('bouquetsTable', adminProducts.bouquets, 'bouquets');
    
    // Wreaths
    renderTable('wreathsTable', adminProducts.wreaths, 'wreaths');
}

// Render table
function renderTable(tableId, items, category) {
    const tbody = document.getElementById(tableId);
    if (!tbody) return;
    
    if (items.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="4" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    No products yet. Click "Add" to create one.
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = items.map(item => `
        <tr>
            <td><img src="${item.image}" alt="${item.name}" class="table-image"></td>
            <td class="table-name">${item.name}</td>
            <td class="table-price">֏${item.price.toLocaleString()}</td>
            <td>
                <div class="table-actions">
                    <button class="btn-edit" onclick="editProduct('${item.id}', '${category}')" title="Edit">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                    </button>
                    <button class="btn-delete-small" onclick="deleteProduct('${item.id}', '${category}')" title="Delete">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Update stats
function updateStats() {
    const adminProducts = getAdminProducts();
    
    document.getElementById('singleCount').textContent = adminProducts.single.length;
    document.getElementById('bouquetsCount').textContent = adminProducts.bouquets.length;
    document.getElementById('wreathsCount').textContent = adminProducts.wreaths.length;
    document.getElementById('ordersCount').textContent = '0';
}

// Open Add Modal
function openAddModal() {
    editingProductId = null;
    document.getElementById('modalTitle').textContent = 'Add Product';
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    document.getElementById('productCategory').value = currentSection;
    
    // Show/hide care instructions based on category
    const careGroup = document.getElementById('careGroup');
    if (currentSection === 'single') {
        careGroup.style.display = 'block';
    } else {
        careGroup.style.display = 'none';
    }
    
    document.getElementById('productModal').classList.add('active');
}

// Edit Product
function editProduct(productId, category) {
    const adminProducts = getAdminProducts();
    const product = adminProducts[category].find(p => p.id === productId);
    
    if (!product) return;
    
    editingProductId = productId;
    document.getElementById('modalTitle').textContent = 'Edit Product';
    document.getElementById('productId').value = productId;
    document.getElementById('productCategory').value = category;
    document.getElementById('productName').value = product.name;
    document.getElementById('productNameHy').value = product.nameHy || '';
    document.getElementById('productNameRu').value = product.nameRu || '';
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productImage').value = product.image;
    
    // Care instructions
    const careGroup = document.getElementById('careGroup');
    if (category === 'single' && product.care) {
        careGroup.style.display = 'block';
        document.getElementById('productCare').value = product.care.en ? product.care.en.join('\n') : '';
    } else {
        careGroup.style.display = 'none';
    }
    
    document.getElementById('productModal').classList.add('active');
}

// Close Modal
function closeModal() {
    document.getElementById('productModal').classList.remove('active');
    editingProductId = null;
}

// Save Product
function saveProduct(e) {
    e.preventDefault();
    
    const productId = document.getElementById('productId').value;
    const category = document.getElementById('productCategory').value || currentSection;
    const name = document.getElementById('productName').value;
    const nameHy = document.getElementById('productNameHy').value || name;
    const nameRu = document.getElementById('productNameRu').value || name;
    const price = parseInt(document.getElementById('productPrice').value);
    const image = document.getElementById('productImage').value;
    const careText = document.getElementById('productCare').value;
    
    const adminProducts = getAdminProducts();
    
    if (editingProductId) {
        // Update existing product
        const index = adminProducts[category].findIndex(p => p.id === editingProductId);
        if (index !== -1) {
            adminProducts[category][index] = {
                ...adminProducts[category][index],
                name,
                nameHy,
                nameRu,
                price,
                image
            };
            
            // Update care for single flowers
            if (category === 'single' && careText) {
                adminProducts[category][index].care = {
                    en: careText.split('\n').filter(line => line.trim()),
                    hy: careText.split('\n').filter(line => line.trim()),
                    ru: careText.split('\n').filter(line => line.trim())
                };
            }
        }
    } else {
        // Add new product
        const newId = name.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now();
        const newProduct = {
            id: newId,
            name,
            nameHy,
            nameRu,
            price,
            image
        };
        
        // Add care for single flowers
        if (category === 'single' && careText) {
            newProduct.care = {
                en: careText.split('\n').filter(line => line.trim()),
                hy: careText.split('\n').filter(line => line.trim()),
                ru: careText.split('\n').filter(line => line.trim())
            };
        }
        
        adminProducts[category].push(newProduct);
    }
    
    saveAdminProducts(adminProducts);
    loadProducts();
    updateStats();
    closeModal();
    
    // Show success message
    showNotification(editingProductId ? 'Product updated!' : 'Product added!');
}

// Delete Product
function deleteProduct(productId, category) {
    deletingProductId = { id: productId, category };
    document.getElementById('deleteModal').classList.add('active');
}

// Close Delete Modal
function closeDeleteModal() {
    document.getElementById('deleteModal').classList.remove('active');
    deletingProductId = null;
}

// Confirm Delete
function confirmDelete() {
    if (!deletingProductId) return;
    
    const adminProducts = getAdminProducts();
    adminProducts[deletingProductId.category] = adminProducts[deletingProductId.category]
        .filter(p => p.id !== deletingProductId.id);
    
    saveAdminProducts(adminProducts);
    loadProducts();
    updateStats();
    closeDeleteModal();
    
    showNotification('Product deleted!');
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'admin-notification';
    notification.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
        ${message}
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: #27ae60;
        color: white;
        padding: 16px 24px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        gap: 12px;
        font-weight: 500;
        box-shadow: 0 4px 20px rgba(39, 174, 96, 0.3);
        animation: slideIn 0.3s ease;
        z-index: 3000;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    initAdminProducts();
});

