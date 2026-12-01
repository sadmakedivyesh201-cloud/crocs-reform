/* ================= CROCS® REFORM — app ================= */
"use strict";

/* ---------- tiny helpers ---------- */
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const fmt = n => "₹" + n.toLocaleString("en-IN");
const uid = () => "CR" + Math.floor(100000 + Math.random()*900000);
let gid = 0;

/* ---------- brand marks ---------- */
const BRAND = `<img class="t-wordmark" src="assets/logo-wordmark.svg?v=1" alt="CROCS REFORM">`;

/* ---------- SVG artwork: stylised clog ---------- */
function shoeSVG(c = "#151515", size = 240) {
  const id = "shg" + (++gid);
  return `<svg viewBox="0 0 240 150" width="${size}" height="${size*0.62}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3c3c3c"/>
        <stop offset=".5" stop-color="${c}"/>
        <stop offset="1" stop-color="#0a0a0a"/>
      </linearGradient>
    </defs>
    <ellipse cx="120" cy="132" rx="98" ry="7" fill="rgba(0,0,0,.55)"/>
    <path d="M20 96 C16 70 26 46 46 38 L58 30 C66 21 78 21 83 29 L94 24 C122 12 178 12 208 40 C226 56 228 80 214 92 C202 102 186 104 174 100 L44 104 C30 104 22 102 20 96 Z"
      fill="url(#${id})" stroke="#2e2e2e" stroke-width="1.5"/>
    <path d="M54 32 C64 24 75 24 80 31" stroke="#2e2e2e" stroke-width="6" fill="none" stroke-linecap="round"/>
    <g fill="#0b0b0b" stroke="#2e2e2e" stroke-width="1">
      <circle cx="100" cy="42" r="6"/><circle cx="118" cy="38" r="6"/><circle cx="136" cy="37" r="6"/>
      <circle cx="154" cy="38" r="6"/><circle cx="172" cy="43" r="6"/>
    </g>
    <path d="M54 42 C100 34 152 34 196 48" stroke="rgba(255,255,255,.07)" stroke-width="3" fill="none"/>
  </svg>`;
}
/* DOM-node fallback if a product photo fails to load */
function shoeSVGNode(){
  const wrap = document.createElement("div");
  wrap.innerHTML = shoeSVG();
  return wrap.firstChild;
}
/* texture for onboarding — perforated sole close-up */function soleTextureSVG() {
  return `<svg viewBox="0 0 340 260" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="sl" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#222"/><stop offset="1" stop-color="#0a0a0a"/></radialGradient></defs>
    <rect width="340" height="260" fill="url(#sl)"/>
    <g fill="#050505" stroke="#2c2c2c" stroke-width="1.4">
      ${[0,1,2,3,4,5,6].map(r=>[0,1,2,3,4,5,6].map(c=>`<circle cx="${30+c*46}" cy="${30+r*38}" r="15"/>`).join("")).join("")}
    </g>
  </svg>`;
}
/* smoke for splash */
function smokeSVG() {
  return `<svg viewBox="0 0 400 140" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
    <path d="M0 120 C60 70 120 90 180 60 C240 30 300 80 400 40 L400 140 L0 140 Z" fill="#fff" opacity=".05"/>
    <path d="M0 130 C80 100 160 110 240 80 C300 60 340 90 400 70 L400 140 L0 140 Z" fill="#fff" opacity=".09"/>
  </svg>`;
}
/* metallic fluid for lab */
function labFluidSVG() {
  return `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
    <defs><linearGradient id="mf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#555"/><stop offset=".5" stop-color="#999"/><stop offset="1" stop-color="#222"/></linearGradient></defs>
    <path d="M0 160 C70 90 140 190 210 120 C270 60 320 140 360 90 L360 240 L0 240 Z" fill="url(#mf)" opacity=".5"/>
    <path d="M0 190 C90 150 180 210 260 160 C310 130 340 170 360 150 L360 240 L0 240 Z" fill="url(#mf)" opacity=".7"/>
  </svg>`;
}

/* ---------- icon set ---------- */
const IC = {
  heart: f => `<svg width="18" height="18" viewBox="0 0 24 24" fill="${f?"#ff5a5a":"none"}" stroke="${f?"#ff5a5a":"#fff"}" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>`,
  home: a => `<svg width="22" height="22" viewBox="0 0 24 24" fill="${a?"#c8ff00":"none"}" stroke="${a?"#c8ff00":"currentColor"}" stroke-width="2"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>`,
  bag: a => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${a?"#c8ff00":"currentColor"}" stroke-width="2"><path d="M6 8h12l1 13H5L6 8z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>`,
  lab: a => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${a?"#c8ff00":"currentColor"}" stroke-width="2"><path d="M9 3h6M10 3v6l-5.5 9A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7 15h10"/></svg>`,
  comm: a => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${a?"#c8ff00":"currentColor"}" stroke-width="2"><circle cx="9" cy="8" r="3.2"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.4a3.2 3.2 0 0 1 0 6"/><path d="M17.5 14a6.5 6.5 0 0 1 4 6"/></svg>`,
  user: a => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${a?"#c8ff00":"currentColor"}" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>`,
  back: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M15 5l-7 7 7 7"/></svg>`,
  right: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M9 5l7 7-7 7"/></svg>`,
  chev: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 5l7 7-7 7"/></svg>`,
  close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
  search: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/></svg>`,
  cart: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M3 4h2l2.5 12.5a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 8H6"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>`,
  menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  plus: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><path d="M12 5v14M5 12h14"/></svg>`,
  minus: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><path d="M5 12h14"/></svg>`,
  check: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5fff7e" stroke-width="2.6"><path d="M4 12l5 5L20 6"/></svg>`,
  checkBig: `<svg width="58" height="58" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2.6"><path d="M4 12l5 5L20 6"/></svg>`,
  star: `<svg width="14" height="14" viewBox="0 0 24 24" fill="#ffd84d"><path d="M12 2l3 6.6 7 .6-5.3 4.6 1.6 6.9L12 17l-6.3 3.7 1.6-6.9L2 9.2l7-.6z"/></svg>`,
  filter: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M4 6h16M7 12h10M10 18h4"/></svg>`,
  trash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/></svg>`,
  truck: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c8ff00" stroke-width="2"><path d="M2 6h12v11H2zM14 10h4l3 3v4h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>`,
  edit: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2"><path d="M4 20h16M14 4l6 6L10 20H4v-6z"/></svg>`,
  gift: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="3" y="8" width="18" height="4"/><path d="M5 12v8h14v-8M12 8v12M12 8s-4 0-4-3 4-1 4 3zM12 8s4 0 4-3-4-1-4 3z"/></svg>`,
  heartRow: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>`,
};

