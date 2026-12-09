$(function () {
    const $menu = $('#menu');

    $('#btn-menu').on('click', function () {
        const abierto = $menu.toggleClass('abierto').hasClass('abierto');
        $(this).attr('aria-expanded', abierto);
    });
});