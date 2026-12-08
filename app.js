/* ============== CONFIGURATION : modifiez ici ============== */
const CONFIG = {
  phones: [
    { display: "+237 698 836 323", e164: "237698836323" },
    { display: "+237 670 893 589", e164: "237670893589" }
  ],
  whatsappMessage: "Bonjour DAMPARIS, je souhaite avoir des informations sur vos produits.",
  tiktok:   "https://www.tiktok.com/@ste.damparis.oumar",
  facebook: "",                              // ex. "https://www.facebook.com/votrepage"
  address:  "Grand Marché, face Tradex",
  city:     "Garoua",
  email:    ""
};

const CATALOG = [
  // Lustres (4)
  { cat:"lustres", label:"Lustres", aisle:"Rayon Électricité & Éclairage", pan:"25% 35%", title:"Lustre cascade verre & cristal", img:"./images/lustre-1.jpg" },
  { cat:"lustres", label:"Lustres", aisle:"Rayon Électricité & Éclairage", pan:"28% 38%", title:"Suspension design sphères verre", img:"./images/lustre-2.jpg" },
  { cat:"lustres", label:"Lustres", aisle:"Rayon Électricité & Éclairage", pan:"22% 40%", title:"Lustre moderne or & globes opales", img:"./images/lustre-3.jpg" },
  { cat:"lustres", label:"Lustres", aisle:"Rayon Électricité & Éclairage", pan:"26% 36%", title:"Luminaire circulaire LED suspendu", img:"./images/lustre-4.jpg" },
  // Carrelage (4)
  { cat:"carrelage", label:"Carrelage", aisle:"Rayon Carreaux & Revêtements", pan:"70% 52%", title:"Carreaux effet marbre veiné or", img:"./images/carrelage-1.jpg" },
  { cat:"carrelage", label:"Carrelage", aisle:"Rayon Carreaux & Revêtements", pan:"74% 48%", title:"Carrelage sol grand format poli", img:"./images/carrelage-2.jpg" },
  { cat:"carrelage", label:"Carrelage", aisle:"Rayon Carreaux & Revêtements", pan:"68% 55%", title:"Damier céramique noir & blanc", img:"./images/carrelage-3.jpg" },
  { cat:"carrelage", label:"Carrelage", aisle:"Rayon Carreaux & Revêtements", pan:"72% 50%", title:"Dalle marbre noir veines blanches", img:"./images/carrelage-4.jpg" },
  // Lavabos modernistes (4)
  { cat:"lavabos", label:"Lavabos", aisle:"Rayon Sanitaire & Vasques Design", pan:"48% 52%", title:"Vasque céramique blanche épurée", img:"./images/lavabo-1.jpg" },
  { cat:"lavabos", label:"Lavabos", aisle:"Rayon Sanitaire & Vasques Design", pan:"50% 50%", title:"Lavabo design & mitigeur inox", img:"./images/lavabo-2.jpg" },
  { cat:"lavabos", label:"Lavabos", aisle:"Rayon Sanitaire & Vasques Design", pan:"52% 48%", title:"Vasque marbre & robinetterie laiton", img:"./images/lavabo-3.jpg" },
  { cat:"lavabos", label:"Lavabos", aisle:"Rayon Sanitaire & Vasques Design", pan:"49% 54%", title:"Double vasque moderniste sur marbre", img:"./images/lavabo-4.jpg" },
  // Toilettes (2)
  { cat:"toilettes", label:"Toilettes", aisle:"Rayon Sanitaire & WC", pan:"46% 54%", title:"Cuvette WC suspendue minimaliste", img:"./images/wc-1.jpg" },
  { cat:"toilettes", label:"Toilettes", aisle:"Rayon Sanitaire & WC", pan:"44% 52%", title:"WC monobloc céramique blanche", img:"./images/wc-2.jpg" },
  // Armoires (2)
  { cat:"armoires", label:"Armoires", aisle:"Rayon Rangement & Meubles de Bain", pan:"58% 48%", title:"Meuble sous-vasque & miroirs dorés", img:"./images/armoire-1.jpg" },
  { cat:"armoires", label:"Armoires", aisle:"Rayon Rangement & Dressing", pan:"60% 50%", title:"Armoire dressing bois 2 portes", img:"./images/armoire-2.jpg" },
  // Déco (2)
  { cat:"deco", label:"Déco", aisle:"Rayon Décoration & Finitions", pan:"36% 48%", title:"Aménagement salon & finitions murales", img:"./images/deco-1.jpg" },
  { cat:"deco", label:"Déco", aisle:"Rayon Décoration & Finitions", pan:"38% 50%", title:"Décoration intérieure contemporaine", img:"./images/deco-2.jpg" }
];
/* ========================================================== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Année footer
const yr = $("#yr");
if (yr) yr.textContent = new Date().getFullYear();

// Liens page Contact (si présents)
if ($("#tiktok")) {
  $("#tiktok").href = CONFIG.tiktok;
  $("#tiktok-handle").textContent = "@" + (CONFIG.tiktok.split("@")[1] || "").replace(/[/?#].*$/, "");
}
if ($("#facebook") && CONFIG.facebook) {
  const f = $("#facebook");
  f.href = CONFIG.facebook;
  f.hidden = false;
}
if ($("#maps")) {
  const q = encodeURIComponent([CONFIG.address, CONFIG.city].filter(Boolean).join(", "));
  $("#maps").href = "https://www.google.com/maps/search/?api=1&query=" + q;
}
if ($("#addr-short")) $("#addr-short").textContent = CONFIG.address;
if ($("#addr-long")) $("#addr-long").textContent = [CONFIG.address, CONFIG.city].filter(Boolean).join(", ");

// Feuille de choix WhatsApp / Appel
const overlay = $("#overlay");
let lastFocus = null;
let customWaMsg = "";
const MODES = {
  wa: {
    title: "Écrire sur WhatsApp",
    sub: "Choisissez un numéro",
    icon: "#i-wa",
    href: p => "https://wa.me/" + p.e164 + "?text=" + encodeURIComponent(customWaMsg || CONFIG.whatsappMessage),
    ext: true
  },
  call: {
    title: "Appeler",
    sub: "Choisissez un numéro",
    icon: "#i-phone",
    href: p => "tel:+" + p.e164,
    ext: false
  }
};

function openSheet(mode, productTitle = "") {
  if (!overlay) return;
  const m = MODES[mode];
  lastFocus = document.activeElement;
  customWaMsg = productTitle
    ? `Bonjour DAMPARIS, je souhaite connaître le prix et la disponibilité pour : ${productTitle}.`
    : "";
  $("#sheet-title").textContent = m.title;
  $("#sheet-sub").textContent = productTitle ? `Article : ${productTitle}` : m.sub;
  $("#sheet-list").innerHTML = CONFIG.phones.map(p =>
    `<a class="num" href="${m.href(p)}" ${m.ext ? 'target="_blank" rel="noopener"' : ''}>
       <span class="ic"><svg><use href="${m.icon}"/></svg></span><b>${p.display}</b>
       <span class="go"><svg><use href="#i-go"/></svg></span></a>`).join("");
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
  setTimeout(() => { const a = $(".num"); a && a.focus(); }, 60);
}

function closeSheet() {
  if (!overlay) return;
  overlay.classList.remove("open");
  document.body.style.overflow = "";
  lastFocus && lastFocus.focus && lastFocus.focus();
}

$$("[data-sheet]").forEach(b => b.addEventListener("click", () => openSheet(b.dataset.sheet)));
if ($("#sheet-close")) $("#sheet-close").addEventListener("click", closeSheet);
if (overlay) overlay.addEventListener("click", e => { if (e.target === overlay) closeSheet(); });

// Si on arrive sur contact.html avec ?produit=...
const urlParams = new URLSearchParams(window.location.search);
const preselectedProduct = urlParams.get("produit") || urlParams.get("sujet");
if (preselectedProduct && $("#contact-banner")) {
  $("#contact-banner").hidden = false;
  $("#contact-banner-text").textContent = preselectedProduct;
  const waMainBtn = $("[data-sheet='wa']");
  if (waMainBtn) {
    waMainBtn.addEventListener("click", () => openSheet("wa", preselectedProduct), { once: false });
  }
}

// vCard (.vcf)
if ($("#vcard")) {
  $("#vcard").addEventListener("click", () => {
    const L = [
      "BEGIN:VCARD", "VERSION:3.0", "N:;STE DAMPARIS;;;",
      "FN:DAMPARIS OUMAR CONSTRUCTION",
      "ORG:DAMPARIS OUMAR CONSTRUCTION, Import Export",
      ...CONFIG.phones.map(p => "TEL;TYPE=CELL,VOICE:+" + p.e164),
      "URL:" + CONFIG.tiktok,
      ...(CONFIG.email ? ["EMAIL;TYPE=INTERNET:" + CONFIG.email] : []),
      "ADR;TYPE=WORK:;;" + CONFIG.address + ";" + CONFIG.city + ";;;Cameroun",
      "NOTE:Tout pour construire, équiper et embellir vos espaces.",
      "END:VCARD"
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([L], { type: "text/vcard;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "DAMPARIS.vcf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  });
}

// Galerie & Visite guidée dans la boutique (index.html)
const galleryGrid = $("#gallery-grid");
const lb = $("#lightbox");
let visibleItems = [...CATALOG];
let lbIndex = 0;
let walkTimer = null;

function renderGallery(cat) {
  if (!galleryGrid) return;
  visibleItems = cat === "all" ? [...CATALOG] : CATALOG.filter(i => i.cat === cat);
  galleryGrid.innerHTML = visibleItems.map((item, idx) => `
    <article class="g-item">
      <button type="button" class="g-thumb" data-idx="${idx}" aria-label="Visiter et zoomer sur ${item.title}">
        <img src="${item.img}" alt="${item.title}" loading="lazy">
        <span class="g-badge">${item.label}</span>
      </button>
      <div class="g-body">
        <h3 class="g-title">${item.title}</h3>
        <button type="button" class="g-visit" data-idx="${idx}">Voir dans la boutique →</button>
      </div>
    </article>
  `).join("");

  $$(".pill").forEach(p => {
    const isAct = p.dataset.cat === cat;
    p.classList.toggle("active", isAct);
    p.setAttribute("aria-pressed", isAct ? "true" : "false");
  });
}

if (galleryGrid) {
  $$(".pill").forEach(p => p.addEventListener("click", () => renderGallery(p.dataset.cat)));
  galleryGrid.addEventListener("click", e => {
    const btn = e.target.closest("[data-idx]");
    if (btn) openWalkthrough(Number(btn.dataset.idx));
  });

  const initialCat = urlParams.get("cat") || "all";
  const validCats = ["all", "lustres", "carrelage", "lavabos", "toilettes", "armoires", "deco"];
  renderGallery(validCats.includes(initialCat) ? initialCat : "all");
  if (initialCat !== "all" && $("#catalogue")) {
    setTimeout(() => $("#catalogue").scrollIntoView({ behavior: "smooth", block: "start" }), 250);
  }
}

function updateLightboxProduct() {
  const item = visibleItems[lbIndex];
  if (!item || !lb) return;
  $("#lb-img").src = item.img;
  $("#lb-img").alt = item.title;
  $("#lb-cat").textContent = `${item.aisle} · ${item.label}`;
  $("#lb-title").textContent = item.title;
}

function openWalkthrough(idx) {
  if (!lb) return;
  lbIndex = idx;
  const item = visibleItems[lbIndex];
  if (!item) return;

  clearTimeout(walkTimer);
  updateLightboxProduct();

  // Étape 1 : simulation de déplacement dans la boutique vers le rayon du produit
  const panImg = $("#lb-store-pan");
  if (panImg) panImg.style.transformOrigin = item.pan || "50% 50%";
  $("#lb-walk-aisle").textContent = item.aisle;
  $("#lb-walk-item").textContent = item.title;

  lb.classList.add("open", "walking");
  document.body.style.overflow = "hidden";

  // Étape 2 : zoom final sur le produit après 950 ms
  walkTimer = setTimeout(() => {
    lb.classList.remove("walking");
    $("#lb-close") && $("#lb-close").focus();
  }, 950);
}

function closeLightbox() {
  if (!lb) return;
  clearTimeout(walkTimer);
  lb.classList.remove("open", "walking");
  if (!overlay || !overlay.classList.contains("open")) document.body.style.overflow = "";
}

if (lb) {
  $("#lb-close").addEventListener("click", closeLightbox);
  lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });
  $("#lb-prev").addEventListener("click", () => {
    lbIndex = (lbIndex - 1 + visibleItems.length) % visibleItems.length;
    updateLightboxProduct();
  });
  $("#lb-next").addEventListener("click", () => {
    lbIndex = (lbIndex + 1) % visibleItems.length;
    updateLightboxProduct();
  });
  $("#lb-wa").addEventListener("click", () => {
    const item = visibleItems[lbIndex];
    closeLightbox();
    if (overlay) {
      openSheet("wa", item ? item.title : "");
    } else if (item) {
      window.location.href = `contact.html?produit=${encodeURIComponent(item.title)}`;
    }
  });
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if (overlay && overlay.classList.contains("open")) closeSheet();
    else if (lb && lb.classList.contains("open")) closeLightbox();
  } else if (lb && lb.classList.contains("open") && !lb.classList.contains("walking")) {
    if (e.key === "ArrowLeft") $("#lb-prev").click();
    if (e.key === "ArrowRight") $("#lb-next").click();
  }
});

// Apparition douce
const io = "IntersectionObserver" in window
  ? new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: .12 })
  : null;
$$(".rv").forEach((el, i) => {
  el.style.transitionDelay = Math.min(i % 6, 5) * 60 + "ms";
  io ? io.observe(el) : el.classList.add("in");
});
