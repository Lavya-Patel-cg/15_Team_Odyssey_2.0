/* =========================================================
   SAFEBITE — Simple & Clean App Logic
   ========================================================= */

const RESTAURANTS = [
    { id: "green-leaf-kitchen", name: "Green Leaf Kitchen", cuisine: "Fresh Bowls & Organic Salads", area: "Indiranagar, 12th Main", score: 96, status: "verified", statusLabel: "Verified", lastInspected: "25 Nov 2026", daysAgo: 9, certStatus: "valid", certLabel: "Valid", fssaiId: "FSSAI-11226334001928", summary: "Passed all sanitization, cold-chain, and staff hygiene benchmarks.", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80" },
    { id: "urban-spice-house", name: "Urban Spice House", cuisine: "Modern Indian & Tandoor", area: "Koramangala, 4th Block", score: 84, status: "verified", statusLabel: "Verified", lastInspected: "18 Nov 2026", daysAgo: 16, certStatus: "valid", certLabel: "Valid", fssaiId: "FSSAI-11226334004410", summary: "Clean tandoor and spice prep zones; routine exhaust cleaning scheduled.", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80" },
    { id: "street-bowl-express", name: "Street Bowl Express", cuisine: "Asian Wok & Noodle Bowls", area: "HSR Layout, Sector 2", score: 61, status: "due", statusLabel: "Inspection Due", lastInspected: "10 Mar 2026", daysAgo: 269, certStatus: "expired", certLabel: "Expired", fssaiId: "FSSAI-11226334007812 (Renewal Due)", summary: "Last audit is over 8 months old. Re-verification and renewal pending.", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80" },
    { id: "royal-taste-corner", name: "Royal Taste Corner", cuisine: "Traditional Grill & Kebabs", area: "MG Road, Church Street", score: 38, status: "alert", statusLabel: "Safety Alert", lastInspected: "12 Jan 2026", daysAgo: 326, certStatus: "expired", certLabel: "Expired", fssaiId: "FSSAI-11226334009901 (Suspended)", summary: "Multiple hygiene violations and expired certification. High-risk warning active.", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80" },
    { id: "coastal-curry-club", name: "Coastal Curry Club", cuisine: "South Indian & Seafood", area: "Jayanagar, 3rd Block", score: 92, status: "verified", statusLabel: "Verified", lastInspected: "28 Nov 2026", daysAgo: 6, certStatus: "valid", certLabel: "Valid", fssaiId: "FSSAI-11226334005118", summary: "Dedicated seafood cold-chain monitoring and spotless stainless prep surfaces.", img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80" },
    { id: "bento-craft-kitchen", name: "Bento Craft Kitchen", cuisine: "Japanese & Sushi Bowls", area: "Whitefield, ITPL Main Rd", score: 90, status: "verified", statusLabel: "Verified", lastInspected: "12 Nov 2026", daysAgo: 22, certStatus: "valid", certLabel: "Valid", fssaiId: "FSSAI-11226334006204", summary: "High-precision temperature monitoring and allergen-separated prep lines.", img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80" },
    { id: "tandoor-junction", name: "Tandoor Junction", cuisine: "North Indian & Kebabs", area: "BTM Layout, Stage 2", score: 68, status: "due", statusLabel: "Inspection Due", lastInspected: "02 Aug 2026", daysAgo: 124, certStatus: "expired", certLabel: "Expired", fssaiId: "FSSAI-11226334003389 (Renewal Due)", summary: "Passed initial checks in August, but 90-day renewal window has elapsed.", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80" },
    { id: "spice-route-cloud", name: "Spice Route Cloud", cuisine: "Cloud Kitchen • Biryani", area: "Marathahalli, Outer Ring Rd", score: 44, status: "alert", statusLabel: "Safety Alert", lastInspected: "05 Feb 2026", daysAgo: 302, certStatus: "expired", certLabel: "Expired", fssaiId: "FSSAI-11226334008815 (Expired)", summary: "Expired pest control and missing cold-storage temperature logs.", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80" }
];

const MENUS = {
    "green-leaf-kitchen": [
        { id: "gl1", name: "Avocado Quinoa Bowl", price: 299, veg: true, cat: "Mains", desc: "Organic greens, quinoa, avocado & lemon tahini.", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80" },
        { id: "gl2", name: "Falafel Salad", price: 269, veg: true, cat: "Mains", desc: "Crispy falafel, hummus, cherry tomatoes & pita.", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80" },
        { id: "gl3", name: "Grilled Chicken Bowl", price: 329, veg: false, cat: "Mains", desc: "Herb chicken over brown rice & roasted peppers.", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80" },
        { id: "gl4", name: "Green Detox Juice", price: 149, veg: true, cat: "Drinks", desc: "Cold-pressed kale, apple, cucumber & mint.", img: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=500&q=80" }
    ],
    "urban-spice-house": [
        { id: "us1", name: "Butter Chicken & Naan", price: 349, veg: false, cat: "Mains", desc: "Makhani gravy with tandoori chicken & 2 garlic naans.", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=500&q=80" },
        { id: "us2", name: "Paneer Tikka Bowl", price: 299, veg: true, cat: "Mains", desc: "Charred paneer in spiced gravy with jeera rice.", img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=500&q=80" },
        { id: "us3", name: "Mango Lassi", price: 129, veg: true, cat: "Drinks", desc: "Chilled Alphonso mango yogurt smoothie.", img: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=500&q=80" }
    ],
    "street-bowl-express": [
        { id: "sb1", name: "Dan Dan Noodle Bowl", price: 249, veg: true, cat: "Mains", desc: "Hand-pulled noodles in chili sesame sauce.", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=500&q=80" },
        { id: "sb2", name: "Teriyaki Ramen", price: 299, veg: false, cat: "Mains", desc: "Miso broth, glazed chicken & soft-boiled egg.", img: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=500&q=80" }
    ],
    "royal-taste-corner": [
        { id: "rt1", name: "Seekh Kebab Platter", price: 339, veg: false, cat: "Mains", desc: "Charcoal-grilled lamb skewers with rumali roti.", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=500&q=80" },
        { id: "rt2", name: "Royal Dum Biryani", price: 289, veg: false, cat: "Mains", desc: "Fragrant saffron basmati rice with whole spices.", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80" }
    ]
};

const PHOTOS = [
    { url: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80", caption: "Main Cooking Line", tag: "Audit Photo" },
    { url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80", caption: "Prep & Utensil Station", tag: "Audit Photo" },
    { url: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80", caption: "Storage & Chiller", tag: "Audit Photo" }
];

// Simple shortcuts
const $ = (id) => document.getElementById(id);
const readLS = (k, fb) => { try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch { return fb; } };
const saveLS = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const findRest = (id) => RESTAURANTS.find((r) => r.id === id) || RESTAURANTS[0];
const getMenu = (id) => MENUS[id] || [
    { id: id + "1", name: "Chef's Signature Bowl", price: 299, veg: true, cat: "Mains", desc: "Freshly prepared house specialty.", img: findRest(id).img },
    { id: id + "2", name: "Grilled Protein Platter", price: 329, veg: false, cat: "Mains", desc: "Served with roasted veggies & dip.", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80" },
    { id: id + "3", name: "Fresh Citrus Cooler", price: 119, veg: true, cat: "Drinks", desc: "Sparkling lime & mint cooler.", img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=500&q=80" }
];
const theme = (s) => s === "verified"
    ? { card: "status-verified", badge: "badge-green", pill: "pill-green", text: "text-green", fill: "fill-green", btn: "btn-card", cert: "cert-valid", fssai: "fssai-valid" }
    : s === "due"
    ? { card: "status-warning", badge: "badge-orange", pill: "pill-orange", text: "text-orange", fill: "fill-orange", btn: "btn-card btn-card-warning", cert: "cert-expired", fssai: "fssai-due" }
    : { card: "status-danger", badge: "badge-red", pill: "pill-red", text: "text-red", fill: "fill-red", btn: "btn-card btn-card-danger", cert: "cert-expired", fssai: "fssai-alert" };

function toast(msg) {
    let el = $("safebiteToast") || Object.assign(document.body.appendChild(document.createElement("div")), { id: "safebiteToast", className: "toast" });
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2800);
}

// 1. Header: User/Owner status, Owner background & Cart badge
function initHeader() {
    const nav = document.querySelector(".nav-actions");
    if (!nav) return;
    const user = readLS("safebite_user", null);

    if (user?.name) {
        if (user.role === "owner") {
            if ($("ownerDashboardRoot") || $("ownerInspectionsRoot") || $("ownerMediaRoot")) {
                const pics = readLS("safebite_owner_photos_" + user.restaurantId, []);
                document.body.style.setProperty("--owner-kitchen-bg", `url('${(pics[0] || PHOTOS[0]).url}')`);
                document.body.classList.add("has-owner-bg");
            }
            nav.innerHTML = `<a href="owner-dashboard.html" class="owner-header-pill">🏪 ${user.restaurantName} • <span style="color:var(--primary)">${user.name}</span></a><button type="button" class="btn btn-primary-sm" id="logoutBtn">Logout</button>`;
        } else {
            nav.innerHTML = `<a href="explore.html" class="btn btn-outline-sm">Hi, ${user.name.split(" ")[0]}</a><button type="button" class="btn btn-primary-sm" id="logoutBtn">Logout</button>`;
        }
        $("logoutBtn").onclick = () => { localStorage.removeItem("safebite_user"); location.href = "index.html"; };
    }

    const cart = readLS("safebite_cart", { items: {} });
    const count = Object.values(cart.items || {}).reduce((a, b) => a + b, 0);
    $("headerCartPill")?.remove();
    if (count > 0) {
        const pill = document.createElement("a");
        pill.id = "headerCartPill";
        pill.className = "cart-nav-pill";
        pill.href = "order.html?id=" + (cart.restaurantId || "green-leaf-kitchen");
        pill.innerHTML = `🛒 Cart <span class="cart-count-badge">${count}</span>`;
        nav.prepend(pill);
    }
}

// 2. Explore Directory (explore.html)
function initExplore() {
    const grid = $("directoryGrid");
    if (!grid) return;

    const p = new URLSearchParams(location.search);
    if (p.get("q")) $("restaurant-search").value = p.get("q");
    if (p.get("hygiene_score")) $("filter-score").value = p.get("hygiene_score");
    if (p.get("inspection_status")) $("filter-status").value = p.get("inspection_status");
    if (p.get("last_inspected")) $("filter-date").value = p.get("last_inspected");
    if (p.get("certification")) $("filter-cert").value = p.get("certification");

    function render() {
        const q = $("restaurant-search").value.trim().toLowerCase();
        const sc = $("filter-score").value, st = $("filter-status").value, dt = $("filter-date").value, ct = $("filter-cert").value, sort = $("sortOrder").value;
        const list = RESTAURANTS.filter((r) =>
            (!q || (r.name + r.cuisine + r.area).toLowerCase().includes(q)) &&
            (sc === "all" || (sc === "90" && r.score >= 90) || (sc === "75" && r.score >= 75 && r.score <= 89) || (sc === "50" && r.score >= 50 && r.score <= 74) || (sc === "low" && r.score < 50)) &&
            (st === "all" || r.status === st) &&
            (dt === "all" || (dt === "30d" && r.daysAgo <= 30) || (dt === "90d" && r.daysAgo <= 90) || (dt === "overdue" && r.daysAgo > 180)) &&
            (ct === "all" || r.certStatus === ct)
        ).sort((a, b) => sort === "score-asc" ? a.score - b.score : sort === "recent" ? a.daysAgo - b.daysAgo : b.score - a.score);

        $("resultsCount").textContent = `Showing ${list.length} of ${RESTAURANTS.length} kitchens`;
        document.querySelectorAll(".pill-btn[data-status-pill]").forEach((b) => b.classList.toggle("active", b.dataset.statusPill === st));
        grid.innerHTML = list.length ? list.map((r) => {
            const m = theme(r.status);
            return `<article class="restaurant-card ${m.card}"><div class="card-media"><img class="food-art" src="${r.img}" alt="${r.name}" loading="lazy"><span class="status-badge ${m.badge}"><span class="status-dot"></span> ${r.statusLabel}</span><span class="score-pill ${m.pill}">${r.score}/100</span></div><div class="card-body"><div class="card-head"><h3 class="restaurant-name">${r.name}</h3><p class="cuisine-type">${r.cuisine} • ${r.area}</p></div><div class="hygiene-meter"><div class="meter-row"><span>Hygiene Score</span><strong class="${m.text}">${r.score} / 100</strong></div><div class="meter-track"><div class="meter-fill ${m.fill}" style="width:${r.score}%"></div></div></div><dl class="record-details"><div class="record-row"><dt>Last Inspection</dt><dd>${r.lastInspected}</dd></div><div class="record-row"><dt>Certificate</dt><dd><span class="cert-tag ${m.cert}">${r.certLabel}</span></dd></div></dl><div style="display:flex;gap:8px;margin-top:auto"><a href="order.html?id=${r.id}" class="btn btn-primary" style="flex:1;padding:10px;font-size:.86rem">Order Food</a><a href="restaurant.html?id=${r.id}" class="btn ${m.btn}" style="flex:1;padding:10px;font-size:.86rem">Safety Report</a></div></div></article>`;
        }).join("") : `<div class="empty-state"><h3>No kitchens found</h3><button type="button" class="btn btn-primary" onclick="location.href='explore.html'">Reset</button></div>`;
    }

    $("directoryFilterForm").onsubmit = (e) => { e.preventDefault(); render(); };
    ["restaurant-search", "filter-score", "filter-status", "filter-date", "filter-cert", "sortOrder"].forEach((id) => $(id).oninput = render);
    document.querySelectorAll(".pill-btn[data-status-pill]").forEach((b) => b.onclick = () => { $("filter-status").value = b.dataset.statusPill; render(); });
    $("resetFiltersBtn").onclick = () => (location.href = "explore.html");
    render();
}

// 3. Restaurant Safety Report (restaurant.html)
function initDetail() {
    const root = $("restaurantReportRoot");
    if (!root) return;
    const r = findRest(new URLSearchParams(location.search).get("id")), m = theme(r.status);
    if ($("crumbRestaurantName")) $("crumbRestaurantName").textContent = r.name;

    const checks = [
        ["Sanitized prep counters & utensils", r.score >= 75 ? "pass" : "warn"],
        ["Cold storage temperature (< 5°C)", r.score >= 60 ? "pass" : "fail"],
        ["Pest control & waste certificate", r.certStatus === "valid" ? "pass" : "fail"],
        ["Staff gloves, hairnets & handwash", r.score >= 50 ? "pass" : "warn"]
    ];

    root.innerHTML = `
        <div class="surface-card" style="margin-bottom:var(--space-8)">
            <img class="feature-photo" src="${r.img}" alt="${r.name}" style="margin-bottom:var(--space-6)">
            <div class="detail-banner">
                <div>
                    <span class="status-badge ${m.badge}" style="position:static;margin-bottom:var(--space-3)"><span class="status-dot"></span> ${r.statusLabel}</span>
                    <h1 class="page-title" style="margin-bottom:var(--space-2)">${r.name}</h1>
                    <p class="page-lead">${r.summary}</p>
                    <div class="detail-meta-row"><span><strong>Cuisine:</strong> ${r.cuisine}</span><span>•</span><span><strong>Location:</strong> ${r.area}</span></div>
                    <div class="trust-badges-row">
                        <div class="fssai-badge-card ${m.fssai}"><span class="fssai-emblem">🛡</span><div class="fssai-info"><span class="fssai-title">FSSAI ${r.certLabel}</span><span class="fssai-number">${r.fssaiId}</span></div></div>
                        <div class="fssai-badge-card ${m.fssai}"><span class="fssai-emblem">🏅</span><div class="fssai-info"><span class="fssai-title">HACCP ${r.status === "verified" ? "Certified" : "Review Due"}</span><span class="fssai-number">Hazard &amp; CCP Check</span></div></div>
                    </div>
                </div>
                <div class="score-circle-card"><div class="score-circle-value ${m.text}">${r.score}</div><div class="score-circle-label">Out of 100</div><div style="margin-top:var(--space-3)"><span class="cert-tag ${m.cert}">Cert: ${r.certLabel}</span></div></div>
            </div>
            <div class="kitchen-gallery-section"><h2 style="font-size:1.25rem">Kitchen Inspection Photos</h2><div class="kitchen-gallery">${PHOTOS.map((p) => `<figure class="kitchen-photo-card"><img class="kitchen-photo-img" src="${p.url}" alt="${p.caption}"><figcaption class="kitchen-photo-caption"><span>${p.caption}</span><span class="kitchen-photo-tag">${p.tag}</span></figcaption></figure>`).join("")}</div></div>
            <div class="tabs-nav"><button type="button" class="tab-btn active" data-tab="t1">Score Breakdown</button><button type="button" class="tab-btn" data-tab="t2">Checklist</button><button type="button" class="tab-btn" data-tab="t3">Audit History</button></div>
            <div id="t1" class="tab-panel active"><div class="breakdown-list">${["Cooking Surfaces", "Cold Storage", "Pest Control", "Staff Hygiene"].map((l) => `<div><div class="breakdown-item-head"><span>${l}</span><strong>${r.score} / 100</strong></div><div class="meter-track"><div class="meter-fill ${m.fill}" style="width:${r.score}%"></div></div></div>`).join("")}</div></div>
            <div id="t2" class="tab-panel"><div class="checklist-items">${checks.map(([txt, st]) => `<div class="checklist-row"><span>${txt}</span><span class="cert-tag ${st === "pass" ? "cert-valid" : st === "warn" ? "tag-orange" : "cert-expired"}">${st.toUpperCase()}</span></div>`).join("")}</div></div>
            <div id="t3" class="tab-panel"><div class="timeline-list"><div class="timeline-item"><strong>${r.lastInspected} — Score ${r.score}/100</strong><p style="color:var(--text-muted)">Latest official audit (${r.statusLabel})</p></div></div></div>
        </div>
        <div class="detail-layout">
            <div class="surface-card"><h2 style="font-size:1.35rem;margin-bottom:8px">Pre-Order Safety Check</h2><p style="color:var(--text-muted);margin-bottom:var(--space-5)">${r.status === "verified" ? "Verified within 90 days." : "Outdated record or safety alert active."}</p><div style="display:flex;flex-wrap:wrap;gap:12px"><a href="order.html?id=${r.id}" class="btn btn-primary">Order Food Now</a><button type="button" class="btn btn-outline" id="orderCheckBtn">Simulate Safety Check</button><a href="contact.html?subject=report&restaurant=${encodeURIComponent(r.name)}" class="btn btn-outline">Report Issue</a></div></div>
            <div class="surface-card"><h2 style="font-size:1.35rem;margin-bottom:8px">Snapshot</h2><dl class="record-details" style="margin-bottom:var(--space-4)"><div class="record-row"><dt>Last Inspected</dt><dd>${r.lastInspected}</dd></div><div class="record-row"><dt>Days Since Audit</dt><dd>${r.daysAgo} days</dd></div></dl><a href="explore.html" class="btn btn-outline-sm" style="width:100%">← Back to Directory</a></div>
        </div>`;

    root.querySelectorAll(".tab-btn").forEach((b) => b.onclick = () => {
        root.querySelectorAll(".tab-btn,.tab-panel").forEach((el) => el.classList.remove("active"));
        b.classList.add("active");
        $(b.dataset.tab).classList.add("active");
    });
    $("orderCheckBtn").onclick = () => {
        if (r.status === "verified") return toast("Verified Safe! Ready to order.");
        $("modalTitle").textContent = "Safety Warning";
        $("modalDesc").textContent = `${r.name} scored ${r.score}/100 (${r.daysAgo} days ago). Proceed anyway?`;
        $("orderWarningModal").classList.add("open");
    };
    $("modalCancelBtn")?.addEventListener("click", () => $("orderWarningModal").classList.remove("open"));
    $("modalProceedBtn")?.addEventListener("click", () => { $("orderWarningModal").classList.remove("open"); toast("Order acknowledged."); });
}

// 4. Order Food & Cart (order.html)
function initOrder() {
    const root = $("orderPageRoot");
    if (!root) return;
    const r = findRest(new URLSearchParams(location.search).get("id") || readLS("safebite_cart", {}).restaurantId), m = theme(r.status), menu = getMenu(r.id);
    let cat = "all", veg = false, q = "";

    root.innerHTML = `
        <div class="surface-card" style="margin-bottom:var(--space-6);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:var(--space-4)">
            <div><span class="status-badge ${m.badge}" style="position:static;margin-bottom:8px"><span class="status-dot"></span> ${r.statusLabel} • ${r.score}/100</span><h1 class="page-title" style="margin-bottom:4px">${r.name}</h1><p style="color:var(--text-muted)">${r.cuisine} • ${r.area}</p></div>
            <select id="orderRestSwitcher" class="sort-select">${RESTAURANTS.map((x) => `<option value="${x.id}" ${x.id === r.id ? "selected" : ""}>${x.name} (${x.score}/100)</option>`).join("")}</select>
        </div>
        <div class="form-alert ${r.status === "verified" ? "form-alert-success" : "form-alert-error"} show" style="margin-bottom:var(--space-6)">${r.status === "verified" ? `✔ Verified Safe (${r.score}/100) — Last inspected ${r.lastInspected}.` : `⚠ ${r.statusLabel} (${r.score}/100) — <a href="restaurant.html?id=${r.id}" style="text-decoration:underline">View Safety Report</a>.`}</div>
        <div class="order-layout">
            <div>
                <div class="menu-toolbar">
                    <div class="quick-pills" id="menuCatPills">${["all", ...new Set(menu.map((i) => i.cat))].map((c) => `<button type="button" class="pill-btn ${c === "all" ? "active" : ""}" data-cat="${c}">${c === "all" ? "All" : c}</button>`).join("")}</div>
                    <div style="display:flex;gap:10px;align-items:center"><label class="veg-toggle-label"><input type="checkbox" id="vegToggle" style="accent-color:var(--safe)"> Veg Only</label><input type="search" id="dishSearch" class="form-control" placeholder="Search dishes..." style="width:170px;padding:8px"></div>
                </div>
                <div id="menuList" class="menu-list"></div>
            </div>
            <aside class="surface-card cart-card" id="cartBox"></aside>
        </div>`;

    const draw = () => {
        const cart = readLS("safebite_cart", { restaurantId: r.id, items: {}, promo: "" });
        const list = menu.filter((i) => (cat === "all" || i.cat === cat) && (!veg || i.veg) && (!q || i.name.toLowerCase().includes(q)));
        $("menuList").innerHTML = list.map((i) => {
            const qty = cart.restaurantId === r.id ? (cart.items[i.id] || 0) : 0;
            return `<article class="menu-item-card"><div class="menu-item-info"><span class="diet-dot ${i.veg ? "" : "non-veg"}"></span><h3 class="menu-item-title">${i.name}</h3><p class="menu-item-price">₹${i.price}</p><p class="menu-item-desc">${i.desc}</p></div><div class="menu-item-media"><img class="menu-item-img" src="${i.img}" alt="${i.name}">${qty ? `<div class="qty-control"><button class="qty-btn" data-d="${i.id}" data-v="-1">−</button><span class="qty-val">${qty}</span><button class="qty-btn" data-d="${i.id}" data-v="1">+</button></div>` : `<button class="add-dish-btn" data-d="${i.id}" data-v="1">+ ADD</button>`}</div></article>`;
        }).join("") || `<div class="empty-state"><h3>No dishes matched</h3></div>`;

        $("menuList").querySelectorAll("[data-d]").forEach((b) => b.onclick = () => {
            let c = readLS("safebite_cart", { restaurantId: r.id, items: {}, promo: "" });
            if (c.restaurantId !== r.id && Object.keys(c.items).length) c = { restaurantId: r.id, items: {}, promo: "" };
            c.restaurantId = r.id;
            const n = (c.items[b.dataset.d] || 0) + Number(b.dataset.v);
            n <= 0 ? delete c.items[b.dataset.d] : (c.items[b.dataset.d] = n);
            saveLS("safebite_cart", c);
            initHeader();
            draw();
        });

        const entries = (cart.restaurantId === r.id ? Object.entries(cart.items) : []).map(([id, qty]) => ({ d: menu.find((x) => x.id === id), qty })).filter((x) => x.d);
        if (!entries.length) return ($("cartBox").innerHTML = `<h2>Your Cart</h2><p style="color:var(--text-muted);margin:8px 0 16px">Add dishes from ${r.name}.</p><a href="orders.html" class="btn btn-outline-sm" style="width:100%">View Orders</a>`);
        const sub = entries.reduce((s, e) => s + e.d.price * e.qty, 0), tax = Math.round(sub * 0.05), disc = cart.promo === "SAFEBITE20" ? Math.round(sub * 0.2) : 0, tot = sub + 29 + tax - disc;
        $("cartBox").innerHTML = `<div style="display:flex;justify-content:space-between"><h2>Your Cart</h2><button id="clrCart" style="background:none;border:none;color:var(--primary);font-weight:700;cursor:pointer">Clear</button></div><div class="cart-items-list">${entries.map((e) => `<div class="cart-row"><span>${e.d.name} × ${e.qty}</span><strong>₹${e.d.price * e.qty}</strong></div>`).join("")}</div><div style="display:flex;gap:8px;margin-bottom:12px"><input id="promoIn" class="form-control" placeholder="Promo: SAFEBITE20" value="${cart.promo || ""}" style="padding:8px"><button id="promoBtn" class="btn btn-outline-sm">Apply</button></div><div class="bill-rows"><div class="bill-row"><span>Subtotal</span><span>₹${sub}</span></div><div class="bill-row"><span>Delivery</span><span>₹29</span></div><div class="bill-row"><span>GST (5%)</span><span>₹${tax}</span></div>${disc ? `<div class="bill-row" style="color:var(--safe);font-weight:700"><span>Promo</span><span>−₹${disc}</span></div>` : ""}</div><div class="bill-total"><span>To Pay</span><span>₹${tot}</span></div><button id="goCheckout" class="btn btn-primary btn-lg" style="width:100%">Proceed to Checkout →</button>`;

        $("clrCart").onclick = () => { saveLS("safebite_cart", { restaurantId: r.id, items: {} }); initHeader(); draw(); };
        $("promoBtn").onclick = () => { const c = readLS("safebite_cart", {}); c.promo = $("promoIn").value.trim().toUpperCase() === "SAFEBITE20" ? "SAFEBITE20" : ""; saveLS("safebite_cart", c); toast(c.promo ? "20% off applied!" : "Try SAFEBITE20"); draw(); };
        $("goCheckout").onclick = () => {
            if (r.status === "verified" || !$("orderWarningModal")) return (location.href = "checkout.html");
            $("modalTitle").textContent = "Safety Warning";
            $("modalDesc").textContent = `${r.name} scored ${r.score}/100. Continue to checkout?`;
            $("orderWarningModal").classList.add("open");
        };
    };

    $("orderRestSwitcher").onchange = (e) => (location.href = "order.html?id=" + e.target.value);
    $("vegToggle").onchange = (e) => { veg = e.target.checked; draw(); };
    $("dishSearch").oninput = (e) => { q = e.target.value.trim().toLowerCase(); draw(); };
    document.querySelectorAll("#menuCatPills .pill-btn").forEach((b) => b.onclick = () => { cat = b.dataset.cat; document.querySelectorAll("#menuCatPills .pill-btn").forEach((x) => x.classList.remove("active")); b.classList.add("active"); draw(); });
    $("modalCancelBtn")?.addEventListener("click", () => $("orderWarningModal")?.classList.remove("open"));
    $("modalProceedBtn")?.addEventListener("click", () => (location.href = "checkout.html"));
    draw();
}

// 5. Checkout & Orders (checkout.html, orders.html)
function initCheckoutAndOrders() {
    const co = $("checkoutPageRoot"), ord = $("ordersPageRoot");
    if (co) {
        const cart = readLS("safebite_cart", { items: {} }), r = RESTAURANTS.find((x) => x.id === cart.restaurantId), menu = r ? getMenu(r.id) : [];
        const entries = r ? Object.entries(cart.items).map(([id, qty]) => ({ d: menu.find((x) => x.id === id), qty })).filter((x) => x.d) : [];
        if (!entries.length) return (co.innerHTML = `<div class="surface-card" style="max-width:520px;margin:0 auto;text-align:center"><h2>Your Cart is Empty</h2><a href="order.html" class="btn btn-primary" style="margin-top:16px">Browse Menus</a></div>`);
        const sub = entries.reduce((s, e) => s + e.d.price * e.qty, 0), tot = sub + 29 + Math.round(sub * 0.05) - (cart.promo === "SAFEBITE20" ? Math.round(sub * 0.2) : 0);
        co.innerHTML = `<div class="order-layout"><div class="surface-card"><h1 class="page-title" style="font-size:1.8rem;margin-bottom:20px">Delivery &amp; Payment</h1><form id="coForm" class="form-stack"><div class="grid-2"><div class="form-field"><label>Name</label><input id="coName" class="form-control" value="${readLS("safebite_user", {})?.name || ""}" required></div><div class="form-field"><label>Phone</label><input id="coPhone" class="form-control" placeholder="10-digit phone" required></div></div><div class="form-field"><label>Address</label><textarea id="coAddr" class="form-control" required></textarea></div><div class="payment-options"><label class="payment-option"><input type="radio" name="pay" value="UPI" checked> UPI</label><label class="payment-option"><input type="radio" name="pay" value="Card"> Card</label><label class="payment-option"><input type="radio" name="pay" value="COD"> COD</label></div><button class="btn btn-primary btn-lg">Place Order • ₹${tot}</button></form></div><aside class="surface-card cart-card"><h2>Summary (${r.name})</h2><div class="cart-items-list">${entries.map((e) => `<div class="cart-row"><span>${e.d.name} × ${e.qty}</span><strong>₹${e.d.price * e.qty}</strong></div>`).join("")}</div><div class="bill-total"><span>Total</span><span>₹${tot}</span></div></aside></div>`;
        $("coForm").onsubmit = (e) => {
            e.preventDefault();
            if ($("coPhone").value.replace(/\D/g, "").length !== 10) return toast("Enter a valid 10-digit phone.");
            const orders = readLS("safebite_orders", []);
            orders.unshift({ id: "SB-" + Math.floor(100000 + Math.random() * 900000), restId: r.id, restName: r.name, score: r.score, items: entries.map((x) => `${x.d.name} × ${x.qty}`), total: tot, pay: document.querySelector('input[name="pay"]:checked').value, step: 1 });
            saveLS("safebite_orders", orders);
            saveLS("safebite_cart", { items: {} });
            location.href = "orders.html";
        };
    }

    if (ord) {
        const steps = ["Confirmed", "Preparing", "Out for Delivery", "Delivered"];
        const draw = () => {
            const orders = readLS("safebite_orders", []);
            if (!orders.length) return (ord.innerHTML = `<div class="surface-card" style="max-width:520px;margin:0 auto;text-align:center"><h2>No Orders Yet</h2><a href="order.html" class="btn btn-primary" style="margin-top:16px">Order Food</a></div>`);
            const a = orders[0];
            ord.innerHTML = `<div class="surface-card" style="margin-bottom:24px"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px"><div><span class="section-kicker">Order ${a.id}</span><h1>${a.restName}</h1><p style="color:var(--text-muted)">Hygiene: ${a.score}/100 • Paid via ${a.pay}</p></div><div>${a.step < 4 ? `<button id="advBtn" class="btn btn-primary">Simulate Next Step</button>` : `<span class="cert-tag cert-valid">✔ Delivered</span>`}</div></div><div class="tracker-steps">${steps.map((l, i) => `<div class="tracker-step ${i + 1 < a.step ? "done" : i + 1 === a.step ? "current" : ""}"><div class="tracker-dot">${i + 1 < a.step ? "✓" : i + 1}</div><strong>${l}</strong></div>`).join("")}</div><p><strong>Items:</strong> ${a.items.join(", ")} — <strong>₹${a.total}</strong></p></div>${orders.length > 1 ? `<div class="surface-card"><h3>Past Orders</h3><div class="checklist-items">${orders.slice(1).map((o) => `<div class="checklist-row"><span>${o.id} • ${o.restName}</span><strong>₹${o.total}</strong></div>`).join("")}</div></div>` : ""}`;
            if ($("advBtn")) $("advBtn").onclick = () => { orders[0].step++; saveLS("safebite_orders", orders); draw(); };
        };
        draw();
    }
}

// 6. Auth (login.html, signup.html) & Owner Portal
function initAuthAndOwner() {
    document.querySelectorAll(".password-toggle").forEach((b) => b.onclick = () => {
        const i = b.previousElementSibling;
        i.type = i.type === "password" ? "text" : "password";
        b.textContent = i.type === "password" ? "Show" : "Hide";
    });

    let role = new URLSearchParams(location.search).get("role") === "owner" ? "owner" : "user";
    const bindTabs = (sel, boxId) => {
        const tabs = document.querySelectorAll(sel);
        if (!tabs.length) return;
        const set = (r) => { role = r; tabs.forEach((t) => t.classList.toggle("active", t.dataset.role === r)); $(boxId)?.classList.toggle("show", r === "owner"); };
        tabs.forEach((t) => (t.onclick = () => set(t.dataset.role)));
        set(role);
    };

    if ($("loginForm")) {
        bindTabs("#loginRoleTabs .role-tab", "loginOwnerFields");
        $("demoFillBtn").onclick = () => {
            if (role === "owner") { $("loginRestaurantSelect").value = "green-leaf-kitchen"; $("loginOwnerName").value = "Arjun Mehta"; $("loginEmail").value = "arjun@greenleaf.demo"; $("loginPassword").value = "OwnerSafe2026!"; }
            else { $("loginEmail").value = "ananya@safebite.demo"; $("loginPassword").value = "SafeBite2026!"; }
        };
        $("loginForm").onsubmit = (e) => {
            e.preventDefault();
            const em = $("loginEmail").value.trim(), r = findRest($("loginRestaurantSelect")?.value);
            saveLS("safebite_user", role === "owner" ? { role: "owner", name: $("loginOwnerName").value.trim() || "Owner", restaurantId: r.id, restaurantName: r.name, email: em } : { role: "user", name: em.split("@")[0], email: em });
            location.href = role === "owner" ? "owner-dashboard.html" : "explore.html";
        };
    }

    if ($("signupForm")) {
        bindTabs("#signupRoleTabs .role-tab", "signupOwnerFields");
        $("signupForm").onsubmit = (e) => {
            e.preventDefault();
            const nm = $("signupName").value.trim(), rn = $("signupRestaurantName")?.value.trim() || "My Kitchen";
            saveLS("safebite_user", role === "owner" ? { role: "owner", name: nm, restaurantId: rn.toLowerCase().replace(/[^a-z0-9]+/g, "-"), restaurantName: rn, fssaiId: $("signupFssai")?.value.trim() || "FSSAI-11226334009001" } : { role: "user", name: nm, email: $("signupEmail").value.trim() });
            location.href = role === "owner" ? "owner-dashboard.html" : "explore.html";
        };
    }

    const dash = $("ownerDashboardRoot"), insp = $("ownerInspectionsRoot"), media = $("ownerMediaRoot");
    if (!dash && !insp && !media) return;
    const root = dash || insp || media, user = readLS("safebite_user", null);
    if (user?.role !== "owner") return (root.innerHTML = `<div class="surface-card" style="max-width:540px;margin:0 auto;text-align:center"><h2>Restaurant Owner Access Only</h2><p style="color:var(--text-muted);margin:12px 0 20px">Please log in as a restaurant owner.</p><a href="login.html?role=owner" class="btn btn-primary">Owner Login</a></div>`);

    const r = findRest(user.restaurantId);
    const hdr = (p) => `<div class="surface-card" style="margin-bottom:24px"><span class="section-kicker">Owner Portal</span><h1>${user.restaurantName}</h1><p style="color:var(--text-muted)">Owner: ${user.name} • ${user.fssaiId || r.fssaiId}</p><nav class="owner-subnav"><a href="owner-dashboard.html" class="${p === "d" ? "active" : ""}">Overview</a><a href="owner-inspections.html" class="${p === "i" ? "active" : ""}">Inspections</a><a href="owner-kitchen-media.html" class="${p === "m" ? "active" : ""}">Kitchen Photos</a></nav></div>`;

    if (dash) {
        dash.innerHTML = `${hdr("d")}<div class="owner-metric-grid"><div class="stat-card"><p class="stat-number">${r.score}/100</p><p class="stat-label">Hygiene Score</p></div><div class="stat-card"><p class="stat-number">${r.statusLabel}</p><p class="stat-label">Badge</p></div><div class="stat-card"><p class="stat-number">${Math.max(0, 90 - r.daysAgo)}d</p><p class="stat-label">Validity Left</p></div><div class="stat-card"><p class="stat-number">${r.certLabel}</p><p class="stat-label">FSSAI</p></div></div><div class="surface-card"><button id="reqBtn" class="btn btn-primary">Request Official Re-Inspection</button></div>`;
        $("reqBtn").onclick = () => toast("Re-inspection scheduled for " + user.restaurantName);
    }
    if (insp) {
        insp.innerHTML = `${hdr("i")}<div class="surface-card"><h2 style="margin-bottom:16px">Cold Storage &amp; Self-Audit</h2><form id="aForm" class="form-stack"><input id="aTemp" class="form-control" value="3.4°C" placeholder="Chiller Temp"><textarea id="aNotes" class="form-control">All prep counters sanitized.</textarea><button class="btn btn-primary">Save Compliance Log</button></form></div>`;
        $("aForm").onsubmit = (e) => { e.preventDefault(); toast("Compliance log saved!"); };
    }
    if (media) {
        const k = "safebite_owner_photos_" + r.id;
        const draw = () => ($("oGrid").innerHTML = readLS(k, []).concat(PHOTOS).map((p) => `<figure class="kitchen-photo-card"><img class="kitchen-photo-img" src="${p.url}" alt="${p.caption}"><figcaption class="kitchen-photo-caption"><span>${p.caption}</span><span class="kitchen-photo-tag">${p.tag}</span></figcaption></figure>`).join(""));
        media.innerHTML = `${hdr("m")}<div class="surface-card" style="margin-bottom:24px"><form id="pForm" class="form-stack"><div class="grid-3"><input id="pUrl" class="form-control" value="${PHOTOS[0].url}" required><input id="pCap" class="form-control" placeholder="Caption" required><input id="pTag" class="form-control" value="Verified" required></div><button class="btn btn-primary">Add Kitchen Photo</button></form></div><div class="surface-card"><div id="oGrid" class="kitchen-gallery"></div></div>`;
        draw();
        $("pForm").onsubmit = (e) => { e.preventDefault(); const l = readLS(k, []); l.unshift({ url: $("pUrl").value, caption: $("pCap").value, tag: $("pTag").value }); saveLS(k, l); toast("Photo added!"); draw(); };
    }
}

// 7. Simulator, Contact & Newsletter
function initExtras() {
    if ($("daysSinceRange")) {
        const up = () => {
            const d = Number($("daysSinceRange").value);
            $("simDaysValue").textContent = d + " days";
            $("simResult").innerHTML = d <= 90 ? `<span class="status-badge badge-green" style="position:static">Verified Safe</span>` : d <= 180 ? `<span class="status-badge badge-orange" style="position:static">Inspection Due</span>` : `<span class="status-badge badge-red" style="position:static">Safety Alert</span>`;
        };
        $("daysSinceRange").oninput = up;
        up();
    }
    if ($("contactReportForm")) {
        $("contactReportForm").onsubmit = (e) => { e.preventDefault(); $("contactSuccess")?.classList.add("show"); $("contactReportForm").reset(); toast("Report submitted!"); };
    }
    if ($("communitySubscribeForm")) {
        $("communitySubscribeForm").onsubmit = (e) => { e.preventDefault(); $("communitySuccess")?.classList.add("show"); $("communitySubscribeForm").reset(); toast("Subscribed!"); };
    }
}

document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    initExplore();
    initDetail();
    initOrder();
    initCheckoutAndOrders();
    initAuthAndOwner();
    initExtras();
});
