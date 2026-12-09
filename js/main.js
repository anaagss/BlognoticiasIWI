$(function () {
    const $menu = $('#menu');
    const $contenedor = $('#contenedor-noticias');

    // Menú hamburguesa
    $('#btn-menu').on('click', function () {
        const abierto = $menu.toggleClass('abierto').hasClass('abierto');
        $(this).attr('aria-expanded', abierto);
    });

    // Desplazamiento suave
    $('a[href^="#"]').on('click', function (e) {
        const $destino = $(this.hash);
        if (this.hash.length > 1 && $destino.length) {
            e.preventDefault();
            $('html, body').animate({ scrollTop: $destino.offset().top - 10 }, 400);
            $menu.removeClass('abierto');
        }
    });

    // Newsletter
    $('#newsletter form').on('submit', function (e) {
        e.preventDefault();
        const email = $(this).find('input[type="email"]').val();
        $('#mensaje-newsletter')
            .text(`¡Gracias! Hemos apuntado ${email} a Nuance Weekly.`)
            .hide()
            .fadeIn();
        this.reset();
    });

    // Solo en página principal
    if (!$contenedor.length) return;

    let noticias = [];
    let categoria = new URLSearchParams(location.search).get('cat') || 'Todas';
    let texto = '';

    const actualizarVista = () => {
        $('.filtro')
            .removeClass('activo')
            .filter((_, el) => $(el).data('cat') === categoria)
            .addClass('activo');

        const filtradas = noticias.filter(({ categoria: cat, titulo, resumen }) => {
            const okCat = categoria === 'Todas' || cat === categoria;
            const okTexto = `${titulo} ${resumen}`.toLowerCase().includes(texto);
            return okCat && okTexto;
        });

        if (!filtradas.length) {
            $contenedor.html('<p class="sin-resultados">No hay noticias que coincidan.</p>');
            return;
        }

        const html = filtradas.map(({ id, imagen, categoria: cat, titulo, resumen }) => `
            <article class="tarjeta">
                <a href="noticia.html?id=${id}">
                    <img src="${imagen}" alt="${cat}: ${titulo}">
                    <span class="tarjeta__categoria">${cat}</span>
                    <h3>${titulo}</h3>
                    <p>${resumen}</p>
                </a>
            </article>
        `).join('');

        $contenedor.html(html).children().hide().fadeIn(300);
    };

    // Cargar noticias
    $.getJSON('data/noticias.json')
        .done((datos) => {
            noticias = datos;
            actualizarVista();
        })
        .fail(() => {
            $contenedor.html('<p class="sin-resultados">No se pudieron cargar las noticias.</p>');
        });

    // Filtros y buscador
    $('[data-cat]').on('click', function () {
        categoria = $(this).data('cat');
        actualizarVista();
    });

    $('#btn-buscar').on('click', () => {
        $('#buscador').slideToggle(200, function () {
            if ($(this).is(':visible')) $(this).trigger('focus');
        });
    });

    $('#buscador').on('input', function () {
        texto = $(this).val().toLowerCase().trim();
        actualizarVista();
    });
});