/* register-sw.js - registra el service worker para PWA */
(function () {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', function () {
            navigator.serviceWorker.register('./service-worker.js').catch(function (e) {
                console.warn('SW no registrado:', e);
            });
        });
    }

    // Boton flotante "Instalar app"
    var btn = document.getElementById('btn-instalar');
    var eventoPrompt = null;

    window.addEventListener('beforeinstallprompt', function (e) {
        e.preventDefault();
        eventoPrompt = e;
        if (btn) btn.style.display = 'block';
    });

    if (btn) {
        btn.addEventListener('click', function () {
            if (!eventoPrompt) return;
            eventoPrompt.prompt();
            eventoPrompt.userChoice.then(function () {
                eventoPrompt = null;
                btn.style.display = 'none';
            });
        });
    }

    window.addEventListener('appinstalled', function () {
        if (btn) btn.style.display = 'none';
    });
})();
