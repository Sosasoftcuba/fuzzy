/* navegacion.js - menu movil + resaltado de pagina activa */
(function () {
    // Menu movil
    var boton = document.querySelector('.boton-menu');
    var nav = document.querySelector('.nav-principal');
    if (boton && nav) {
        boton.addEventListener('click', function () {
            nav.classList.toggle('abierto');
        });
        // cerrar al hacer clic en un enlace
        var enlaces = nav.querySelectorAll('a');
        for (var i = 0; i < enlaces.length; i++) {
            enlaces[i].addEventListener('click', function () {
                nav.classList.remove('abierto');
            });
        }
    }

    // Resaltar pagina activa segun la URL
    var ruta = window.location.pathname.split('/').pop();
    if (ruta === '' ) ruta = 'index.html';
    var links = document.querySelectorAll('.nav-principal a');
    for (var i = 0; i < links.length; i++) {
        var href = links[i].getAttribute('href');
        if (!href) continue;
        var destino = href.split('/').pop();
        if (destino === ruta) {
            links[i].classList.add('activo');
        }
        // marcar "Articulos" activo en paginas de producto
        if (ruta.indexOf('producto-') === 0 && destino === 'articulos.html') {
            links[i].classList.add('activo');
        }
    }
})();
