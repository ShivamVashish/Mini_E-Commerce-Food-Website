// 🔹 Cart Sidebar Control
const CartIcon = document.querySelector('#cart-icon');
const CartTab = document.querySelector('#cart-tab');
const btnclose = document.querySelector('#btn-close');
const cartList = document.querySelector('#cart-list');
const cartCount = document.querySelector('#cart-count');

CartIcon.addEventListener('click', () => {
  CartTab.classList.remove('translate-x-full');
});
btnclose.addEventListener('click', () => {
  CartTab.classList.add('translate-x-full');
});
async function foodData() {
  const data = [
    { id: 1, name: "Pizza", price: 299, image: "./images/pizza.png" },
    { id: 2, name: "Burger", price: 149, image: "./images/burger.png" },
    { id: 3, name: "Fries", price: 99, image: "./images/fries.png" }
  ];
  showCard(data);
}

function showCard(data) {
  const menu_Container = document.querySelector('#menu-cards');
  menu_Container.innerHTML = "";
  data.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'flex';
    const innerCard = document.createElement('div');
    innerCard.className =
      'flex flex-col items-center border-2 border-yellow-500 shadow-xl p-10 rounded-2xl bg-white w-60 min-h-[350px] transition-transform hover:scale-105';
    innerCard.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="w-40 mb-2 drop-shadow-md" />
      <h1 class="text-center font-bold text-gray-700 text-lg md:text-xl whitespace-nowrap">${item.name}</h1>
      <h2 class="font-bold text-2xl mt-2 mb-4 text-yellow-600">₹${item.price}</h2>
      <button class="add-btn mt-auto border-2 border-gray-800 py-2 px-8 bg-gray-800 font-semibold text-white rounded-xl hover:bg-yellow-500 hover:text-gray-900 transition duration-300">
        Add
      </button>`;
    card.appendChild(innerCard);
    menu_Container.appendChild(card);
    const addBtn = innerCard.querySelector('.add-btn');
    addBtn.addEventListener('click', () => addToCart(item));
  });
}
let cartSameData = [];
function addToCart(item) {
  const existing = cartSameData.find((same) => same.id === item.id);
  if (existing) {
    alert("Item Already in your Cart!");
    return;
  }
  const priceNumber = Number(String(item.price).replace('₹', '').trim());
  const newItem = { ...item, price: priceNumber, quantity: 1 };
  cartSameData.push(newItem);

  const cartItem = document.createElement('div');
  cartItem.classList.add('flex', 'justify-between', 'items-center', 'p-4', 'border-b', 'border-gray-300', 'bg-white', 'rounded-xl');
  cartItem.innerHTML = `
    <div class="flex items-center gap-4">
      <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-lg">
      <div>
        <h4 class="font-bold text-gray-800">${item.name}</h4>
        <p class="item-total text-yellow-600 font-semibold">₹${priceNumber}</p>
      </div>
    </div>
    <div class="flex items-center gap-2">
      <button class="minus bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded"><i class="fa-solid fa-minus"></i></button>
      <span class="quantity font-semibold text-lg">1</span>
      <button class="plus bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded"><i class="fa-solid fa-plus"></i></button>
    </div>`;
  cartList.appendChild(cartItem);
  const plusBtn = cartItem.querySelector('.plus');
  const minusBtn = cartItem.querySelector('.minus');
  const quantityText = cartItem.querySelector('.quantity');
  const itemTotal = cartItem.querySelector('.item-total');
  let quantity = 1;
  let totalPrice = priceNumber;
  updateTotal();
  updateCartCount();
  plusBtn.addEventListener('click', () => {
    quantity++;
    quantityText.textContent = quantity;
    totalPrice = priceNumber * quantity;
    itemTotal.textContent = `₹${totalPrice}`;
    const found = cartSameData.find((c) => c.id === item.id);
    found.quantity = quantity;
    updateTotal();
    updateCartCount();
  });
  minusBtn.addEventListener('click', () => {
    if (quantity > 1) {
      quantity--;
      quantityText.textContent = quantity;
      totalPrice = priceNumber * quantity;
      itemTotal.textContent = `₹${totalPrice}`;
      const found = cartSameData.find((c) => c.id === item.id);
      found.quantity = quantity;
    } else {
      cartItem.remove();
      cartSameData = cartSameData.filter((cart) => cart.id !== item.id);
    }
    updateTotal();
    updateCartCount();
  });
}
function updateTotal() {
  const totalDisplay = document.querySelector('#cart-total');
  let total = 0;
  document.querySelectorAll('.item-total').forEach((el) => {
    const price = Number(el.textContent.replace('₹', '').trim());
    total += price;
  });
  totalDisplay.textContent = `₹${total}`;
}
function updateCartCount() {
  let totalItems = 0;
  cartSameData.forEach((item) => {
    totalItems += item.quantity;
  });
  cartCount.textContent = totalItems;
}
const menuBtn = document.querySelector('#menu-btn');
const menu = document.querySelector('#menu');
menuBtn.addEventListener('click', () => {
  menu.classList.toggle('hidden');
  overlay.classList.toggle('hidden');
  menu.classList.toggle('animate-slideDown');
});
foodData();
