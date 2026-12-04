/* Login Page Logic */
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".password-toggle").forEach((b) => b.onclick = () => {
        const i = b.previousElementSibling;
        i.type = i.type === "password" ? "text" : "password";
        b.textContent = i.type === "password" ? "Show" : "Hide";
    });

    let role = new URLSearchParams(location.search).get("role") === "owner" ? "owner" : "user";
    const tabs = document.querySelectorAll("#loginRoleTabs .role-tab");
    const setRole = (r) => {
        role = r;
        tabs.forEach((t) => t.classList.toggle("active", t.dataset.role === r));
        $("loginOwnerFields")?.classList.toggle("show", r === "owner");
    };
    tabs.forEach((t) => (t.onclick = () => setRole(t.dataset.role)));
    setRole(role);

    $("demoFillBtn").onclick = () => {
        if (role === "owner") {
            $("loginRestaurantSelect").value = "green-leaf-kitchen";
            $("loginOwnerName").value = "Arjun Mehta";
            $("loginEmail").value = "arjun@greenleaf.demo";
            $("loginPassword").value = "OwnerSafe2026!";
        } else {
            $("loginEmail").value = "ananya@safebite.demo";
            $("loginPassword").value = "SafeBite2026!";
        }
    };

    $("loginForm").onsubmit = (e) => {
        e.preventDefault();
        const em = $("loginEmail").value.trim(), r = findRest($("loginRestaurantSelect")?.value);
        saveLS("safebite_user", role === "owner"
            ? { role: "owner", name: $("loginOwnerName").value.trim() || "Owner", restaurantId: r.id, restaurantName: r.name, email: em }
            : { role: "user", name: em.split("@")[0] || "Diner", email: em });
        location.href = role === "owner" ? "../owner-dashboard/owner-dashboard.html" : "../explore/explore.html";
    };
});
