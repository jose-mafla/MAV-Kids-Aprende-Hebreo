(function (global) {
    'use strict';

    const VERSION = '3.0.0';

    function leerJSON(clave, valorPorDefecto) {
        try {
            const crudo = localStorage.getItem(clave);
            if (!crudo) return valorPorDefecto;
            const parsed = JSON.parse(crudo);
            return parsed !== null && parsed !== undefined ? parsed : valorPorDefecto;
        } catch (e) {
            return valorPorDefecto;
        }
    }

    function guardarJSON(clave, valor) {
        try {
            localStorage.setItem(clave, JSON.stringify(valor));
            return true;
        } catch (e) {
            return false;
        }
    }

    function eliminarClave(clave) {
        try {
            localStorage.removeItem(clave);
        } catch (e) {
            // Entorno sin almacenamiento disponible
        }
    }

    function obtenerVoces() {
        if (!('speechSynthesis' in window)) return [];
        return window.speechSynthesis.getVoices() || [];
    }

    function obtenerVozEspanol() {
        const voces = obtenerVoces();
        return voces.find(v => v.lang === 'es-CO')
            || voces.find(v => v.lang.startsWith('es-'))
            || voces.find(v => v.lang === 'es')
            || null;
    }

    function obtenerVozHebreo() {
        const voces = obtenerVoces();
        return voces.find(v => v.lang === 'he-IL')
            || voces.find(v => v.lang.startsWith('he'))
            || voces.find(v => v.lang.startsWith('iw'))
            || null;
    }

    function tieneVozHebreo() {
        return Boolean(obtenerVozHebreo());
    }

    function detenerVoz() {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
    }

    function hablarEspanol(texto, rate, alTerminar) {
        if (!('speechSynthesis' in window)) {
            if (typeof alTerminar === 'function') alTerminar();
            return;
        }
        detenerVoz();
        const mensaje = new SpeechSynthesisUtterance(texto);
        mensaje.lang = 'es-CO';
        mensaje.rate = typeof rate === 'number' ? rate : 0.9;
        const vozEs = obtenerVozEspanol();
        if (vozEs) mensaje.voice = vozEs;
        if (typeof alTerminar === 'function') {
            mensaje.onend = alTerminar;
            mensaje.onerror = alTerminar;
        }
        window.speechSynthesis.speak(mensaje);
    }

    function hablarHebreo(textoHebreo, fallbackEspanol, rate) {
        if (!('speechSynthesis' in window)) return false;
        detenerVoz();

        const vozHe = obtenerVozHebreo();
        if (vozHe) {
            const mensaje = new SpeechSynthesisUtterance(textoHebreo);
            mensaje.lang = 'he-IL';
            mensaje.voice = vozHe;
            mensaje.rate = typeof rate === 'number' ? rate : 0.85;
            window.speechSynthesis.speak(mensaje);
            return true;
        }

        if (fallbackEspanol) {
            hablarEspanol(fallbackEspanol, 0.9);
        }
        return false;
    }

    function actualizarIndicadorVoz(idElemento) {
        const el = document.getElementById(idElemento || 'estado-voz');
        if (!el) return;

        function pintar() {
            if (!('speechSynthesis' in window)) {
                el.textContent = '⚠️ Tu navegador no admite lectura en voz alta.';
                el.className = 'chip-voz voz-fallback';
                return;
            }
            if (tieneVozHebreo()) {
                const voz = obtenerVozHebreo();
                el.textContent = `🔊 Voz hebrea activa (${voz.lang})`;
                el.className = 'chip-voz voz-ok';
            } else {
                el.textContent = '🗣️ Modo guía fonética en español (sin voz hebrea instalada en este dispositivo)';
                el.className = 'chip-voz voz-fallback';
            }
        }

        pintar();
        if ('speechSynthesis' in window) {
            window.speechSynthesis.addEventListener('voiceschanged', pintar);
            setTimeout(pintar, 500);
        }
    }

    function mezclarArreglo(lista) {
        const copia = [...lista];
        for (let i = copia.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copia[i], copia[j]] = [copia[j], copia[i]];
        }
        return copia;
    }

    function irArribaSuave() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function iniciarScrollSuave() {
        document.querySelectorAll('a[href^="#"]').forEach(function (enlace) {
            enlace.addEventListener('click', function (evento) {
                const href = enlace.getAttribute('href');
                if (!href || href === '#') return;
                const destino = document.querySelector(href);
                if (!destino) return;
                evento.preventDefault();
                destino.scrollIntoView({ behavior: 'smooth' });
                try {
                    history.pushState(null, '', href);
                } catch (e) {
                    // Compatible con file://
                }
            });
        });
    }

    function iniciarMenuResponsivo() {
        const menuToggle = document.getElementById('menu-toggle');
        const navegacion = document.getElementById('navegacion');
        if (!menuToggle || !navegacion) return;

        function cerrarMenu() {
            navegacion.classList.remove('activo');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.textContent = '☰';
        }

        menuToggle.addEventListener('click', function () {
            const abierto = navegacion.classList.toggle('activo');
            menuToggle.setAttribute('aria-expanded', String(abierto));
            menuToggle.textContent = abierto ? '✕' : '☰';
        });

        navegacion.querySelectorAll('a').forEach(function (enlace) {
            enlace.addEventListener('click', function () {
                if (navegacion.classList.contains('activo')) cerrarMenu();
            });
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth > 900 && navegacion.classList.contains('activo')) {
                cerrarMenu();
            }
        });
    }

    function mostrarVersion() {
        const el = document.getElementById('app-version');
        if (el) el.textContent = `• v${VERSION}`;
    }

    global.MAVKidsApp = {
        VERSION,
        leerJSON,
        guardarJSON,
        eliminarClave,
        obtenerVozEspanol,
        obtenerVozHebreo,
        tieneVozHebreo,
        detenerVoz,
        hablarEspanol,
        hablarHebreo,
        actualizarIndicadorVoz,
        mezclarArreglo,
        irArribaSuave
    };

    window.addEventListener('beforeunload', detenerVoz);
    iniciarScrollSuave();
    iniciarMenuResponsivo();
    mostrarVersion();
})(window);