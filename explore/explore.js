/* Explore Restaurants Directory Logic */
document.addEventListener("DOMContentLoaded", () => {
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
            return `<article class="restaurant-card ${m.card}"><div class="card-media"><img class="food-art" src="${r.img}" alt="${r.name}" loading="lazy"><span class="status-badge ${m.badge}"><span class="status-dot"></span> ${r.statusLabel}</span><span class="score-pill ${m.pill}">${r.score}/100</span></div><div class="card-body"><div class="card-head"><h3 class="restaurant-name">${r.name}</h3><p class="cuisine-type">${r.cuisine} • ${r.area}</p></div><div class="hygiene-meter"><div class="meter-row"><span>Hygiene Score</span><strong class="${m.text}">${r.score} / 100</strong></div><div class="meter-track"><div class="meter-fill ${m.fill}" style="width:${r.score}%"></div></div></div><dl class="record-details"><div class="record-row"><dt>Last Inspection</dt><dd>${r.lastInspected}</dd></div><div class="record-row"><dt>Certificate</dt><dd><span class="cert-tag ${m.cert}">${r.certLabel}</span></dd></div></dl><div style="display:flex;gap:8px;margin-top:auto"><a href="../order/order.html?id=${r.id}" class="btn btn-primary" style="flex:1;padding:10px;font-size:.86rem">Order Food</a><a href="../restaurant/restaurant.html?id=${r.id}" class="btn ${m.btn}" style="flex:1;padding:10px;font-size:.86rem">Safety Report</a></div></div></article>`;
        }).join("") : `<div class="empty-state"><h3>No kitchens found</h3><button type="button" class="btn btn-primary" onclick="location.href='explore.html'">Reset</button></div>`;
    }

    $("directoryFilterForm").onsubmit = (e) => { e.preventDefault(); render(); };
    ["restaurant-search", "filter-score", "filter-status", "filter-date", "filter-cert", "sortOrder"].forEach((id) => $(id).oninput = render);
    document.querySelectorAll(".pill-btn[data-status-pill]").forEach((b) => b.onclick = () => { $("filter-status").value = b.dataset.statusPill; render(); });
    $("resetFiltersBtn").onclick = () => (location.href = "explore.html");
    render();
});