/* ---------- data ---------- */
const PRODUCTS = [
  { id:"monolith", name:"THE MONOLITH", price:14999, rating:4.8, reviews:312, cat:"Footwear", img:"monolith.png",
    tagline:"An architectural silhouette with an exaggerated platform, built to make a statement.",
    features:["Moulded Croslite™ construction","Lightweight & durable","Water friendly","Comfortable with Jibbitz™"] },
  { id:"mutant", name:"THE MUTANT", price:13999, rating:4.7, reviews:258, cat:"Footwear", img:"mutant.png",
    tagline:"A chunky, mutated form that flips the script on everything you thought a shoe could be.",
    features:["Recycled Croslite™ blend","Over-moulded toe cap","Abrasion-resistant outsole","Ventilated upper"] },
  { id:"void", name:"THE VOID", price:12999, rating:4.6, reviews:201, cat:"Footwear", img:"void.png",
    tagline:"A monolithic slab of comfort. Absence of form is the form.",
    features:["Solid sculpted midsole","Zero-lace system","Anti-slip tread","Signature Reform holes"] },
  { id:"hybrid", name:"THE HYBRID", price:15999, rating:4.9, reviews:340, cat:"Footwear", img:"hybrid.png",
    tagline:"Part clog, part sneaker. The Hybrid is the experiment that escaped the lab.",
    features:["Dual-density cushioning","Engineered knit collar","Strap-lock system","Reflective detailing"] },
];
const byId = id => PRODUCTS.find(p => p.id === id);
/* real product photo (transparent PNG) */
const pimg = (p, extra="") => `<img src="assets/${p.img}" alt="${p.name}" ${extra} onerror="this.replaceWith(shoeSVGNode())">`;
const SIZES = [5,6,7,8,9,10,11];
const COLORS = [
  { name:"Obsidian Black", c:"#151515" },
  { name:"Storm Grey", c:"#4a4a4a" },
  { name:"Ghost White", c:"#d8d8d8" },
  { name:"Reform Lime", c:"#c8ff00" },
];

/* ---------- state ---------- */
const KEY = "crocs-reform-v1";
const state = Object.assign({
  onboarded:false,
  cart:[],            // {id,size,qty,color}
  wishlist:["monolith"],
  orders:[],
  filters:{ cat:"All", min:5000, max:20000, sizes:[], color:null },
  sort:"Featured",
}, JSON.parse(localStorage.getItem(KEY) || "{}"));
const save = () => localStorage.setItem(KEY, JSON.stringify(state));
const cartCount = () => state.cart.reduce((a,i)=>a+i.qty,0);
const cartTotal = () => state.cart.reduce((a,i)=>a+byId(i.id).price*i.qty,0);

/* ---------- router ---------- */
const routes = {};
function go(h){ location.hash = h; }
function nav(h){ go(h); }

function render(){
  const hash = location.hash || "#/splash";
  const [_, route, param] = hash.split("/");
  const key = "/" + (route||"splash");
  const fn = routes[key] || routes["/home"];
  $("#screen").innerHTML = `<div class="screen-view">${fn ? fn(param||"") : ""}</div>`;
  $("#screen").scrollTop = 0;
  window.scrollTo(0,0);
}
window.addEventListener("hashchange", render);

/* ---------- shared fragments ---------- */
function heartBtn(id, big){
  const on = state.wishlist.includes(id);
  return `<button class="heart" data-act="wish" data-id="${id}" aria-label="wishlist">${IC.heart(on)}</button>`;
}
const cartBtn = (to="cart") => `<button class="icon-btn" data-act="nav" data-to="/${to}">${IC.cart}${cartCount()?`<span class="badge">${cartCount()}</span>`:""}</button>`;
function productCard(p){
  return `<div class="pcard" data-act="product" data-id="${p.id}">
    <div class="ph">${pimg(p)}</div>
    ${heartBtn(p.id)}
    <div class="meta">
      <div class="nm">${p.name}</div>
      <div class="pr">${fmt(p.price)}</div>
      <div class="rt">★ ${p.rating} (${p.reviews})</div>
    </div>
  </div>`;
}
function bottomNav(active){
  const items = [
    ["home","Home","home"],["shop","Shop","bag"],["lab","Lab","lab"],
    ["community","Community","comm"],["account","Account","user"],
  ];
  return `<nav class="bottomnav">${items.map(([r,l,i])=>`
    <button class="nav-item ${r===active?"active":""}" data-act="nav" data-to="/${r}">
      <span class="ni">${IC[i](r===active)}</span>${l}
      ${r==="shop"&&cartCount()?`<span class="dot"></span>`:""}
    </button>`).join("")}
  </nav>`;
}
function topbar(title, opts={}){
  const left = opts.back
    ? `<button class="icon-btn" data-act="back">${IC.back}</button>`
    : opts.menu ? `<button class="icon-btn" data-act="nav" data-to="/account">${IC.menu}</button>`
    : `<span></span>`;
  const right = opts.right || `<span style="width:38px"></span>`;
  return `<header class="topbar">${left}<div class="t-title" ${opts.sub?`style="font-size:15px"`:""}>
      ${opts.sub?`<div class="t-title">${title}</div><div class="t-sub">${opts.sub}</div>`:title}
    </div>${right}</header>`;
}

/* ---------- sheets & toast ---------- */
const sheet = $("#bottomsheet");
function openSheet(html){ sheet.innerHTML = `<div class="grab"></div>`+html; sheet.classList.remove("hidden"); requestAnimationFrame(()=>sheet.classList.add("show")); }
function closeSheet(){ sheet.classList.remove("show"); setTimeout(()=>{ sheet.classList.add("hidden"); sheet.innerHTML=""; },320); }
let toastT;
function toast(msg){
  const t=$("#toast"); t.textContent=msg; t.classList.remove("hidden");
  requestAnimationFrame(()=>t.classList.add("show"));
  clearTimeout(toastT); toastT=setTimeout(()=>{t.classList.remove("show"); setTimeout(()=>t.classList.add("hidden"),300);},1800);
}

/* ---------- views: onboarding ---------- */
routes["/"] = routes["/splash"] = () => `
  <div class="splash">
    <img class="splash-mark" src="assets/logo-mark.svg?v=1" alt="CR">
    <img class="splash-word" src="assets/logo-wordmark.svg?v=1" alt="CROCS REFORM">
    <div class="wsmoke">${smokeSVG()}</div>
  </div>`;
setTimeout(()=>{ if(!location.hash || location.hash==="#/splash") go(state.onboarded?"/home":"/onboard"); }, 2200);

routes["/onboard"] = () => {
  const slides = [
    { t:"COMFORT IS<br>OVERRATED.", b:"An experimental footwear label.", v:`<img src="assets/monolith.png" alt="" style="max-width:100%">` },
    { t:"THE REFORM<br>COLLECTION.", b:"Four experimental silhouettes that redefine the form.", v:soleTextureSVG(), texture:true },
    { t:"UGLY IS THE<br>NEW ICONIC.", b:"Break the shape. Own the form.", v:`<img src="assets/mutant.png" alt="" style="max-width:100%">`, cta:true },
  ];
  return `<div class="ob" id="ob">
    <button class="skip" data-act="onboard-done">SKIP</button>
    <h1>${slides[0].t}</h1>
    <div class="obimg">${slides[0].v}</div>
    <p class="obbody">${slides[0].b}</p>
    <div class="ob-foot">
      <div class="dots" id="obdots">${slides.map((_,i)=>`<span class="d ${i===0?"on":""}"></span>`).join("")}</div>
      ${slides[0].cta
        ? `<button class="btn btn-primary" style="width:auto;min-width:180px" data-act="onboard-done">GET STARTED <span class="arr">→</span></button>`
        : `<button class="ob-arrow" data-act="ob-next">→</button>`}
    </div>
  </div>`;
};

