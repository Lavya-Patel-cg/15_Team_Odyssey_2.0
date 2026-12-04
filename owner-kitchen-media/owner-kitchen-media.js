/* Owner Kitchen Media Page Logic */
document.addEventListener("DOMContentLoaded", () => {
    const media = $("ownerMediaRoot");
    if (!media) return;
    const user = readLS("safebite_user", null);
    if (user?.role !== "owner") {
        media.innerHTML = `<div class="surface-card" style="max-width:540px;margin:0 auto;text-align:center"><h2>Restaurant Owner Access Only</h2><p style="color:var(--text-muted);margin:12px 0 20px">Please log in as a restaurant owner.</p><a href="../login/login.html?role=owner" class="btn btn-primary">Owner Login</a></div>`;
        return;
    }

    const r = findRest(user.restaurantId), k = "safebite_owner_photos_" + r.id;
    const draw = () => ($("oGrid").innerHTML = readLS(k, []).concat(PHOTOS).map((p) => `<figure class="kitchen-photo-card"><img class="kitchen-photo-img" src="${p.url}" alt="${p.caption}"><figcaption class="kitchen-photo-caption"><span>${p.caption}</span><span class="kitchen-photo-tag">${p.tag}</span></figcaption></figure>`).join(""));

    media.innerHTML = `
        <div class="surface-card" style="margin-bottom:24px">
            <span class="section-kicker">Owner Portal</span>
            <h1>${user.restaurantName}</h1>
            <p style="color:var(--text-muted)">Owner: ${user.name} • ${user.fssaiId || r.fssaiId}</p>
            <nav class="owner-subnav">
                <a href="../owner-dashboard/owner-dashboard.html">Overview</a>
                <a href="../owner-inspections/owner-inspections.html">Inspections</a>
                <a href="owner-kitchen-media.html" class="active">Kitchen Photos</a>
            </nav>
        </div>
        <div class="surface-card" style="margin-bottom:24px">
            <form id="pForm" class="form-stack">
                <div class="grid-3">
                    <input id="pUrl" class="form-control" value="${PHOTOS[0].url}" required>
                    <input id="pCap" class="form-control" placeholder="Caption" required>
                    <input id="pTag" class="form-control" value="Verified" required>
                </div>
                <button class="btn btn-primary">Add Kitchen Photo</button>
            </form>
        </div>
        <div class="surface-card"><div id="oGrid" class="kitchen-gallery"></div></div>`;
    draw();
    $("pForm").onsubmit = (e) => {
        e.preventDefault();
        const l = readLS(k, []);
        l.unshift({ url: $("pUrl").value, caption: $("pCap").value, tag: $("pTag").value });
        saveLS(k, l);
        toast("Photo added!");
        draw();
    };
});
