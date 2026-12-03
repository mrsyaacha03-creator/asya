const products = [
  {id:1,name:"Cloud Knit Cardigan",category:"Atasan",price:189000,size:"S, M, L",tag:"BEST SELLER",image:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=85"},
  {id:2,name:"Sunday Blue Shirt",category:"Atasan",price:159000,size:"S, M, L, XL",tag:"NEW",image:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=85"},
  {id:3,name:"Misty Pleated Skirt",category:"Bawahan",price:175000,size:"S, M, L",tag:"POPULAR",image:"https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=700&q=85"},
  {id:4,name:"Avery Midi Dress",category:"Dress",price:229000,size:"S, M, L",tag:"NEW",image:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85"},
  {id:5,name:"Soft Denim Pants",category:"Bawahan",price:199000,size:"S, M, L, XL",tag:"",image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=85"},
  {id:6,name:"Pastel Everyday Top",category:"Atasan",price:139000,size:"S, M, L",tag:"",image:"https://images.unsplash.com/photo-1566206091558-7f218b696731?auto=format&fit=crop&w=700&q=85"},
  {id:7,name:"Luna Floral Dress",category:"Dress",price:249000,size:"S, M, L",tag:"LIMITED",image:"https://images.unsplash.com/photo-1612336307429-8a898d10e223?auto=format&fit=crop&w=700&q=85"},
  {id:8,name:"Classic Wide Trousers",category:"Bawahan",price:185000,size:"S, M, L, XL",tag:"",image:"https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&w=700&q=85"}
];

let cart = [];
const rupiah = value => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);

function renderProducts(category="all"){
  const grid=document.getElementById("productGrid");
  const shown=category==="all"?products:products.filter(p=>p.category===category);
  grid.innerHTML=shown.map(p=>`
    <article class="product-card">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        ${p.tag?`<span class="product-label">${p.tag}</span>`:""}
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <div class="product-meta"><span class="price">${rupiah(p.price)}</span>
        <button class="add-btn" onclick="addToCart(${p.id})">+ Keranjang</button></div>
        <p style="font-size:10px;color:#98a5b4;margin-top:8px">Ukuran: ${p.size}</p>
      </div>
    </article>`).join("");
}

function addToCart(id){
  const product=products.find(p=>p.id===id);
  const found=cart.find(item=>item.id===id);
  if(found) found.qty++;
  else cart.push({...product,qty:1});
  renderCart();
  openCart();
}

function changeQty(id,amount){
  const item=cart.find(p=>p.id===id);
  if(!item)return;
  item.qty+=amount;
  if(item.qty<=0)cart=cart.filter(p=>p.id!==id);
  renderCart();
}
function removeItem(id){cart=cart.filter(p=>p.id!==id);renderCart();}

function renderCart(){
  const items=document.getElementById("cartItems");
  const count=cart.reduce((sum,item)=>sum+item.qty,0);
  const total=cart.reduce((sum,item)=>sum+item.price*item.qty,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("cartTotal").textContent=rupiah(total);
  if(!cart.length){items.innerHTML='<p class="empty-cart">Keranjangmu masih kosong ♡</p>';return;}
  items.innerHTML=cart.map(item=>`
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div><h4>${item.name}</h4><p>${rupiah(item.price)} · Ukuran: ${item.size}</p>
      <div class="qty"><button onclick="changeQty(${item.id},-1)">−</button><span>${item.qty}</span><button onclick="changeQty(${item.id},1)">+</button></div></div>
      <button class="remove" onclick="removeItem(${item.id})" aria-label="Hapus item">×</button>
    </div>`).join("");
}

function openCart(){document.getElementById("cartPanel").classList.add("open");document.getElementById("overlay").classList.add("show");}
function closeCart(){document.getElementById("cartPanel").classList.remove("open");document.getElementById("overlay").classList.remove("show");}

document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
  button.classList.add("active");renderProducts(button.dataset.filter);
}));
document.getElementById("cartToggle").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("checkoutBtn").addEventListener("click",()=>{
  if(!cart.length){alert("Keranjang masih kosong. Yuk pilih produk dulu!");return;}
  const order=cart.map(item=>`${item.name} (${item.qty}x)`).join("\\n");
  alert(`Terima kasih sudah memilih Bluebell Boutique!\\n\\nPesanan demo:\\n${order}\\n\\nTotal: ${rupiah(cart.reduce((s,i)=>s+i.price*i.qty,0))}\\n\\nSilakan hubungi toko untuk menyelesaikan pesanan.`);
});
renderProducts();
renderCart();
