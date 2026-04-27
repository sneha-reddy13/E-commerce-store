const products = [
  { id: 1, name: "Shoes", price: 999, image: "https://via.placeholder.com/200" },
  { id: 2, name: "Watch", price: 1499, image: "https://via.placeholder.com/200" },
  { id: 3, name: "Bag", price: 799, image: "https://via.placeholder.com/200" },
  { id: 4, name: "Headphones", price: 1999, image: "https://via.placeholder.com/200" }
];

let cart = [];

// Display products
function displayProducts() {
  const productList = document.getElementById("product-list");
  productList.innerHTML = "";

  products.forEach(product => {
    productList.innerHTML += `
      <div class="product">
        <img src="${product.image}">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
  });
}

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

// Update cart UI
function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const total = document.getElementById("total");
  const count = document.getElementById("cart-count");

  cartItems.innerHTML = "";
  let sum = 0;

  cart.forEach(item => {
    sum += item.price;
    cartItems.innerHTML += `<li>${item.name} - ₹${item.price}</li>`;
  });

  total.textContent = sum;
  count.textContent = cart.length;
}

// Toggle cart
function toggleCart() {
  document.getElementById("cart").classList.toggle("active");
}

// Initialize
displayProducts();