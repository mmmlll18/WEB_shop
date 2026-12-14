
// Каталог товаров магазина PARFUMCHIK
const products = [
    {
        id: 1,
        name: "Pure Musk",
        description: "Белый мускус и нежные пудровые ноты",
        price: 3900,
        image: "images/01.svg"
    },
    {
        id: 2,
        name: "Vanilla Cloud",
        description: "Ваниль и мягкие сливочные ноты",
        price: 4500,
        image: "images/02.svg"
    },
    {
        id: 3,
        name: "Rose Silk",
        description: "Нежная роза и белые цветы",
        price: 4200,
        image: "images/03.svg"
    },
    {
        id: 4,
        name: "Amber Wood",
        description: "Тёплая амбра и древесные ноты",
        price: 5100,
        image: "images/04.svg"
    },
    {
        id: 5,
        name: "White Tea",
        description: "Белый чай и свежий бергамот",
        price: 3600,
        image: "images/05.svg"
    },
    {
        id: 6,
        name: "Soft Cotton",
        description: "Чистый хлопок и лёгкий мускус",
        price: 3900,
        image: "images/06.svg"
    },
    {
        id: 7,
        name: "Santal",
        description: "Благородный сандал и кедр",
        price: 4900,
        image: "images/07.svg"
    },
    {
        id: 8,
        name: "Velvet Iris",
        description: "Пудровый ирис и нежная фиалка",
        price: 4600,
        image: "images/08.svg"
    }
];

// Получение элементов страницы
const productGrid = document.getElementById("product-grid");
const cartButton = document.getElementById("cart-button");
const cartPanel = document.getElementById("cart-panel");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const checkoutButton = document.getElementById("checkout-button");

// Массив товаров в корзине

// Ключ для хранения корзины
const STORAGE_KEY = "parfumchik_cart";

// Загрузка корзины из localStorage
function loadCart() {
    try {
        const savedCart = localStorage.getItem(STORAGE_KEY);

        if (!savedCart) {
            return [];
        }

        const savedItems = JSON.parse(savedCart);

        if (!Array.isArray(savedItems)) {
            return [];
        }

        return savedItems
            .filter(item =>
                item &&
                products.some(product => product.id === item.id) &&
                Number.isSafeInteger(item.quantity) &&
                item.quantity > 0
            )
            .map(item => ({
                ...products.find(product => product.id === item.id),
                quantity: item.quantity
            }));

    } catch (error) {
        console.error("Ошибка загрузки корзины:", error);
        return [];
    }
}

// Сохранение корзины в localStorage
function saveCart() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(cart)
        );
    } catch (error) {
        console.error("Ошибка сохранения корзины:", error);
    }
}

// Восстановление сохранённой корзины
let cart = loadCart();


// Форматирование стоимости
function formatPrice(price) {
    return price.toLocaleString("ru-RU") + " ₽";
}

