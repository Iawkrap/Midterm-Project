// ข้อมูลสินค้า - อุปกรณ์คอมพิวเตอร์
const products = [
    { id: 1, name: 'Intel Core i9-14900K', price: 22900, rating: 4.9, reviews: 1245, emoji: '🖥️', color: '#1a1a1a', category: 'CPU', brand: 'Intel' },
    { id: 2, name: 'AMD Ryzen 9 7950X', price: 18900, rating: 4.8, reviews: 892, emoji: '🖥️', color: '#FF4500', category: 'CPU', brand: 'AMD' },
    { id: 3, name: 'NVIDIA RTX 4090', price: 65900, rating: 4.9, reviews: 2156, emoji: '🎮', color: '#76B900', category: 'GPU', brand: 'NVIDIA' },
    { id: 4, name: 'AMD RX 7900 XTX', price: 38900, rating: 4.7, reviews: 1034, emoji: '🎮', color: '#E60012', category: 'GPU', brand: 'AMD' },
    { id: 5, name: 'Corsair Vengeance 32GB DDR5', price: 5900, rating: 4.8, reviews: 567, emoji: '💾', color: '#FFCC00', category: 'RAM', brand: 'Corsair' },
    { id: 6, name: 'G.SKILL Trident Z5 64GB', price: 12900, rating: 4.9, reviews: 423, emoji: '💾', color: '#000000', category: 'RAM', brand: 'G.SKILL' },
    { id: 7, name: 'Samsung 990 Pro 2TB NVMe', price: 4500, rating: 4.8, reviews: 1789, emoji: '💿', color: '#1428A0', category: 'Storage', brand: 'Samsung' },
    { id: 8, name: 'WD Black SN850X 2TB', price: 4200, rating: 4.7, reviews: 956, emoji: '💿', color: '#000000', category: 'Storage', brand: 'WD' },
    { id: 9, name: 'ASUS ROG Maximus Z790', price: 18900, rating: 4.9, reviews: 634, emoji: '⚙️', color: '#000000', category: 'Motherboard', brand: 'ASUS' },
    { id: 10, name: 'MSI MPG B650 Carbon', price: 12900, rating: 4.8, reviews: 445, emoji: '⚙️', color: '#FF0000', category: 'Motherboard', brand: 'MSI' },
    { id: 11, name: 'Corsair RM1000x 1000W', price: 7900, rating: 4.8, reviews: 789, emoji: '🔌', color: '#FFCC00', category: 'PSU', brand: 'Corsair' },
    { id: 12, name: 'Seasonic Prime TX 850W', price: 6500, rating: 4.9, reviews: 512, emoji: '🔌', color: '#000000', category: 'PSU', brand: 'Seasonic' },
];

// ตะกร้าสินค้า
let cart = [];

// สินค้าที่เลือกในหน้ารายละเอียด
let selectedProduct = null;
let selectedQuantity = 1;

// ตัวแปรสำหรับค้นหาและกรอง
let currentSearchTerm = '';
let currentFilters = {
    category: '',
    priceRange: '',
    brand: '',
    rating: '',
    availability: 'all',
    offer: ''
};
let currentSort = 'featured';

// ฟังก์ชันกรองและเรียงลำดับสินค้า
function filterAndSortProducts() {
    let filtered = products;
    
    // กรองตามคำค้นหา
    if (currentSearchTerm) {
        filtered = filtered.filter(product => {
            const nameMatch = product.name.toLowerCase().includes(currentSearchTerm);
            const categoryMatch = product.category.toLowerCase().includes(currentSearchTerm);
            return nameMatch || categoryMatch;
        });
    }
    
    // กรองตามประเภทสินค้า
    if (currentFilters.category) {
        filtered = filtered.filter(p => p.category === currentFilters.category);
    }
    
    // กรองตามแบรนด์
    if (currentFilters.brand) {
        filtered = filtered.filter(p => p.brand === currentFilters.brand);
    }
    
    // กรองตามช่วงราคา
    if (currentFilters.priceRange) {
        filtered = filtered.filter(p => {
            if (currentFilters.priceRange === 'under5000') return p.price < 5000;
            if (currentFilters.priceRange === '5000-20000') return p.price >= 5000 && p.price <= 20000;
            if (currentFilters.priceRange === 'over20000') return p.price > 20000;
            return true;
        });
    }
    
    // กรองตามเรตติ้ง
    if (currentFilters.rating) {
        const minRating = parseFloat(currentFilters.rating);
        filtered = filtered.filter(p => p.rating >= minRating);
    }
    
    // เรียงลำดับ
    if (currentSort === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'newest') {
        filtered.sort((a, b) => b.id - a.id);
    }
    
    renderProducts(filtered);
}

// ฟังก์ชันค้นหาสินค้า
function searchProducts(searchTerm) {
    currentSearchTerm = searchTerm.toLowerCase().trim();
    filterAndSortProducts();
}

