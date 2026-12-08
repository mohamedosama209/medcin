const products = [
  {
    "id": 1,
    "name": "Panadol 500mg",
    "form": "Tablet",
    "category": "Pain Relief",
    "price": 45.0,
    "manufacturer": "GlaxoSmithKline",
    "stock": 41,
    "expiry": "2027-05-11"
  },
  {
    "id": 2,
    "name": "Brufen 400mg",
    "form": "Tablet",
    "category": "Pain Relief",
    "price": 38.0,
    "manufacturer": "Abbott",
    "stock": 90,
    "expiry": "2027-11-21"
  },
  {
    "id": 3,
    "name": "Cataflam 50mg",
    "form": "Tablet",
    "category": "Pain Relief",
    "price": 58.0,
    "manufacturer": "Novartis",
    "stock": 106,
    "expiry": "2027-01-17"
  },
  {
    "id": 4,
    "name": "Augmentin 1g",
    "form": "Tablet",
    "category": "Antibiotics",
    "price": 145.0,
    "manufacturer": "GSK",
    "stock": 89,
    "expiry": "2027-11-18"
  },
  {
    "id": 5,
    "name": "Amoxil 500mg",
    "form": "Capsule",
    "category": "Antibiotics",
    "price": 72.0,
    "manufacturer": "GSK",
    "stock": 23,
    "expiry": "2027-11-17"
  },
  {
    "id": 6,
    "name": "Zithromax 500mg",
    "form": "Tablet",
    "category": "Antibiotics",
    "price": 110.0,
    "manufacturer": "Pfizer",
    "stock": 30,
    "expiry": "2027-05-06"
  },
  {
    "id": 7,
    "name": "Vitamin C 1000mg",
    "form": "Effervescent",
    "category": "Vitamins",
    "price": 85.0,
    "manufacturer": "Various",
    "stock": 129,
    "expiry": "2027-02-22"
  },
  {
    "id": 8,
    "name": "Neurobion",
    "form": "Ampoule",
    "category": "Vitamins",
    "price": 95.0,
    "manufacturer": "P&G Health",
    "stock": 84,
    "expiry": "2027-03-26"
  },
  {
    "id": 9,
    "name": "Centrum Adults",
    "form": "Tablet",
    "category": "Vitamins",
    "price": 210.0,
    "manufacturer": "Haleon",
    "stock": 117,
    "expiry": "2027-04-10"
  },
  {
    "id": 10,
    "name": "Flurest N",
    "form": "Tablet",
    "category": "Cold & Flu",
    "price": 32.0,
    "manufacturer": "EVA Pharma",
    "stock": 22,
    "expiry": "2027-12-08"
  },
  {
    "id": 11,
    "name": "Congestal",
    "form": "Tablet",
    "category": "Cold & Flu",
    "price": 29.0,
    "manufacturer": "EIPICO",
    "stock": 53,
    "expiry": "2027-04-09"
  },
  {
    "id": 12,
    "name": "Telfast 180mg",
    "form": "Tablet",
    "category": "Allergy",
    "price": 92.0,
    "manufacturer": "Sanofi",
    "stock": 168,
    "expiry": "2027-02-21"
  },
  {
    "id": 13,
    "name": "Zyrtec 10mg",
    "form": "Tablet",
    "category": "Allergy",
    "price": 78.0,
    "manufacturer": "UCB",
    "stock": 59,
    "expiry": "2027-10-06"
  },
  {
    "id": 14,
    "name": "Concor 5mg",
    "form": "Tablet",
    "category": "Cardiovascular",
    "price": 105.0,
    "manufacturer": "Merck",
    "stock": 127,
    "expiry": "2027-12-10"
  },
  {
    "id": 15,
    "name": "Amlor 5mg",
    "form": "Capsule",
    "category": "Cardiovascular",
    "price": 68.0,
    "manufacturer": "Pfizer",
    "stock": 122,
    "expiry": "2027-03-16"
  },
  {
    "id": 16,
    "name": "Glucophage 500mg",
    "form": "Tablet",
    "category": "Diabetes Care",
    "price": 55.0,
    "manufacturer": "Merck",
    "stock": 105,
    "expiry": "2027-08-15"
  },
  {
    "id": 17,
    "name": "Januvia 100mg",
    "form": "Tablet",
    "category": "Diabetes Care",
    "price": 320.0,
    "manufacturer": "MSD",
    "stock": 104,
    "expiry": "2027-06-09"
  },
  {
    "id": 18,
    "name": "Bepanthen Cream",
    "form": "Cream",
    "category": "Skin Care",
    "price": 95.0,
    "manufacturer": "Bayer",
    "stock": 55,
    "expiry": "2027-04-19"
  },
  {
    "id": 19,
    "name": "Fucidin Cream",
    "form": "Cream",
    "category": "Skin Care",
    "price": 88.0,
    "manufacturer": "LEO Pharma",
    "stock": 139,
    "expiry": "2027-12-16"
  },
  {
    "id": 20,
    "name": "Tobrex Eye Drops",
    "form": "Drops",
    "category": "Eye Care",
    "price": 62.0,
    "manufacturer": "Alcon",
    "stock": 133,
    "expiry": "2027-11-22"
  },
  {
    "id": 21,
    "name": "Betadine Solution",
    "form": "Solution",
    "category": "First Aid",
    "price": 75.0,
    "manufacturer": "Mundipharma",
    "stock": 162,
    "expiry": "2027-12-11"
  },
  {
    "id": 22,
    "name": "Otrivin Adult",
    "form": "Nasal Spray",
    "category": "Respiratory",
    "price": 70.0,
    "manufacturer": "Haleon",
    "stock": 95,
    "expiry": "2027-07-10"
  },
  {
    "id": 23,
    "name": "Ventolin Inhaler",
    "form": "Inhaler",
    "category": "Respiratory",
    "price": 115.0,
    "manufacturer": "GSK",
    "stock": 39,
    "expiry": "2027-01-03"
  },
  {
    "id": 24,
    "name": "Canesten Cream",
    "form": "Cream",
    "category": "Women's Health",
    "price": 82.0,
    "manufacturer": "Bayer",
    "stock": 176,
    "expiry": "2027-05-13"
  },
  {
    "id": 25,
    "name": "Durex Natural",
    "form": "Pack",
    "category": "Personal Care",
    "price": 120.0,
    "manufacturer": "Reckitt",
    "stock": 177,
    "expiry": "2027-05-16"
  },
  {
    "id": 26,
    "name": "Digital Thermometer",
    "form": "Device",
    "category": "Medical Supplies",
    "price": 95.0,
    "manufacturer": "Medical Tools",
    "stock": 43,
    "expiry": "2027-12-27"
  },
  {
    "id": 27,
    "name": "Sterile Gauze",
    "form": "Pack",
    "category": "Medical Supplies",
    "price": 25.0,
    "manufacturer": "Medical Tools",
    "stock": 138,
    "expiry": "2027-07-19"
  },
  {
    "id": 28,
    "name": "ORS Sachets",
    "form": "Sachet",
    "category": "Digestive Health",
    "price": 12.0,
    "manufacturer": "EIPICO",
    "stock": 85,
    "expiry": "2027-03-09"
  },
  {
    "id": 29,
    "name": "Motilium 10mg",
    "form": "Tablet",
    "category": "Digestive Health",
    "price": 48.0,
    "manufacturer": "Janssen",
    "stock": 113,
    "expiry": "2027-07-27"
  },
  {
    "id": 30,
    "name": "Omeprazole 20mg",
    "form": "Capsule",
    "category": "Digestive Health",
    "price": 42.0,
    "manufacturer": "Various",
    "stock": 18,
    "expiry": "2027-03-02"
  },
  {
    "id": 31,
    "name": "Aspirin Protect 100mg",
    "form": "Tablet",
    "category": "Cardiovascular",
    "price": 35.0,
    "manufacturer": "Bayer",
    "stock": 120,
    "expiry": "2027-02-17"
  },
  {
    "id": 32,
    "name": "Lipitor 20mg",
    "form": "Tablet",
    "category": "Cardiovascular",
    "price": 175.0,
    "manufacturer": "Pfizer",
    "stock": 83,
    "expiry": "2027-04-06"
  },
  {
    "id": 33,
    "name": "Insulin Pen Needles",
    "form": "Pack",
    "category": "Diabetes Care",
    "price": 130.0,
    "manufacturer": "BD",
    "stock": 58,
    "expiry": "2027-02-25"
  },
  {
    "id": 34,
    "name": "Nivea Soft Cream",
    "form": "Cream",
    "category": "Personal Care",
    "price": 68.0,
    "manufacturer": "Beiersdorf",
    "stock": 146,
    "expiry": "2027-07-17"
  },
  {
    "id": 35,
    "name": "Paracetamol Syrup",
    "form": "Syrup",
    "category": "Pain Relief",
    "price": 28.0,
    "manufacturer": "EIPICO",
    "stock": 130,
    "expiry": "2027-05-20"
  },
  {
    "id": 36,
    "name": "Mucosolvan Syrup",
    "form": "Syrup",
    "category": "Respiratory",
    "price": 65.0,
    "manufacturer": "Sanofi",
    "stock": 28,
    "expiry": "2027-04-05"
  },
  {
    "id": 37,
    "name": "Loratadine 10mg",
    "form": "Tablet",
    "category": "Allergy",
    "price": 30.0,
    "manufacturer": "Various",
    "stock": 63,
    "expiry": "2027-07-28"
  },
  {
    "id": 38,
    "name": "Calcium D3",
    "form": "Tablet",
    "category": "Vitamins",
    "price": 105.0,
    "manufacturer": "Various",
    "stock": 140,
    "expiry": "2027-05-17"
  },
  {
    "id": 39,
    "name": "Panthenol Spray",
    "form": "Spray",
    "category": "Skin Care",
    "price": 90.0,
    "manufacturer": "Various",
    "stock": 98,
    "expiry": "2027-04-05"
  },
  {
    "id": 40,
    "name": "Alcohol 70%",
    "form": "Bottle",
    "category": "First Aid",
    "price": 22.0,
    "manufacturer": "Local Supplier",
    "stock": 58,
    "expiry": "2027-09-04"
  },
  {
    "id": 41,
    "name": "Saline Nasal Drops",
    "form": "Drops",
    "category": "Respiratory",
    "price": 25.0,
    "manufacturer": "Various",
    "stock": 66,
    "expiry": "2027-05-02"
  },
  {
    "id": 42,
    "name": "Iron Supplement",
    "form": "Capsule",
    "category": "Women's Health",
    "price": 115.0,
    "manufacturer": "Various",
    "stock": 141,
    "expiry": "2027-09-15"
  },
  {
    "id": 43,
    "name": "Pregnancy Test",
    "form": "Test Kit",
    "category": "Women's Health",
    "price": 55.0,
    "manufacturer": "Medical Tools",
    "stock": 32,
    "expiry": "2027-08-20"
  },
  {
    "id": 44,
    "name": "Hand Sanitizer 250ml",
    "form": "Bottle",
    "category": "Personal Care",
    "price": 45.0,
    "manufacturer": "Local Supplier",
    "stock": 138,
    "expiry": "2027-03-27"
  },
  {
    "id": 45,
    "name": "Medical Mask",
    "form": "Box",
    "category": "Medical Supplies",
    "price": 60.0,
    "manufacturer": "Medical Tools",
    "stock": 150,
    "expiry": "2027-11-02"
  },
  {
    "id": 46,
    "name": "Cotton Roll",
    "form": "Pack",
    "category": "Medical Supplies",
    "price": 18.0,
    "manufacturer": "Medical Tools",
    "stock": 116,
    "expiry": "2027-05-01"
  },
  {
    "id": 47,
    "name": "Lactulose Syrup",
    "form": "Syrup",
    "category": "Digestive Health",
    "price": 52.0,
    "manufacturer": "Abbott",
    "stock": 131,
    "expiry": "2027-07-12"
  },
  {
    "id": 48,
    "name": "Ketoconazole Shampoo",
    "form": "Shampoo",
    "category": "Skin Care",
    "price": 115.0,
    "manufacturer": "Janssen",
    "stock": 107,
    "expiry": "2027-02-03"
  },
  {
    "id": 49,
    "name": "Artificial Tears",
    "form": "Drops",
    "category": "Eye Care",
    "price": 75.0,
    "manufacturer": "Alcon",
    "stock": 144,
    "expiry": "2027-09-15"
  },
  {
    "id": 50,
    "name": "Multivitamin Kids",
    "form": "Syrup",
    "category": "Vitamins",
    "price": 90.0,
    "manufacturer": "Various",
    "stock": 148,
    "expiry": "2027-09-13"
  }
];
const categoryIcons = {"Pain Relief":"✚","Antibiotics":"✦","Vitamins":"☼","Cold & Flu":"♨","Digestive Health":"◉","Allergy":"❋","Cardiovascular":"♡","Diabetes Care":"⌁","Skin Care":"❀","Eye Care":"◉","Personal Care":"♧","Medical Supplies":"✚"};
const categories = [...new Set(products.map(p=>p.category))];
const cart = new Map();
const byId = id => products.find(p=>p.id===id);
const stockText = p => p.stock > 0 ? "● In Stock" : "● Out of Stock";
const imageFiles = {
  offers: ["images/offer_1.jpg","images/offer_2.jpg","images/offer_3.jpg","images/offer_4.jpg"],
  popular: ["images/popular_1.jpg","images/popular_2.jpg","images/popular_3.jpg","images/popular_4.jpg"]
};
function visual(imagePath) {
  return `<div class="product-visual"><img src="${imagePath}" alt="Medicine product" loading="lazy"></div>`;
}
function card(p, popular=false, imagePath="") {
  return `<article class="product-card">
    <div class="product-meta"><span class="tag">${p.form}</span><span class="stock ${p.stock<10?'low':''}">${stockText(p)}</span></div>
    ${visual(imagePath)}
    <h3>${p.name}</h3><div class="product-sub">${p.form} • ${p.manufacturer}</div>
    <div class="product-bottom">${popular?`<span class="price">EGP ${p.price.toLocaleString('en-EG')}</span><button class="wide-add" onclick="addToCart(${p.id})">Add to Cart</button>`:`<span class="price">EGP ${p.price.toLocaleString('en-EG')}</span><button class="add-btn" aria-label="Add ${p.name} to cart" onclick="addToCart(${p.id})">+</button>`}</div>
  </article>`;
}
function renderCategories() {
  const el=document.getElementById('categories');
  el.innerHTML=categories.map((c,i)=>`<button class="category-chip ${i===0?'active':''}" data-category="${c}"><span>${categoryIcons[c]||'✚'}</span>${c}</button>`).join('');
  el.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
    el.querySelectorAll('button').forEach(x=>x.classList.remove('active'));b.classList.add('active');
    const chosen=products.filter(p=>p.category===b.dataset.category);
    document.getElementById('popularProducts').innerHTML=chosen.slice(0,4).map((p,i)=>card(p,true,imageFiles.popular[i%4])).join('');
    document.getElementById('popular').scrollIntoView({behavior:'smooth'});
  }));
}
function render() {
  // Product names, prices and stock come from the workbook; the displayed product photos are retained from the supplied design.
  const offerIds=[38,34,26,9];
  const popularIds=[1,7,36,4];
  document.getElementById('offers').innerHTML=offerIds.map((id,i)=>card(byId(id),false,imageFiles.offers[i])).join('');
  document.getElementById('popularProducts').innerHTML=popularIds.map((id,i)=>card(byId(id),true,imageFiles.popular[i])).join('');
  renderCategories();
}
function addToCart(id) {
  const p=byId(id); if(!p) return;
  if(p.stock<=0) return toast('This medicine is currently out of stock.');
  cart.set(id,(cart.get(id)||0)+1);
  document.getElementById('cartCount').textContent=[...cart.values()].reduce((a,b)=>a+b,0);
  toast(`${p.name} added to cart`);
  renderCart();
}
function renderCart() {
  const entries=[...cart.entries()];
  const target=document.getElementById('cartItems');
  target.innerHTML=entries.length?entries.map(([id,q])=>{const p=byId(id);return `<div class="cart-row"><div><b>${p.name}</b><small>EGP ${p.price} × ${q}</small></div><b>EGP ${(p.price*q).toFixed(2)}</b></div>`}).join(''):'Your cart is empty.';
  const total=entries.reduce((sum,[id,q])=>sum+byId(id).price*q,0);
  document.getElementById('cartTotal').textContent=entries.length?`Total: EGP ${total.toFixed(2)}`:'';
}
function toast(message) {
  const el=document.getElementById('toast');el.textContent=message;el.classList.add('show');
  clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove('show'),2200);
}
document.getElementById('globalSearch').addEventListener('input',e=>{
  const q=e.target.value.trim().toLowerCase();
  const found=products.filter(p=>[p.name,p.category,p.manufacturer,p.form].join(' ').toLowerCase().includes(q));
  document.getElementById('popularProducts').innerHTML=found.slice(0,8).map((p,i)=>card(p,true,imageFiles.popular[i%4])).join('');
  document.getElementById('popular').scrollIntoView({behavior:'smooth',block:'start'});
});
document.querySelector('.cart-open').addEventListener('click',()=>document.getElementById('cartPanel').classList.add('open'));
document.getElementById('closeCart').addEventListener('click',()=>document.getElementById('cartPanel').classList.remove('open'));
document.getElementById('prescriptionFile').addEventListener('change',e=>{
  if(e.target.files[0]) toast(`Selected: ${e.target.files[0].name}`);
});
document.getElementById('viewAll').addEventListener('click',e=>{e.preventDefault();document.querySelector('.category-list').scrollIntoView({behavior:'smooth'})});
render();
