const cart = [
  { id: 1, title: "Ноутбук", price: 70000, qty: 1, inStock: true },
  { id: 2, title: "Мышка", price: 1500, qty: 2, inStock: false },
  { id: 3, title: "Монитор", price: 25000, qty: 1, inStock: true },
  { id: 4, title: "Клавиатура", price: 3000, qty: 1, inStock: true }
];
const cartList = document.querySelector('#cart-list')
const htmlString = cart.map(function(n){return `<li>${n.title} - ${n.price} руб. ${n.inStock ? n.qty + "шт" : ''} ${n.inStock ? '' : "[нет в наличии]"}</li>`}).join('')
cartList.innerHTML = htmlString;