/* onboarding interaction */
document.addEventListener("click", e=>{
  const t = e.target.closest("[data-act]");
  if(!t) return;
  const act = t.dataset.act;
  if(act==="ob-next"){
    const el = $("#ob"); const dots = $$("#obdots .d");
    const cur = dots.findIndex(d=>d.classList.contains("on"));
    const nxt = Math.min(cur+1,2);
    if(nxt===cur) return;
    dots[cur].classList.remove("on"); dots[nxt].classList.add("on");
    const slides = [
      { t:"COMFORT IS<br>OVERRATED.", b:"An experimental footwear label.", v:shoeSVG() },
      { t:"THE REFORM<br>COLLECTION.", b:"Four experimental silhouettes that redefine the form.", v:soleTextureSVG(), texture:true },
      { t:"UGLY IS THE<br>NEW ICONIC.", b:"Break the shape. Own the form.", v:shoeSVG(), cta:true },
    ];
    const s = slides[nxt];
    el.querySelector("h1").innerHTML = s.t;
    el.querySelector(".obimg").innerHTML = s.v;
    el.querySelector(".obbody").textContent = s.b;
    el.querySelector(".ob-foot").innerHTML = `
      <div class="dots">${slides.map((_,i)=>`<span class="d ${i===nxt?"on":""}"></span>`).join("")}</div>
      ${s.cta
        ? `<button class="btn btn-primary" style="width:auto;min-width:180px" data-act="onboard-done">GET STARTED <span class="arr">→</span></button>`
        : `<button class="ob-arrow" data-act="ob-next">→</button>`}`;
  }
  if(act==="onboard-done"){ state.onboarded=true; save(); go("/home"); }
});

/* ---------- view: home ---------- */
routes["/home"] = () => {
  const cats = ["All","Footwear","Accessories"];
  const c = state.filters.cat;
  return `
    ${topbar(BRAND, {menu:true, right:`<button class="icon-btn" data-act="open-search">${IC.search}</button>${cartBtn("shop")}`})}
    <div class="scroll" style="padding:0 16px">
      <h2 style="font-size:26px;font-weight:900;text-transform:uppercase;line-height:1.05;margin:4px 0 16px">The Reform<br>Collection.</h2>
      <div class="chips">${cats.map(x=>`<button class="chip ${x===c?"active":""}" data-act="cat" data-cat="${x}">${x}</button>`).join("")}
        <button class="chip" data-act="open-filter">Filter</button>
      </div>
      <div class="section-label" style="display:flex;justify-content:space-between;align-items:center">
        <span>${c} (${PRODUCTS.length})</span>
        <button class="chip" style="padding:6px 12px" data-act="open-sort">Sort: ${state.sort} ▾</button>
      </div>
      <div class="grid">${PRODUCTS.map(productCard).join("")}</div>
    </div>
    ${bottomNav("home")}`;
};

/* ---------- view: shop / collections ---------- */
routes["/shop"] = () => `
  ${topbar(BRAND,{menu:true,right:`<button class="icon-btn" data-act="open-search">${IC.search}</button>${cartBtn("shop")}`})}
  <div class="scroll" style="padding:0 16px">
    <div class="hero" data-act="nav" data-to="/list" style="cursor:pointer">
      <div class="shoe"><img src="assets/monolith.png" alt="The Monolith"></div>
      <div style="padding:0 20px 22px">
        <h2 style="font-size:30px;font-weight:900;text-transform:uppercase;line-height:1.02">Comfort is<br>Overrated.</h2>
        <p class="muted" style="margin:8px 0 16px;font-size:14px">The Reform Collection — four silhouettes that redefine the form.</p>
        <button class="btn btn-primary" style="width:auto">EXPLORE COLLECTION <span class="arr">→</span></button>
      </div>
    </div>
    <div class="section-label">Featured Drops</div>
    <div class="grid">${PRODUCTS.slice(0,2).map(productCard).join("")}</div>
  </div>
  ${bottomNav("shop")}`;

/* ---------- view: product list ---------- */
routes["/list"] = () => {
  let items = PRODUCTS.slice();
  if(state.filters.cat!=="All") items = items.filter(p=>p.cat===state.filters.cat);
  if(state.sort==="Price ↑") items = items.slice().sort((a,b)=>a.price-b.price);
  if(state.sort==="Price ↓") items = items.slice().sort((a,b)=>b.price-a.price);
  return `
    ${topbar("Footwear",{back:true,right:`
      <button class="icon-btn" data-act="open-filter">${IC.filter}</button>
      ${cartBtn("cart")}`})}
    <div class="scroll" style="padding:0 16px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin:4px 0 14px">
        <div class="t-title" style="font-size:18px">Footwear (${items.length})</div>
        <button class="chip" style="padding:7px 13px" data-act="open-sort">Sort: ${state.sort} ▾</button>
      </div>
      <div class="grid">${items.map(productCard).join("")}</div>
      <div style="height:20px"></div>
    </div>`;
};

/* ---------- view: product detail ---------- */
routes["/product"] = (id) => {
  const p = byId(id) || PRODUCTS[0];
  return `
    ${topbar(p.name,{back:true,right:`
      <button class="icon-btn" data-act="wish" data-id="${p.id}">${IC.heart(state.wishlist.includes(p.id))}</button>
      ${cartBtn("cart")}`})}
    <div class="scroll" style="padding:0 16px">
      <div class="hero">
        <div class="shoe" style="padding:34px">${pimg(p)}</div>
        <div class="gal-index">2 / 6</div>
      </div>
      <div class="thumb-row">${[0,1,2,3,4].map(i=>`<div class="thumb ${i===1?"active":""}"><img src="assets/${i===2?"alt.png":p.img}" alt=""></div>`).join("")}</div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin:16px 0 6px">
        <div>
          <h2 style="font-size:24px;font-weight:900;text-transform:uppercase;letter-spacing:.02em">${p.name}</h2>
          <div class="rating" style="margin-top:6px"><span class="stars">★★★★★</span> ${p.rating} (${p.reviews})</div>
        </div>
        <div class="price">${fmt(p.price)}</div>
      </div>
      <div class="divider-lbl">360° View</div>
      <div class="card" style="padding:16px;display:flex;align-items:center;gap:14px;cursor:pointer" data-act="open-360" data-id="${p.id}">
        <div style="font-size:28px;font-weight:900;color:var(--accent)">360°</div>
        <div><div style="font-weight:700;font-size:14px">Drag to rotate</div>
        <div class="small muted">Interactive product view</div></div>
        ${IC.right}
      </div>
      <div class="divider-lbl">Details</div>
      <p class="muted" style="font-size:14.5px;line-height:1.6">${p.tagline}</p>
      <div style="margin-top:14px">${p.features.map(f=>`<div class="feat"><span class="fi">${IC.check}</span><div class="ft">${f}</div></div>`).join("")}</div>
      <div class="foot-cta">
        <button class="btn btn-primary" data-act="open-size" data-id="${p.id}">SELECT SIZE <span class="arr">→</span></button>
      </div>
    </div>`;
};

