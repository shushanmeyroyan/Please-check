// ==========================================
// Main JavaScript
// ==========================================

// Language Toggle
function toggleLangMenu() {
    const dropdown = document.getElementById('langDropdown');
    dropdown.classList.toggle('active');
}

// Set Language
function setLanguage(langCode, displayText) {
    localStorage.setItem('lang', langCode);
    
    // Update display
    const currentLang = document.getElementById('currentLang');
    if (currentLang) {
        currentLang.textContent = displayText;
    }
    
    // Apply translations
    applyTranslations(langCode);
    
    // Close dropdown
    const dropdown = document.getElementById('langDropdown');
    if (dropdown) {
        dropdown.classList.remove('active');
    }
    
    // Re-render products if on shop page
    if (typeof renderProducts === 'function') {
        renderProducts();
    }
    
    // Re-render cart
    if (typeof renderCartItems === 'function') {
        renderCartItems();
    }
    
    // Re-render order summary if on checkout page
    if (typeof renderOrderSummary === 'function') {
        renderOrderSummary();
    }
}

// Initialize language on page load
function initLanguage() {
    const savedLang = localStorage.getItem('lang') || 'en';
    const displayMap = {
        'en': 'EN',
        'hy': 'ՀԱՅ',
        'ru': 'РУС'
    };
    
    const currentLang = document.getElementById('currentLang');
    if (currentLang) {
        currentLang.textContent = displayMap[savedLang];
    }
    
    applyTranslations(savedLang);
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    const langSelector = document.querySelector('.language-selector');
    const dropdown = document.getElementById('langDropdown');
    
    if (langSelector && dropdown && !langSelector.contains(e.target)) {
        dropdown.classList.remove('active');
    }
});

// Header scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 20px rgba(139, 111, 102, 0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Smooth scroll for anchor links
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
            }
        }
    });
});

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    
    // Add fade-in animation to elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.category-card, .about-content, .section-title').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Prevent form submission on enter (for search inputs)
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && input.type !== 'submit') {
            e.preventDefault();
        }
    });
});

