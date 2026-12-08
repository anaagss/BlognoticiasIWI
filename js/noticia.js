$(document).ready(function () {

    // Obtener el identificador de la noticia
    const parametros = new URLSearchParams(window.location.search);
    const id = parametros.get("id");

    console.log(id);


    // Cargar todas las noticias
    $.getJSON("data/noticias.json", function (noticias) {

        console.log(noticias);
    
         // Buscar la noticia seleccionada
        const noticia = noticias.find(function (n) {
            return n.id === Number(id);
        });

        console.log(noticia);

        // Mostrar la información de la noticia 

        $("#categoria-noticia").text(noticia.categoria);
        $("#titulo-noticia").text(noticia.titulo);
        $("#descripcion-noticia").text(noticia.descripcion);

        $("#imagen-noticia").attr("src", noticia.imagen);
        $("#imagen-noticia").attr("alt", noticia.titulo);

        $("#contenido-noticia").text(noticia.contenido);

    });

});