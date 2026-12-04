/* Signup Page Logic */
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".password-toggle").forEach((b) => b.onclick = () => {
        const i = b.previousElementSibling;
        i.type = i.type === "password" ? "text" : "password";
        b.textContent = i.type === "password" ? "Show" : "Hide";
    });

    let role = new URLSearchParams(location.search).get("role") === "owner" ? "owner" : "user";
    const tabs = document.querySelectorAll("#signupRoleTabs .role-tab");
    const setRole = (r) => {
        role = r;
        tabs.forEach((t) => t.classList.toggle("active", t.dataset.role === r));
        $("signupOwnerFields")?.classList.toggle("show", r === "owner");
    };
    tabs.forEach((t) => (t.onclick = () => setRole(t.dataset.role)));
    setRole(role);

    $("signupForm").onsubmit = (e) => {
        e.preventDefault();
        const nm = $("signupName").value.trim(), rn = $("signupRestaurantName")?.value.trim() || "My Kitchen";
        saveLS("safebite_user", role === "owner"
            ? { role: "owner", name: nm, restaurantId: rn.toLowerCase().replace(/[^a-z0-9]+/g, "-"), restaurantName: rn, fssaiId: $("signupFssai")?.value.trim() || "FSSAI-11226334009001" }
            : { role: "user", name: nm, email: $("signupEmail").value.trim() });
        location.href = role === "owner" ? "../owner-dashboard/owner-dashboard.html" : "../explore/explore.html";
    };
});
