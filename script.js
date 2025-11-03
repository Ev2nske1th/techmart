/****************************
  PRODUCT DATA
*****************************/
const PRODUCTS = [
  { id:"p1", title:"iPhone 14 Pro", price:150000, img:"images/phone1.jpg" },
  { id:"p2", title:"Samsung S23 Ultra", price:145000, img:"images/phone2.jpg" },
  { id:"p3", title:"Lenovo ThinkPad X1", price:120000, img:"images/laptop1.jpg" },
  { id:"p4", title:"Sony WH-1000XM5 Headphones", price:35000, img:"images/headphones.jpg" },
  { id:"p5", title:"Canon EOS M50 Camera", price:90000, img:"images/camera.jpg" },
  { id:"p6", title:"Apple Watch Series 9", price:65000, img:"images/watch.jpg" }
];

/****************************
  STORAGE
*****************************/
const CART_KEY = "luxgadgets_cart";

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}
function updateCartCount() {
  const count = getCart().reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById("cartCount");
  if (badge) badge.innerText = count;
}

/****************************
  ADD TO CART
*****************************/
function addToCart(id) {
  let cart = getCart();
  let item = cart.find(i => i.id === id);

  if (item) {
    item.qty++;
  } else {
    const p = PRODUCTS.find(x => x.id === id);
    cart.push({ ...p, qty: 1 });
  }

  saveCart(cart);
  updateCartCount();
  alert("✅ Added to cart");
}

/****************************
  RENDER PRODUCTS
*****************************/
function renderProducts(searchText="") {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const term = searchText.toLowerCase();
  grid.innerHTML = "";

  PRODUCTS
    .filter(p => p.title.toLowerCase().includes(term))
    .forEach(p => {
      grid.innerHTML += `
        <div class="card">
          <img src="${p.img}" alt="${p.title}">
          <h3>${p.title}</h3>
          <p class="price">KSh ${p.price}</p>
          <button onclick="addToCart('${p.id}')">Add to Cart</button>
        </div>
      `;
    });
}

/****************************
  CART PAGE
*****************************/
function renderCartPage() {
  let cart = getCart();
  let cont = document.getElementById("cartContainer");
  let sum = document.getElementById("cartSummary");

  if (!cont) return;

  if (!cart.length) {
    cont.innerHTML = "<p>Your cart is empty.</p>";
    sum.innerHTML = "";
    return;
  }

  cont.innerHTML = "";

  cart.forEach(item => {
    cont.innerHTML += `
      <div class="cart-item">
        <img src="${item.img}">
        <div class="item-info">
          <h4>${item.title}</h4>
          <p>KSh ${item.price}</p>

          <div class="qty-control">
            <button onclick="decreaseQty('${item.id}')">-</button>
            <span>${item.qty}</span>
            <button onclick="increaseQty('${item.id}')">+</button>
          </div>

          <button class="remove" onclick="removeItem('${item.id}')">Remove</button>
        </div>
      </div>
    `;
  });

  sum.innerHTML = `<h3>Total: KSh ${cartTotal()}</h3>`;
}

function increaseQty(id){
  let cart = getCart();
  let item = cart.find(i => i.id === id);
  item.qty++;
  saveCart(cart);
  renderCartPage();
  updateCartCount();
}

function decreaseQty(id){
  let cart = getCart();
  let item = cart.find(i => i.id === id);
  if(item.qty > 1) item.qty--;
  else cart = cart.filter(i => i.id !== id);
  saveCart(cart);
  renderCartPage();
  updateCartCount();
}

function removeItem(id){
  let cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  renderCartPage();
  updateCartCount();
}

function cartTotal(){
  return getCart().reduce((s,i)=> s + (i.price * i.qty), 0);
}

/****************************
  INIT
*****************************/
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();

  // products page
  if (document.getElementById("productGrid")) {
    renderProducts();
    const search = document.getElementById("searchInput");
    if (search) {
      search.addEventListener("input", (e) => {
        renderProducts(e.target.value);
      });
    }
  }

  // cart page
  if (document.getElementById("cartContainer")) {
    renderCartPage();
  }
});
/****************************
  CHECKOUT SUMMARY
*****************************/
function renderCheckoutSummary() {
  let cart = getCart();
  let box = document.getElementById("orderSummary");
  let total = document.getElementById("totalAmount");

  if (!box || !total) return;

  if (!cart.length) {
    box.innerHTML = "<p>No items in cart.</p>";
    total.innerText = "0";
    return;
  }

  box.innerHTML = "";
  cart.forEach(item => {
    box.innerHTML += `
      <div class="sum-row">
        <span>${item.title} (x${item.qty})</span>
        <strong>KSh ${item.price * item.qty}</strong>
      </div>
    `;
  });

  total.innerText = cartTotal();
}


/****************************
  COMPLETE ORDER
*****************************/
function completeOrder() {
  const name = document.getElementById("custName").value.trim();
  const email = document.getElementById("custEmail").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  let payment = document.querySelector("input[name='pay']:checked").value;

  if (!name || !email || !phone || !address) {
    alert("⚠️ Please fill all fields");
    return;
  }

  const result = document.getElementById("result");

  result.innerHTML = `
    <h3>✅ Order Confirmed</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Address:</strong> ${address}</p>
    <p><strong>Payment:</strong> ${payment.toUpperCase()}</p>
    <p><strong>Total:</strong> KSh ${cartTotal()}</p>
    <p>Thank you for shopping with LuxGadgets!</p>
  `;

  result.style.display = "block";

  // Clear cart
  localStorage.removeItem(CART_KEY);
  updateCartCount();
}

/****************************
  CONTACT SECTION
*****************************/
function sendMessage() {
  const name = document.getElementById("cName").value.trim();
  const email = document.getElementById("cEmail").value.trim();
  const message = document.getElementById("cMessage").value.trim();
  const result = document.getElementById("contactResult");

  // validation
  if (!name || !email || !message) {
    alert("⚠️ Please fill in all fields.");
    return;
  }

  // success message
  result.style.display = "block";
  result.innerHTML = `
    <h3>✅ Message Sent!</h3>
    <p>Thank you <strong>${name}</strong> — We’ll get back to you soon.</p>
  `;

  // clear fields
  document.getElementById("cName").value = "";
  document.getElementById("cEmail").value = "";
  document.getElementById("cMessage").value = "";
}
