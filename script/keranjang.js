// ========== CART MANAGEMENT SYSTEM ==========

// Get cart from local storage
function getCart() {
  const cart = localStorage.getItem("cart");
  return cart ? JSON.parse(cart) : [];
}

// Save cart to local storage
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartDisplay();
  updateTotalsDisplay();
  updateCartCount();
}

// Add item to cart
function addToCart(product) {
  const cart = getCart();
  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  }

  saveCart(cart);
  showNotification("Produk ditambahkan ke keranjang!");
}

// Remove item from cart
function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter((item) => item.id !== productId);
  saveCart(cart);
  showNotification("Produk dihapus dari keranjang");
}

// Update item quantity
function updateQuantity(productId, quantity) {
  const cart = getCart();
  const item = cart.find((item) => item.id === productId);

  if (item) {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      item.quantity = quantity;
      saveCart(cart);
    }
  }
}

// Clear entire cart
function clearCart() {
  localStorage.removeItem("cart");
  updateCartDisplay();
  updateCartCount();
  updateTotalsDisplay();
  showNotification("Keranjang berhasil dikosongkan");
}

// Calculate cart totals
function calculateTotals() {
  const cart = getCart();
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const taxRate = 0.1; // 10% tax
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  return {
    subtotal: subtotal.toFixed(2),
    tax: tax.toFixed(2),
    total: total.toFixed(2),
  };
}

// Display cart items on keranjang page
function updateCartDisplay() {
  const cartItemsContainer = document.getElementById("cart-items");
  const cartGrid = document.getElementById("cart-grid");
  const emptyMsg = document.getElementById("empty-cart-msg");
  const cart = getCart();

  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = ""; // Bersihkan tampilan agar item benar-benar hilang
    if (cartGrid) cartGrid.classList.add("hidden");
    if (emptyMsg) emptyMsg.classList.remove("hidden");
    return;
  }

  if (cartGrid) cartGrid.classList.remove("hidden");
  if (emptyMsg) emptyMsg.classList.add("hidden");

  let html = "";
  cart.forEach((item) => {
    const subtotal = (item.price * item.quantity).toFixed(2);
    html += `
      <div class="flex items-center gap-4 py-4 border-b border-gray-100 bg-white px-4 rounded-md">
        <img 
          src="${item.image}" 
          alt="${item.title}"
          class="w-16 h-16 object-contain"
        />
        <div class="flex-1 min-w-0">
          <h3 class="text-sm font-medium text-gray-900 truncate">${item.title}</h3>
          <p class="text-xs text-gray-500 mt-1">$${parseFloat(item.price).toFixed(2)}</p>
        </div>
        <div class="text-sm font-medium text-gray-600 px-4">Qty: ${item.quantity}</div>
        <div class="w-24 text-right">
          <p class="text-sm font-bold text-gray-900">$${subtotal}</p>
          <button onclick="removeFromCart(${item.id})" class="text-xs text-red-500 hover:underline mt-1">Hapus</button>
        </div>
      </div>
    `;
  });

  cartItemsContainer.innerHTML = html;
}

// Update totals display
function updateTotalsDisplay() {
  const totals = calculateTotals();

  const subtotalEl = document.getElementById("subtotal");
  const taxEl = document.getElementById("tax");
  const totalEl = document.getElementById("total-price");
  const cartTotalEl = document.getElementById("cart-total"); // ID sesuai keranjang.html

  if (subtotalEl) subtotalEl.textContent = `$${totals.subtotal}`;
  if (taxEl) taxEl.textContent = `$${totals.tax}`;
  if (totalEl) totalEl.textContent = `$${totals.total}`;
  if (cartTotalEl) cartTotalEl.textContent = totals.total;
}

// Update cart count badge
function updateCartCount() {
  const cart = getCart();
  const countElements = document.querySelectorAll("#cart-count");

  countElements.forEach((el) => {
    el.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  });
}

// Checkout function
function proceedToCheckout() {
  const cart = getCart();

  if (cart.length === 0) {
    showNotification("Keranjang Anda kosong!");
    return;
  }

  const totals = calculateTotals();
  const message = `
Total pembelian Anda: $${totals.total}

Terima kasih telah berbelanja!
Silakan melanjutkan ke pembayaran.
  `;

  alert(message);
  // Bisa ditambahkan integrasi dengan payment gateway di sini
}

// Alias function for HTML button
function deleteSelectedItems() {
  clearCart();
}

// Show notification
function showNotification(message) {
  const notification = document.createElement("div");
  notification.textContent = message;
  notification.className =
    "fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow-lg z-50";

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Clear cart button event listener
function initCartEvents() {
  const clearCartBtn = document.getElementById("clear-cart");
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", clearCart);
  }
}

// Initialize cart on page load
document.addEventListener("DOMContentLoaded", () => {
  updateCartDisplay();
  updateTotalsDisplay();
  updateCartCount();
  initCartEvents();
});
