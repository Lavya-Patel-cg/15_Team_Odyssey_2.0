/* Safety Alerts Expiry Simulator Logic */
document.addEventListener("DOMContentLoaded", () => {
    if (!$("daysSinceRange")) return;
    const up = () => {
        const d = Number($("daysSinceRange").value);
        $("simDaysValue").textContent = d + " days";
        $("simResult").innerHTML = d <= 90
            ? `<span class="status-badge badge-green" style="position:static">Verified Safe</span>`
            : d <= 180
            ? `<span class="status-badge badge-orange" style="position:static">Inspection Due</span>`
            : `<span class="status-badge badge-red" style="position:static">Safety Alert</span>`;
    };
    $("daysSinceRange").oninput = up;
    up();
});
