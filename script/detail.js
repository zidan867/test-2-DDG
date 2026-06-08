// Get product ID from URL parameters
const urlParams = new URLSearchParams(window.location.search);
const currentProductId = urlParams.get("id");

// DOM Elements
const loadingElement = document.getElementById("loading");
const productDetailCard = document.getElementById("detail-card");
const productImageElement = document.getElementById("detail-image");
const productTitleElement = document.getElementById("detail-title");
const productCategoryElement = document.getElementById("detail-category");
const productDescriptionElement = document.getElementById("detail-description");
const productPriceElement = document.getElementById("detail-price");
const productRatingElement = document.getElementById("detail-rating");
const productReviewCountElement = document.getElementById("detail-count");

// Function to logout user
function logoutUser() {
  sessionStorage.clear();
  window.location.href = "login.html";
}

// Function to add product to shopping cart
function addProductToCart() {
  addToCart({
    id: Number(currentProductId),
    title: productTitleElement.textContent,
    price: parseFloat(productPriceElement.textContent),
    image: productImageElement.src,
  });
}

// Function to proceed to checkout
function proceedToCheckout() {
  const productData = {
    id: currentProductId,
    title: productTitleElement.textContent,
    price: parseFloat(productPriceElement.textContent),
    image: productImageElement.src,
    quantity: 1,
  };

  localStorage.setItem("checkoutProduct", JSON.stringify(productData));
  window.location.href = "checkout.html";
}

// Function to load and display product details
async function loadProductDetails() {
  if (!currentProductId) {
    loadingElement.textContent = "Produk tidak ditemukan.";
    return;
  }

  try {
    const response = await fetch(
      `https://fakestoreapi.com/products/${currentProductId}`,
    );
    if (!response.ok) throw new Error("Gagal memuat detail produk");
    const productData = await response.json();

    productImageElement.src = productData.image;
    productImageElement.alt = productData.title;
    productTitleElement.textContent = productData.title;
    productCategoryElement.textContent = productData.category;
    productDescriptionElement.textContent = productData.description;
    productPriceElement.textContent = productData.price.toFixed(2);
    productRatingElement.textContent = `Rating: ${productData.rating?.rate ?? "N/A"}`;
    productReviewCountElement.textContent = `(${productData.rating?.count ?? 0} ulasan)`;

    loadingElement.classList.add("hidden");
    productDetailCard.classList.remove("hidden");
  } catch (error) {
    loadingElement.textContent = "Terjadi kesalahan saat memuat produk.";
    console.error(error);
  }
}

// Load product details on page load
loadProductDetails();
