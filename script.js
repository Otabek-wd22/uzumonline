// Mahsulotlar bazasi
const products = [
    {
        id: 1,
        name: "Simsiz Quloqchin Pro Max",
        category: "electronics",
        categoryName: "Elektronika",
        price: 1250000,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
        description: "Faol shovqinni bekor qilish (ANC) texnologiyasiga ega yuqori sifatli simsiz quloqchin. 30 soatgacha quvvat saqlaydi."
    },
    {
        id: 2,
        name: "Smart Soat Series 9",
        category: "electronics",
        categoryName: "Elektronika",
        price: 2400000,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
        description: "Suvga chidamli, yurak urishi va uyqu sifatini kuzatuvchi zamonaviy aqlli soat."
    },
    {
        id: 3,
        name: "Klassik Erkaklar Kurtkasi",
        category: "clothing",
        categoryName: "Kiyimlar",
        price: 680000,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80",
        description: "Kuz va bahor mavsumi uchun qulay, shamol o'tkazmaydigan zamonaviy kurtka."
    },
    {
        id: 4,
        name: "Charm Ryukzak",
        category: "accessories",
        categoryName: "Aksessuarlar",
        price: 450000,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80",
        description: "Noutbuk va kundalik buyumlar uchun mo'ljallangan mustahkam va zamonaviy ryukzak."
    },
    {
        id: 5,
        name: "Sport Krossovkasi Air",
        category: "clothing",
        categoryName: "Kiyimlar",
        price: 590000,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
        description: "Yugurish va kundalik yurish uchun o'ta yengil va nafas oluvchi sport poyabzali."
    },
    {
        id: 6,
        name: "Quyosh Ko'zoynagi Polaroid",
        category: "accessories",
        categoryName: "Aksessuarlar",
        price: 220000,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80",
        description: "Ultrabinafsha nurlardan 100% himoya qiluvchi zamonaviy dizayndagi ko'zoynak."
    },
    {
        id: 7,
        name: "Mexanik Klaviatura RGB",
        category: "electronics",
        categoryName: "Elektronika",
        price: 850000,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80",
        description: "Geymerlar va dasturchilar uchun maxsus yoritgichli mexanik klaviatura."
    },
    {
        id: 8,
        name: "Paxtali Oq Futbolka",
        category: "clothing",
        categoryName: "Kiyimlar",
        price: 140000,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80",
        description: "100% tabiiy paxtadan tikilgan yumshoq va qulay kundalik futbolka."
    }
];

// Holat (State)
let cart = JSON.parse(localStorage.getItem('uzmarket_cart')) || [];
let currentCategory = 'all';
let searchQuery = '';
let sortBy = 'default';

// DOM Elementlar
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const categoryButtons = document.querySelectorAll('.cat-btn');
const sortSelect = document.getElementById('sortSelect');
const cartDrawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('overlay');
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const toast = document.getElementById('toast');

// Modallar
const quickViewModal = document.getElementById('quickViewModal');
const quickViewBody = document.getElementById('quickViewBody');
const closeQuickView = document.getElementById('closeQuickView');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckout = document.getElementById('closeCheckout');
const checkoutForm = document.getElementById('checkoutForm');

// Narxni formatlash (masalan: 1 250 000 so'm)
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

// Mahsulotlarni ekranga chiqarish
function renderProducts() {
    let filtered = products.filter(p => {
        const matchesCat = currentCategory === 'all' || p.category === currentCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCat && matchesSearch;
    });

    if (sortBy === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    if (filtered.length === 0) {
        productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #64748b; padding: 40px 0;">Hech qanday mahsulot topilmadi.</p>`;
        return;
    }

    productsGrid.innerHTML = filtered.map(product => `
        <div class="product-card">
            <div class="product-img-wrap" onclick="openQuickView(${product.id})">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <span class="product-cat">${product.categoryName}</span>
                <h3 class="product-title" onclick="openQuickView(${product.id})">${product.name}</h3>
                <div class="product-rating">
                    <i class="fas fa-star"></i> ${product.rating}
                </div>
                <div class="product-bottom">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <button class="add-btn" onclick="addToCart(${product.id})" title="Savatchaga qo'shish">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Savatchaga qo'shish
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCart();
    showToast("Mahsulot savatchaga qo'shildi!");
}

// Savatchani yangilash va saqlash
function updateCart() {
    localStorage.setItem('uzmarket_cart', JSON.stringify(cart));
    
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = formatPrice(totalPrice);

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="text-align: center; color: #64748b; margin-top: 40px;">Savatchangiz hozircha bo'sh.</p>`;
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${formatPrice(item.price)}</div>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        </div>
    `).join('');
}

// Miqdorni o'zgartirish
function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(id);
    } else {
        updateCart();
    }
}

// Savatchadan o'chirish
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Tezkor ko'rish oynasi
function openQuickView(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    quickViewBody.innerHTML = `
        <div class="quick-view-grid">
            <img src="${product.image}" alt="${product.name}">
            <div>
                <span class="badge">${product.categoryName}</span>
                <h2 style="margin-bottom: 10px;">${product.name}</h2>
                <div class="product-rating" style="margin-bottom: 15px;">
                    <i class="fas fa-star"></i> ${product.rating} / 5.0
                </div>
                <p style="color: #64748b; margin-bottom: 20px;">${product.description}</p>
                <h3 style="font-size: 1.5rem; margin-bottom: 20px; color: #2563eb;">${formatPrice(product.price)}</h3>
                <button class="btn-primary full-width" onclick="addToCart(${product.id}); closeAllModals();">
                    Savatchaga qo'shish
                </button>
            </div>
        </div>
    `;
    quickViewModal.classList.add('active');
}

// Xabarnoma ko'rsatish
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// Oynalarni boshqarish
function toggleCart(open) {
    if (open) {
        cartDrawer.classList.add('active');
        overlay.classList.add('active');
    } else {
        cartDrawer.classList.remove('active');
        overlay.classList.remove('active');
    }
}

function closeAllModals() {
    quickViewModal.classList.remove('active');
    checkoutModal.classList.remove('active');
}

// Hodisalar (Event Listeners)
searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
});

categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        renderProducts();
    });
});

sortSelect.addEventListener('change', (e) => {
    sortBy = e.target.value;
    renderProducts();
});

openCartBtn.addEventListener('click', () => toggleCart(true));
closeCartBtn.addEventListener('click', () => toggleCart(false));
overlay.addEventListener('click', () => {
    toggleCart(false);
    closeAllModals();
});

closeQuickView.addEventListener('click', closeAllModals);
closeCheckout.addEventListener('click', closeAllModals);

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showToast("Avval savatchaga mahsulot qo'shing!");
        return;
    }
    toggleCart(false);
    checkoutModal.classList.add('active');
});

checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    cart = [];
    updateCart();
    closeAllModals();
    checkoutForm.reset();
    showToast("Buyurtmangiz muvaffaqiyatli qabul qilindi!");
});

// Dastlabki ishga tushirish
renderProducts();
updateCart();