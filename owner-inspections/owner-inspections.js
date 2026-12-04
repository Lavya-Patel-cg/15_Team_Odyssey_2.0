/* Owner Inspections & Compliance Page Logic */
document.addEventListener("DOMContentLoaded", () => {
    const insp = $("ownerInspectionsRoot");
    if (!insp) return;
    const user = readLS("safebite_user", null);
    if (user?.role !== "owner") {
        insp.innerHTML = `<div class="surface-card" style="max-width:540px;margin:0 auto;text-align:center"><h2>Restaurant Owner Access Only</h2><p style="color:var(--text-muted);margin:12px 0 20px">Please log in as a restaurant owner.</p><a href="../login/login.html?role=owner" class="btn btn-primary">Owner Login</a></div>`;
        return;
    }

    const r = findRest(user.restaurantId);
    insp.innerHTML = `
        <div class="surface-card" style="margin-bottom:24px">
            <span class="section-kicker">Owner Portal</span>
            <h1>${user.restaurantName}</h1>
            <p style="color:var(--text-muted)">Owner: ${user.name} • ${user.fssaiId || r.fssaiId}</p>
            <nav class="owner-subnav">
                <a href="../owner-dashboard/owner-dashboard.html">Overview</a>
                <a href="owner-inspections.html" class="active">Inspections</a>
                <a href="../owner-kitchen-media/owner-kitchen-media.html">Kitchen Photos</a>
            </nav>
        </div>
        <div class="surface-card">
            <h2 style="margin-bottom:16px">Cold Storage &amp; Self-Audit</h2>
            <form id="aForm" class="form-stack">
                <input id="aTemp" class="form-control" value="3.4°C" placeholder="Chiller Temp">
                <textarea id="aNotes" class="form-control">All prep counters sanitized.</textarea>
                <button class="btn btn-primary">Save Compliance Log</button>
            </form>
        </div>`;
    $("aForm").onsubmit = (e) => { e.preventDefault(); toast("Compliance log saved!"); };
});