/* ---------- view: cart ---------- */
routes["/cart"] = () => {
  if(!state.cart.length) return `
    ${topbar("Your Cart",{back:true})}
    <div class="center" style="margin-top:120px;display:flex;flex-direction:column;align-items:center;gap:16px">
      <div style="font-size:52px;opacity:.25">${IC.cart}</div>
      <div class="t-title" style="font-size:18px">Your cart is empty</div>
      <p class="muted small">Explore the collection to get started.</p>
      <button class="btn btn-primary" style="width:auto;padding:0 30px" data-act="nav" data-to="/shop">Shop Now</button>
    </div>`;
  return `
    ${topbar("Your Cart",{back:true,right:`<span style="width:38px"></span>`})}
    <div class="scroll" style="padding:0 16px">
      <div class="section-label" style="margin-top:4px">Your Cart (${state.cart.length})</div>
      <div style="display:flex;flex-direction:column;gap:12px">
        ${state.cart.map((i,idx)=>{
          const p=byId(i.id);
          return `<div class="citem">
            <div class="cph">${pimg(p)}</div>
            <div class="cinfo">
              <div style="display:flex;justify-content:space-between;gap:8px">
                <div class="cnm">${p.name}</div>
                <button data-act="remove" data-idx="${idx}" aria-label="remove">${IC.trash}</button>
              </div>
              <div class="csub">Size: UK ${i.size} · ${i.color||"Obsidian Black"}</div>
              <div class="cpr">${fmt(p.price)}</div>
              <div class="qty">
                <button data-act="qty" data-idx="${idx}" data-d="-1">−</button>
                <span class="qv">${i.qty}</span>
                <button data-act="qty" data-idx="${idx}" data-d="1">+</button>
              </div>
            </div>
          </div>`;
        }).join("")}
      </div>
      <div class="card" style="margin-top:16px;padding:16px">
        <div style="display:flex;justify-content:space-between;font-size:14px;color:var(--text-2)"><span>Subtotal</span><span>${fmt(cartTotal())}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:14px;color:var(--text-2);margin-top:8px"><span>Delivery</span><span>FREE</span></div>
        <div class="hr"></div>
        <div style="display:flex;justify-content:space-between;font-weight:900;font-size:18px"><span>Total</span><span style="color:var(--accent)">${fmt(cartTotal())}</span></div>
      </div>
      <button class="btn btn-primary" style="margin-top:14px" data-act="nav" data-to="/checkout">PROCEED TO CHECKOUT <span class="arr">→</span></button>
    </div>
    ${bottomNav("shop")}`;
};

/* ---------- view: checkout ---------- */
let co = { step:1 };
routes["/checkout"] = () => {
  const steps=["Address","Delivery","Payment"];
  const idx=co.step-1;
  const stepbar = `<div class="stepper">${steps.map((s,i)=>`
      <div class="step ${i<idx?"done":i===idx?"active":""}">
        <div class="dot">${i<idx?`✓`:i+1}</div><div class="lbl">${s}</div>
      </div>`).join("")}</div>`;
  let body="";
  if(co.step===1) body = `
    <div class="section-label" style="margin-top:4px">Shipping Address</div>
    <div class="field"><label>Full Name *</label><input placeholder="Yash Raj" value="Yash Raj"></div>
    <div class="field"><label>Phone Number *</label><input placeholder="+91 98765 43210" value="+91 98765 43210"></div>
    <div class="field"><label>Address Line 1 *</label><input placeholder="Flat 402, Sunrise Towers"></div>
    <div class="field"><label>Address Line 2</label><input placeholder="Sector 12, Vashi"></div>
    <div class="two">
      <div class="field"><label>City</label><select><option>Mumbai</option><option>Delhi</option><option>Bengaluru</option></select></div>
      <div class="field"><label>State</label><select><option>Maharashtra</option><option>Delhi</option><option>Karnataka</option></select></div>
    </div>
    <div class="field"><label>PIN Code *</label><input placeholder="400703" value="400703"></div>
    <button class="btn btn-primary" data-act="co-next">CONTINUE <span class="arr">→</span></button>`;
  if(co.step===2) body = `
    <div class="section-label" style="margin-top:4px">Delivery Method</div>
    ${[["Standard (3–5 days)","Free","delivery",0],["Express (1–2 days)","₹249","delivery",1]].map(([n,pr,_,i])=>`
      <div class="radio-row ${co.delivery===i?"selected":""}" data-act="co-delivery" data-i="${i}">
        <span class="rcirc"></span>
        <div><div class="rname">${n}</div><div class="rsub">Ships from Reform Lab</div></div>
        <div class="rright" style="color:${i===0?"var(--accent)":"var(--text-2)"}">${pr}</div>
      </div>`).join("")}
    <div class="card" style="padding:16px;margin-top:6px">
      <div style="display:flex;justify-content:space-between;font-size:14px;color:var(--text-2)"><span>Item (${cartCount()})</span><span>${fmt(cartTotal())}</span></div>
      <div style="display:flex;justify-content:space-between;font-size:14px;color:var(--text-2);margin-top:8px"><span>Delivery</span><span>${co.delivery===1?"₹249":"FREE"}</span></div>
      <div class="hr"></div>
      <div style="display:flex;justify-content:space-between;font-weight:900;font-size:18px"><span>Total</span><span style="color:var(--accent)">${fmt(cartTotal()+(co.delivery===1?249:0))}</span></div>
    </div>
    <button class="btn btn-primary" style="margin-top:14px" data-act="co-next">CONTINUE <span class="arr">→</span></button>`;
  if(co.step===3) body = `
    <div class="section-label" style="margin-top:4px">Payment Method</div>
    ${[["UPI","PhonePe · Paytm · GPay"],["Credit / Debit Card","Visa · Mastercard · RuPay"],["Net Banking","All major banks"],["Wallets","Paytm · Amazon Pay"]].map(([n,s],i)=>`
      <div class="radio-row ${co.pay===i?"selected":""}" data-act="co-pay" data-i="${i}">
        <span class="rcirc"></span>
        <div><div class="rname">${n}</div><div class="rsub">${s}</div></div>
      </div>`).join("")}
    <div class="card" style="padding:16px;margin:14px 0">
      <div style="display:flex;justify-content:space-between;font-weight:800"><span>Payable Amount</span><span style="color:var(--accent)">${fmt(cartTotal()+(co.delivery===1?249:0))}</span></div>
    </div>
    <button class="btn btn-primary" data-act="place-order">PAY NOW <span class="arr">→</span></button>`;
  return `${topbar("Checkout",{back:true})}
    <div class="scroll" style="padding:0 16px">${stepbar}${body}</div>`;
};

