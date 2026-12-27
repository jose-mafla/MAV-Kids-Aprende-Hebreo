(function () {
    'use strict';

    const cuentos = [
        {
            id: 'shalom-boker',
            tituloHe: 'שָׁלוֹם בַּבֹּקֶר',
            tituloEs: 'Shalóm en la mañana',
            emoji: '☀️🕊️',
            nivel: 'Fácil',
            tiempo: '1 min',
            resumen: 'Un niño despierta, saluda a sus papás en hebreo y disfruta una dulce naranja.',
            parrafos: [
                {
                    he: 'בֹּקֶר טוֹב! הַשֶּׁמֶשׁ זוֹרַחַת בַּשָּׁמַיִם.',
                    ttsHe: 'בוקר טוב! השמש זורחת בשמיים.',
                    translit: 'Bóker tov! Ha-shémesh zorájat ba-shamáyim.',
                    es: '¡Buenos días! El sol brilla en el cielo.'
                },
                {
                    he: 'הַיֶּלֶד קָם וְאוֹמֵר: "שָׁלוֹם, אַבָּא! שָׁלוֹם, אִמָּא!"',
                    ttsHe: 'הילד קם ואומר: שלום אבא! שלום אמא!',
                    translit: 'Ha-yéled kam ve-omér: "Shalóm, Abá! Shalóm, Imá!"',
                    es: 'El niño se despierta y dice: "¡Hola, papá! ¡Hola, mamá!"'
                },
                {
                    he: 'אִמָּא נוֹתֶנֶת מַיִם וְתַפּוּז מָתוֹק.',
                    ttsHe: 'אמא נותנת מים ותפוז מתוק.',
                    translit: 'Imá noténet máyim ve-tapúz matók.',
                    es: 'Mamá le da agua y una naranja dulce.'
                },
                {
                    he: 'הַיֶּלֶד מְחַיֵּךְ וְאוֹמֵר: "תּוֹדָה רַבָּה!"',
                    ttsHe: 'הילד מחייך ואומר: תודה רבה!',
                    translit: 'Ha-yéled mejayéj ve-omér: "Todá rabá!"',
                    es: 'El niño sonríe y dice: "¡Muchas gracias!"'
                }
            ],
            palabras: [
                { he: 'בֹּקֶר טוֹב', tts: 'בוקר טוב', translit: 'Bóker tov', significado: 'Buenos días' },
                { he: 'שֶׁמֶשׁ', tts: 'שמש', translit: 'Shémesh', significado: 'Sol' },
                { he: 'תּוֹדָה רַבָּה', tts: 'תודה רבה', translit: 'Todá rabá', significado: 'Muchas gracias' }
            ],
            preguntas: [
                { texto: '¿Cómo se dice "Buenos días" en hebreo?', opciones: ['בֹּקֶר טוֹב (Bóker tov)', 'מַיִם (Máyim)', 'סֵפֶר (Séfer)'], correcta: 0 },
                { texto: '¿Qué fruta dulce le da mamá al niño?', opciones: ['Un plátano', 'Una naranja (תַּפּוּז - Tapúz)', 'Una pera'], correcta: 1 },
                { texto: '¿Qué responde el niño al final?', opciones: ['תּוֹדָה רַבָּה (Todá rabá - ¡Muchas gracias!)', 'לַיְלָה טוֹב (Láyla tov)', 'דָּג (Dag)'], correcta: 0 }
            ]
        },
        {
            id: 'jatul-gan',
            tituloHe: 'הֶחָתוּל בַּגָּן',
            tituloEs: 'El gatito en el jardín',
            emoji: '🐱🌳',
            nivel: 'Fácil',
            tiempo: '1 min',
            resumen: 'Un pequeño gato saluda a un pajarito feliz en un jardín verde.',
            parrafos: [
                {
                    he: 'חָתוּל קָטָן מְשַׂחֵק בַּגָּן הַיָּרֹק.',
                    ttsHe: 'חתול קטן משחק בגן הירוק.',
                    translit: 'Jatúl katán mesajék ba-gán ha-yarók.',
                    es: 'Un gatito pequeño juega en el jardín verde.'
                },
                {
                    he: 'הוּא רוֹאֶה עֵץ גָּדוֹל וְצִפּוֹר שְׂמֵחָה.',
                    ttsHe: 'הוא רואה עץ גדול וציפור שמחה.',
                    translit: 'Hu roé etz gadól ve-tzipór smejá.',
                    es: 'Él ve un árbol grande y un pájaro feliz.'
                },
                {
                    he: 'הַחָתוּל אוֹמֵר: "שָׁלוֹם, צִפּוֹר!" וְהַצִּפּוֹר שָׁרָה שִׁיר.',
                    ttsHe: 'החתול אומר: שלום ציפור! והציפור שרה שיר.',
                    translit: 'Ha-jatúl omér: "Shalóm, tzipór!" Ve-ha-tzipór shára shir.',
                    es: 'El gato dice: "¡Hola, pajarito!" Y el pájaro canta una canción.'
                },
                {
                    he: 'שְׁנֵיהֶם חֲבֵרִים טוֹבִים בַּגָּן.',
                    ttsHe: 'שניהם חברים טובים בגן.',
                    translit: 'Shneihém javerím tovím ba-gán.',
                    es: 'Los dos son buenos amigos en el jardín.'
                }
            ],
            palabras: [
                { he: 'חָתוּל', tts: 'חתול', translit: 'Jatúl', significado: 'Gato' },
                { he: 'עֵץ', tts: 'עץ', translit: 'Etz', significado: 'Árbol' },
                { he: 'צִפּוֹר', tts: 'ציפור', translit: 'Tzipór', significado: 'Pájaro' }
            ],
            preguntas: [
                { texto: '¿Quién juega en el jardín verde?', opciones: ['Un pato', 'Un gatito pequeño (חָתוּל - Jatúl)', 'Un león'], correcta: 1 },
                { texto: '¿Qué hace el pájaro cuando lo saludan?', opciones: ['Se esconde', 'Se duerme', 'Canta una canción'], correcta: 2 },
                { texto: '¿Qué significa la palabra "עֵץ" (Etz)?', opciones: ['Árbol', 'Agua', 'Casa'], correcta: 0 }
            ]
        },
        {
            id: 'sefer-sheli',
            tituloHe: 'הַסֵּפֶר שֶׁלִי',
            tituloEs: 'Mi libro favorito',
            emoji: '📖⭐',
            nivel: 'Fácil',
            tiempo: '2 min',
            resumen: 'Descubre la alegría de leer las letras Álef, Bet y Guímel en voz alta.',
            parrafos: [
                {
                    he: 'יֵשׁ לִי סֵפֶר חָדָשׁ בַּבַּיִת.',
                    ttsHe: 'יש לי ספר חדש בבית.',
                    translit: 'Yesh li séfer jadásh ba-báyit.',
                    es: 'Tengo un libro nuevo en casa.'
                },
                {
                    he: 'בַּסֵּפֶר יֵשׁ אוֹתִיּוֹת יָפוֹת: אָלֶף, בֵּית וְגִימֶל.',
                    ttsHe: 'בספר יש אותיות יפות: אלף, בית וגימל.',
                    translit: 'Ba-séfer yesh otiót yafót: Álef, Bet ve-Guímel.',
                    es: 'En el libro hay letras bonitas: Álef, Bet y Guímel.'
                },
                {
                    he: 'אֲנִי קוֹרֵא בְּקוֹל רָם וְלוֹמֵד מִלִּים חֲדָשׁוֹת.',
                    ttsHe: 'אני קורא בקול רם ולומד מילים חדשות.',
                    translit: 'Aní koré be-kól ram ve-loméd milím jadashót.',
                    es: 'Leo en voz alta y aprendo palabras nuevas.'
                },
                {
                    he: 'אֲנִי אוֹהֵב עִבְרִית! זֶה כֵּיף גָּדוֹל.',
                    ttsHe: 'אני אוהב עברית! זה כיף גדול.',
                    translit: 'Aní ohév ivrít! Ze kef gadól.',
                    es: '¡Me encanta el hebreo! Es muy divertido.'
                }
            ],
            palabras: [
                { he: 'סֵפֶר', tts: 'ספר', translit: 'Séfer', significado: 'Libro' },
                { he: 'אוֹתִיּוֹת', tts: 'אותיות', translit: 'Otiót', significado: 'Letras' },
                { he: 'עִבְרִית', tts: 'עברית', translit: 'Ivrít', significado: 'Hebreo' }
            ],
            preguntas: [
                { texto: '¿Qué tres letras aparecen en el libro nuevo?', opciones: ['Álef, Bet y Guímel', 'Mem, Nun y Pe', 'Shin, Resh y Tav'], correcta: 0 },
                { texto: '¿Qué significa "סֵפֶר" (Séfer)?', opciones: ['Mesa', 'Libro', 'Pez'], correcta: 1 },
                { texto: '¿Cómo se siente el niño aprendiendo hebreo (עִבְרִית)?', opciones: ['Cansado', 'Aburrido', 'Muy feliz porque es divertido'], correcta: 2 }
            ]
        },
        {
            id: 'dag-mayim',
            tituloHe: 'הַדָּג וְהַמַּיִם',
            tituloEs: 'El pez y el agua',
            emoji: '🐟🌊',
            nivel: 'Medio',
            tiempo: '2 min',
            resumen: 'Un pez descubre un globo rojo flotando y celebra lo bello que es el mundo.',
            parrafos: [
                {
                    he: 'בַּמַּיִם הַכְּחוּלִים שׂוֹחֶה דָּג קָטָן.',
                    ttsHe: 'במים הכחולים שוחה דג קטן.',
                    translit: 'Ba-máyim ha-kjulím sojé dag katán.',
                    es: 'En el agua azul nada un pez pequeño.'
                },
                {
                    he: 'לְפֶתַע הוּא רוֹאֶה בָּלוֹן אָדֹם עָף בַּשָּׁמַיִם.',
                    ttsHe: 'לפתע הוא רואה בלון אדום עף בשמיים.',
                    translit: 'Le-feta hu roé balón adóm af ba-shamáyim.',
                    es: 'De pronto él ve un globo rojo volando en el cielo.'
                },
                {
                    he: 'הַדָּג קוֹפֵץ בְּשִׂמְחָה וְקוֹרֵא: "הָעוֹלָם כָּל כָּךְ יָפֶה!"',
                    ttsHe: 'הדג קופץ בשמחה וקורא: העולם כל כך יפה!',
                    translit: 'Ha-dag kofétz be-simjá ve-koré: "Ha-olám kol kaj yafé!"',
                    es: 'El pez salta de alegría y exclama: "¡El mundo es tan hermoso!"'
                },
                {
                    he: 'בַּלַּיְלָה הַיָּרֵחַ הַלָּבָן שׁוֹמֵר עָלָיו.',
                    ttsHe: 'בלילה הירח הלבן שומר עליו.',
                    translit: 'Ba-láyla ha-yaréaj ha-laván shomér aláv.',
                    es: 'Por la noche la luna blanca lo cuida.'
                }
            ],
            palabras: [
                { he: 'מַיִם', tts: 'מים', translit: 'Máyim', significado: 'Agua' },
                { he: 'בָּלוֹן', tts: 'בלון', translit: 'Balón', significado: 'Globo' },
                { he: 'עוֹלָם', tts: 'עולם', translit: 'Olám', significado: 'Mundo' }
            ],
            preguntas: [
                { texto: '¿De qué color es el globo que ve el pez?', opciones: ['Rojo (אָדֹם)', 'Verde', 'Amarillo'], correcta: 0 },
                { texto: '¿Qué significa la palabra "עוֹלָם" (Olám)?', opciones: ['Noche', 'Mundo', 'Vela'], correcta: 1 },
                { texto: '¿Quién cuida al pez durante la noche?', opciones: ['Un barco', 'La lluvia', 'La luna blanca (הַיָּרֵחַ)'], correcta: 2 }
            ]
        },
        {
            id: 'ahava-mishpaja',
            tituloHe: 'אַהֲבָה בַּמִּשְׁפָּחָה',
            tituloEs: 'Amor en familia',
            emoji: '💖🏠',
            nivel: 'Medio',
            tiempo: '2 min',
            resumen: 'Una familia feliz se reúne en casa con un pastel de naranja y mucha paz.',
            parrafos: [
                {
                    he: 'בְּכָל עֶרֶב הַמִּשְׁפָּחָה יוֹשֶׁבֶת יַחַד בַּבַּיִת.',
                    ttsHe: 'בכל ערב המשפחה יושבת יחד בבית.',
                    translit: 'Be-jol érev ha-mishpajá yoshévet yájad ba-báyit.',
                    es: 'Cada tarde la familia se reúne junta en casa.'
                },
                {
                    he: 'אַבָּא מְחַיֵּךְ וְאִמָּא מְכִינָה עוּגַת תַּפּוּז.',
                    ttsHe: 'אבא מחייך ואמא מכינה עוגת תפוז.',
                    translit: 'Abá mejayéj ve-Imá mejiná ugát tapúz.',
                    es: 'Papá sonríe y mamá prepara un pastel de naranja.'
                },
                {
                    he: 'הַיֶּלֶד וְהַיַּלְדָּה שָׁרִים בְּלֵב שָׂמֵחַ.',
                    ttsHe: 'הילד והילדה שרים בלב שמח.',
                    translit: 'Ha-yéled ve-ha-yaldá sharím be-lev saméaj.',
                    es: 'El niño y la niña cantan con el corazón feliz.'
                },
                {
                    he: 'יֵשׁ הַרְבֵּה אַהֲבָה וְשָׁלוֹם בַּבַּיִת שֶׁלָּנוּ.',
                    ttsHe: 'יש הרבה אהבה ושלום בבית שלנו.',
                    translit: 'Yesh harbé ahavá ve-shalóm ba-báyit shelánu.',
                    es: 'Hay mucho amor y paz en nuestra casa.'
                }
            ],
            palabras: [
                { he: 'מִשְׁפָּחָה', tts: 'משפחה', translit: 'Mishpajá', significado: 'Familia' },
                { he: 'לֵב', tts: 'לב', translit: 'Lev', significado: 'Corazón' },
                { he: 'אַהֲבָה', tts: 'אהבה', translit: 'Ahavá', significado: 'Amor' }
            ],
            preguntas: [
                { texto: '¿Qué prepara mamá para la familia?', opciones: ['Sopa de letras', 'Pastel de naranja (עוּגַת תַּפּוּז)', 'Ensalada'], correcta: 1 },
                { texto: '¿Qué hacen el niño y la niña?', opciones: ['Cantan con el corazón feliz', 'Se van a correr', 'Duermen temprano'], correcta: 0 },
                { texto: '¿Qué significa "אַהֲבָה" (Ahavá)?', opciones: ['Sol', 'Amor', 'Jardín'], correcta: 1 }
            ]
        }
    ];

    const KEY_STORAGE = 'mavNivel3Progreso';
    const TAMANOS_VALIDOS = [16, 18, 20, 22, 24, 26, 28, 30];
    const guardado = window.MAVKidsApp.leerJSON(KEY_STORAGE, []);
    const leidos = Array.isArray(guardado) ? guardado : [];

    const estadoCuentos = document.getElementById('estado-cuentos');
    const barraN3 = document.getElementById('barra-n3');
    const vistaBiblioteca = document.getElementById('vista-biblioteca');
    const vistaLector = document.getElementById('vista-lector');
    const rejillaCuentos = document.getElementById('rejilla-cuentos');
    const lectorEmoji = document.getElementById('lector-emoji');
    const lectorTituloHe = document.getElementById('lector-titulo-he');
    const lectorTituloEs = document.getElementById('lector-titulo-es');
    const lectorMeta = document.getElementById('lector-meta');
    const lectorTexto = document.getElementById('lector-texto');
    const listaMagicas = document.getElementById('lista-magicas');
    const contenedorPreguntas = document.getElementById('contenedor-preguntas');
    const cuentoFeedback = document.getElementById('cuento-feedback');
    const btnLeerHe = document.getElementById('btn-leer-hebreo');
    const btnLeerEs = document.getElementById('btn-leer-espanol');
    const btnDetener = document.getElementById('btn-detener-lectura');
    const btnMarcar = document.getElementById('btn-marcar-leido');

    let filtroActual = 'todos';
    let idxCuentoActual = 0;
    let tamanoFuente = 20;
    let respuestasAcertadas = new Set();
    let lecturaToken = 0;

    function aplicarClaseTamano() {
        TAMANOS_VALIDOS.forEach(t => lectorTexto.classList.remove(`tam-${t}`));
        lectorTexto.classList.add(`tam-${tamanoFuente}`);
    }

    function guardarLeidos() {
        window.MAVKidsApp.guardarJSON(KEY_STORAGE, leidos);
        actualizarBarra();
    }

    function actualizarBarra() {
        estadoCuentos.textContent = `📚 ${leidos.length} / ${cuentos.length} cuentos leídos`;
        barraN3.style.width = `${Math.round((leidos.length / cuentos.length) * 100)}%`;
    }

    function detenerLectura() {
        lecturaToken++;
        window.MAVKidsApp.detenerVoz();
        document.querySelectorAll('#lector-texto .bloque-parrafo').forEach(p => p.classList.remove('leyendo'));
        btnLeerHe.classList.remove('oculto');
        btnLeerEs.classList.remove('oculto');
        btnDetener.classList.add('oculto');
    }

    function leerEnVozAlta(idioma) {
        if (!('speechSynthesis' in window)) return;
        detenerLectura();
        const miToken = lecturaToken;
        const c = cuentos[idxCuentoActual];
        const bloques = Array.from(document.querySelectorAll('#lector-texto .bloque-parrafo'));
        if (!bloques.length) return;

        btnLeerHe.classList.add('oculto');
        btnLeerEs.classList.add('oculto');
        btnDetener.classList.remove('oculto');

        const usarVozHebrea = idioma === 'he' && window.MAVKidsApp.tieneVozHebreo();
        const vozHe = usarVozHebrea ? window.MAVKidsApp.obtenerVozHebreo() : null;
        const vozEs = window.MAVKidsApp.obtenerVozEspanol();

        let idx = 0;
        function leerSiguiente() {
            if (miToken !== lecturaToken || idx >= bloques.length) {
                if (miToken === lecturaToken) detenerLectura();
                return;
            }
            bloques.forEach(b => b.classList.remove('leyendo'));
            bloques[idx].classList.add('leyendo');

            const pData = c.parrafos[idx];
            const texto = usarVozHebrea ? pData.ttsHe : (idioma === 'he' ? pData.translit : pData.es);
            const utter = new SpeechSynthesisUtterance(texto);
            if (usarVozHebrea) {
                utter.lang = 'he-IL';
                if (vozHe) utter.voice = vozHe;
                utter.rate = 0.85;
            } else {
                utter.lang = 'es-CO';
                if (vozEs) utter.voice = vozEs;
                utter.rate = 0.9;
            }

            utter.onend = () => {
                if (miToken !== lecturaToken) return;
                idx++;
                leerSiguiente();
            };
            utter.onerror = () => {
                if (miToken === lecturaToken) detenerLectura();
            };
            window.speechSynthesis.speak(utter);
        }
        leerSiguiente();
    }

    function renderBiblioteca() {
        rejillaCuentos.innerHTML = '';
        const visibles = filtroActual === 'todos'
            ? cuentos
            : cuentos.filter(c => c.nivel === filtroActual);

        visibles.forEach(c => {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'tarjeta-cuento';

            const portada = document.createElement('div');
            portada.className = 'cuento-portada';
            portada.textContent = c.emoji;

            if (leidos.includes(c.id)) {
                const badge = document.createElement('span');
                badge.className = 'insignia-leido';
                badge.textContent = '✓ Leído';
                portada.appendChild(badge);
            }

            const cuerpo = document.createElement('div');
            cuerpo.className = 'cuento-cuerpo';

            const tags = document.createElement('div');
            tags.className = 'cuento-etiquetas';
            tags.textContent = `${c.nivel} • ${c.tiempo}`;

            const heTitle = document.createElement('div');
            heTitle.className = 'cuento-titulo-he-card texto-hebreo';
            heTitle.setAttribute('dir', 'rtl');
            heTitle.setAttribute('lang', 'he');
            heTitle.textContent = c.tituloHe;

            const h3 = document.createElement('h3');
            h3.textContent = c.tituloEs;

            const p = document.createElement('p');
            p.textContent = c.resumen;

            cuerpo.appendChild(tags);
            cuerpo.appendChild(heTitle);
            cuerpo.appendChild(h3);
            cuerpo.appendChild(p);
            card.appendChild(portada);
            card.appendChild(cuerpo);

            card.addEventListener('click', () => abrirCuento(cuentos.findIndex(item => item.id === c.id)));
            rejillaCuentos.appendChild(card);
        });
    }

    function marcarActualComoLeido(mostrarMensaje) {
        const c = cuentos[idxCuentoActual];
        if (!leidos.includes(c.id)) {
            leidos.push(c.id);
            guardarLeidos();
        }
        btnMarcar.textContent = '⭐ ¡Cuento completado!';
        btnMarcar.disabled = true;
        if (mostrarMensaje) {
            cuentoFeedback.textContent = `🎉 ¡Kol hakavod! Terminaste "${c.tituloEs}".`;
            cuentoFeedback.className = 'mensaje-feedback fb-ok';
        }
    }

    function abrirCuento(indice) {
        detenerLectura();
        idxCuentoActual = (indice + cuentos.length) % cuentos.length;
        const c = cuentos[idxCuentoActual];
        respuestasAcertadas = new Set();

        lectorEmoji.textContent = c.emoji;
        lectorTituloHe.textContent = c.tituloHe;
        lectorTituloEs.textContent = c.tituloEs;
        lectorMeta.textContent = `${c.nivel} • Lectura de ${c.tiempo}`;

        lectorTexto.innerHTML = '';
        aplicarClaseTamano();
        c.parrafos.forEach(pData => {
            const bloque = document.createElement('div');
            bloque.className = 'bloque-parrafo';

            const lHe = document.createElement('p');
            lHe.className = 'linea-hebreo';
            lHe.setAttribute('dir', 'rtl');
            lHe.setAttribute('lang', 'he');
            lHe.textContent = pData.he;

            const lTr = document.createElement('p');
            lTr.className = 'linea-translit';
            lTr.textContent = pData.translit;

            const lEs = document.createElement('p');
            lEs.className = 'linea-espanol';
            lEs.textContent = pData.es;

            bloque.appendChild(lHe);
            bloque.appendChild(lTr);
            bloque.appendChild(lEs);
            lectorTexto.appendChild(bloque);
        });

        listaMagicas.innerHTML = '';
        c.palabras.forEach(item => {
            const li = document.createElement('li');
            li.className = 'item-magica';

            const btnAudio = document.createElement('button');
            btnAudio.type = 'button';
            btnAudio.className = 'btn-audio-mini';
            btnAudio.textContent = '🔊';
            btnAudio.title = `Escuchar ${item.translit}`;
            btnAudio.addEventListener('click', () => {
                window.MAVKidsApp.hablarHebreo(item.tts, `${item.translit}, que significa ${item.significado}.`, 0.85);
            });

            const spanHe = document.createElement('span');
            spanHe.className = 'magica-hebreo';
            spanHe.setAttribute('dir', 'rtl');
            spanHe.setAttribute('lang', 'he');
            spanHe.textContent = item.he;

            const spanDesc = document.createElement('span');
            spanDesc.textContent = `(${item.translit}) — ${item.significado}`;

            li.appendChild(btnAudio);
            li.appendChild(spanHe);
            li.appendChild(spanDesc);
            listaMagicas.appendChild(li);
        });

        contenedorPreguntas.innerHTML = '';
        c.preguntas.forEach((preg, pIdx) => {
            const box = document.createElement('div');
            box.className = 'pregunta-item';
            const tituloP = document.createElement('p');
            tituloP.textContent = `${pIdx + 1}. ${preg.texto}`;
            box.appendChild(tituloP);

            const opsWrap = document.createElement('div');
            opsWrap.className = 'opciones-pregunta';

            preg.opciones.forEach((opTexto, oIdx) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'btn-respuesta';
                btn.textContent = opTexto;
                btn.addEventListener('click', () => {
                    if (respuestasAcertadas.has(pIdx)) return;
                    if (oIdx === preg.correcta) {
                        btn.classList.add('correcta');
                        respuestasAcertadas.add(pIdx);
                        opsWrap.querySelectorAll('button').forEach(b => { b.disabled = true; });
                        if (respuestasAcertadas.size === c.preguntas.length) {
                            marcarActualComoLeido(true);
                        } else {
                            cuentoFeedback.textContent = '✅ ¡Muy buena comprensión! Continúa con las demás preguntas.';
                            cuentoFeedback.className = 'mensaje-feedback fb-ok';
                        }
                    } else {
                        btn.classList.add('incorrecta');
                        btn.disabled = true;
                        cuentoFeedback.textContent = '😊 Revisa el cuento otra vez y prueba otra opción.';
                        cuentoFeedback.className = 'mensaje-feedback fb-mal';
                    }
                });
                opsWrap.appendChild(btn);
            });

            box.appendChild(opsWrap);
            contenedorPreguntas.appendChild(box);
        });

        const yaLeido = leidos.includes(c.id);
        btnMarcar.textContent = yaLeido ? '⭐ ¡Cuento completado!' : '✅ Marcar como leído';
        btnMarcar.disabled = yaLeido;
        cuentoFeedback.textContent = '';
        cuentoFeedback.className = 'mensaje-feedback';

        vistaBiblioteca.classList.add('oculto');
        vistaLector.classList.remove('oculto');
        window.MAVKidsApp.irArribaSuave();
    }

    document.getElementById('btn-volver-biblioteca').addEventListener('click', () => {
        detenerLectura();
        vistaLector.classList.add('oculto');
        vistaBiblioteca.classList.remove('oculto');
        renderBiblioteca();
    });

    btnLeerHe.addEventListener('click', () => leerEnVozAlta('he'));
    btnLeerEs.addEventListener('click', () => leerEnVozAlta('es'));
    btnDetener.addEventListener('click', detenerLectura);

    document.getElementById('btn-letra-mas').addEventListener('click', () => {
        tamanoFuente = Math.min(30, tamanoFuente + 2);
        aplicarClaseTamano();
    });
    document.getElementById('btn-letra-menos').addEventListener('click', () => {
        tamanoFuente = Math.max(16, tamanoFuente - 2);
        aplicarClaseTamano();
    });

    document.getElementById('btn-modo-papel').addEventListener('click', function () {
        const activo = vistaLector.classList.toggle('modo-crema');
        this.textContent = activo ? '☀️ Fondo blanco' : '🌙 Papel cálido';
    });

    btnMarcar.addEventListener('click', () => marcarActualComoLeido(true));
    document.getElementById('btn-cuento-ant').addEventListener('click', () => abrirCuento(idxCuentoActual - 1));
    document.getElementById('btn-cuento-sig').addEventListener('click', () => abrirCuento(idxCuentoActual + 1));

    document.querySelectorAll('[data-nivel-cuento]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('[data-nivel-cuento]').forEach(b => b.classList.remove('activo'));
            btn.classList.add('activo');
            filtroActual = btn.dataset.nivelCuento;
            renderBiblioteca();
        });
    });

    window.addEventListener('beforeunload', detenerLectura);

    window.MAVKidsApp.actualizarIndicadorVoz('estado-voz');
    actualizarBarra();
    renderBiblioteca();
})();