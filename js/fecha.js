/* fecha.js - reloj en vivo, zona Caracas (America/Caracas) */
(function () {
    var el = document.getElementById('reloj-hora');
    if (!el) return;
    function esCompatible() {
        try {
            new Intl.DateTimeFormat('es-VE', { timeZone: 'America/Caracas' });
            return true;
        } catch (e) {
            return false;
        }
    }
    if (!esCompatible()) {
        el.textContent = 'Hora no disponible';
        return;
    }
    var fmtHora = new Intl.DateTimeFormat('es-VE', {
        timeZone: 'America/Caracas',
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    });
    var fmtFecha = new Intl.DateTimeFormat('es-VE', {
        timeZone: 'America/Caracas',
        weekday: 'long', day: 'numeric', month: 'long'
    });
    function actualizar() {
        var ahora = new Date();
        el.textContent = fmtHora.format(ahora);
        var f = document.getElementById('reloj-fecha');
        if (f) f.textContent = fmtFecha.format(ahora);
    }
    actualizar();
    setInterval(actualizar, 1000);
})();