/* ---------- view: order confirmed ---------- */
routes["/confirm"] = () => {
  const order = state.orders[state.orders.length-1] || {id:uid(), total:cartTotal()};
  return `
    <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 30px;text-align:center">
      <div style="width:104px;height:104px;border-radius:50%;background:var(--accent);display:grid;place-items:center;margin-bottom:26px;animation:pop .5s">${IC.checkBig}</div>
      <h2 style="font-size:30px;font-weight:900;text-transform:uppercase;letter-spacing:.02em">Order<br>Confirmed!</h2>
      <p class="muted" style="margin:14px 0 30px;line-height:1.6">Your order <b style="color:#fff">#${order.id}</b> has been placed successfully. Track it from My Orders.</p>
      <button class="btn btn-primary" data-act="nav" data-to="/track/${order.id}">TRACK ORDER</button>
      <button class="btn btn-ghost" style="margin-top:12px" data-act="nav" data-to="/shop">CONTINUE SHOPPING</button>
    </div>`;
};

/* ---------- view: tracking ---------- */
routes["/track"] = (oid) => {
  const o = state.orders.find(x=>x.id===oid) || {id:uid(),total:cartTotal()};
  const steps=[
    ["Order Placed","Tue, 21 Jan · 10:24 AM",1],["Packed","Tue, 21 Jan · 03:01 PM",1],
    ["Shipped","Wed, 22 Jan · 01:06 AM",1],["Out for Delivery","Wed, 22 Jan · 08:20 AM",1],
    ["Delivered","Expected today",0],
  ];
  return `${topbar("Track Order",{back:true,sub:"#"+o.id})}
    <div class="scroll" style="padding:0 16px">
      <div class="card" style="padding:16px;display:flex;gap:14px;align-items:center;margin-bottom:18px">
        <span style="width:46px;height:46px;border-radius:12px;background:rgba(200,255,0,.12);display:grid;place-items:center">${IC.truck}</span>
        <div><div class="rt" style="font-weight:800">Out for delivery</div>
        <div class="small muted">Arriving today by 6 PM</div></div>
      </div>
      <div class="timeline">${steps.map(([l,t,done])=>`
        <div class="titem ${done?"done":""}">
          <span class="tdot"></span>
          <div class="tline">${l}</div>
          <div class="ttime">${t}</div>
        </div>`).join("")}
      </div>
      <div class="card" style="padding:16px;margin-top:10px">
        <div style="display:flex;justify-content:space-between;font-size:14px;color:var(--text-2)"><span>Total Paid</span><span style="color:#fff;font-weight:800">${fmt(o.total)}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:14px;color:var(--text-2);margin-top:8px"><span>Items</span><span style="color:#fff">${cartCount()}</span></div>
      </div>
    </div>`;
};

/* ---------- view: wishlist ---------- */
routes["/wishlist"] = () => {
  const items = state.wishlist.map(byId).filter(Boolean);
  return `${topbar("Wishlist",{back:true})}
    <div class="scroll" style="padding:0 16px">
      <div class="list">${items.length?items.map(p=>`
        <div class="row" data-act="product" data-id="${p.id}">
          <div class="ric" style="width:56px;height:56px;border-radius:12px;background:radial-gradient(80% 80% at 50% 30%,#1a1a1a,#0a0a0a);padding:8px">${pimg(p)}</div>
          <div class="rbody"><div class="rt">${p.name}</div>
            <div class="rs">★ ${p.rating} (${p.reviews})</div>
            <div class="rt" style="color:var(--accent);margin-top:3px">${fmt(p.price)}</div></div>
          <button data-act="wish" data-id="${p.id}" aria-label="remove">${IC.heart(true)}</button>
        </div>`).join(""):`<div class="center muted" style="padding:80px 0">No favourites yet.</div>`}
      </div>
      ${items.length?`<button class="btn btn-primary" style="margin-top:14px" data-act="move-all-cart">MOVE ALL TO CART</button>`:""}
    </div>`;
};

/* ---------- view: account ---------- */
routes["/account"] = () => `
  ${topbar("My Account",{menu:true,right:`<button class="icon-btn" data-act="nav" data-to="/notifications">🔔</button>`})}
  <div class="scroll" style="padding:0 16px">
    <div style="display:flex;align-items:center;gap:14px;margin:6px 0 20px">
      <div style="width:64px;height:64px;border-radius:20px;background:linear-gradient(135deg,var(--accent),#7fff00);display:grid;place-items:center;font-weight:900;font-size:24px;color:#000">YR</div>
      <div><div style="font-weight:900;font-size:20px">Hello, Yash Raj</div>
      <div class="small muted">Reform Member · Gold</div></div>
    </div>
    <div class="card" style="padding:16px;display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;background:linear-gradient(120deg,rgba(200,255,0,.1),transparent);border-color:rgba(200,255,0,.3)">
      <div><div class="small muted">Reform Rewards</div><div style="font-weight:900;font-size:22px;color:var(--accent)">2,450 pts</div></div>
      ${IC.gift}
    </div>
    <div class="list">
      ${[["orders","My Orders","/orders",state.orders.length||""],["wishlist","Wishlist","/wishlist",state.wishlist.length],["address","Address Book","/address"],["pay","Payment Methods","/payment"],["rewards","Reform Rewards","/rewards","2,450 pts"],["settings","Settings","/settings"],["help","Help & Support","/help"],["logout","Log Out",""]]
        .map(([k,l,to,v])=>`
        <div class="row" data-act="${k==="logout"?"logout":"nav"}" data-to="${to}" ${k==="logout"?'style="color:var(--danger)"':""}>
          <span class="ric">${k==="orders"?IC.truck:k==="wishlist"?IC.heartRow:k==="rewards"?IC.gift:k==="logout"?IC.back:IC.right}</span>
          <div class="rbody"><div class="rt">${l}</div></div>
          <div class="rval">${v||""}</div>
          <span class="chev">${IC.chev}</span>
        </div>`).join("")}
    </div>
  </div>
  ${bottomNav("account")}`;

/* ---------- view: lab ---------- */
routes["/lab"] = () => `
  <div style="position:relative;flex:1;overflow:hidden">
    <div style="position:absolute;inset:0;opacity:.9">${labFluidSVG()}</div>
    <div class="scroll" style="position:relative;padding:0 24px">
      <div style="padding-top:60px" class="logo-big">Reform<small>LAB</small></div>
      <p class="muted" style="margin:16px 0 24px;font-size:15px;line-height:1.6">A space for material experimentation, limited drops, and design research.</p>
      <div class="list" style="background:rgba(0,0,0,.5);border:1px solid var(--line);border-radius:var(--radius);padding:4px 16px">
        ${[["Form Studies","Experimental silhouettes"],["Material Experiments","Croslite™ & beyond"],["Objects","Limited editions"],["Jibbitz Reform","Custom hardware"],["Custom Hardware","Made to order"]]
          .map(([n,s])=>`<div class="row" data-act="menu"><span class="ric">${IC.lab()}</span>
            <div class="rbody"><div class="rt">${n}</div><div class="rs">${s}</div></div>
            <span class="chev">${IC.chev}</span></div>`).join("")}
      </div>
    </div>
  </div>
  ${bottomNav("lab")}`;

