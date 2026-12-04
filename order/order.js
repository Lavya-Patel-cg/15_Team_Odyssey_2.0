/* Food Menu & Cart Page Logic */
document.addEventListener("DOMContentLoaded", () => {
    const root = $("orderPageRoot");
    if (!root) return;

    const r = findRest(new URLSearchParams(location.search).get("id") || readLS("safebite_cart", {}).restaurantId);
    const m = theme(r.status), menu = getMenu(r.id);
    let cat = "all", veg = false, q = "";

    root.innerHTML = `
        <div class="surface-card" style="margin-bottom:var(--space-6);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:var(--space-4)">
            <div><span class="status-badge ${m.badge}" style="position:static;margin-bottom:8px"><span class="status-dot"></span> ${r.statusLabel} • ${r.score}/100</span><h1 class="page-title" style="margin-bottom:4px">${r.name}</h1><p style="color:var(--text-muted)">${r.cuisine} • ${r.area}</p></div>
            <select id="orderRestSwitcher" class="sort-select">${RESTAURANTS.map((x) => `<option value="${x.id}" ${x.id === r.id ? "selected" : ""}>${x.name} (${x.score}/100)</option>`).join("")}</select>
        </div>
        <div class="form-alert ${r.status === "verified" ? "form-alert-success" : "form-alert-error"} show" style="margin-bottom:var(--space-6)">${r.status === "verified" ? `✔ Verified Safe (${r.score}/100) — Last inspected ${r.lastInspected}.` : `⚠ ${r.statusLabel} (${r.score}/100) — <a href="../restaurant/restaurant.html?id=${r.id}" style="text-decoration:underline">View Safety Report</a>.`}</div>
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
        if (!entries.length) return ($("cartBox").innerHTML = `<h2>Your Cart</h2><p style="color:var(--text-muted);margin:8px 0 16px">Add dishes from ${r.name}.</p><a href="../orders/orders.html" class="btn btn-outline-sm" style="width:100%">View Orders</a>`);
        const sub = entries.reduce((s, e) => s + e.d.price * e.qty, 0), tax = Math.round(sub * 0.05), disc = cart.promo === "SAFEBITE20" ? Math.round(sub * 0.2) : 0, tot = sub + 29 + tax - disc;
        $("cartBox").innerHTML = `<div style="display:flex;justify-content:space-between"><h2>Your Cart</h2><button id="clrCart" style="background:none;border:none;color:var(--primary);font-weight:700;cursor:pointer">Clear</button></div><div class="cart-items-list">${entries.map((e) => `<div class="cart-row"><span>${e.d.name} × ${e.qty}</span><strong>₹${e.d.price * e.qty}</strong></div>`).join("")}</div><div style="display:flex;gap:8px;margin-bottom:12px"><input id="promoIn" class="form-control" placeholder="Promo: SAFEBITE20" value="${cart.promo || ""}" style="padding:8px"><button id="promoBtn" class="btn btn-outline-sm">Apply</button></div><div class="bill-rows"><div class="bill-row"><span>Subtotal</span><span>₹${sub}</span></div><div class="bill-row"><span>Delivery</span><span>₹29</span></div><div class="bill-row"><span>GST (5%)</span><span>₹${tax}</span></div>${disc ? `<div class="bill-row" style="color:var(--safe);font-weight:700"><span>Promo</span><span>−₹${disc}</span></div>` : ""}</div><div class="bill-total"><span>To Pay</span><span>₹${tot}</span></div><button id="goCheckout" class="btn btn-primary btn-lg" style="width:100%">Proceed to Checkout →</button>`;

        $("clrCart").onclick = () => { saveLS("safebite_cart", { restaurantId: r.id, items: {} }); initHeader(); draw(); };
        $("promoBtn").onclick = () => { const c = readLS("safebite_cart", {}); c.promo = $("promoIn").value.trim().toUpperCase() === "SAFEBITE20" ? "SAFEBITE20" : ""; saveLS("safebite_cart", c); toast(c.promo ? "20% off applied!" : "Try SAFEBITE20"); draw(); };
        $("goCheckout").onclick = () => {
            if (r.status === "verified" || !$("orderWarningModal")) return (location.href = "../checkout/checkout.html");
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
    $("modalProceedBtn")?.addEventListener("click", () => (location.href = "../checkout/checkout.html"));
    draw();
});
