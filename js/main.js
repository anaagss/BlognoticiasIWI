$(document).ready(function () {
    $(".menu a").click(function () {
        $(".menu a").removeClass("activo");
        $(this).addClass("activo");
    });
});