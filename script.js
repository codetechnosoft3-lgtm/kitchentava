const email = "support@kitchenhome.in";
const products = [
 {brand:"Prestige",name:"Svachh Nakshatra Plus pressure handi",desc:"5 litres · Hard anodised · Induction base",category:"Cookware",img:"https://m.media-amazon.com/images/I/713Kl1I0CyL._SL1500_.jpg",offer:"Pressure cooker",price:"₹278"},
 {brand:"Prestige",name:"Iris Plus mixer grinder",desc:"750 W · 4 jars",category:"Appliances",img:"https://m.media-amazon.com/images/I/51ZykaL8q6L._SL1200_.jpg",offer:"Mixer grinder",price:"₹350"},
 {brand:"LG",name:"Convection microwave oven",desc:"28 litres · MC2846SL · Silver",category:"Appliances",img:"https://m.media-amazon.com/images/I/71qaGnOxACL._SX679_.jpg",offer:"Microwave oven",price:"₹378"},
 {brand:"Amazon Basics",name:"Non-stick cookware set",desc:"15 pieces · Aluminium",category:"Cookware",img:"https://m.media-amazon.com/images/I/71oZ1-QYomL._SL1500_.jpg",offer:"Cookware set",price:"₹279"},
 {brand:"Yabano",name:"Panini press grill",desc:"Non-stick plates · 11 × 9.8 inches",category:"Appliances",img:"https://m.media-amazon.com/images/I/919%2BcmD3MsL._AC_SL1500_.jpg"},
 {brand:"Cookwell",name:"Bullet mixer grinder",desc:"5 jars · 3 blades · Silver",category:"Appliances",img:"https://m.media-amazon.com/images/I/81yobRRV8nL._SL1500_.jpg"},
 {brand:"Elica",name:"Vetro gas stove",desc:"4 burners · Auto ignition · Glass top",category:"Appliances",img:"https://m.media-amazon.com/images/I/71RX6d%2B02hL._SL1500_.jpg",offer:"4 burner gas stove",price:"₹399"},
 {brand:"Toshiba",name:"Countertop microwave & air fryer",desc:"Inverter · Convection · Broil",category:"Appliances",img:"https://m.media-amazon.com/images/I/81vC9lOQfGL._AC_SL1500_.jpg"},
 {brand:"Havells",name:"Aqua Plus electric kettle",desc:"1.2 litres · 1500 W",category:"Appliances",img:"https://m.media-amazon.com/images/I/61ZcR8oVtSL._SL1500_.jpg",offer:"Electric kettle",price:"₹399"},
 {brand:"Juice extractor",name:"Wide-chute juicer",desc:"600 W · 3.5-inch feed chute",category:"Appliances",img:"https://m.media-amazon.com/images/I/81uNog-p3vL._AC_SL1500_.jpg",offer:"Juicer",price:"₹450"},
 {brand:"Teivio",name:"Wheat straw dinnerware set",desc:"32 pieces · Service for 8",category:"Tableware",img:"https://m.media-amazon.com/images/I/81uNog-p3vL._AC_SL1500_.jpg"},
 {brand:"Wonderchef",name:"Nutri-blend mixer & chopper",desc:"400 W · Copper motor",category:"Appliances",img:"https://m.media-amazon.com/images/I/61cAuha5eyL._SL1100_.jpg"},
 {brand:"Shiv Shakti Arts",name:"Brass dinner set",desc:"58 pieces · Engraved square plate",category:"Tableware",img:"https://m.media-amazon.com/images/I/81Z7IfN1LZL._SL1500_.jpg"}
];
const enquire = name => `mailto:${email}?subject=${encodeURIComponent("Product enquiry: "+name)}&body=${encodeURIComponent("Hello,\\n\\nI would like to enquire about "+name+". Please confirm availability, total delivered price, delivery estimate and return terms.\\n\\nThank you.")}`;
const card = (p,offer=false) => offer
 ? `<article class="offer-card"><div class="offer-image"><img src="${p.img}" alt="${p.offer}" loading="lazy"></div><div class="offer-body"><h3>${p.offer}</h3><p class="price">${p.price}</p><p class="microcopy">Confirm delivery charges by email.</p><a class="enquire" href="${enquire(p.offer)}">Enquire by email ↗</a></div></article>`
 : `<article class="product-card"><div class="product-image"><img src="${p.img}" alt="${p.name}" loading="lazy"></div><div class="product-body"><p class="product-brand">${p.brand}</p><h3>${p.name}</h3><p class="product-desc">${p.desc}</p><a class="enquire" href="${enquire(p.name)}">Enquire by email ↗</a></div></article>`;
document.getElementById("offersGrid").innerHTML = products.filter(p=>p.offer).map(p=>card(p,true)).join("") + `<article class="offer-card"><div class="offer-image"><img src="https://m.media-amazon.com/images/I/71RX6d%2B02hL._SL1500_.jpg" alt="Ceiling fan" loading="lazy"></div><div class="offer-body"><h3>Ceiling fan</h3><p class="price">₹279</p><p class="microcopy">Confirm delivery charges by email.</p><a class="enquire" href="${enquire("Ceiling fan")}">Enquire by email ↗</a></div></article>`;
const grid=document.getElementById("productGrid");
function render(filter="All"){const list=filter==="All"?products:products.filter(p=>p.category===filter);grid.innerHTML=list.map(p=>card(p)).join("");}
render();
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");render(btn.dataset.filter);}));
const toggle=document.querySelector(".menu-toggle"), nav=document.querySelector(".nav-links");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
