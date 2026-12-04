/* Order Tracking & History Page Logic */
document.addEventListener("DOMContentLoaded", () => {
    const ord = $("ordersPageRoot");
    if (!ord) return;
    const steps = ["Confirmed", "Preparing", "Out for Delivery", "Delivered"];

    function draw() {
        const orders = readLS("safebite_orders", []);
        if (!orders.length) return (ord.innerHTML = `<div class="surface-card" style="max-width:520px;margin:0 auto;text-align:center"><h2>No Orders Yet</h2><a href="../order/order.html" class="btn btn-primary" style="margin-top:16px">Order Food</a></div>`);
        const a = orders[0];
        ord.innerHTML = `<div class="surface-card" style="margin-bottom:24px"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px"><div><span class="section-kicker">Order ${a.id}</span><h1>${a.restName}</h1><p style="color:var(--text-muted)">Hygiene: ${a.score}/100 • Paid via ${a.pay}</p></div><div>${a.step < 4 ? `<button id="advBtn" class="btn btn-primary">Simulate Next Step</button>` : `<span class="cert-tag cert-valid">✔ Delivered</span>`}</div></div><div class="tracker-steps">${steps.map((l, i) => `<div class="tracker-step ${i + 1 < a.step ? "done" : i + 1 === a.step ? "current" : ""}"><div class="tracker-dot">${i + 1 < a.step ? "✓" : i + 1}</div><strong>${l}</strong></div>`).join("")}</div><p><strong>Items:</strong> ${a.items.join(", ")} — <strong>₹${a.total}</strong></p></div>${orders.length > 1 ? `<div class="surface-card"><h3>Past Orders</h3><div class="checklist-items">${orders.slice(1).map((o) => `<div class="checklist-row"><span>${o.id} • ${o.restName}</span><strong>₹${o.total}</strong></div>`).join("")}</div></div>` : ""}`;
        if ($("advBtn")) $("advBtn").onclick = () => { orders[0].step++; saveLS("safebite_orders", orders); draw(); };
    }
    draw();
});
