// 1. Твои товары (База данных)
const products = [
    { id: 1, name: "4 Friends Лестер чиз", price: 141000, img: "https://placeholder.com" },
    { id: 2, name: "Шахрисабзский Нон", price: 5000, img: "https://placeholder.com" },
    // Добавь остальные товары сюда...
];

let cart = [];

// 2. Функция вывода товаров (проверь названия классов!)
function renderProducts() {
    const container = document.getElementById('product-list');
    if (!container) return;

    container.innerHTML = products.map(p => `
        <div class="product-card">
            <img src="${p.img}" alt="${p.name}">
            <div class="product-info">
                <h3>${p.name}</h3>
                <p class="product-price">${p.price.toLocaleString()} сум</p>
            </div>
            <!-- Главная кнопка добавления -->
            <button class="add-initial" onclick="addToCart(${p.id})">+</button>
        </div>
    `).join('');
}

// 3. Функция добавления (связывает кнопку и корзину)
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    // Ищем, есть ли товар уже в корзине
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    // Анимация кнопки при клике (эффект Les Ailes)
    if (event) {
        const btn = event.target;
        btn.style.transform = 'scale(0.8)';
        setTimeout(() => btn.style.transform = 'scale(1)', 100);
    }

    updateUI();
    showToast(`${product.name} добавлен в корзину!`);
}

// 4. Обновление цифр на всех иконках
function updateUI() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

    // Ищем ВСЕ бейджи (в хедере и в нижней панели)
    const badges = document.querySelectorAll('.cart-badge');
    badges.forEach(badge => {
        badge.innerText = totalQty;
        badge.style.display = totalQty > 0 ? 'flex' : 'none';
    });

    // Обновляем список внутри самой корзины (если она открыта)
    const cartItems = document.getElementById('cart-items');
    if (cartItems) {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item-row" style="display:flex; justify-content:space-between; padding: 10px 0; border-bottom: 1px solid #eee;">
                <span>${item.name} x${item.qty}</span>
                <span>${(item.price * item.qty).toLocaleString()} сум</span>
            </div>
        `).join('');
    }
}

// Запуск при загрузке страницы
document.addEventListener('DOMContentLoaded', renderProducts);
