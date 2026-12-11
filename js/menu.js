$(function () {
    const $menu = $('#menu');
    const $boton = $('#btn-menu');

    function cerrar() {
        $menu.removeClass('abierto');
        $boton.attr('aria-expanded', false).text('☰');
    }

    // Abrir / cerrar con el botón
    $boton.on('click', function () {
        const abierto = $menu.toggleClass('abierto').hasClass('abierto');
        $boton.attr('aria-expanded', abierto).text(abierto ? '✕' : '☰');
    });

    // Cerrar al elegir una opción o al pulsar Escape
    $menu.find('a').on('click', cerrar);
    $(document).on('keydown', function (e) {
        if (e.key === 'Escape') cerrar();
    });
});