/* ---------- view: community / manifesto ---------- */
routes["/community"] = () => `
  <div style="position:relative;flex:1;overflow:hidden;display:flex;flex-direction:column">
    <div style="position:absolute;inset:0;opacity:.35">${soleTextureSVG()}</div>
    <div class="scroll" style="position:relative;padding:0 24px;display:flex;flex-direction:column;justify-content:center">
      <div style="font-size:12px;font-weight:800;letter-spacing:.4em;color:var(--accent);margin-bottom:14px">THE MANIFESTO.</div>
      <h2 style="font-size:38px;font-weight:900;text-transform:uppercase;line-height:1.02">Ugly is<br>the new<br><span style="color:var(--accent)">Iconic.</span></h2>
      <p class="muted" style="margin:20px 0;font-size:15px;line-height:1.6">What was once considered ugly became the definition of design. We break the shape. You own the form.</p>
      <button class="btn btn-primary" style="width:auto" data-act="nav" data-to="/shop">JOIN THE MOVEMENT <span class="arr">→</span></button>
    </div>
  </div>
  ${bottomNav("community")}`;

/* ---------- view: settings ---------- */
routes["/settings"] = () => `
  ${topbar("Settings",{back:true})}
  <div class="scroll" style="padding:0 16px">
    <div class="list">
      ${[["Account Settings",""],["Notifications",""],["App Theme","Dark ▾"],["Language","English ▾"],["Region","India ▾"],["Privacy & Terms",""],["About CROCS® Reform","v6.8"]]
        .map(([l,v])=>`<div class="row" data-act="menu"><span class="ric">${IC.right}</span>
          <div class="rbody"><div class="rt">${l}</div></div><div class="rval">${v}</div>
          <span class="chev">${IC.chev}</span></div>`).join("")}
    </div>
  </div>`;

/* ---------- view: notifications ---------- */
routes["/notifications"] = () => `
  ${topbar("Notifications",{back:true})}
  <div class="scroll" style="padding:0 16px">
    <div class="list">
      ${[["Order Updated","Your order is out for delivery."],["New Drop","The Mutant is now available."],["Reform Lab","New experiments, now online."],["Rewards","You earned 120 Reform pts."]]
        .map(([l,s])=>`<div class="row"><div class="ric">${IC.lab()}</div>
          <div class="rbody"><div class="rt">${l}</div><div class="rs">${s}</div></div>
          <span style="width:8px;height:8px;border-radius:50%;background:var(--accent)"></span></div>`).join("")}
    </div>
  </div>`;

/* ---------- view: order history ---------- */
routes["/orders"] = () => `
  ${topbar("My Orders",{back:true})}
  <div class="scroll" style="padding:0 16px">
    ${state.orders.length ? state.orders.map(o=>`
      <div class="order-row" data-act="nav" data-to="/track/${o.id}">
        <div>
          <div class="oid">#${o.id}</div>
          <div class="odate">${new Date(o.date).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}</div>
          <div class="ostatus ${o.status==="Delivered"?"done":""}">${o.status||"Processing"}</div>
          <div class="oitems">${o.items||2} items</div>
        </div>
        <div class="oamt">${fmt(o.total)}</div>
      </div>`).join("") : `
      <div class="center muted" style="padding:80px 0;display:flex;flex-direction:column;align-items:center;gap:16px">
        <div style="font-size:48px;opacity:.25">${IC.truck}</div>
        <div class="t-title" style="font-size:18px">No orders yet</div>
        <p class="small">Your order history will appear here.</p>
        <button class="btn btn-primary" style="width:auto;padding:0 30px" data-act="nav" data-to="/shop">Shop Now</button>
      </div>`}
  </div>`;

/* ---------- view: address book ---------- */
routes["/address"] = () => `
  ${topbar("Address Book",{back:true,right:`<button class="icon-btn" data-act="menu">＋</button>`})}
  <div class="scroll" style="padding:0 16px">
    <div class="addr-card">
      <div class="aind">H</div>
      <div style="flex:1">
        <div class="aname">Yash Raj (Home)</div>
        <div class="adetail">Flat 402, Sunrise Towers<br>Sector 12, Vashi<br>Mumbai, Maharashtra 400703<br>+91 98765 43210</div>
        <div class="abtns"><button class="primary">Edit</button><button>Remove</button></div>
      </div>
    </div>
    <div class="addr-card">
      <div class="aind">W</div>
      <div style="flex:1">
        <div class="aname">Yash Raj (Work)</div>
        <div class="adetail">7th Floor, Tech Park One<br>Thane West<br>Mumbai, Maharashtra 400601<br>+91 98765 43210</div>
        <div class="abtns"><button class="primary">Edit</button><button>Remove</button></div>
      </div>
    </div>
    <button class="btn btn-primary" style="margin-top:10px" data-act="menu">＋ ADD NEW ADDRESS</button>
  </div>`;

/* ---------- view: payment methods ---------- */
routes["/payment"] = () => `
  ${topbar("Payment Methods",{back:true,right:`<button class="icon-btn" data-act="menu">＋</button>`})}
  <div class="scroll" style="padding:0 16px">
    <div class="pay-card">
      <div class="pbrand">VISA</div>
      <div style="flex:1"><div class="pnum">•••• •••• •••• 4821</div><div class="pexp">Expires 09/27 · Yash Raj</div></div>
      <div class="pchip"></div>
    </div>
    <div class="pay-card">
      <div class="pbrand" style="font-size:12px">MASTERCARD</div>
      <div style="flex:1"><div class="pnum">•••• •••• •••• 7603</div><div class="pexp">Expires 03/26 · Yash Raj</div></div>
      <div class="pchip" style="background:linear-gradient(135deg,#ff5a5a,#c80000)"></div>
    </div>
    <div class="card" style="padding:14px;display:flex;align-items:center;gap:12px;margin-top:10px">
      <span style="width:38px;height:38px;border-radius:12px;background:rgba(200,255,0,.1);color:var(--accent);display:grid;place-items:center;font-weight:900;font-size:18px">U</span>
      <div style="flex:1"><div style="font-weight:700;font-size:14px">UPI</div><div class="small muted">yashraj@okhdfcbank</div></div>
      <span class="tag">${IC.check} Primary</span>
    </div>
    <button class="btn btn-primary" style="margin-top:14px" data-act="menu">＋ ADD NEW CARD</button>
  </div>`;

