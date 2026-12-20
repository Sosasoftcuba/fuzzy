/* galeria.js - cambia la foto principal al pulsar miniaturas */
(function () {
    var principal = document.getElementById('foto-principal');
    var thumbs = document.querySelectorAll('.producto-miniaturas button');
    if (!principal || thumbs.length === 0) return;

    for (var i = 0; i < thumbs.length; i++) {
        thumbs[i].addEventListener('click', function () {
            var img = this.querySelector('img');
            if (!img) return;
            principal.src = img.getAttribute('data-full') || img.src;
            principal.alt = img.alt;
            // marcar activa
            for (var j = 0; j < thumbs.length; j++) {
                thumbs[j].classList.remove('activo');
            }
            this.classList.add('activo');
        });
    }
})();