// Отображение каталога
function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <article class="product-card">
            <img
                class="product-image"
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
            >

            <div class="product-info">
                <h3>${product.name}</h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <p class="product-volume">
                    Eau de Parfum · 50 мл
                </p>

                <p class="product-price">
                    ${formatPrice(product.price)}
                </p>

                <button
                    type="button"
                    class="add-to-cart"
                    data-id="${product.id}"
                >
                    Добавить в корзину
                </button>
            </div>
        </article>
    `).join("");
}

// Добавление товара в корзину
function addToCart(productId) {
    const product = products.find(
        item => item.id === productId
    );

    if (!product) {
        return;
    }

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    renderCart();
}

// Удаление товара из корзины
function removeFromCart(productId) {
    cart = cart.filter(
        item => item.id !== productId
    );

    renderCart();
}

// Изменение количества товара
function changeQuantity(productId, amount) {
    const item = cart.find(
        item => item.id === productId
    );

    if (!item) {
        return;
    }

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    renderCart();
}

// Отображение корзины и расчёт стоимости
function renderCart() {
    saveCart();
    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = formatPrice(totalPrice);

    checkoutButton.disabled = cart.length === 0;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <p class="empty-cart">
                Ваша корзина пока пуста.
            </p>
        `;
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <article class="cart-item">
            <img
                src="${item.image}"
                alt="${item.name}"
                class="cart-item-image"
            >

            <div class="cart-item-info">
                <h3>${item.name}</h3>

                <p>${formatPrice(item.price)} / шт.</p>

                <div class="quantity-controls">
                    <button
                        type="button"
                        class="quantity-button decrease"
                        data-id="${item.id}"
                        aria-label="Уменьшить количество"
                    >
                        −
                    </button>

                    <span class="quantity-value">
                        ${item.quantity}
                    </span>

                    <button
                        type="button"
                        class="quantity-button increase"
                        data-id="${item.id}"
                        aria-label="Увеличить количество"
                    >
                        +
                    </button>
                </div>

                <p class="cart-item-total">
                    ${formatPrice(item.price * item.quantity)}
                </p>
            </div>

            <button
                type="button"
                class="remove-item"
                data-id="${item.id}"
                aria-label="Удалить ${item.name}"
            >
                &times;
            </button>
        </article>
    `).join("");
}

// Открытие корзины
cartButton.addEventListener("click", () => {
    cartPanel.hidden = false;
});

// Закрытие корзины
closeCart.addEventListener("click", () => {
    cartPanel.hidden = true;
});

// Обработка нажатий в каталоге
productGrid.addEventListener("click", event => {
    const button = event.target.closest(".add-to-cart");

    if (!button) {
        return;
    }

    const productId = Number(button.dataset.id);

    addToCart(productId);

    button.textContent = "Добавлено ✓";

    setTimeout(() => {
        button.textContent = "Добавить в корзину";
    }, 800);
});

// Обработка действий внутри корзины
cartItems.addEventListener("click", event => {
    const button = event.target.closest("button[data-id]");

    if (!button) {
        return;
    }

    const productId = Number(button.dataset.id);

    if (button.classList.contains("remove-item")) {
        removeFromCart(productId);
    } else if (button.classList.contains("increase")) {
        changeQuantity(productId, 1);
    } else if (button.classList.contains("decrease")) {
        changeQuantity(productId, -1);
    }
});

// Закрытие корзины клавишей Escape
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        cartPanel.hidden = true;
    }
});

// Первоначальное отображение страницы
renderProducts();
renderCart();


// Оформление заказа

const orderModal = document.getElementById("order-modal");
const orderForm = document.getElementById("order-form");
const closeOrder = document.getElementById("close-order");
const orderTotal = document.getElementById("order-total");

const successModal = document.getElementById("success-modal");
const continueShopping = document.getElementById("continue-shopping");

// Открытие формы оформления заказа
checkoutButton.addEventListener("click", () => {
    if (cart.length === 0) {
        return;
    }

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    orderTotal.textContent = formatPrice(totalPrice);

    cartPanel.hidden = true;
    orderModal.hidden = false;

    document.getElementById("first-name").focus();
});

// Закрытие формы
function closeOrderModal() {
    orderModal.hidden = true;
    cartPanel.hidden = false;
    checkoutButton.focus();
}

closeOrder.addEventListener("click", closeOrderModal);

// Проверка и создание заказа
orderForm.addEventListener("submit", event => {
    event.preventDefault();

    if (cart.length === 0) {
        orderModal.hidden = true;
        return;
    }

    const fields = orderForm.querySelectorAll(
        "input, textarea"
    );

    for (const field of fields) {
        field.value = field.value.trim();

        if (!field.value) {
            field.reportValidity();
            return;
        }
    }

    const phone = document.getElementById("phone");
    const phoneDigits = phone.value.replace(/\D/g, "");

    if (
        phoneDigits.length < 10 ||
        phoneDigits.length > 15 ||
        !/^\+?[\d\s()-]+$/.test(phone.value)
    ) {
        phone.setCustomValidity(
            "Введите корректный номер телефона"
        );

        phone.reportValidity();
        return;
    }

    // Очистка корзины после оформления
    cart = [];
    renderCart();

    // Очистка полей формы
    orderForm.reset();

    // Отображение сообщения об успехе
    orderModal.hidden = true;
    successModal.hidden = false;

    continueShopping.focus();
});

// Сброс ошибки при изменении номера телефона
document.getElementById("phone")
    .addEventListener("input", event => {
        event.target.setCustomValidity("");
    });

// Возвращение к покупкам
function finishOrder() {
    successModal.hidden = true;
    cartButton.focus();
}

continueShopping.addEventListener("click", finishOrder);

// Закрытие при нажатии на затемнённую область
orderModal.addEventListener("click", event => {
    if (event.target === orderModal) {
        closeOrderModal();
    }
});

successModal.addEventListener("click", event => {
    if (event.target === successModal) {
        finishOrder();
    }
});

// Закрытие модальных окон клавишей Escape
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        if (!orderModal.hidden) {
            closeOrderModal();
        } else if (!successModal.hidden) {
            finishOrder();
        }
    }
});

