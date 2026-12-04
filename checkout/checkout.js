/* Checkout Page Logic */
document.addEventListener("DOMContentLoaded", () => {
    const co = $("checkoutPageRoot");
    if (!co) return;

    const cart = readLS("safebite_cart", { items: {} }), r = RESTAURANTS.find((x) => x.id === cart.restaurantId), menu = r ? getMenu(r.id) : [];
    const entries = r ? Object.entries(cart.items).map(([id, qty]) => ({ d: menu.find((x) => x.id === id), qty })).filter((x) => x.d) : [];
    if (!entries.length) return (co.innerHTML = `<div class="surface-card" style="max-width:520px;margin:0 auto;text-align:center"><h2>Your Cart is Empty</h2><a href="../order/order.html" class="btn btn-primary" style="margin-top:16px">Browse Menus</a></div>`);

    const sub = entries.reduce((s, e) => s + e.d.price * e.qty, 0), tot = sub + 29 + Math.round(sub * 0.05) - (cart.promo === "SAFEBITE20" ? Math.round(sub * 0.2) : 0);
    co.innerHTML = `<div class="order-layout"><div class="surface-card"><h1 class="page-title" style="font-size:1.8rem;margin-bottom:20px">Delivery &amp; Payment</h1><form id="coForm" class="form-stack"><div class="grid-2"><div class="form-field"><label>Name</label><input id="coName" class="form-control" value="${readLS("safebite_user", {})?.name || ""}" required></div><div class="form-field"><label>Phone</label><input id="coPhone" class="form-control" placeholder="10-digit phone" required></div></div><div class="form-field"><label>Address</label><textarea id="coAddr" class="form-control" required></textarea></div><div class="payment-options"><label class="payment-option"><input type="radio" name="pay" value="UPI" checked> UPI</label><label class="payment-option"><input type="radio" name="pay" value="Card"> Card</label><label class="payment-option"><input type="radio" name="pay" value="COD"> COD</label></div><button class="btn btn-primary btn-lg">Place Order • ₹${tot}</button></form></div><aside class="surface-card cart-card"><h2>Summary (${r.name})</h2><div class="cart-items-list">${entries.map((e) => `<div class="cart-row"><span>${e.d.name} × ${e.qty}</span><strong>₹${e.d.price * e.qty}</strong></div>`).join("")}</div><div class="bill-total"><span>Total</span><span>₹${tot}</span></div></aside></div>`;

    $("coForm").onsubmit = (e) => {
        e.preventDefault();
        if ($("coPhone").value.replace(/\D/g, "").length !== 10) return toast("Enter a valid 10-digit phone.");
        const orders = readLS("safebite_orders", []);
        orders.unshift({ id: "SB-" + Math.floor(100000 + Math.random() * 900000), restId: r.id, restName: r.name, score: r.score, items: entries.map((x) => `${x.d.name} × ${x.qty}`), total: tot, pay: document.querySelector('input[name="pay"]:checked').value, step: 1 });
        saveLS("safebite_orders", orders);
        saveLS("safebite_cart", { items: {} });
        location.href = "../orders/orders.html";
    };
});
