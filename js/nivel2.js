(function () {
    'use strict';

    const bancoPalabras = [
        // 2 letras
        { hebreo: 'דָּג', sinNikud: 'דג', translit: 'Dag', significado: 'Pez', emoji: '🐟', pista: 'Nada feliz en el agua y mueve sus aletas.' },
        { hebreo: 'לֵב', sinNikud: 'לב', translit: 'Lev', significado: 'Corazón', emoji: '❤️', pista: 'Late dentro de tu pecho cuando sientes amor.' },
        { hebreo: 'יָד', sinNikud: 'יד', translit: 'Yad', significado: 'Mano', emoji: '✋', pista: 'La usas para saludar, dibujar y dar abrazos.' },
        { hebreo: 'הַר', sinNikud: 'הר', translit: 'Har', significado: 'Montaña', emoji: '⛰️', pista: 'Es muy alta y llega cerquita de las nubes.' },
        { hebreo: 'גַּן', sinNikud: 'גן', translit: 'Gan', significado: 'Jardín', emoji: '🌷', pista: 'Lugar verde lleno de flores (y también significa kínder).' },
        { hebreo: 'אַף', sinNikud: 'אף', translit: 'Af', significado: 'Nariz', emoji: '👃', pista: 'Con ella hueles las flores. ¡Termina en ף (Fe Sofit)!' },
        // 3 letras
        { hebreo: 'אַבָּא', sinNikud: 'אבא', translit: 'Abá', significado: 'Papá', emoji: '👨', pista: 'Palabra cariñosa para llamar a papá.' },
        { hebreo: 'אִמָּא', sinNikud: 'אמא', translit: 'Imá', significado: 'Mamá', emoji: '👩', pista: 'Palabra cariñosa para llamar a mamá.' },
        { hebreo: 'מַיִם', sinNikud: 'מים', translit: 'Máyim', significado: 'Agua', emoji: '💧', pista: 'La bebemos cuando tenemos sed. ¡Termina en ם (Mem Sofit)!' },
        { hebreo: 'בַּיִת', sinNikud: 'בית', translit: 'Báyit', significado: 'Casa', emoji: '🏠', pista: 'El hogar calentito donde vive tu familia.' },
        { hebreo: 'שֶׁמֶשׁ', sinNikud: 'שמש', translit: 'Shémesh', significado: 'Sol', emoji: '☀️', pista: 'Brilla en el cielo de día y nos da luz y calor.' },
        { hebreo: 'סֵפֶר', sinNikud: 'ספר', translit: 'Séfer', significado: 'Libro', emoji: '📖', pista: 'Guarda cuentos mágicos e historias para leer.' },
        // 4 letras
        { hebreo: 'שָׁלוֹם', sinNikud: 'שלום', translit: 'Shalóm', significado: 'Hola / Paz', emoji: '🕊️', pista: 'Saludo hermoso que significa hola, adiós y paz.' },
        { hebreo: 'תּוֹדָה', sinNikud: 'תודה', translit: 'Todá', significado: 'Gracias', emoji: '🙏', pista: 'La palabra amable que decimos cuando nos ayudan.' },
        { hebreo: 'חָתוּל', sinNikud: 'חתול', translit: 'Jatúl', significado: 'Gato', emoji: '🐱', pista: 'Animalito suave que ronronea y dice miau.' },
        { hebreo: 'בָּלוֹן', sinNikud: 'בלון', translit: 'Balón', significado: 'Globo', emoji: '🎈', pista: 'Se llena de aire y alegra las fiestas.' },
        { hebreo: 'עוֹלָם', sinNikud: 'עולם', translit: 'Olám', significado: 'Mundo', emoji: '🌍', pista: '¡Como el planeta en el logo de MAV Kids!' },
        { hebreo: 'תַּפּוּז', sinNikud: 'תפוז', translit: 'Tapúz', significado: 'Naranja', emoji: '🍊', pista: '¡La fruta del árbol que aparece en el logo de MAV Kids!' }
    ];

    const KEY_STORAGE = 'mavNivel2Progreso';
    const guardado = window.MAVKidsApp.leerJSON(KEY_STORAGE, null);
    const estado = {
        completadas: guardado && Array.isArray(guardado.completadas) ? guardado.completadas : [],
        estrellas: guardado ? Number(guardado.estrellas) || 0 : 0
    };

    const estadoPalabras = document.getElementById('estado-palabras');
    const estadoEstrellas = document.getElementById('estado-estrellas-n2');
    const barraN2 = document.getElementById('barra-n2');
    const contadorEl = document.getElementById('palabra-contador');
    const largoEl = document.getElementById('palabra-largo');
    const badgeHecha = document.getElementById('palabra-badge-hecha');
    const emojiEl = document.getElementById('palabra-emoji');
    const significadoEl = document.getElementById('palabra-significado');
    const pistaEl = document.getElementById('palabra-pista');
    const resultadoNikud = document.getElementById('resultado-nikud');
    const nikudTexto = document.getElementById('palabra-nikud-texto');
    const nikudTranslit = document.getElementById('palabra-nikud-translit');
    const ranurasEl = document.getElementById('ranuras-palabra');
    const tecladoEl = document.getElementById('teclado-fichas');
    const inputEl = document.getElementById('entrada-palabra');
    const feedbackEl = document.getElementById('palabra-feedback');

    let listaActiva = [...bancoPalabras];
    let indice = 0;
    let fichasDisponibles = [];
    let seleccion = [];
    let verificadaOk = false;
    let erroresPos = [];

    function guardar() {
        window.MAVKidsApp.guardarJSON(KEY_STORAGE, estado);
        actualizarProgresoGlobal();
    }

    function actualizarProgresoGlobal() {
        const total = bancoPalabras.length;
        const hechas = estado.completadas.length;
        estadoPalabras.textContent = `✍️ ${hechas} / ${total} palabras`;
        estadoEstrellas.textContent = `⭐ ${estado.estrellas} estrellas`;
        barraN2.style.width = `${Math.round((hechas / total) * 100)}%`;
    }

    function generarFichas(palabraSinNikud) {
        const letras = palabraSinNikud.split('');
        const extras = ['א', 'ב', 'ה', 'ל', 'מ', 'ס', 'ר', 'ש', 'ת'];
        const candidata = extras.find(l => !letras.includes(l));
        if (candidata) letras.push(candidata);
        return window.MAVKidsApp.mezclarArreglo(letras);
    }

    function mostrarNikudSiCorresponde(mostrar, actual) {
        if (mostrar) {
            nikudTexto.textContent = actual.hebreo;
            nikudTranslit.textContent = `${actual.translit} = ${actual.significado}`;
            resultadoNikud.classList.remove('oculto');
        } else {
            resultadoNikud.classList.add('oculto');
        }
    }

    function cargarPalabra(nuevoIndice) {
        indice = (nuevoIndice + listaActiva.length) % listaActiva.length;
        const actual = listaActiva[indice];

        fichasDisponibles = generarFichas(actual.sinNikud);
        seleccion = [];
        verificadaOk = false;
        erroresPos = [];

        const yaHecha = estado.completadas.includes(actual.sinNikud);
        contadorEl.textContent = `Palabra ${indice + 1} de ${listaActiva.length}`;
        largoEl.textContent = `${actual.sinNikud.length} letras`;
        badgeHecha.classList.toggle('oculto', !yaHecha);
        emojiEl.textContent = actual.emoji;

        significadoEl.innerHTML = '';
        significadoEl.appendChild(document.createTextNode(`${actual.significado} • `));
        const em = document.createElement('em');
        em.textContent = `(se dice: ${actual.translit})`;
        significadoEl.appendChild(em);

        pistaEl.textContent = actual.pista;
        inputEl.maxLength = actual.sinNikud.length;
        inputEl.value = '';
        feedbackEl.textContent = '';
        feedbackEl.className = 'mensaje-feedback';
        mostrarNikudSiCorresponde(yaHecha, actual);

        renderJuego();
    }

    function sincronizarInput() {
        inputEl.value = seleccion.map(s => s.letra).join('');
    }

    function renderJuego() {
        const actual = listaActiva[indice];
        const usados = new Set(seleccion.map(s => s.fichaIdx).filter(i => i !== null));

        ranurasEl.innerHTML = '';
        for (let i = 0; i < actual.sinNikud.length; i++) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ranura';
            btn.setAttribute('lang', 'he');
            const item = seleccion[i];
            if (item) {
                btn.textContent = item.letra;
                btn.classList.add('llena');
                btn.title = 'Toca para quitar esta letra';
            }
            if (verificadaOk) {
                btn.classList.add('ok-ranura');
            } else if (erroresPos.includes(i)) {
                btn.classList.add('error-ranura');
            }
            btn.addEventListener('click', () => {
                if (verificadaOk || !seleccion[i]) return;
                seleccion.splice(i, 1);
                erroresPos = [];
                sincronizarInput();
                renderJuego();
            });
            ranurasEl.appendChild(btn);
        }

        tecladoEl.innerHTML = '';
        fichasDisponibles.forEach((letra, fIdx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ficha-tecla';
            btn.setAttribute('lang', 'he');
            btn.textContent = letra;
            btn.disabled = verificadaOk || usados.has(fIdx) || seleccion.length >= actual.sinNikud.length;
            btn.addEventListener('click', () => {
                if (seleccion.length >= actual.sinNikud.length || verificadaOk) return;
                seleccion.push({ letra, fichaIdx: fIdx });
                erroresPos = [];
                sincronizarInput();
                renderJuego();
            });
            tecladoEl.appendChild(btn);
        });
    }

    function comprobarPalabra() {
        const actual = listaActiva[indice];
        const escrita = seleccion.map(s => s.letra).join('');

        if (escrita.length < actual.sinNikud.length) {
            feedbackEl.textContent = `✍️ Aún faltan ${actual.sinNikud.length - escrita.length} letra(s). ¡Tú puedes!`;
            feedbackEl.className = 'mensaje-feedback fb-mal';
            return;
        }

        if (escrita === actual.sinNikud) {
            verificadaOk = true;
            erroresPos = [];
            if (!estado.completadas.includes(actual.sinNikud)) {
                estado.completadas.push(actual.sinNikud);
                estado.estrellas += 1;
                guardar();
            }
            badgeHecha.classList.remove('oculto');
            mostrarNikudSiCorresponde(true, actual);
            feedbackEl.textContent = `🎉 ¡Kol hakavod! Armaste ${actual.hebreo} (${actual.translit} = ${actual.significado}).`;
            feedbackEl.className = 'mensaje-feedback fb-ok';
            window.MAVKidsApp.hablarHebreo(actual.sinNikud, `¡Excelente! ${actual.translit} significa ${actual.significado}.`, 0.85);
            renderJuego();
        } else {
            erroresPos = [];
            for (let i = 0; i < actual.sinNikud.length; i++) {
                if (escrita[i] !== actual.sinNikud[i]) erroresPos.push(i);
            }
            feedbackEl.textContent = '😊 ¡Buen intento! Revisa las casillas en rojo (recuerda leer de derecha a izquierda ←) o usa Pista.';
            feedbackEl.className = 'mensaje-feedback fb-mal';
            window.MAVKidsApp.hablarHebreo(actual.sinNikud, `Casi. La palabra se pronuncia ${actual.translit}.`, 0.85);
            renderJuego();
        }
    }

    inputEl.addEventListener('input', () => {
        if (verificadaOk) {
            sincronizarInput();
            return;
        }
        const actual = listaActiva[indice];
        const limpio = inputEl.value
            .replace(/[^\u05D0-\u05EA]/g, '')
            .slice(0, actual.sinNikud.length);

        inputEl.value = limpio;
        erroresPos = [];
        seleccion = [];
        const usados = new Set();

        for (const ch of limpio) {
            const fIdx = fichasDisponibles.findIndex((f, i) => f === ch && !usados.has(i));
            if (fIdx !== -1) {
                usados.add(fIdx);
                seleccion.push({ letra: ch, fichaIdx: fIdx });
            } else {
                seleccion.push({ letra: ch, fichaIdx: null });
            }
        }
        renderJuego();
    });

    inputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (verificadaOk) {
                cargarPalabra(indice + 1);
            } else {
                comprobarPalabra();
            }
        }
    });

    document.getElementById('btn-comprobar').addEventListener('click', comprobarPalabra);

    document.getElementById('btn-escuchar-palabra').addEventListener('click', () => {
        const actual = listaActiva[indice];
        window.MAVKidsApp.hablarHebreo(actual.sinNikud, `${actual.translit}. Significa ${actual.significado}.`, 0.82);
    });

    document.getElementById('btn-escuchar-es').addEventListener('click', () => {
        const actual = listaActiva[indice];
        window.MAVKidsApp.hablarEspanol(`Se dice ${actual.translit} y significa ${actual.significado}.`, 0.9);
    });

    document.getElementById('btn-borrar').addEventListener('click', () => {
        if (verificadaOk || seleccion.length === 0) return;
        seleccion.pop();
        erroresPos = [];
        sincronizarInput();
        renderJuego();
    });

    document.getElementById('btn-limpiar').addEventListener('click', () => {
        if (verificadaOk) return;
        seleccion = [];
        erroresPos = [];
        feedbackEl.textContent = '';
        feedbackEl.className = 'mensaje-feedback';
        sincronizarInput();
        renderJuego();
    });

    document.getElementById('btn-pista').addEventListener('click', () => {
        if (verificadaOk) return;
        const actual = listaActiva[indice];

        let prefijoOk = 0;
        while (prefijoOk < seleccion.length && seleccion[prefijoOk].letra === actual.sinNikud[prefijoOk]) {
            prefijoOk++;
        }
        if (prefijoOk >= actual.sinNikud.length) return;

        seleccion = seleccion.slice(0, prefijoOk);
        const usados = new Set(seleccion.map(s => s.fichaIdx).filter(i => i !== null));
        const letraNecesaria = actual.sinNikud[prefijoOk];
        const fIdx = fichasDisponibles.findIndex((f, i) => f === letraNecesaria && !usados.has(i));

        seleccion.push({ letra: letraNecesaria, fichaIdx: fIdx !== -1 ? fIdx : null });
        erroresPos = [];
        sincronizarInput();
        feedbackEl.textContent = `💡 Pista: la letra #${prefijoOk + 1} (de derecha a izquierda) es "${letraNecesaria}".`;
        feedbackEl.className = 'mensaje-feedback fb-ok';
        renderJuego();
    });

    document.getElementById('btn-palabra-ant').addEventListener('click', () => cargarPalabra(indice - 1));
    document.getElementById('btn-palabra-sig').addEventListener('click', () => cargarPalabra(indice + 1));

    document.querySelectorAll('[data-filtro]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('[data-filtro]').forEach(b => b.classList.remove('activo'));
            btn.classList.add('activo');
            const filtro = btn.dataset.filtro;
            listaActiva = filtro === 'todas'
                ? [...bancoPalabras]
                : bancoPalabras.filter(p => p.sinNikud.length === Number(filtro));
            cargarPalabra(0);
        });
    });

    window.MAVKidsApp.actualizarIndicadorVoz('estado-voz');
    actualizarProgresoGlobal();
    cargarPalabra(0);
})();