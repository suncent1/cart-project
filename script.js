let inStockChecker = false;

const cart = [
  { id: 1, title: "Ноутбук", price: 70000, qty: 1, inStock: true },
  { id: 2, title: "Мышка", price: 1500, qty: 2, inStock: false },
  { id: 3, title: "Монитор", price: 25000, qty: 1, inStock: true },
  { id: 4, title: "Клавиатура", price: 3000, qty: 1, inStock: true }
];


const summary = document.querySelector('#cart-summary');
const cartList = document.querySelector('#cart-list');
const OnlyInStockBtn = document.querySelector('#filter-btn')


function renderCart(){
  let itemsToShow;
  if(inStockChecker){
    itemsToShow = cart.filter((n)=> n.inStock);
  }

  else{
    itemsToShow = cart;
    
  }
  const htmlStringCart = itemsToShow.map(function(n) {
    
    const leftPart = `<span>${n.title} ${n.inStock ? '' : '<span class="out-of-stock">[нет в наличии]</span>'}</span>`;
    const rightPart = `<span>${n.price} руб. / ${n.qty} шт.</span>`; 
    return `<li>${leftPart} ${rightPart}</li>`;}).join('');
    cartList.innerHTML = htmlStringCart;
}

renderCart();

const mostExpensive = cart.reduce((acc,n)=> acc.price < n.price ? n : acc, {price: -Infinity});
const totalPrice = cart.reduce((acc,n)=>acc+(n.price * n.qty),0);
const htmlStringSummary = `<p>Общая стоимость: <strong>${totalPrice} руб</strong> <br> Разных товаров: <strong>${cart.length} шт</strong> <br> 
Самый дорогой товар: <strong>${mostExpensive.title}</strong></p>`;
console.log(htmlStringSummary)
summary.innerHTML = htmlStringSummary;


OnlyInStockBtn.addEventListener('click',function(){inStockChecker = !inStockChecker; renderCart()})