// ฟังก์ชันแสดงสินค้า
function renderProducts(productsToShow) {
    const grid = document.getElementById('productsGrid');
    
    if (productsToShow.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: #999;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">🔍</div>
                <h3>ไม่พบสินค้าที่ค้นหา</h3>
                <p>กรุณาลองค้นหาด้วยคำอื่นหรือเปลี่ยนตัวกรอง</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = productsToShow.map(product => `
        <div class="product-card">
            <button class="wishlist-btn">♡</button>
            <div class="product-image-container" onclick="showProductDetail(${product.id})">
                <div class="product-emoji">${product.emoji}</div>
            </div>
            <div class="product-category-badge">${product.category}</div>
            <h3 class="product-name" onclick="showProductDetail(${product.id})">${product.name}</h3>
            <div class="product-rating">
                <span class="stars">⭐⭐⭐⭐⭐</span>
                <span>${product.rating} (${product.reviews})</span>
            </div>
            <div class="product-price">฿${product.price.toLocaleString()}</div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `).join('');
}

// ฟังก์ชันแสดงหน้ารายละเอียดสินค้า
function showProductDetail(productId) {
    selectedProduct = products.find(p => p.id === productId);
    if (!selectedProduct) return;
    
    selectedQuantity = 1;
    
    document.getElementById('detailProductName').textContent = selectedProduct.name;
    document.getElementById('detailPrice').textContent = `฿${selectedProduct.price.toLocaleString()}`;
    document.getElementById('mainProductImage').textContent = selectedProduct.emoji;
    document.getElementById('productQuantity').value = 1;
    
    const thumbnails = document.getElementById('thumbnailImages');
    thumbnails.innerHTML = `
        <div class="thumbnail active">${selectedProduct.emoji}</div>
        <div class="thumbnail">${selectedProduct.emoji}</div>
        <div class="thumbnail">${selectedProduct.emoji}</div>
        <div class="thumbnail">${selectedProduct.emoji}</div>
    `;
    
    showPage('productDetail');
}

// ฟังก์ชันเพิ่มสินค้าลงตะกร้า
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }
    
    updateCartCount();
    showNotification(`${product.name} added to cart!`);
    renderCart();
}

// ฟังก์ชันแสดงการแจ้งเตือน
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #0B5D51;
        color: white;
        padding: 1rem 2rem;
        border-radius: 0.5rem;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// เพิ่ม CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
    .product-category-badge {
        display: inline-block;
        background: #e0f2fe;
        color: #0369a1;
        padding: 0.25rem 0.75rem;
        border-radius: 1rem;
        font-size: 0.75rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
    }
`;
document.head.appendChild(style);

// ฟังก์ชันอัปเดตจำนวนสินค้าในตะกร้า
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// ฟังก์ชันแสดงตะกร้าสินค้า
function renderCart() {
    const cartList = document.getElementById('cartItemsList');
    
    if (cart.length === 0) {
        cartList.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        document.getElementById('subtotal').textContent = '฿0';
        document.getElementById('totalPrice').textContent = '฿0';
        return;
    }
    
    cartList.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">${item.emoji}</div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-category">${item.category}</div>
                <div class="cart-item-price">฿${item.price.toLocaleString()}</div>
            </div>
            <div class="cart-item-controls">
                <div class="cart-quantity-controls">
                    <button class="qty-btn" onclick="updateCartQuantity(${item.id}, -1)">−</button>
                    <input type="number" value="${item.quantity}" min="1" readonly style="width: 50px; text-align: center; border: 1px solid #ddd; padding: 0.25rem;">
                    <button class="qty-btn" onclick="updateCartQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        </div>
    `).join('');
    
    updateCartTotals();
}

// ฟังก์ชันอัปเดตจำนวนสินค้าในตะกร้า
function updateCartQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity = Math.max(1, item.quantity + change);
        updateCartCount();
        renderCart();
    }
}

// ฟังก์ชันลบสินค้าออกจากตะกร้า
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCart();
}

// ฟังก์ชันคำนวณยอดรวม
function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('subtotal').textContent = `฿${subtotal.toLocaleString()}`;
    document.getElementById('totalPrice').textContent = `฿${subtotal.toLocaleString()}`;
}

