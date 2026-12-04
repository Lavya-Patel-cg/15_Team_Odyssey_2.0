/* Owner Dashboard Page Logic */
document.addEventListener("DOMContentLoaded", () => {
    const dash = $("ownerDashboardRoot");
    if (!dash) return;
    const user = readLS("safebite_user", null);
    if (user?.role !== "owner") {
        dash.innerHTML = `<div class="surface-card" style="max-width:540px;margin:0 auto;text-align:center"><h2>Restaurant Owner Access Only</h2><p style="color:var(--text-muted);margin:12px 0 20px">Please log in as a restaurant owner.</p><a href="../login/login.html?role=owner" class="btn btn-primary">Owner Login</a></div>`;
        return;
    }

    const r = findRest(user.restaurantId);
    dash.innerHTML = `
        <div class="surface-card" style="margin-bottom:24px">
            <span class="section-kicker">Owner Portal</span>
            <h1>${user.restaurantName}</h1>
            <p style="color:var(--text-muted)">Owner: ${user.name} • ${user.fssaiId || r.fssaiId}</p>
            <nav class="owner-subnav">
                <a href="owner-dashboard.html" class="active">Overview</a>
                <a href="../owner-inspections/owner-inspections.html">Inspections</a>
                <a href="../owner-kitchen-media/owner-kitchen-media.html">Kitchen Photos</a>
            </nav>
        </div>
        <div class="owner-metric-grid">
            <div class="stat-card"><p class="stat-number">${r.score}/100</p><p class="stat-label">Hygiene Score</p></div>
            <div class="stat-card"><p class="stat-number">${r.statusLabel}</p><p class="stat-label">Badge</p></div>
            <div class="stat-card"><p class="stat-number">${Math.max(0, 90 - r.daysAgo)}d</p><p class="stat-label">Validity Left</p></div>
            <div class="stat-card"><p class="stat-number">${r.certLabel}</p><p class="stat-label">FSSAI</p></div>
        </div>
        <div class="surface-card"><button id="reqBtn" class="btn btn-primary">Request Official Re-Inspection</button></div>`;
    $("reqBtn").onclick = () => toast("Re-inspection scheduled for " + user.restaurantName);
});
