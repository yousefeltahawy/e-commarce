const CART_KEY = "scrubzz_cart";

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function getPrice(priceText) {
  return Number(priceText.replace(/[^\d.]/g, "")) || 0;
}

function formatPrice(price) {
  return "EGP " + price.toLocaleString("en-EG");
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((total, item) => total + item.quantity, 0);

  document.querySelectorAll(".cart-link").forEach((link) => {
    link.textContent = `My Cart (${count})`;
  });
}

function addToCart(product) {
  const cart = getCart();
  const existingProduct = cart.find((item) => item.id === product.id);

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
  }

  saveCart(cart);
  updateCartCount();

  alert("Product added to your cart!");
}

function changeQuantity(id, amount) {
  let cart = getCart();

  const product = cart.find((item) => item.id === id);

  if (!product) return;

  product.quantity += amount;

  if (product.quantity <= 0) {
    cart = cart.filter((item) => item.id !== id);
  }

  saveCart(cart);
  renderCart();
  updateCartCount();
}

function removeFromCart(id) {
  const cart = getCart().filter((item) => item.id !== id);

  saveCart(cart);
  renderCart();
  updateCartCount();
}

function renderCart() {
  const cartContainer = document.querySelector(".cart-items");

  if (!cartContainer) return;

  const cart = getCart();

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  cartContainer.innerHTML = `
        <div class="cart-heading">
            <h2>Shopping Cart</h2>
            <p>${totalItems} Items</p>
        </div>
    `;

  if (cart.length === 0) {
    cartContainer.innerHTML += `
            <div class="empty-cart">
                <h3>Your Cart Is Empty</h3>
                <p>You haven't added any products yet.</p>
                <a href="products.html" class="product-button">
                    START SHOPPING
                </a>
            </div>
        `;
  } else {
    cart.forEach((item) => {
      cartContainer.innerHTML += `
                <div class="cart-item">
                    <div class="cart-product-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>

                    <div class="cart-product-info">
                        <p>MEDICAL SCRUBS</p>
                        <h3>${item.name}</h3>
                        <span>Professional Medical Wear</span>

                        <div class="quantity">
                            <button data-minus="${item.id}">-</button>
                            <span>${item.quantity}</span>
                            <button data-plus="${item.id}">+</button>
                        </div>

                        <button class="remove-product"
                            data-remove="${item.id}">
                            Remove
                        </button>
                    </div>

                    <div class="cart-product-price">
                        <h3>${formatPrice(item.price * item.quantity)}</h3>
                    </div>
                </div>
            `;
    });
  }

  updateSummary(cart);
}

function updateSummary(cart) {
  const summary = document.querySelector(".cart-summary");

  if (!summary) return;

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const shipping = 0;
  const total = subtotal + shipping;

  const rows = summary.querySelectorAll(".summary-row span");

  if (rows.length >= 4) {
    rows[1].textContent = formatPrice(subtotal);
    rows[3].textContent = formatPrice(shipping);
  }

  const totalElements = summary.querySelectorAll(".summary-total span");

  if (totalElements.length >= 2) {
    totalElements[1].textContent = formatPrice(total);
  }
}

document.addEventListener("click", function (event) {
  const addButton = event.target.closest(".product-button");

  if (addButton && addButton.closest(".product-card")) {
    event.preventDefault();

    const card = addButton.closest(".product-card");

    const name = card.querySelector("h3").textContent.trim();
    const image = card.querySelector("img").getAttribute("src");
    const priceText = card.querySelector(".product-price").textContent;

    const product = {
      id: name.toLowerCase().replace(/\s+/g, "-"),
      name: name,
      image: image,
      price: getPrice(priceText),
    };

    addToCart(product);
  }

  const plus = event.target.closest("[data-plus]");

  if (plus) {
    changeQuantity(plus.dataset.plus, 1);
  }

  const minus = event.target.closest("[data-minus]");

  if (minus) {
    changeQuantity(minus.dataset.minus, -1);
  }

  const remove = event.target.closest("[data-remove]");

  if (remove) {
    removeFromCart(remove.dataset.remove);
  }
});

document.addEventListener("DOMContentLoaded", function () {
  renderCart();
  updateCartCount();
});
