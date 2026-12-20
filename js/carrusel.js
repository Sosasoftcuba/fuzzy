/* carrusel.js - rota el banner cada 10 segundos */
(function () {
    var slides = document.querySelectorAll('.carrusel-slide');
    var puntos = document.querySelectorAll('.carrusel-puntos button');
    if (slides.length === 0) return;
    var actual = 0;

    function mostrar(n) {
        slides[actual].classList.remove('activo');
        if (puntos[actual]) puntos[actual].classList.remove('activo');
        actual = (n + slides.length) % slides.length;
        slides[actual].classList.add('activo');
        if (puntos[actual]) puntos[actual].classList.add('activo');
    }

    setInterval(function () { mostrar(actual + 1); }, 10000);

    for (var i = 0; i < puntos.length; i++) {
        (function (idx) {
            puntos[idx].addEventListener('click', function () { mostrar(idx); });
        })(i);
    }
})();
