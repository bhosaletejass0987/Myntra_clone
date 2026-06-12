$(document).ready(function () {

    // ================= BANNER SLIDER =================
    let index = 0;
    let banners = $(".banner-img");

    setInterval(function () {
        banners.removeClass("active");
        index = (index + 1) % banners.length;
        banners.eq(index).addClass("active");
    }, 3000);

    // ================= BAG COUNT =================
    let bag = 0;

    $(".addBag").click(function () {
        bag++;
        $("#bagCount").text(bag);
        alert("Item added to bag!");
    });

    // ================= WISHLIST =================
    $(".wishlist-icon").click(function () {
        alert("Added to Wishlist ❤️");
    });
});
