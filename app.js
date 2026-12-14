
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

const productGrid = document.getElementById("product-grid");

function formatPrice(price) {
    return price.toLocaleString("ru-RU") + " ₽";
}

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

renderProducts();