/* ---------- view: reform rewards ---------- */
routes["/rewards"] = () => `
  ${topbar("Reform Rewards",{back:true})}
  <div class="scroll" style="padding:0 16px">
    <div class="card" style="padding:24px;text-align:center;background:linear-gradient(120deg,rgba(200,255,0,.15),transparent);border-color:rgba(200,255,0,.3);margin-bottom:20px">
      <div class="small muted">Available Points</div>
      <div style="font-size:52px;font-weight:900;color:var(--accent);line-height:1">2,450</div>
      <div class="small muted" style="margin-top:6px">≈ ${fmt(2450)} savings</div>
    </div>
    <div class="section-label">How to earn</div>
    <div class="list">
      ${[["Shop ₹1 = 1 pt","Every purchase earns points"],["Review a product","+100 points per review"],["Birthday bonus","+500 points on your birthday"],["Refer a friend","+250 points each"]]
        .map(([l,s])=>`<div class="row"><span class="ric">${IC.gift}</span>
          <div class="rbody"><div class="rt">${l}</div><div class="rs">${s}</div></div></div>`).join("")}
    </div>
    <div class="section-label">Redeem</div>
    <div class="list">
      ${[["500 pts → ₹100 off","Applied at checkout"],["1,000 pts → Free shipping","Next 3 orders"],["2,000 pts → ₹500 off","Applied at checkout"]]
        .map(([l,s])=>`<div class="row" data-act="menu"><span class="ric">${IC.right}</span>
          <div class="rbody"><div class="rt">${l}</div><div class="rs">${s}</div></div>
          <span class="chev">${IC.chev}</span></div>`).join("")}
    </div>
  </div>`;

/* ---------- view: help & support ---------- */
routes["/help"] = () => `
  ${topbar("Help & Support",{back:true})}
  <div class="scroll" style="padding:0 16px">
    <div class="list">
      ${[["FAQs","Common questions answered"],["Contact Support","Chat with us 24/7"],["Track My Order","Enter order ID"],["Returns & Exchanges","30-day policy"],["Shipping Info","Delivery timelines"],["Size Guide","Find your perfect fit"]]
        .map(([l,s])=>`<div class="row" data-act="menu"><span class="ric">${IC.right}</span>
          <div class="rbody"><div class="rt">${l}</div><div class="rs">${s}</div></div>
          <span class="chev">${IC.chev}</span></div>`).join("")}
    </div>
    <div class="divider-lbl" style="margin-top:24px">Reach Us</div>
    <div class="card" style="padding:16px;text-align:center">
      <div style="font-weight:800;font-size:16px">support@crocs-reform.com</div>
      <div class="small muted" style="margin-top:6px">+91 1800 200 5555 · Mon–Sat 9AM–9PM</div>
    </div>
  </div>`;

/* ---------- filters sheet ---------- */
function openFilters(){
  const f = state.filters;
  const pctMin = ((f.min-5000)/15000)*100, pctMax=((f.max-5000)/15000)*100;
  openSheet(`
    <div class="shead"><h3>Filter</h3><button class="icon-btn" data-act="close-sheet">${IC.close}</button></div>
    <div class="section-label" style="margin-top:4px">Category</div>
    <div class="chips">${["All","Footwear","Accessories","Apparel"].map(x=>`<button class="chip ${x===f.cat?"active":""}" data-act="f-cat" data-cat="${x}">${x}</button>`).join("")}</div>
    <div class="section-label">Price Range (INR)</div>
    <div class="range">
      <div class="track" style="left:${pctMin}%;width:${pctMax-pctMin}%"></div>
      <div class="thumb2" style="left:${pctMin}%"></div>
      <div class="thumb2" style="left:${pctMax}%"></div>
    </div>
    <div class="range-minmax"><span>₹5,000</span><span style="color:var(--accent);font-weight:800">${fmt(f.min)} – ${fmt(f.max)}</span><span>₹20,000</span></div>
    <div class="section-label">Size (UK)</div>
    <div class="sizes">${SIZES.map(s=>`<button class="size ${f.sizes.includes(s)?"active":""}" data-act="f-size" data-s="${s}">${s}</button>`).join("")}</div>
    <div class="section-label">Colour</div>
    <div class="swatches">${COLORS.map((c,i)=>`<button class="swatch ${f.color===i?"active":""}" style="background:${c.c}" data-act="f-color" data-i="${i}"></button>`).join("")}</div>
    <div class="foot-cta" style="margin-top:22px;display:flex;gap:10px">
      <button class="btn btn-ghost" style="width:auto;flex:0 0 30%" data-act="f-reset">Reset</button>
      <button class="btn btn-primary" data-act="f-apply">APPLY FILTERS (${PRODUCTS.length})</button>
    </div>`);
}
function openSort(){
  const sorts=["Featured","Price ↑","Price ↓","Rating"];
  openSheet(`
    <div class="shead"><h3>Sort by</h3><button class="icon-btn" data-act="close-sheet">${IC.close}</button></div>
    <div class="list">${sorts.map(s=>`
      <div class="row" data-act="s-sort" data-s="${s}">
        <div class="rbody"><div class="rt">${s}</div></div>
        ${state.sort===s?`<span style="color:var(--accent)">✓</span>`:""}
      </div>`).join("")}</div>`);
}
/* size & colour selector */
let sel = { size:7, color:0, qty:1 };
function openSize(id){
  const p=byId(id); sel={size:7,color:0,qty:1};
  openSheet(`
    <div class="shead"><h3>${p.name}</h3><button class="icon-btn" data-act="close-sheet">${IC.close}</button></div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
      <span class="muted small">Colour — ${COLORS[0].name}</span>
      <span class="price" style="font-size:19px">${fmt(p.price)}</span>
    </div>
    <div class="swatches">${COLORS.map((c,i)=>`<button class="swatch ${i===0?"active":""}" style="background:${c.c}" data-act="s-color" data-i="${i}"></button>`).join("")}</div>
    <div class="section-label">Size (UK)</div>
    <div class="sizes">${SIZES.map(s=>`<button class="size ${s===7?"active":""}" data-act="s-size" data-s="${s}">${s}</button>`).join("")}</div>
    <div class="section-label">Quantity</div>
    <div class="qty" style="gap:16px">
      <button data-act="s-qty" data-d="-1">−</button><span class="qv" id="sqty">1</span><button data-act="s-qty" data-d="1">+</button>
    </div>
    <button class="btn btn-primary" style="margin-top:22px" data-act="s-add" data-id="${p.id}">ADD TO CART <span class="arr">→</span></button>`);
}
function addedSheet(p,color){
  openSheet(`
    <div class="center" style="padding:10px 0 4px">
      <div style="width:86px;height:86px;border-radius:50%;background:var(--accent);display:grid;place-items:center;margin:0 auto 20px;animation:pop .4s">${IC.checkBig}</div>
      <h3 style="font-size:24px;font-weight:900;text-transform:uppercase">Added to cart</h3>
      <p class="muted" style="margin:10px 0 24px;font-size:14px">${p.name} (Sz: ${sel.size} UK · ${COLORS[sel.color].name})</p>
      <button class="btn btn-ghost" data-act="nav" data-to="/cart">VIEW CART</button>
      <button class="btn btn-primary" style="margin-top:10px" data-act="close-sheet">CONTINUE SHOPPING</button>
    </div>`);
}

