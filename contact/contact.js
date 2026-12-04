/* Contact & Kitchen Report Page Logic */
document.addEventListener("DOMContentLoaded", () => {
    if (!$("contactReportForm")) return;
    const p = new URLSearchParams(location.search);
    if (p.get("subject") === "report") $("contactSubject").value = "report";
    if (p.get("restaurant")) $("contactRestaurant").value = p.get("restaurant");

    $("contactReportForm").onsubmit = (e) => {
        e.preventDefault();
        $("contactSuccess")?.classList.add("show");
        $("contactReportForm").reset();
        toast("Report submitted!");
    };
});
