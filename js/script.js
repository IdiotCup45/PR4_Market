const products = [
    { id: 1, name: "Witch", price: 100 },
    { id: 2, name: "Hogs", price: 150 },
    { id: 3, name: "MegaKnight", price: 300 },
    { id: 4, name: "Valkyrie", price: 200 }
  ];
  
  const STORAGE_KEY = "cart";
  
  let cart = [];
  
  const saveCart = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  };
  
  const loadCart = () => {
    const savedCart = localStorage.getItem(STORAGE_KEY);
    if (savedCart) {
      cart = JSON.parse(savedCart);
    } else {
      cart = [];
    }
    renderCart();
  };
  
  const addToCart = (id) => {
    const product = products.find(p => p.id === id);
    if (!product) return;
  
    cart.push(product);
    saveCart();
    renderCart();
  };
  
  const getTotal = () => cart.reduce((sum, item) => sum + item.price, 0);
  
  const renderCart = () => {
    const c = document.getElementById("cart");
    if (!c) return;
  
    c.innerHTML = "";
  
    if (cart.length === 0) {
      const empty = document.createElement("p");
      empty.innerText = "Корзина пуста";
      c.appendChild(empty);
      return;
    }
  
    cart.forEach((item, i) => {
      const d = document.createElement("div");
      d.innerHTML =
        item.name + " " + item.price + " ₽ " +
        "<button onclick='removeItem(" + i + ")'>Удалить</button>";
      c.appendChild(d);
    });
  
    const t = document.createElement("p");
    t.innerText = "Итого: " + getTotal() + " ₽";
    c.appendChild(t);
  };
  
  const removeItem = (i) => {
    cart.splice(i, 1);
    saveCart();
    renderCart();
  };
  
  const clearCart = () => {
    cart = [];
    saveCart();
    renderCart();
  };
  
  const pay = () => {
    if (cart.length === 0) {
      alert("Корзина пуста");
    } else {
      alert("Покупка прошла успешно");
      clearCart();
    }
  };
  
  const filterProducts = (v) => {
    document.querySelectorAll(".product").forEach(el => {
      const p = Number(el.dataset.price);
      el.style.display = (v === "" || p <= Number(v)) ? "block" : "none";
    });
  };
  
  document.addEventListener("DOMContentLoaded", loadCart);