
$(document).ready(function () {

    // MENÚ DE NAVEGACIÓN

    $(".menu a").click(function () {
        $(".menu a").removeClass("activo");
        $(this).addClass("activo");
    });


    // CARGAR NOTICIAS DESDE JSON

    $.getJSON("data/noticias.json", function (noticias) {

        console.log(noticias);

        const contenedor = $("#contenedor-noticias");

        noticias.forEach(function (noticia) {

            const tarjeta = `
                <article class="tarjeta">
                <a href= "noticia.html?id=${noticia.id}">
                    <img src="${noticia.imagen}" alt="${noticia.categoria}">
                    <span class="tarjeta__categoria">${noticia.categoria}</span>
                    <h3>${noticia.titulo}</h3>
                    <p>${noticia.descripcion}</p>
                </a>
                </article>
            `;

            contenedor.append(tarjeta);

        });

    });

});