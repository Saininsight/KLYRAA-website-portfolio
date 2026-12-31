const products=[
  {name:'Luna Column Dress',price:5490,tag:'New',img:'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=700&q=85'},
  {name:'Mira Linen Blazer',price:6890,tag:'Bestseller',img:'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=85'},
  {name:'Elara Wrap Skirt',price:3790,tag:'New',img:'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=85'},
  {name:'Ivy Fine Knit',price:4290,tag:'Limited',img:'https://images.unsplash.com/photo-1571513800374-df1bbe650e56?auto=format&fit=crop&w=700&q=85'},
  {name:'Sora Tailored Trouser',price:4990,tag:'New',img:'https://images.unsplash.com/photo-1506629905607-d405b7a30dbf?auto=format&fit=crop&w=700&q=85'},
  {name:'Nova Satin Shirt',price:4590,tag:'New',img:'https://images.unsplash.com/photo-1566206091558-7f218b696731?auto=format&fit=crop&w=700&q=85'}
];
let viewStart=0, cart=[];
const grid=document.querySelector('#productGrid'), drawer=document.querySelector('#cartDrawer'), scrim=document.querySelector('#scrim'), toast=document.querySelector('#toast');
const money=n=>`NPR ${n.toLocaleString()}`;
function renderProducts(){const showing=[...products.slice(viewStart),...products.slice(0,viewStart)].slice(0,4);grid.innerHTML=showing.map((p,i)=>`<article class="product-card"><div class="product-image"><span class="tag">${p.tag}</span><button class="wish" aria-label="Add ${p.name} to wishlist">♡</button><img src="${p.img}" alt="${p.name}"><button class="quick-add" data-index="${products.indexOf(p)}">Add to bag</button></div><div class="product-info"><div><h3>${p.name}</h3><p>Soft ivory</p></div><span class="price">${money(p.price)}</span></div></article>`).join('')}
function renderCart(){document.querySelector('#cartCount').textContent=`(${cart.length})`;document.querySelector('#cartBtn b').textContent=cart.length;document.querySelector('#cartItems').innerHTML=cart.length?cart.map((p,i)=>`<div class="cart-item"><img src="${p.img}" alt="${p.name}"><div><h4>${p.name}</h4><p>Soft ivory · One size</p><p>${money(p.price)}</p><button data-remove="${i}">Remove</button></div></div>`).join(''):'<p class="empty">Your bag is waiting for something beautiful.</p>';document.querySelector('#subtotal').textContent=money(cart.reduce((s,p)=>s+p.price,0))}
function openDrawer(){drawer.classList.add('open');scrim.classList.add('show')}function closeDrawer(){drawer.classList.remove('open');scrim.classList.remove('show')}
grid.addEventListener('click',e=>{const add=e.target.closest('[data-index]');if(add){cart.push(products[add.dataset.index]);renderCart();openDrawer();toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1700)}});
document.querySelector('#cartItems').addEventListener('click',e=>{if(e.target.dataset.remove!==undefined){cart.splice(e.target.dataset.remove,1);renderCart()}});
document.querySelector('#cartBtn').addEventListener('click',openDrawer);document.querySelector('.close').addEventListener('click',closeDrawer);scrim.addEventListener('click',closeDrawer);document.querySelector('#next').addEventListener('click',()=>{viewStart=(viewStart+1)%products.length;renderProducts()});document.querySelector('#prev').addEventListener('click',()=>{viewStart=(viewStart-1+products.length)%products.length;renderProducts()});
document.querySelector('#searchBtn').addEventListener('click',()=>{document.querySelector('#shop').scrollIntoView({behavior:'smooth'})});
renderProducts();renderCart();

const newsletter = document.querySelector('#newsletterForm');
const newsletterButton = newsletter.querySelector('button');
const newsletterStatus = document.querySelector('#formMessage');
newsletter.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (newsletterButton.disabled || !newsletter.reportValidity()) return;
  const data = new FormData(newsletter);
  data.set('consent', 'Agreed to receive KLYRAA newsletter emails by selecting Join us.');
  newsletterButton.disabled = true;
  newsletterStatus.textContent = 'Subscribing…';
  try {
    const response = await fetch(newsletter.action, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(30000),
    });
    const result = await response.json();
    if (!response.ok || result.ok !== true) throw new Error('Subscription not accepted');
    newsletter.reset();
    newsletterStatus.textContent = "You're on the list. Welcome to KLYRAA.";
  } catch {
    newsletterStatus.textContent = "We couldn't complete your subscription. Please try again.";
  } finally {
    newsletterButton.disabled = false;
  }
});
