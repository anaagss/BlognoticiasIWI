$(function () {
    const $menu = $('#menu');
    const $contenedor = $('#contenedor-noticias');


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
    let mostrarTodas = false;

    const actualizarVista = () => {
        $('.filtro')
            .removeClass('activo')
            .filter((_, el) => $(el).data('cat') === categoria)
            .addClass('activo');

        const filtradas = noticias.filter(({ categoria: cat, titulo, descripcion }) => {
            const okCat = categoria === 'Todas' || cat === categoria;
            const okTexto = `${titulo} ${descripcion}`.toLowerCase().includes(texto);
            return okCat && okTexto;
        });

        if (!filtradas.length) {
            $contenedor.html('<p class="sin-resultados">No hay noticias que coincidan.</p>');
            return;
        }

        const visibles = mostrarTodas ? filtradas : filtradas.slice(0, 3);
        $('#ver-todas')
            .toggle(filtradas.length > 3 && !texto)
            .text(mostrarTodas ? 'Ver menos ↑' : 'Ver todas las noticias →');
        const html = visibles.map(({ id, imagen, categoria: cat, titulo, descripcion }) => `
            <article class="tarjeta">
                <a href="noticia.html?id=${id}">
                    <img src="${imagen}" alt="${cat}: ${titulo}">
                    <span class="tarjeta__categoria">${cat}</span>
                    <h3>${titulo}</h3>
                    <p>${descripcion}</p>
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

    function abrirBuscador() {
    $('html, body').animate({ scrollTop: $('#noticias').offset().top - 10 }, 400);
    $('#buscador').slideDown(200, function () { $(this).trigger('focus'); });
}

    $('#btn-buscar').on('click', function () {
        if ($('#buscador').is(':visible')) {
            $('#buscador').slideUp(200).val('');
            texto = '';
            actualizarVista();
        } else {
            abrirBuscador();
        }
    });

    // Si llegas desde la página de una noticia con la lupa
    if (new URLSearchParams(location.search).get('buscar')) abrirBuscador();

    $('#buscador').on('input', function () {
        texto = $(this).val().toLowerCase().trim();
        actualizarVista();
    });
    $('#ver-todas').on('click', function (e) {
        e.preventDefault();
        mostrarTodas = !mostrarTodas;
        actualizarVista();
    });
});