// ฟังก์ชันแสดงหน้าชำระเงิน
function renderCheckout() {
    const checkoutList = document.getElementById('checkoutItemsList');
    
    checkoutList.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <span>${item.name} x${item.quantity}</span>
            <span>฿${(item.price * item.quantity).toLocaleString()}</span>
        </div>
    `).join('');
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('checkoutSubtotal').textContent = `฿${subtotal.toLocaleString()}`;
    document.getElementById('checkoutTotal').textContent = `฿${subtotal.toLocaleString()}`;
}

// ฟังก์ชันยืนยันคำสั่งซื้อ
function confirmOrder() {
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    
    if (!fullName || !email || !phone || !address) {
        alert('กรุณากรอกข้อมูลให้ครบถ้วน');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    const paymentText = {
        'credit-card': 'บัตรเครดิต/เดบิต',
        'paypal': 'PayPal',
        'bank': 'โอนเงินผ่านธนาคาร'
    };
    
    alert(`✅ ยืนยันการสั่งซื้อสำเร็จ!\n\nชื่อ: ${fullName}\nยอดรวม: ฿${total.toLocaleString()}\nวิธีชำระเงิน: ${paymentText[paymentMethod]}\n\nขอบคุณที่ใช้บริการ!`);
    
    cart = [];
    updateCartCount();
    document.getElementById('shippingForm').reset();
    showPage('home');
}

// ฟังก์ชันเปลี่ยนหน้า
function showPage(pageName) {
    document.getElementById('homePage').classList.add('hidden');
    document.getElementById('productDetailPage').classList.add('hidden');
    document.getElementById('cartPage').classList.add('hidden');
    document.getElementById('checkoutPage').classList.add('hidden');
    
    if (pageName === 'home') {
        document.getElementById('homePage').classList.remove('hidden');
    } else if (pageName === 'productDetail') {
        document.getElementById('productDetailPage').classList.remove('hidden');
    } else if (pageName === 'cart') {
        document.getElementById('cartPage').classList.remove('hidden');
        renderCart();
    } else if (pageName === 'checkout') {
        document.getElementById('checkoutPage').classList.remove('hidden');
        renderCheckout();
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    renderProducts(products);
    updateCartCount();
    
    // Search functionality
    const searchInput = document.querySelector('.search-box input');
    const searchBtn = document.querySelector('.search-btn');
    
    searchBtn.addEventListener('click', function() {
        searchProducts(searchInput.value);
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchProducts(searchInput.value);
        }
    });
    
    searchInput.addEventListener('input', function() {
        searchProducts(searchInput.value);
    });
    
    // Filter selects
    const filterSelects = document.querySelectorAll('.filter-select');
    filterSelects.forEach((select, index) => {
        select.addEventListener('change', function() {
            const value = this.value;
            
            // กำหนด filter ตามลำดับของ select
            if (index === 0) { // Component Type
                currentFilters.category = value === 'Component Type' ? '' : value;
            } else if (index === 1) { // Price
                currentFilters.priceRange = value === 'Price' ? '' : value;
            } else if (index === 2) { // Brand
                currentFilters.brand = value === 'Brand' ? '' : value;
            } else if (index === 3) { // Review
                currentFilters.rating = value === 'Review' ? '' : value;
            } else if (index === 4) { // Availability
                currentFilters.availability = value === 'Availability' ? 'all' : value;
            } else if (index === 5) { // Offer
                currentFilters.offer = value === 'Offer' ? '' : value;
            }
            
            filterAndSortProducts();
        });
    });
    
    // Sort select
    const sortSelect = document.querySelector('.sort-select');
    sortSelect.addEventListener('change', function() {
        const value = this.value;
        
        if (value === 'Featured') currentSort = 'featured';
        else if (value === 'Price: Low to High') currentSort = 'price-low';
        else if (value === 'Price: High to Low') currentSort = 'price-high';
        else if (value === 'Newest') currentSort = 'newest';
        
        filterAndSortProducts();
    });
    
    // Cart button
    document.getElementById('cartBtn').addEventListener('click', () => showPage('cart'));
    
    // Product detail quantity controls
    document.getElementById('decreaseQty').addEventListener('click', function() {
        const input = document.getElementById('productQuantity');
        const value = Math.max(1, parseInt(input.value) - 1);
        input.value = value;
        selectedQuantity = value;
    });
    
    document.getElementById('increaseQty').addEventListener('click', function() {
        const input = document.getElementById('productQuantity');
        const value = parseInt(input.value) + 1;
        input.value = value;
        selectedQuantity = value;
    });
    
    // Add to cart from detail page
    document.getElementById('addToCartDetail').addEventListener('click', function() {
        if (selectedProduct) {
            addToCart(selectedProduct.id, selectedQuantity);
        }
    });
    
    // Buy now button
    document.getElementById('buyNowBtn').addEventListener('click', function() {
        if (selectedProduct) {
            addToCart(selectedProduct.id, selectedQuantity);
            showPage('cart');
        }
    });
    
    // Back buttons
    document.getElementById('backToHome').addEventListener('click', () => showPage('home'));
    document.getElementById('backToHomeFromCart').addEventListener('click', () => showPage('home'));
    document.getElementById('backToCart').addEventListener('click', () => showPage('cart'));
    
    // Checkout button
    document.getElementById('proceedCheckout').addEventListener('click', function() {
        if (cart.length > 0) {
            showPage('checkout');
        } else {
            alert('ตะกร้าสินค้าของคุณว่างเปล่า');
        }
    });
    
    // Confirm order button
    document.getElementById('confirmOrder').addEventListener('click', confirmOrder);
    
    // Payment options
    const paymentOptions = document.querySelectorAll('.payment-option');
    paymentOptions.forEach(option => {
        option.addEventListener('click', function() {
            paymentOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            this.querySelector('input[type="radio"]').checked = true;
        });
    });
    
    // Color buttons
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Thumbnail images
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('thumbnail')) {
            document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
        }
    });
});