/* =========================================================
   SAFEBITE — Shared Data, Storage Helpers & Header Logic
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

// Resolve root-relative paths cleanly from both index.html and <page>/<page>.html
const pageUrl = (subpath) => (document.body.dataset.root || "..") + "/" + subpath;

function toast(msg) {
    let el = $("safebiteToast") || Object.assign(document.body.appendChild(document.createElement("div")), { id: "safebiteToast", className: "toast" });
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2800);
}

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
            nav.innerHTML = `<a href="${pageUrl("owner-dashboard/owner-dashboard.html")}" class="owner-header-pill">🏪 ${user.restaurantName} • <span style="color:var(--primary)">${user.name}</span></a><button type="button" class="btn btn-primary-sm" id="logoutBtn">Logout</button>`;
        } else {
            nav.innerHTML = `<a href="${pageUrl("explore/explore.html")}" class="btn btn-outline-sm">Hi, ${user.name.split(" ")[0]}</a><button type="button" class="btn btn-primary-sm" id="logoutBtn">Logout</button>`;
        }
        $("logoutBtn").onclick = () => { localStorage.removeItem("safebite_user"); location.href = pageUrl("index.html"); };
    }

    const cart = readLS("safebite_cart", { items: {} });
    const count = Object.values(cart.items || {}).reduce((a, b) => a + b, 0);
    $("headerCartPill")?.remove();
    if (count > 0) {
        const pill = document.createElement("a");
        pill.id = "headerCartPill";
        pill.className = "cart-nav-pill";
        pill.href = pageUrl("order/order.html?id=" + (cart.restaurantId || "green-leaf-kitchen"));
        pill.innerHTML = `🛒 Cart <span class="cart-count-badge">${count}</span>`;
        nav.prepend(pill);
    }
}

document.addEventListener("DOMContentLoaded", initHeader);
