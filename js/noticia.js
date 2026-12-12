$(function () {
    const id = Number(new URLSearchParams(location.search).get('id'));

    $.getJSON('data/noticias.json').done(function (noticias) {
        const n = noticias.find(x => x.id === id);

        if (!n) {
            $('.articulo').html('<p class="sin-resultados">Noticia no encontrada. <a href="index.html">Volver al inicio</a></p>');
            return;
        }

        document.title = `${n.titulo} | NUANCE`;
        $('#categoria-noticia').text(n.categoria);
        $('#titulo-noticia').text(n.titulo);
        $('#descripcion-noticia').text(n.descripcion);
        $('#imagen-noticia').attr({ src: n.imagen, alt: n.titulo }).css('object-position', n.posicion || 'center');
        $('#contenido-noticia').text(n.contenido);
        

        const rel = noticias.filter(x => x.categoria === n.categoria && x.id !== n.id);
        if (rel.length) {
            const li = rel.map(r => `<li><a href="noticia.html?id=${r.id}">${r.titulo}</a></li>`).join('');
            $('.articulo').append(`<h2>Más de ${n.categoria}</h2><ul class="relacionadas">${li}</ul>`);
        }
    }).fail(function () {
        $('.articulo').html('<p class="sin-resultados">No se pudo cargar la noticia.</p>');
    });
});