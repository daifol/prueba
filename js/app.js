// =========================
// VARIABLES
// =========================

let productos = [];
let carrito = [];

// =========================
// ELEMENTOS DOM
// =========================

const productsContainer =
document.getElementById("productsContainer");

const featuredProducts =
document.getElementById("featuredProducts");

const cartItems =
document.getElementById("cartItems");

const cartTotal =
document.getElementById("cartTotal");

const cartCount =
document.getElementById("cartCount");

const toast =
document.getElementById("toast");

const cartSidebar =
document.getElementById("cartSidebar");

const overlay =
document.getElementById("overlay");

const cartBtn =
document.getElementById("cartBtn");

const closeCart =
document.getElementById("closeCart");

const searchInput =
document.getElementById("searchInput");

// =========================
// CARGAR PRODUCTOS
// =========================

async function cargarProductos() {

    try {

        const response =
        await fetch("data/productos.json");

        productos =
        await response.json();

        renderProductos(productos);

        renderDestacados();

    } catch (error) {

        console.error(
            "Error cargando productos:",
            error
        );
    }
}

// =========================
// RENDER PRODUCTOS
// =========================

function renderProductos(lista) {

    productsContainer.innerHTML = "";

    lista.forEach(producto => {

        productsContainer.innerHTML += `

        <div class="product-card">

            <div class="product-badge">
                ${producto.badge}
            </div>

            <img
                src="${producto.imagen}"
                class="product-image"
                alt="${producto.nombre}"
            >

            <div class="product-content">

                <h3 class="product-title">
                    ${producto.nombre}
                </h3>

                <div class="product-old-price">
                    $${producto.precioAnterior.toLocaleString()}
                </div>

                <div class="product-price">
                    $${producto.precio.toLocaleString()}
                </div>

                <div class="stock">
                    Stock: ${producto.stock}
                </div>

                <button
                    class="buy-btn"
                    onclick="agregarCarrito(${producto.id})"
                >
                    Comprar
                </button>

            </div>

        </div>

        `;
    });
}

// =========================
// DESTACADOS
// =========================

function renderDestacados() {

    featuredProducts.innerHTML = "";

    const destacados =
    productos.slice(0, 5);

    destacados.forEach(producto => {

        featuredProducts.innerHTML += `

        <div class="product-card">

            <div class="product-badge">
                🔥
            </div>

            <img
                src="${producto.imagen}"
                class="product-image"
            >

            <div class="product-content">

                <h3 class="product-title">
                    ${producto.nombre}
                </h3>

                <div class="product-old-price">
                    $${producto.precioAnterior.toLocaleString()}
                </div>

                <div class="product-price">
                    $${producto.precio.toLocaleString()}
                </div>

                <button
                    class="buy-btn"
                    onclick="agregarCarrito(${producto.id})"
                >
                    Comprar
                </button>

            </div>

        </div>

        `;
    });
}

// =========================
// AGREGAR CARRITO
// =========================

function agregarCarrito(id) {

    const producto =
    productos.find(p => p.id === id);

    const existente =
    carrito.find(item => item.id === id);

    if (existente) {

        existente.cantidad++;

    } else {

        carrito.push({
            ...producto,
            cantidad: 1
        });
    }

    actualizarCarrito();

    mostrarToast();
}

// =========================
// ELIMINAR PRODUCTO
// =========================

function eliminarProducto(id) {

    carrito =
    carrito.filter(item => item.id !== id);

    actualizarCarrito();
}

// =========================
// ACTUALIZAR CARRITO
// =========================

function actualizarCarrito() {

    cartItems.innerHTML = "";

    let total = 0;

    let cantidadTotal = 0;

    carrito.forEach(item => {

        total +=
        item.precio * item.cantidad;

        cantidadTotal +=
        item.cantidad;

        cartItems.innerHTML += `

        <div class="cart-product">

            <img
                src="${item.imagen}"
            >

            <div class="cart-info">

                <h4>
                    ${item.nombre}
                </h4>

                <p>
                    $${item.precio.toLocaleString()}
                </p>

                <small>
                    Cantidad:
                    ${item.cantidad}
                </small>

                <br>

                <button
                    class="remove-btn"
                    onclick="eliminarProducto(${item.id})"
                >
                    Eliminar
                </button>

            </div>

        </div>

        `;
    });

    cartTotal.textContent =
    total.toLocaleString();

    cartCount.textContent =
    cantidadTotal;
}

// =========================
// TOAST
// =========================

function mostrarToast() {

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2000);
}

// =========================
// CARRITO LATERAL
// =========================

cartBtn.addEventListener("click", () => {

    cartSidebar.classList.add("active");

    overlay.classList.add("active");
});

closeCart.addEventListener("click", cerrarCarrito);

overlay.addEventListener("click", cerrarCarrito);

function cerrarCarrito() {

    cartSidebar.classList.remove("active");

    overlay.classList.remove("active");
}

// =========================
// BUSCADOR
// =========================

searchInput.addEventListener("keyup", e => {

    const texto =
    e.target.value.toLowerCase();

    const filtrados =
    productos.filter(producto =>

        producto.nombre
        .toLowerCase()
        .includes(texto)

    );

    renderProductos(filtrados);
});

// =========================
// COUNTDOWN
// =========================

const fechaFinal =
new Date();

fechaFinal.setDate(
fechaFinal.getDate() + 7);

function actualizarContador() {

    const ahora =
    new Date().getTime();

    const distancia =
    fechaFinal - ahora;

    const dias =
    Math.floor(
        distancia /
        (1000 * 60 * 60 * 24)
    );

    const horas =
    Math.floor(
        (
            distancia %
            (1000 * 60 * 60 * 24)
        ) /
        (1000 * 60 * 60)
    );

    const minutos =
    Math.floor(
        (
            distancia %
            (1000 * 60 * 60)
        ) /
        (1000 * 60)
    );

    const segundos =
    Math.floor(
        (
            distancia %
            (1000 * 60)
        ) /
        1000
    );

    document.getElementById("days")
        .textContent =
        dias.toString()
        .padStart(2, "0");

    document.getElementById("hours")
        .textContent =
        horas.toString()
        .padStart(2, "0");

    document.getElementById("minutes")
        .textContent =
        minutos.toString()
        .padStart(2, "0");

    document.getElementById("seconds")
        .textContent =
        segundos.toString()
        .padStart(2, "0");
}

setInterval(
    actualizarContador,
    1000
);

actualizarContador();

// =========================
// INICIO
// =========================

cargarProductos();