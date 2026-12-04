/* About & Newsletter Page Logic */
document.addEventListener("DOMContentLoaded", () => {
    if (!$("communitySubscribeForm")) return;
    $("communitySubscribeForm").onsubmit = (e) => {
        e.preventDefault();
        $("communitySuccess")?.classList.add("show");
        $("communitySubscribeForm").reset();
        toast("Subscribed!");
    };
});
