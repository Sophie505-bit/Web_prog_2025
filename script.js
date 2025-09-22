// Данные товаров с путями к изображениям
const products = [
    {
        id: 1,
        name: "Эспрессо",
        price: 150,
        category: "кофейные",
        description: "Классический крепкий кофе из Руанды с нотами мёда, вишни и грейпфрута",
        image: "images/espresso.jpg"
    },
    {
        id: 2,
        name: "Капучино",
        price: 180,
        category: "кофейные",
        description: "Кофе с нежной молочной пенкой",
        image: "images/capuch.jpg"
    },
    {
        id: 3,
        name: "Латте",
        price: 190,
        category: "кофейные",
        description: "Нежный кофе с молоком",
        image: "images/latte.jpg"
    },
    {
        id: 4,
        name: "Американо",
        price: 160,
        category: "кофейные",
        description: "Разбавленный эспрессо",
        image: "images/americano.jpg"
    },
    {
        id: 5,
        name: "Раф",
        price: 200,
        category: "кофейные",
        description: "Кофе со сливками и ванильным сахаром",
        image: "images/raf.jpg"
    },
    {
        id: 6,
        name: "Чай Матча Латте",
        price: 120,
        category: "некофейные",
        description: "Напиток на основе японского чая матчи и взбитого молока",
        image: "images/matcha.jpg"
    },
    {
        id: 7,
        name: "Чай цитрус-маракуйя",
        price: 120,
        category: "некофейные",
        description: "Горячий витаминный напиток из апельсина, маракуйи и лайма",
        image: "images/citrus_tea.jpeg"
    },
    {
        id: 8,
        name: "Какао",
        price: 160,
        category: "некофейные",
        description: "Нежный шоколадный напиток",
        image: "images/cacao.jpg"
    }
];

// Класс для управления корзиной
class Cart {
    constructor() {
        this.items = this.loadCart();
        this.total = 0;
        this.updateTotal();
    }

    // Загрузка корзины из localStorage
    loadCart() {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    }

    // Сохранение корзины в localStorage
    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
        this.updateCartCount();
    }

    // Обновление счетчика корзины
    updateCartCount() {
        const count = this.items.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('cart-count').textContent = count;
    }

    // Добавление товара в корзину
    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                category: product.category,
                quantity: 1
            });
        }
        
        this.saveCart();
        this.updateTotal();
        this.renderCart();
        this.showCartNotification(product.name);
    }

    // Удаление товара из корзины
    removeItem(id) {
        this.items = this.items.filter(item => item.id !== id);
        this.saveCart();
        this.updateTotal();
        this.renderCart();
    }

    // Изменение количества товара
    changeQuantity(id, change) {
        const item = this.items.find(item => item.id === id);
        
        if (item) {
            item.quantity += change;
            
            if (item.quantity <= 0) {
                this.removeItem(id);
            } else {
                this.saveCart();
                this.updateTotal();
                this.renderCart();
            }
        }
    }

    // Обновление общей суммы
    updateTotal() {
        this.total = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }

    // Очистка корзины после заказа
    clear() {
        this.items = [];
        this.total = 0;
        localStorage.removeItem('cart');
        this.updateCartCount();
        this.renderCart();
    }

    // Показать уведомление о добавлении в корзину
    showCartNotification(productName) {
        const existingNotification = document.querySelector('.cart-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.innerHTML = `<p>${productName} добавлен в корзину!</p>`;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 3000);
    }

    // Отрисовка корзины
    renderCart() {
        const cartItems = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total-price');
        const cartSection = document.getElementById('cart-section');
        
        if (this.items.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Корзина пуста</p>';
            cartTotal.textContent = '0';
            return;
        }
        
        cartItems.innerHTML = this.items.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p class="cart-item-price">${item.price} руб. × ${item.quantity}</p>
                </div>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="cart.changeQuantity(${item.id}, -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="cart.changeQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="cart.removeItem(${item.id})">Удалить</button>
                </div>
            </div>
        `).join('');
        
        cartTotal.textContent = this.total;
    }
}

// Инициализация корзины
const cart = new Cart();

// Функция для отрисовки товаров
function renderProducts() {
    const productsGrid = document.getElementById('products-grid');
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image" style="background-image: url('${product.image}')"></div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-category">${product.category}</p>
                <p class="product-description">${product.description}</p>
                <p class="product-price">${product.price} руб.</p>
                <button class="add-to-cart" onclick="cart.addItem(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                    Добавить в корзину
                </button>
            </div>
        </div>
    `).join('');
}

// Управление модальным окном
const modal = document.getElementById('order-modal');
const checkoutBtn = document.getElementById('checkout-btn');
const closeModal = document.getElementById('close-modal');
const orderForm = document.getElementById('order-form');
const successMessage = document.getElementById('success-message');

checkoutBtn.addEventListener('click', () => {
    if (cart.items.length === 0) {
        alert('Корзина пуста!');
        return;
    }
    modal.style.display = 'block';
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const inputs = orderForm.querySelectorAll('input');
    let allFilled = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            allFilled = false;
            input.style.borderColor = 'red';
        } else {
            input.style.borderColor = '#ddd';
        }
    });
    
    if (!allFilled) {
        alert('Пожалуйста, заполните все поля формы!');
        return;
    }
    
    modal.style.display = 'none';
    successMessage.style.display = 'block';
    
    setTimeout(() => {
        successMessage.style.display = 'none';
        cart.clear();
        orderForm.reset();
    }, 3000);
});

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    cart.renderCart();
    cart.updateCartCount();
});