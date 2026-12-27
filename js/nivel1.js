(function () {
    'use strict';

    const alefato = [
        { letra: 'א', nombre: 'Álef', ttsNombre: 'אלף', palabra: 'אַבָּא', ttsPalabra: 'אבא', translit: 'Abá', significado: 'Papá', emoji: '👨', sofit: null, esSofit: false, nota: '¡Es silenciosa! Toma el sonido de la vocal (nikud) que la acompaña.' },
        { letra: 'ב', nombre: 'Bet / Vet', ttsNombre: 'בית', palabra: 'בַּיִת', ttsPalabra: 'בית', translit: 'Báyit', significado: 'Casa', emoji: '🏠', sofit: null, esSofit: false, nota: 'Con punto dentro (בּ) suena /b/ como en Báyit. Sin punto (ב) suena /v/.' },
        { letra: 'ג', nombre: 'Guímel', ttsNombre: 'גימל', palabra: 'גָּמָל', ttsPalabra: 'גמל', translit: 'Gamál', significado: 'Camello', emoji: '🐪', sofit: null, esSofit: false, nota: 'Suena siempre suave /g/, como en gato o camello.' },
        { letra: 'ד', nombre: 'Dálet', ttsNombre: 'דלת', palabra: 'דָּג', ttsPalabra: 'דג', translit: 'Dag', significado: 'Pez', emoji: '🐟', sofit: null, esSofit: false, nota: 'Suena como nuestra letra D en dado o delfín.' },
        { letra: 'ה', nombre: 'He', ttsNombre: 'הא', palabra: 'הַר', ttsPalabra: 'הר', translit: 'Har', significado: 'Montaña', emoji: '⛰️', sofit: null, esSofit: false, nota: 'Un soplidito suave /h/, como la H inglesa en hello.' },
        { letra: 'ו', nombre: 'Vav', ttsNombre: 'וו', palabra: 'וֶרֶד', ttsPalabra: 'ורד', translit: 'Véred', significado: 'Rosa', emoji: '🌹', sofit: null, esSofit: false, nota: 'Suena /v/ al inicio, y también ayuda a escribir las vocales O y U.' },
        { letra: 'ז', nombre: 'Záyin', ttsNombre: 'זין', palabra: 'זַיִת', ttsPalabra: 'זית', translit: 'Záyit', significado: 'Oliva', emoji: '🫒', sofit: null, esSofit: false, nota: 'Vibra como una abejita contenta: ¡zzz!' },
        { letra: 'ח', nombre: 'Jet', ttsNombre: 'חית', palabra: 'חָתוּל', ttsPalabra: 'חתול', translit: 'Jatúl', significado: 'Gato', emoji: '🐱', sofit: null, esSofit: false, nota: 'Suena como la J española en jardín o gato en hebreo (jatúl).' },
        { letra: 'ט', nombre: 'Tet', ttsNombre: 'טית', palabra: 'טַבַּעַת', ttsPalabra: 'טבעת', translit: 'Tabáat', significado: 'Anillo', emoji: '💍', sofit: null, esSofit: false, nota: 'Suena igual que nuestra letra T en tortuga.' },
        { letra: 'י', nombre: 'Yod', ttsNombre: 'יוד', palabra: 'יֶלֶד', ttsPalabra: 'ילד', translit: 'Yéled', significado: 'Niño', emoji: '👦', sofit: null, esSofit: false, nota: '¡Es la letra más pequeñita del alefato! Suena /y/ como en yo.' },
        { letra: 'כ', nombre: 'Kaf / Jaf', ttsNombre: 'כף', palabra: 'כֶּלֶב', ttsPalabra: 'כלב', translit: 'Kélev', significado: 'Perro', emoji: '🐶', sofit: 'ך', esSofit: false, nota: 'Con punto (כּ) suena /k/. Sin punto (כ) suena /j/. Al final cambia a ך.' },
        { letra: 'ל', nombre: 'Lámed', ttsNombre: 'למד', palabra: 'לֵב', ttsPalabra: 'לב', translit: 'Lev', significado: 'Corazón', emoji: '❤️', sofit: null, esSofit: false, nota: '¡Es la letra más alta! Suena como nuestra L.' },
        { letra: 'מ', nombre: 'Mem', ttsNombre: 'מם', palabra: 'מַיִם', ttsPalabra: 'מים', translit: 'Máyim', significado: 'Agua', emoji: '💧', sofit: 'ם', esSofit: false, nota: 'Suena /m/ como en mamá. Al final de palabra se escribe ם.' },
        { letra: 'נ', nombre: 'Nun', ttsNombre: 'נון', palabra: 'נֵר', ttsPalabra: 'נר', translit: 'Ner', significado: 'Vela', emoji: '🕯️', sofit: 'ן', esSofit: false, nota: 'Suena /n/ como en nube. Al final de palabra se escribe ן.' },
        { letra: 'ס', nombre: 'Sámej', ttsNombre: 'סמך', palabra: 'סֵפֶר', ttsPalabra: 'ספר', translit: 'Séfer', significado: 'Libro', emoji: '📖', sofit: null, esSofit: false, nota: 'Es redondita y siempre suena /s/ como en sol.' },
        { letra: 'ע', nombre: 'Áyin', ttsNombre: 'עין', palabra: 'עֵץ', ttsPalabra: 'עץ', translit: 'Etz', significado: 'Árbol', emoji: '🌳', sofit: null, esSofit: false, nota: 'En hebreo moderno suele sonar suave tomando su vocal.' },
        { letra: 'פ', nombre: 'Pe / Fe', ttsNombre: 'פא', palabra: 'פֶּרַח', ttsPalabra: 'פרח', translit: 'Péraj', significado: 'Flor', emoji: '🌸', sofit: 'ף', esSofit: false, nota: 'Con punto (פּ) suena /p/. Sin punto (פ) suena /f/. Al final cambia a ף.' },
        { letra: 'צ', nombre: 'Tzadi', ttsNombre: 'צדי', palabra: 'צִפּוֹר', ttsPalabra: 'ציפור', translit: 'Tzipór', significado: 'Pájaro', emoji: '🐦', sofit: 'ץ', esSofit: false, nota: 'Suena /tz/ como en pizza. Al final de palabra se escribe ץ.' },
        { letra: 'ק', nombre: 'Kuf', ttsNombre: 'קוף', palabra: 'קֶשֶׁת', ttsPalabra: 'קשת', translit: 'Késhet', significado: 'Arcoíris', emoji: '🌈', sofit: null, esSofit: false, nota: 'Tiene una patita larga hacia abajo y suena /k/.' },
        { letra: 'ר', nombre: 'Resh', ttsNombre: 'ריש', palabra: 'רַכֶּבֶת', ttsPalabra: 'רכבת', translit: 'Rakévet', significado: 'Tren', emoji: '🚂', sofit: null, esSofit: false, nota: 'Es nuestra R suave en hebreo (pronunciada al fondo de la garganta).' },
        { letra: 'ש', nombre: 'Shin / Sin', ttsNombre: 'שין', palabra: 'שֶׁמֶשׁ', ttsPalabra: 'שמש', translit: 'Shémesh', significado: 'Sol', emoji: '☀️', sofit: null, esSofit: false, nota: 'Punto a la derecha (שׁ) suena /sh/; punto a la izquierda (שׂ) suena /s/.' },
        { letra: 'ת', nombre: 'Tav', ttsNombre: 'תו', palabra: 'תַּפּוּחַ', ttsPalabra: 'תפוח', translit: 'Tapúz', significado: 'Manzana', emoji: '🍎', sofit: null, esSofit: false, nota: '¡Es la última letra del alefato principal! Suena /t/.' },
        // 5 letras finales (Sofit)
        { letra: 'ך', nombre: 'Jaf Sofit', ttsNombre: 'כף סופית', palabra: 'מֶלֶךְ', ttsPalabra: 'מלך', translit: 'Mélej', significado: 'Rey', emoji: '👑', sofit: null, esSofit: true, base: 'כ', nota: 'Es la forma final de כ (Kaf/Jaf). Solo aparece al final de una palabra.' },
        { letra: 'ם', nombre: 'Mem Sofit', ttsNombre: 'מם סופית', palabra: 'שָׁלוֹם', ttsPalabra: 'שלום', translit: 'Shalóm', significado: 'Hola / Paz', emoji: '🕊️', sofit: null, esSofit: true, base: 'מ', nota: 'Es la forma final de מ (Mem). ¡Mira cómo aparece al final de Shalóm!' },
        { letra: 'ן', nombre: 'Nun Sofit', ttsNombre: 'נון סופית', palabra: 'עָנָן', ttsPalabra: 'ענן', translit: 'Anán', significado: 'Nube', emoji: '☁️', sofit: null, esSofit: true, base: 'נ', nota: 'Es la forma final de נ (Nun). Se alarga hacia abajo al terminar la palabra.' },
        { letra: 'ף', nombre: 'Fe Sofit', ttsNombre: 'פא סופית', palabra: 'אַף', ttsPalabra: 'אף', translit: 'Af', significado: 'Nariz', emoji: '👃', sofit: null, esSofit: true, base: 'פ', nota: 'Es la forma final de פ (Pe/Fe). Suena /f/ al final de palabra.' },
        { letra: 'ץ', nombre: 'Tzadi Sofit', ttsNombre: 'צדי סופית', palabra: 'אֶרֶץ', ttsPalabra: 'ארץ', translit: 'Éretz', significado: 'Tierra / País', emoji: '🌍', sofit: null, esSofit: true, base: 'צ', nota: 'Es la forma final de צ (Tzadi). Suena /tz/ al final de palabra.' }
    ];

    // Ajuste preciso de transliteración de Tapúaj
    const tav = alefato.find(item => item.letra === 'ת');
    if (tav) tav.translit = 'Tapúaj';

    const KEY_STORAGE = 'mavNivel1Progreso';
    const guardado = window.MAVKidsApp.leerJSON(KEY_STORAGE, null);
    const estado = {
        exploradas: guardado && Array.isArray(guardado.exploradas) ? guardado.exploradas : [],
        puntos: guardado ? Number(guardado.puntos) || 0 : 0
    };

    const estadoExploradas = document.getElementById('estado-exploradas');
    const estadoPuntos = document.getElementById('estado-puntos');
    const barraN1 = document.getElementById('barra-n1');
    const rejilla = document.getElementById('rejilla-abecedario');
    const rejillaSofit = document.getElementById('rejilla-sofit');
    const visorLetra = document.getElementById('visor-letra');
    const visorNombre = document.getElementById('visor-nombre');
    const visorSofit = document.getElementById('visor-sofit');
    const visorEmoji = document.getElementById('visor-emoji');
    const visorPalabra = document.getElementById('visor-palabra');
    const visorTranslit = document.getElementById('visor-translit');
    const visorNota = document.getElementById('visor-nota');

    let indiceActual = 0;
    let modoActual = 'explorar';

    // Separa cada letra hebrea junto con sus marcas de nikud sin romper caracteres combinados
    function dividirUnidadesHebreo(palabra) {
        return palabra.match(/[\u05D0-\u05EA][\u0591-\u05C7]*/g) || [palabra];
    }

    function guardarProgreso() {
        window.MAVKidsApp.guardarJSON(KEY_STORAGE, estado);
        actualizarEncabezadoProgreso();
    }

    function actualizarEncabezadoProgreso() {
        const cant = estado.exploradas.length;
        estadoExploradas.textContent = `🔤 ${cant} / ${alefato.length} descubiertas`;
        estadoPuntos.textContent = `⭐ ${estado.puntos} estrellas`;
        barraN1.style.width = `${Math.round((cant / alefato.length) * 100)}%`;
    }

    function crearBotonFicha(item, idx) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ficha-letra';
        if (item.esSofit) btn.classList.add('ficha-sofit');
        if (idx === indiceActual) btn.classList.add('activa');

        if (estado.exploradas.includes(item.letra)) {
            btn.classList.add('vista');
            const estrella = document.createElement('span');
            estrella.className = 'marca-vista';
            estrella.setAttribute('aria-hidden', 'true');
            estrella.textContent = '★';
            btn.appendChild(estrella);
        }

        const sim = document.createElement('span');
        sim.className = 'mayus';
        sim.setAttribute('lang', 'he');
        sim.textContent = item.letra;

        const nom = document.createElement('span');
        nom.className = 'minus';
        nom.textContent = item.nombre.split(' ')[0];

        btn.appendChild(sim);
        btn.appendChild(nom);
        btn.addEventListener('click', () => seleccionarLetra(idx, true));
        return btn;
    }

    function renderRejilla() {
        rejilla.innerHTML = '';
        rejillaSofit.innerHTML = '';

        alefato.forEach((item, idx) => {
            const btn = crearBotonFicha(item, idx);
            if (item.esSofit) {
                rejillaSofit.appendChild(btn);
            } else {
                rejilla.appendChild(btn);
            }
        });
    }

    function reproducirItem(item, soloEspanol) {
        const textoEs = `${item.nombre}. Como en ${item.translit}, que significa ${item.significado}.`;
        if (soloEspanol) {
            window.MAVKidsApp.hablarEspanol(textoEs, 0.9);
            return;
        }
        window.MAVKidsApp.hablarHebreo(`${item.ttsNombre}. ${item.ttsPalabra}`, textoEs, 0.85);
    }

    function seleccionarLetra(idx, pronunciar) {
        indiceActual = (idx + alefato.length) % alefato.length;
        const item = alefato[indiceActual];

        visorLetra.textContent = item.letra;
        visorNombre.textContent = item.nombre;

        if (item.sofit) {
            visorSofit.textContent = `Forma final (sofit): ${item.sofit}`;
            visorSofit.classList.remove('oculto');
        } else if (item.esSofit) {
            visorSofit.textContent = `Letra final de: ${item.base}`;
            visorSofit.classList.remove('oculto');
        } else {
            visorSofit.classList.add('oculto');
        }

        visorEmoji.textContent = item.emoji;

        const unidades = dividirUnidadesHebreo(item.palabra);
        const indiceResaltado = item.esSofit ? unidades.length - 1 : 0;

        visorPalabra.innerHTML = '';
        unidades.forEach((u, uIdx) => {
            if (uIdx === indiceResaltado) {
                const marca = document.createElement('mark');
                marca.textContent = u;
                visorPalabra.appendChild(marca);
            } else {
                visorPalabra.appendChild(document.createTextNode(u));
            }
        });

        visorTranslit.innerHTML = '';
        visorTranslit.appendChild(document.createTextNode(`${item.translit} • `));
        const strong = document.createElement('strong');
        strong.textContent = item.significado;
        visorTranslit.appendChild(strong);

        visorNota.textContent = item.nota;

        if (!estado.exploradas.includes(item.letra)) {
            estado.exploradas.push(item.letra);
            guardarProgreso();
        }

        renderRejilla();
        if (pronunciar) reproducirItem(item, false);
    }

    document.getElementById('btn-hablar-letra').addEventListener('click', () => {
        reproducirItem(alefato[indiceActual], false);
    });
    document.getElementById('btn-guia-es').addEventListener('click', () => {
        reproducirItem(alefato[indiceActual], true);
    });
    document.getElementById('btn-anterior').addEventListener('click', () => seleccionarLetra(indiceActual - 1, true));
    document.getElementById('btn-siguiente').addEventListener('click', () => seleccionarLetra(indiceActual + 1, true));

    const tabExplorar = document.getElementById('tab-explorar');
    const tabJugar = document.getElementById('tab-jugar');
    const panelExplorar = document.getElementById('panel-explorar');
    const panelJugar = document.getElementById('panel-jugar');

    tabExplorar.addEventListener('click', () => {
        modoActual = 'explorar';
        tabExplorar.classList.add('activo');
        tabExplorar.setAttribute('aria-selected', 'true');
        tabJugar.classList.remove('activo');
        tabJugar.setAttribute('aria-selected', 'false');
        panelExplorar.classList.remove('oculto');
        panelJugar.classList.add('oculto');
        window.MAVKidsApp.detenerVoz();
    });

    tabJugar.addEventListener('click', () => {
        modoActual = 'jugar';
        tabJugar.classList.add('activo');
        tabJugar.setAttribute('aria-selected', 'true');
        tabExplorar.classList.remove('activo');
        tabExplorar.setAttribute('aria-selected', 'false');
        panelJugar.classList.remove('oculto');
        panelExplorar.classList.add('oculto');
        nuevaPregunta();
    });

    const quizEmoji = document.getElementById('quiz-emoji');
    const quizPalabra = document.getElementById('quiz-palabra');
    const quizSubpista = document.getElementById('quiz-subpista');
    const quizOpciones = document.getElementById('quiz-opciones');
    const quizFeedback = document.getElementById('quiz-feedback');
    const quizRacha = document.getElementById('quiz-racha');
    const btnSiguienteQuiz = document.getElementById('btn-siguiente-quiz');

    let objetivoActual = null;
    let racha = 0;
    let bloqueado = false;

    function nuevaPregunta() {
        bloqueado = false;
        btnSiguienteQuiz.classList.add('oculto');
        quizFeedback.textContent = '';
        quizFeedback.className = 'mensaje-feedback';

        objetivoActual = alefato[Math.floor(Math.random() * alefato.length)];
        quizEmoji.textContent = objetivoActual.emoji;

        const unidades = dividirUnidadesHebreo(objetivoActual.palabra);
        const ocultarIdx = objetivoActual.esSofit ? unidades.length - 1 : 0;
        quizPalabra.textContent = unidades.map((u, i) => (i === ocultarIdx ? ' _ ' : u)).join('');
        quizSubpista.textContent = `${objetivoActual.translit} • ${objetivoActual.significado}` + (objetivoActual.esSofit ? ' (letra final sofit)' : '');

        const opciones = [objetivoActual];
        while (opciones.length < 4) {
            const candidata = alefato[Math.floor(Math.random() * alefato.length)];
            if (!opciones.some(o => o.letra === candidata.letra)) {
                opciones.push(candidata);
            }
        }

        quizOpciones.innerHTML = '';
        window.MAVKidsApp.mezclarArreglo(opciones).forEach(op => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'btn-opcion-letra';

            const sim = document.createElement('span');
            sim.className = 'op-hebreo';
            sim.setAttribute('lang', 'he');
            sim.textContent = op.letra;

            const nom = document.createElement('span');
            nom.className = 'op-nombre';
            nom.textContent = op.nombre.split(' ')[0];

            btn.appendChild(sim);
            btn.appendChild(nom);
            btn.addEventListener('click', () => verificarRespuesta(op, btn));
            quizOpciones.appendChild(btn);
        });
    }

    function verificarRespuesta(opcion, boton) {
        if (bloqueado) return;

        if (opcion.letra === objetivoActual.letra) {
            bloqueado = true;
            boton.classList.add('correcta');
            racha += 1;
            estado.puntos += 1;
            if (!estado.exploradas.includes(objetivoActual.letra)) {
                estado.exploradas.push(objetivoActual.letra);
            }
            guardarProgreso();
            quizRacha.textContent = `🔥 Racha: ${racha}`;
            quizPalabra.textContent = objetivoActual.palabra;
            quizFeedback.textContent = `🎉 ¡Kol hakavod! ${objetivoActual.letra} (${objetivoActual.nombre}) en ${objetivoActual.translit}. ¡Ganaste 1 estrella!`;
            quizFeedback.className = 'mensaje-feedback fb-ok';
            btnSiguienteQuiz.classList.remove('oculto');
            reproducirItem(objetivoActual, false);
        } else {
            racha = 0;
            quizRacha.textContent = `🔥 Racha: ${racha}`;
            boton.classList.add('incorrecta');
            boton.disabled = true;
            quizFeedback.textContent = `😊 Casi. Esa es ${opcion.letra} (${opcion.nombre}). ¡Intenta otra vez!`;
            quizFeedback.className = 'mensaje-feedback fb-mal';
            window.MAVKidsApp.hablarEspanol(`Esa es la ${opcion.nombre}. Intenta de nuevo.`, 0.9);
        }
    }

    document.getElementById('btn-escuchar-quiz').addEventListener('click', () => {
        if (!objetivoActual) return;
        window.MAVKidsApp.hablarHebreo(
            objetivoActual.ttsPalabra,
            `¿Qué letra falta en ${objetivoActual.translit}, que significa ${objetivoActual.significado}?`,
            0.85
        );
    });
    btnSiguienteQuiz.addEventListener('click', nuevaPregunta);

    window.MAVKidsApp.actualizarIndicadorVoz('estado-voz');
    actualizarEncabezadoProgreso();
    seleccionarLetra(0, false);
})();