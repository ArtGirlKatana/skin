
const KEY='lunelyskin_cart';
function getCart(){return JSON.parse(localStorage.getItem(KEY)||'[]')}
function saveCart(c){localStorage.setItem(KEY,JSON.stringify(c));updateCount()}
function addToCart(name,price){const c=getCart();c.push({name,price});saveCart(c);alert(name+' added to cart')}
function updateCount(){const e=document.getElementById('cartCount');if(e)e.textContent=getCart().length}
function removeItem(i){const c=getCart();c.splice(i,1);saveCart(c);renderCart()}
function renderCart(){const box=document.getElementById('cartItems');if(!box)return;const c=getCart();box.innerHTML=c.length?c.map((x,i)=>`<div class="cart-row"><span>${x.name}</span><span>$${x.price} <button onclick="removeItem(${i})">✕</button></span></div>`).join(''):'<p>Your cart is empty.</p>';document.getElementById('cartTotal').textContent='$'+c.reduce((s,x)=>s+x.price,0)}
function checkout(){const m=document.getElementById('checkoutMsg');m.textContent='Demo checkout: the interface is ready to connect to a payment provider.'}
document.addEventListener('DOMContentLoaded',()=>{updateCount();renderCart();document.querySelector('.menu-btn')?.addEventListener('click',()=>document.querySelector('.site-header nav').classList.toggle('open'));document.querySelectorAll('.accordion button').forEach(b=>b.addEventListener('click',()=>{const p=b.nextElementSibling;p.style.display=p.style.display==='block'?'none':'block'}))});
