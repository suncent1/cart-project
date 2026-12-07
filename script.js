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
    const rightPart = `<span>
        <button class="btn-minus" data-id="${n.id}">-</button> ${n.qty} шт. 
        <button class="btn-plus" data-id="${n.id}">+</button>
        ${n.price*n.qty} руб. <button class="btn-delete" data-id="${n.id}">❌</button>
      </span>`; 
    return `<li>${leftPart} ${rightPart}</li>`;}).join('');
    cartList.innerHTML = htmlStringCart;
}
function renderSummary(){
  if(cart.length == 0){
    let htmlStringSummary = '<p>Корзина пуста</p>'
    summary.innerHTML = htmlStringSummary;
  }
  else{
    const mostExpensive = cart.reduce((acc,n)=> acc.price < n.price ? n : acc, {price: -Infinity});
    const totalPrice = cart.reduce((acc,n)=>acc+(n.price * n.qty),0);
    const htmlStringSummary = `<p>Общая стоимость: <strong>${totalPrice} руб</strong> <br>
    Разных товаров: <strong>${cart.length} шт</strong> <br> 
    Самый дорогой товар: <strong>${mostExpensive.title}</strong></p>`;
    summary.innerHTML = htmlStringSummary;
  }
}
cartList.addEventListener('click',function(event){
  const target = event.target;
  const productId = Number(target.getAttribute('data-id'));

    
    if(target.tagName !== "BUTTON"){
      return;
    }
    if(target.classList.contains('btn-plus')){
      const product = cart.find(item => item.id === productId);
      product.qty++;
      
    }
    else if(target.classList.contains('btn-delete')){
      const index = cart.findIndex(item => item.id === productId)
      cart.splice(index,1);
    }
    else if (target.classList.contains('btn-minus')){
      const product = cart.find(item => item.id === productId);
      if(product.qty>1){
        product.qty--;
        
      }
    }
    renderCart();
    renderSummary();
})
renderCart();
renderSummary();

OnlyInStockBtn.addEventListener('click',function(){inStockChecker = !inStockChecker; renderCart()})

