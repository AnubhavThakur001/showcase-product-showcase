// ShowCase frontend demo — all data is stored in JavaScript/localStorage (no backend).
const products = [
 {id:1,name:"Studio Wireless Headphones",brand:"Sonora",category:"Electronics",price:129.99,rating:4.8,reviews:128,stock:"In Stock",badge:"BEST SELLER",isNew:false,image:"assets/studio-wireless-headphones.jpg",description:"Immersive sound, soft-touch comfort and a battery that keeps up with your day. Designed for focus, travel and everything in between.",features:["Active noise cancellation","40-hour battery","Bluetooth 5.3"],specs:{Weight:"245 g",Colour:"Midnight",Warranty:"1 year"}},
 {id:2,name:"Minimal Ceramic Watch",brand:"Forma",category:"Fashion",price:89.00,rating:4.6,reviews:86,stock:"Limited Stock",badge:"NEW ARRIVAL",isNew:true,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",description:"A clean, understated timepiece with a timeless silhouette and considered details.",features:["Japanese quartz movement","Scratch-resistant glass","Water resistant"],specs:{Case:"40 mm",Strap:"Ceramic",Warranty:"2 years"}},
 {id:3,name:"Everyday Carry Backpack",brand:"North",category:"Fashion",price:74.50,rating:4.7,reviews:94,stock:"In Stock",badge:"EDITOR'S PICK",isNew:false,image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",description:"A versatile everyday bag with smart storage, durable materials and a comfortable fit.",features:["Water-resistant shell","Laptop sleeve","Multiple compartments"],specs:{Capacity:"22 L",Material:"Recycled nylon",Fit:"Unisex"}},
 {id:4,name:"The Creative Habit",brand:"Fieldnotes",category:"Books",price:24.00,rating:4.9,reviews:212,stock:"In Stock",badge:"TOP RATED",isNew:false,image:"https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=85",description:"A practical and inspiring guide to building a creative routine and making space for ideas.",features:["Paperback edition","Illustrated exercises","288 pages"],specs:{Author:"Twyla Tharp",Format:"Paperback",Language:"English"}},
 {id:5,name:"Sculpt Table Lamp",brand:"Mono",category:"Home & Living",price:112.00,rating:4.5,reviews:61,stock:"Limited Stock",badge:"DESIGN FIND",isNew:false,image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",description:"Warm ambient lighting meets a sculptural form. An easy way to change the mood of a room.",features:["Warm LED light","Dimmable brightness","Minimal silhouette"],specs:{Height:"38 cm",Material:"Metal",Power:"USB-C"}},
 {id:6,name:"Trail Runner Sneakers",brand:"North",category:"Sports & Outdoors",price:98.00,rating:4.7,reviews:104,stock:"In Stock",badge:"POPULAR",isNew:false,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",description:"Lightweight grip and responsive cushioning for city miles and weekend trails.",features:["All-terrain outsole","Breathable mesh","Cushioned midsole"],specs:{Weight:"280 g",Drop:"8 mm",Use:"Trail / road"}},
 {id:7,name:"Portable Bluetooth Speaker",brand:"Sonora",category:"Electronics",price:59.99,rating:4.4,reviews:73,stock:"In Stock",badge:"GREAT VALUE",isNew:false,image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85",description:"Room-filling sound in a compact, travel-ready speaker with simple controls.",features:["12-hour playtime","Water resistant","Stereo pairing"],specs:{Output:"20 W",Connectivity:"Bluetooth",Charging:"USB-C"}},
 {id:8,name:"Arcade Wireless Controller",brand:"Mono",category:"Gaming",price:69.00,rating:4.6,reviews:58,stock:"Out of Stock",badge:"RESTOCK SOON",isNew:false,image:"https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=900&q=85",description:"Responsive controls and a comfortable shape for long gaming sessions.",features:["Wireless connectivity","Customisable buttons","Ergonomic grip"],specs:{Platform:"Multi-platform",Battery:"Rechargeable",Colour:"Violet"}},
 {id:9,name:"Insulated Travel Bottle",brand:"Fieldnotes",category:"Sports & Outdoors",price:32.00,rating:4.5,reviews:45,stock:"In Stock",badge:"EVERYDAY PICK",isNew:true,image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85",description:"A reusable bottle that keeps drinks at the right temperature while you are on the move.",features:["Double-wall insulation","Leak-resistant lid","BPA-free"],specs:{Capacity:"650 ml",Material:"Stainless steel",Care:"Hand wash"}},
 {id:10,name:"Soft Form Lounge Chair",brand:"Forma",category:"Home & Living",price:249.00,rating:4.8,reviews:37,stock:"Limited Stock",badge:"FEATURED",isNew:false,image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85",description:"A comfortable accent chair with a calm profile and tactile upholstery.",features:["Supportive cushioning","Solid wood frame","Easy-care fabric"],specs:{Width:"76 cm",Material:"Fabric / wood",Assembly:"Required"}},
 {id:11,name:"Smart Desk Light",brand:"Sonora",category:"Electronics",price:79.00,rating:4.3,reviews:52,stock:"In Stock",badge:"SMART LIVING",isNew:true,image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",description:"A flexible desk light with adjustable brightness for focused work and relaxed evenings.",features:["Touch controls","Adjustable arm","Three light modes"],specs:{Power:"12 W",Colour:"Warm / cool",Control:"Touch"}},
 {id:12,name:"Classic Film Camera",brand:"North",category:"Electronics",price:149.00,rating:4.6,reviews:91,stock:"In Stock",badge:"CREATOR FAVOURITE",isNew:false,image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85",description:"A compact camera-inspired pick for creators who love a tactile, intentional shooting experience.",features:["Compact body","Manual controls","Carry strap included"],specs:{Sensor:"24 MP",Lens:"Included",Storage:"SD card"}}
];
let reviews = JSON.parse(localStorage.getItem("sc_reviews") || "null") || [
 {id:1,productId:1,user:"Jamie K.",rating:5,comment:"Comfortable for long listening sessions and the sound is lovely.",date:"2026-10-12"},
 {id:2,productId:4,user:"Priya S.",rating:5,comment:"A genuinely useful book. I keep coming back to it.",date:"2026-10-20"}
];
let wishlist = JSON.parse(localStorage.getItem("sc_wishlist") || "[]");
let compare = [];
let currentView = "grid";
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const money = n => "$" + n.toFixed(2);
function saveState(){localStorage.setItem("sc_wishlist",JSON.stringify(wishlist));localStorage.setItem("sc_reviews",JSON.stringify(reviews));}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),2400);}
function openModal(id){$("#"+id).classList.add("open");document.body.style.overflow="hidden";}
function closeModal(id){$("#"+id).classList.remove("open");if(!$(".modal-backdrop.open")&&!$(".drawer-backdrop.open"))document.body.style.overflow="";}
function statusClass(s){return s==="Limited Stock"?"limited":s==="Out of Stock"?"out":"";}
function productCard(p){
 const wished=wishlist.includes(p.id), compared=compare.includes(p.id);
 return `<article class="product-card">
  <div class="product-image" data-detail="${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-badge">${p.badge}</span><button class="wish-btn ${wished?"selected":""}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wished?"♥":"♡"}</button></div>
  <div class="product-info"><div class="product-brand">${p.brand} · ${p.category}</div><h3 class="product-name" data-detail="${p.id}">${p.name}</h3>
  <div class="product-meta"><span class="rating">★★★★★ <span>${p.rating} (${p.reviews})</span></span><b class="price">${money(p.price)}</b></div>
  <div class="stock ${statusClass(p.stock)}">${p.stock}</div>
  <div class="product-actions"><button class="small-action" data-compare="${p.id}">${compared?"✓ Added":"＋ Compare"}</button><button class="small-action primary" data-detail="${p.id}">View details ↗</button></div></div></article>`;
}
function renderProducts(){
 let list=[...products],q=$("#searchInput").value.trim().toLowerCase(),cat=$("#categoryFilter").value,stock=$("#stockFilter").value,sort=$("#sortSelect").value;
 if(q)list=list.filter(p=>[p.name,p.brand,p.category,p.description,...p.features].join(" ").toLowerCase().includes(q));
 if(cat!=="All")list=list.filter(p=>p.category===cat);
 if(stock!=="All")list=list.filter(p=>p.stock===stock);
 if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);if(sort==="rating")list.sort((a,b)=>b.rating-a.rating);if(sort==="new")list.sort((a,b)=>Number(b.isNew)-Number(a.isNew));
 $("#productGrid").classList.toggle("list-view",currentView==="list");
 $("#productGrid").innerHTML=list.map(productCard).join("");
 $("#resultCount").textContent=list.length;
 $("#emptyState").classList.toggle("hidden",list.length>0);
 $("#productGrid").classList.toggle("hidden",list.length===0);
 const chips=[];if(q)chips.push("Search: "+q);if(cat!=="All")chips.push(cat);if(stock!=="All")chips.push(stock);
 $("#activeFilters").innerHTML=chips.map(x=>`<span class="filter-chip">${x}</span>`).join("");
 updateCounts();
}
function updateCounts(){
 $("#wishCount").textContent=wishlist.length;$("#drawerWishCount").textContent=wishlist.length;
 $("#compareCount").textContent=compare.length;$("#compareFab").classList.toggle("hidden",compare.length===0);
}
function toggleWish(id){
 wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];saveState();renderProducts();renderWishlist();
 toast(wishlist.includes(id)?"Added to wishlist":"Removed from wishlist");
}
function renderWishlist(){
 const items=products.filter(p=>wishlist.includes(p.id));
 $("#wishlistItems").innerHTML=items.length?items.map(p=>`<div class="drawer-item"><img src="${p.image}" alt=""><div><b>${p.name}</b><small>${money(p.price)} · ${p.brand}</small></div><button class="remove-wish" data-remove-wish="${p.id}" aria-label="Remove">×</button></div>`).join(""):'<div class="empty-state"><span>♡</span><h3>Your list is waiting</h3><p>Save products you would like to revisit.</p></div>';
}
function showProduct(id){
 const p=products.find(x=>x.id===id);if(!p)return;
 const related=products.filter(x=>x.category===p.category&&x.id!==p.id).slice(0,3);
 const productReviews=reviews.filter(r=>r.productId===p.id);
 $("#productModalContent").innerHTML=`<div class="product-detail"><div class="detail-image"><img src="${p.image}" alt="${p.name}"></div><div class="detail-copy"><div class="eyebrow">${p.brand} / ${p.category}</div><h2>${p.name}</h2><div class="rating">★★★★★ <span>${p.rating} · ${p.reviews} ratings</span></div><div class="detail-price">${money(p.price)}</div><p>${p.description}</p><div class="stock ${statusClass(p.stock)}">${p.stock}</div><div class="detail-specs">${Object.entries(p.specs).map(([k,v])=>`<span><b>${k}</b>${v}</span>`).join("")}</div><div class="product-actions"><button class="small-action" data-wish="${p.id}">${wishlist.includes(p.id)?"♥ Saved":"♡ Wishlist"}</button><button class="small-action primary" data-compare="${p.id}">＋ Compare</button><button class="small-action" id="openDemoFromDetail">▶ Demo</button></div></div></div><div class="detail-reviews"><h4>Customer notes (${productReviews.length})</h4>${productReviews.length?productReviews.map(r=>`<p><b>${r.user}</b> · ${"★".repeat(r.rating)}<br>${r.comment}</p>`).join(""):"<p>No reviews yet. Be the first to share your thoughts.</p>"}</div><div class="detail-reviews"><h4>You may also like</h4><p>${related.length?related.map(x=>`<a href="#catalog" data-related="${x.id}">${x.name}</a>`).join(" · "):"Explore more products in our catalog."}</p></div>`;
 openModal("productModal");
}
function addCompare(id){
 if(compare.includes(id)){compare=compare.filter(x=>x!==id);toast("Removed from comparison");}
 else if(compare.length>=3){toast("Compare up to 3 products at a time");return;}
 else{compare.push(id);toast("Added to comparison");}
 updateCounts();renderProducts();
}
function showCompare(){
 const items=products.filter(p=>compare.includes(p.id));
 if(!items.length){toast("Add products to compare first");return;}
 const rows=[["Product",p=>`<img src="${p.image}" alt=""><br><b>${p.name}</b>`],["Brand",p=>p.brand],["Category",p=>p.category],["Price",p=>money(p.price)],["Rating",p=>"★ "+p.rating],["Availability",p=>p.stock],["Features",p=>p.features.join("<br>")],["Specifications",p=>Object.entries(p.specs).map(([k,v])=>k+": "+v).join("<br>")]];
 $("#compareContent").innerHTML=`<table class="compare-table"><tr><th></th>${items.map(p=>`<th>${p.name}</th>`).join("")}</tr>${rows.map(([label,fn])=>`<tr><td>${label}</td>${items.map(p=>`<td>${fn(p)}</td>`).join("")}</tr>`).join("")}</table><div style="margin-top:18px"><button class="outline-btn" id="clearCompare">Clear comparison</button></div>`;
 openModal("compareModal");
}
function downloadFile(name,content,type){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();URL.revokeObjectURL(url);}
function showAdmin(){const counts={products:products.length,categories:new Set(products.map(p=>p.category)).size,reviews:reviews.length};$("#adminStats").innerHTML=`<div class="admin-stat"><b>${counts.products}</b><span>PRODUCTS</span></div><div class="admin-stat"><b>${counts.categories}</b><span>CATEGORIES</span></div><div class="admin-stat"><b>${counts.reviews}</b><span>REVIEWS</span></div>`;openModal("adminModal");}
function openWishlist(){renderWishlist();openModal("wishlistDrawer");}
function bindEvents(){
 ["searchInput","categoryFilter","stockFilter","sortSelect"].forEach(id=>$("#"+id).addEventListener(id==="searchInput"?"input":"change",renderProducts));
 $("#clearFilters").addEventListener("click",()=>{$("#searchInput").value="";$("#categoryFilter").value="All";$("#stockFilter").value="All";$("#sortSelect").value="featured";renderProducts();});
 $("#gridView").onclick=()=>{currentView="grid";$("#gridView").classList.add("active");$("#listView").classList.remove("active");renderProducts();};
 $("#listView").onclick=()=>{currentView="list";$("#listView").classList.add("active");$("#gridView").classList.remove("active");renderProducts();};
 $("#productGrid").addEventListener("click",e=>{
  const wish=e.target.closest("[data-wish]"),comp=e.target.closest("[data-compare]"),detail=e.target.closest("[data-detail]");
  if(wish){e.stopPropagation();toggleWish(Number(wish.dataset.wish));}
  else if(comp){addCompare(Number(comp.dataset.compare));}
  else if(detail){const id=Number(detail.dataset.detail);if(!wishlist.includes(id))localStorage.setItem("sc_recent",JSON.stringify([id,...(JSON.parse(localStorage.getItem("sc_recent")||"[]").filter(x=>x!==id))].slice(0,5)));showProduct(id);}
 });
 $("#productModalContent").addEventListener("click",e=>{
  if(e.target.closest("[data-wish]"))toggleWish(Number(e.target.closest("[data-wish]").dataset.wish));
  if(e.target.closest("[data-compare]"))addCompare(Number(e.target.closest("[data-compare]").dataset.compare));
  if(e.target.id==="openDemoFromDetail"){closeModal("productModal");openModal("demoModal");}
  if(e.target.closest("[data-related]")){e.preventDefault();closeModal("productModal");showProduct(Number(e.target.closest("[data-related]").dataset.related));}
 });
 $("#openWishlist").onclick=openWishlist;$("#footerWishlist").onclick=e=>{e.preventDefault();openWishlist();};
 $("#wishlistItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove-wish]");if(b)toggleWish(Number(b.dataset.removeWish));});
 $("#continueShopping").onclick=()=>closeModal("wishlistDrawer");
 $("#compareFab").onclick=showCompare;$("#footerCompare").onclick=e=>{e.preventDefault();showCompare();};
 $("#compareContent").addEventListener("click",e=>{if(e.target.id==="clearCompare"){compare=[];updateCounts();renderProducts();closeModal("compareModal");}});
 $("#loginOpen").onclick=()=>openModal("loginModal");$("#footerLogin").onclick=e=>{e.preventDefault();openModal("loginModal");};
 $("#loginForm").onsubmit=e=>{e.preventDefault();const name=$("#loginName").value.trim();localStorage.setItem("sc_user",JSON.stringify({name,email:$("#loginEmail").value}));closeModal("loginModal");toast("Welcome, "+name+"! Demo session started.");};
 $("#writeReviewBtn").onclick=()=>{const sel=$("#reviewProduct");sel.innerHTML=products.map(p=>`<option value="${p.id}">${p.name}</option>`).join("");openModal("reviewModal");};
 $("#reviewForm").onsubmit=e=>{e.preventDefault();reviews.unshift({id:Date.now(),productId:Number($("#reviewProduct").value),user:$("#reviewName").value.trim(),rating:Number($("#reviewRating").value),comment:$("#reviewComment").value.trim(),date:new Date().toISOString().slice(0,10)});saveState();e.target.reset();closeModal("reviewModal");toast("Thanks! Your review has been added.");};
 $("#contactForm").onsubmit=e=>{e.preventDefault();e.target.reset();closeModal("contactModal");toast("Inquiry captured in this demo. No email was sent.");};
 $("#newsletterForm").onsubmit=e=>{e.preventDefault();$("#newsletterMsg").textContent="Thanks for joining! This demo stores no mailing list.";e.target.reset();};
 $("#themeToggle").onclick=()=>{document.body.classList.toggle("dark");localStorage.setItem("sc_dark",document.body.classList.contains("dark"));$("#themeToggle").textContent=document.body.classList.contains("dark")?"☀":"☾";};
 $("#mobileMenuBtn").onclick=()=>$("#mobileNav").classList.toggle("open");
 $$(".mobile-nav a").forEach(a=>a.onclick=()=>$("#mobileNav").classList.remove("open"));
 $$(".category-card").forEach(b=>b.onclick=()=>{$("#categoryFilter").value=b.dataset.category;renderProducts();location.hash="#catalog";});
 $("#exportCsv").onclick=()=>{const header=["id","name","brand","category","price","rating","stock","description"];const rows=products.map(p=>header.map(k=>'"'+String(p[k]??"").replaceAll('"','""')+'"').join(","));downloadFile("showcase-catalog.csv",[header.join(","),...rows].join("\n"),"text/csv");};
 $("#exportJson").onclick=()=>downloadFile("showcase-data.json",JSON.stringify({products,reviews,wishlist},null,2),"application/json");
 $("#demoModal");$("#contactForm");
 $$(".modal-close").forEach(b=>b.onclick=()=>closeModal(b.dataset.close||b.closest(".modal-backdrop")?.id));
 $$(".modal-backdrop").forEach(back=>back.addEventListener("click",e=>{if(e.target===back)closeModal(back.id);}));
 $("#contactModal");$("#footerWishlist");
 // Admin dashboard shortcut: press Alt + A.
 document.addEventListener("keydown",e=>{if(e.key==="Escape"){$$(".modal-backdrop.open,.drawer-backdrop.open").forEach(x=>closeModal(x.id));}if(e.altKey&&e.key.toLowerCase()==="a")showAdmin();if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#searchInput").focus();}});
}
if(localStorage.getItem("sc_dark")==="true"){document.body.classList.add("dark");$("#themeToggle").textContent="☀";}
bindEvents();renderProducts();renderWishlist();updateCounts();
// Contact footer action
$$('a[href="#contact"]').forEach(a=>a.addEventListener("click",e=>{if(a.textContent.trim()==="Contact"){e.preventDefault();openModal("contactModal");}}));
