/* Restaurant Safety Report Page Logic */
document.addEventListener("DOMContentLoaded", () => {
    const root = $("restaurantReportRoot");
    if (!root) return;

    const r = findRest(new URLSearchParams(location.search).get("id"));
    const m = theme(r.status);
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
            <div class="surface-card"><h2 style="font-size:1.35rem;margin-bottom:8px">Pre-Order Safety Check</h2><p style="color:var(--text-muted);margin-bottom:var(--space-5)">${r.status === "verified" ? "Verified within 90 days." : "Outdated record or safety alert active."}</p><div style="display:flex;flex-wrap:wrap;gap:12px"><a href="../order/order.html?id=${r.id}" class="btn btn-primary">Order Food Now</a><button type="button" class="btn btn-outline" id="orderCheckBtn">Simulate Safety Check</button><a href="../contact/contact.html?subject=report&restaurant=${encodeURIComponent(r.name)}" class="btn btn-outline">Report Issue</a></div></div>
            <div class="surface-card"><h2 style="font-size:1.35rem;margin-bottom:8px">Snapshot</h2><dl class="record-details" style="margin-bottom:var(--space-4)"><div class="record-row"><dt>Last Inspected</dt><dd>${r.lastInspected}</dd></div><div class="record-row"><dt>Days Since Audit</dt><dd>${r.daysAgo} days</dd></div></dl><a href="../explore/explore.html" class="btn btn-outline-sm" style="width:100%">← Back to Directory</a></div>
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
});
