// V8 Pizzaria — personalize os dados em CONFIG antes de publicar.
const CONFIG = {
  whatsapp: "5586981786025", // WhatsApp atual da V8 Pizzaria: +55 (86) 98178-6025
  deliveryFee: null, // null = combinar com a pizzaria; ou informe um valor em reais, ex.: 5
  currency: "BRL"
};

const products = [
  {id:1,name:"V6 Clássica",category:"Tradicionais",description:"Molho artesanal, mussarela, tomate e orégano.",price:34.90,image:"https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900"},
  {id:2,name:"V8 Especial",category:"Especiais",description:"Mussarela, calabresa especial, cebola roxa e toque da casa.",price:42.90,image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900"},
  {id:3,name:"V10 Suprema",category:"Especiais",description:"Uma combinação generosa de queijos e ingredientes selecionados.",price:49.90,image:"https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=900"},
  {id:4,name:"Pit Stop",category:"Tradicionais",description:"Calabresa, cebola, mussarela e azeitonas.",price:39.90,image:"https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=900"},
  {id:5,name:"Turbo Frango",category:"Especiais",description:"Frango desfiado, requeijão cremoso e milho.",price:43.90,image:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900"},
  {id:6,name:"Box de Chocolate",category:"Doces",description:"Chocolate cremoso e finalização especial.",price:36.90,image:"https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900"}
];

let cart = [];
let activeCategory = "Todas";
const money = value => value.toLocaleString("pt-BR",{style:"currency",currency:CONFIG.currency});
const $ = selector => document.querySelector(selector);

function renderCategories(){
  const categories = ["Todas",...new Set(products.map(p=>p.category))];
  $("#categories").innerHTML = categories.map(c=>`<button class="category-chip ${c===activeCategory?"active":""}" data-category="${c}">${c}</button>`).join("");
  document.querySelectorAll("[data-category]").forEach(btn=>btn.addEventListener("click",()=>{activeCategory=btn.dataset.category;renderCategories();renderProducts();}));
}
function renderProducts(){
  const shown = activeCategory==="Todas"?products:products.filter(p=>p.category===activeCategory);
  $("#products").innerHTML = shown.map(p=>`
    <article class="product-card">
      <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://placehold.co/700x500/252525/ffffff?text=V8+Pizzaria'">
      <div class="product-info"><h3>${p.name}</h3><p>${p.description}</p>
        <div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-button" data-add="${p.id}">+ ADICIONAR</button></div>
      </div>
    </article>`).join("");
  document.querySelectorAll("[data-add]").forEach(btn=>btn.addEventListener("click",()=>addToCart(Number(btn.dataset.add))));
}
function addToCart(id){
  const item=cart.find(i=>i.id===id);
  if(item)item.quantity++;else cart.push({...products.find(p=>p.id===id),quantity:1});
  renderCart();showToast("Adicionado ao seu pedido!");
}
function changeQuantity(id,delta){
  const item=cart.find(i=>i.id===id);if(!item)return;
  item.quantity+=delta;if(item.quantity<=0)cart=cart.filter(i=>i.id!==id);
  renderCart();
}
function renderCart(){
  const count=cart.reduce((sum,i)=>sum+i.quantity,0);
  const subtotal=cart.reduce((sum,i)=>sum+i.price*i.quantity,0);
  $("#cart-count").textContent=count;$("#subtotal").textContent=money(subtotal);
  $("#delivery-value").textContent=CONFIG.deliveryFee===null?"A combinar":money(CONFIG.deliveryFee);
  $("#cart-items").innerHTML=cart.length?cart.map(i=>`
    <div class="cart-item"><div><strong>${i.name}</strong><small>${money(i.price)} cada • ${money(i.price*i.quantity)}</small></div>
    <div class="quantity"><button data-change="${i.id}" data-delta="-1" aria-label="Diminuir">−</button><b>${i.quantity}</b><button data-change="${i.id}" data-delta="1" aria-label="Aumentar">+</button></div></div>`).join(""):'<div class="empty-cart">Seu carrinho está vazio.<br>Que tal escolher uma pizza?</div>';
  document.querySelectorAll("[data-change]").forEach(btn=>btn.addEventListener("click",()=>changeQuantity(Number(btn.dataset.change),Number(btn.dataset.delta))));
}
function toggleCart(open){
  $("#cart-drawer").classList.toggle("open",open);$("#overlay").classList.toggle("show",open);
  $("#cart-drawer").setAttribute("aria-hidden",String(!open));
}
function showToast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1800);}
function sendOrder(){
  if(!cart.length){showToast("Adicione pelo menos uma pizza.");return;}
  const name=$("#customer-name").value.trim(),address=$("#customer-address").value.trim(),notes=$("#customer-notes").value.trim();
  if(!name||!address){showToast("Informe seu nome e endereço.");return;}
  if(CONFIG.whatsapp==="5500000000000"){showToast("Configure o WhatsApp no arquivo app.js.");return;}
  const subtotal=cart.reduce((sum,i)=>sum+i.price*i.quantity,0);
  const lines=cart.map(i=>`• ${i.quantity}x ${i.name} — ${money(i.price*i.quantity)}`).join("\n");
  const fee=CONFIG.deliveryFee===null?"A combinar":money(CONFIG.deliveryFee);
  const message=`Olá! Quero fazer um pedido na V8 Pizzaria 🏎️🍕\n\n*MEU PEDIDO*\n${lines}\n\n*Subtotal:* ${money(subtotal)}\n*Entrega:* ${fee}\n*Total dos produtos:* ${money(subtotal)}\n\n*Nome:* ${name}\n*Endereço:* ${address}\n*Observações:* ${notes||"Nenhuma"}\n\nPodem confirmar meu pedido e informar as opções de pagamento?`;
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`,"_blank","noopener");
}
$("#open-cart").addEventListener("click",()=>toggleCart(true));
$("#close-cart").addEventListener("click",()=>toggleCart(false));
$("#overlay").addEventListener("click",()=>toggleCart(false));
$("#send-whatsapp").addEventListener("click",sendOrder);
$("#year").textContent=new Date().getFullYear();
renderCategories();renderProducts();renderCart();