/* ---------- search overlay ---------- */
function openSearch(){
  const o=$("#searchOverlay"); o.classList.remove("hidden");
  $("#searchInput").value=""; $("#searchInput").focus(); renderSearch("");
}
function closeSearch(){ $("#searchOverlay").classList.add("hidden"); }
function renderSearch(q){
  const results=q?PRODUCTS.filter(p=>p.name.toLowerCase().includes(q.toLowerCase())||p.cat.toLowerCase().includes(q.toLowerCase())):[];
  $("#searchResults").innerHTML=q.length
    ? (results.length ? results.map(p=>`
      <div class="row" data-act="product" data-id="${p.id}">
        <div class="ric" style="width:56px;height:56px;border-radius:12px;background:radial-gradient(80% 80% at 50% 30%,#1a1a1a,#0a0a0a);padding:8px">${pimg(p)}</div>
        <div class="rbody"><div class="rt">${p.name}</div><div class="rs">${p.cat} · ★ ${p.rating}</div>
          <div class="rt" style="color:var(--accent);margin-top:3px">${fmt(p.price)}</div></div>
      </div>`).join("") : `<div class="search-empty">${IC.search}<div style="font-size:15px">No results for "${q}"</div></div>`)
    : `<div class="search-empty">${IC.search}<div style="font-size:15px">Start typing to search...</div></div>`;
}

/* ---------- 360 view ---------- */
function open360(id){
  const p=byId(id)||PRODUCTS[0];
  const v=$("#v360"); v.classList.remove("hidden");
  $("#v360Shoe").innerHTML = `<img src="assets/${p.img}" alt="${p.name}">`;
  $("#v360Name").textContent=p.name;
  $("#v360Price").textContent=fmt(p.price);
  let angle=180, startX=0;
  const stage=$("#v360Stage"), shoe=$("#v360Shoe");
  const setAngle=a=>{angle=a; shoe.style.transform=`rotateY(${a}deg)`; $("#v360Angle").textContent=Math.round(a)+"°";};
  setAngle(180);
  const onDown=e=>{startX=(e.touches?e.touches[0]:e).clientX;
    window.addEventListener("mousemove",onMove); window.addEventListener("mouseup",onUp);
    window.addEventListener("touchmove",onMove,{passive:false}); window.addEventListener("touchend",onUp);};
  const onMove=e=>{e.preventDefault(); const x=(e.touches?e.touches[0]:e).clientX; const dx=x-startX; startX=x; setAngle(angle+dx*0.6);};
  const onUp=()=>{window.removeEventListener("mousemove",onMove); window.removeEventListener("mouseup",onUp);
    window.removeEventListener("touchmove",onMove); window.removeEventListener("touchend",onUp);};
  stage.onmousedown=onDown; stage.ontouchstart=onDown;
}
function close360(){ $("#v360").classList.add("hidden"); }

/* ---------- global actions ---------- */
document.addEventListener("click", e=>{
  const t = e.target.closest("[data-act]");
  if(!t) return;
  const act = t.dataset.act;

  if(act==="nav"){ closeSheet(); go(t.dataset.to); }
  if(act==="back"){ history.length>1 ? history.back() : go("/home"); }
  if(act==="cat"){ state.filters.cat=t.dataset.cat; save(); render(); }
  if(act==="open-filter") openFilters();
  if(act==="open-sort") openSort();
  if(act==="f-cat"){ state.filters.cat=t.dataset.cat; save(); openFilters(); }
  if(act==="f-size"){ const s=+t.dataset.s; const a=state.filters.sizes; const i=a.indexOf(s); i>=0?a.splice(i,1):a.push(s); save(); openFilters(); }
  if(act==="f-color"){ state.filters.color=+t.dataset.i; save(); openFilters(); }
  if(act==="f-reset"){ state.filters={cat:"All",min:5000,max:20000,sizes:[],color:null}; save(); openFilters(); }
  if(act==="f-apply"){ closeSheet(); render(); toast("Filters applied"); }
  if(act==="s-sort"){ state.sort=t.dataset.s; save(); closeSheet(); render(); }

  if(act==="wish"){
    const id=t.dataset.id; const i=state.wishlist.indexOf(id);
    i>=0?state.wishlist.splice(i,1):state.wishlist.push(id); save(); render();
    toast(i>=0?"Removed from wishlist":"Added to wishlist");
  }
  if(act==="product") go("/product/"+t.dataset.id);

  if(act==="open-size") openSize(t.dataset.id || "monolith");
  if(act==="s-size"){ sel.size=+t.dataset.s; $$(".size").forEach(x=>x.classList.toggle("active", x.dataset.s===t.dataset.s)); }
  if(act==="s-color"){ sel.color=+t.dataset.i; $$(".swatch").forEach(x=>x.classList.toggle("active", x.dataset.i===t.dataset.i)); }
  if(act==="s-qty"){ sel.qty=Math.max(1,sel.qty+(+t.dataset.d)); const q=$("#sqty"); if(q) q.textContent=sel.qty; }
  if(act==="s-add"){
    const p=byId(t.dataset.id);
    const ex=state.cart.find(x=>x.id===p.id && x.size===sel.size && x.color===COLORS[sel.color].name);
    if(ex) ex.qty+=sel.qty; else state.cart.push({id:p.id,size:sel.size,color:COLORS[sel.color].name,qty:sel.qty});
    save(); addedSheet(p,sel.color);
  }
  if(act==="close-sheet") closeSheet();

  if(act==="remove"){ state.cart.splice(+t.dataset.idx,1); save(); render(); toast("Removed from cart"); }
  if(act==="qty"){ const i=+t.dataset.idx; state.cart[i].qty=Math.max(1,state.cart[i].qty+(+t.dataset.d)); save(); render(); }

  if(act==="move-all-cart"){ state.wishlist.forEach(id=>{ const ex=state.cart.find(x=>x.id===id); if(ex) ex.qty++; else state.cart.push({id,size:7,color:COLORS[0].name,qty:1}); }); state.wishlist=[]; save(); render(); toast("Added to cart"); }

  if(act==="co-delivery"){ co.delivery=+t.dataset.i; render(); }
  if(act==="co-pay"){ co.pay=+t.dataset.i; render(); }
  if(act==="co-next"){ if(co.step<3){ co.step++; render(); } }
  if(act==="place-order"){
    const order={id:uid(), total:cartTotal()+(co.delivery===1?249:0), date:new Date().toISOString(), items:cartCount()};
    state.orders.push(order); state.cart=[]; save(); co={step:1,delivery:0,pay:0}; go("/confirm");
  }
  if(act==="open-search") openSearch();
  if(act==="close-search") closeSearch();
  if(act==="open-360") open360(t.dataset.id||"monolith");
  if(act==="close-360") close360();
  if(act==="logout"){ state.cart=[]; state.wishlist=[]; state.orders=[]; state.onboarded=true; save(); toast("Logged out"); go("/home"); }
});

/* ---------- boot ---------- */
document.getElementById("searchInput")?.addEventListener("input", e=>renderSearch(e.target.value));
document.getElementById("searchOverlay")?.addEventListener("click", e=>{ if(e.target.id==="searchOverlay") closeSearch(); });
render();
