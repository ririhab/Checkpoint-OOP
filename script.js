//product class
class Product {
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
}
//ShoppingCartItem class
class ShoppingCartItem {
  constructor(product, quantity) {
    this.product = product;
    this.quantity = quantity;
  }
  getTotalPrice() {
    return this.product.price * this.quantity;
  }
}
//shoppingcart class
class ShoppingCart {
  constructor() {
    this.items = [];
  }
  addItem(product, quantity) {
    const existingItem = this.items.find(
      item => item.product.id === product.id
    );
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push(new ShoppingCartItem(product, quantity));
    }
  }
  removeItem(productId) {
    this.items = this.items.filter(
      item => item.product.id !== productId
    );
  }
  getTotal() {
    return this.items.reduce(
      (total, item) => total + item.getTotalPrice(),
      0
    );
  }
  displayCart() {
    const cartList = document.getElementById("cart");
    const totalSpan = document.getElementById("total");
    const checkoutBtn = document.getElementById("checkoutBtn");

    cartList.innerHTML = "";
    if (this.items.length === 0) {
      cartList.innerHTML =
        `<li class="empty">Your cart is empty 🛒</li>`;
      totalSpan.textContent = 0;
      checkoutBtn.disabled = true;
      return;
    }
    this.items.forEach(item => {
      const li = document.createElement("li");

      li.innerHTML = `
        <span>
          <i class="fa-solid fa-box"></i>
          ${item.product.name} (x${item.quantity})
          - $${item.getTotalPrice()}
        </span>
        <button onclick="cart.removeItem(${item.product.id}); cart.displayCart();">
          <i class="fa-solid fa-trash"></i>
        </button>
      `;
      cartList.appendChild(li);
    });

    totalSpan.textContent = this.getTotal();
    checkoutBtn.disabled = false;
  }
}
//products catalog 
const products = {
  laptop: new Product(1, "Laptop", 2000),
  mouse: new Product(2, "Mouse", 50),
  keyboard: new Product(3, "Keyboard", 85),
  headphones: new Product(4, "Headphones", 150),
};
//creating shopping cart
const cart = new ShoppingCart();
//add Product Function
function addProduct(productKey) {
  cart.addItem(products[productKey], 1);
  cart.displayCart();
}
//for checkout 
function checkout() {
  alert(`Checkout successful!\nTotal paid: $${cart.getTotal()}`);
  cart.items = [];
  cart.displayCart();
}