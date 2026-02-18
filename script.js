/* ============================================
   🎮 LA ORDEN DEL BIT - MISIÓN XAR-7
   ============================================
   
   MISIÓN: Completar el sistema de decisiones
   del juego interactivo
   
   DIFICULTAD: ⭐⭐ Intermedio
   
   ============================================ */


// ============================================
// ! FASE 1: CONECTAR ELEMENTOS DEL DOM
// ============================================
// ? ¿Qué es el DOM? Es la representación de tu HTML en JavaScript
// ? Con querySelector puedes "agarrar" elementos del HTML para usarlos aquí
// * Ya hay un ejemplo completo (gameImage), sigue el mismo patrón

const gameImage = document.querySelector('#game-image');

// TODO: Captura el elemento con id 'narrative-text'
// * Pista: Copia la línea de arriba y cambia el id
const narrativeText = document.querySelector('#narrative-text');

// TODO: Captura el elemento con id 'button-container'
const buttonContainer = document.querySelector('#button-container');

// TODO: Captura el elemento con id 'ending-feedback'
const endingFeedback = document.querySelector('#ending-feedback');


// ============================================
// ! VARIABLES DE ESTADO DEL JUEGO
// ============================================
// * Estas variables controlan en qué parte del juego estamos
// * Son como "banderas" que nos dicen qué mostrar

let currentScene = 'intro'; // * Escena actual (intro, decision1, goodEnding, etc.)
let gameEnded = false; // * ¿El juego terminó? true o false
let playCount = 0;

const clickSound = new Audio('mixkit-sci-fi-click-900.wav');
clickSound.volume = 0.4; // Volumen de 0.0 a 1.0

function playClickSound() {
    clickSound.currentTime = 0; // Permite clicks rápidos
    clickSound.play();
}
// ============================================
// 📖 NARRATIVAS DEL JUEGO
// ============================================
// ! NO TOCAR ESTA SECCIÓN - Ya está completa
// * Este objeto contiene todas las historias del juego
// * Puedes acceder a ellas así: narratives.intro, narratives.decision1, etc.

const narratives = {
    intro: `
        <p><strong>PLANETA XAR-7 - SECTOR FRONTERIZO</strong></p>
        <p>Eres un Caballero de la <strong class="blink">ORDEN DEL BIT</strong>, la élite tecnológica 
        que protege los datos de la galaxia.</p>
        <p>Una transmisión urgente ha llegado a la Orden:</p>
        <p><em>"Las bases de datos del Núcleo Central han sido robadas. 
        El ladrón fue visto por última vez en el planeta desértico XAR-7."</em></p>
        <p>Tu nave aterriza en el inhóspito planeta. Arena roja hasta donde alcanza la vista. 
        Estructuras abandonadas. Silencio absoluto.</p>
        <p><strong>TU MISIÓN:</strong> Recuperar las bases de datos y capturar al ladrón.</p>
        <p class="blink" style="color: var(--pixel-gold);">¿Estás listo para comenzar?</p>
    `,

    decision1: `
        <p><strong>ZONA DE ATERRIZAJE - XAR-7</strong></p>
        <p>Sales de tu nave. El viento arrastra arena contra tu armadura.</p>
        <p>Tu escáner detecta <strong>tres señales diferentes:</strong></p>
        <p>📡 <strong>SEÑAL AZUL:</strong> Interferencia electrónica a 2 km al norte. 
        Podría ser tecnología avanzada... o una trampa.</p>
        <p>👣 <strong>RASTRO VISUAL:</strong> Huellas frescas que se adentran en el desierto. 
        El ladrón podría estar cerca, pero hay peligro en estas arenas.</p>
        <p>🆘 <strong>SEÑAL DE EMERGENCIA:</strong> Transmisión de socorro a unos kilómetros al este. 
        Mercaderes en apuros. Esto podría desviarte de tu misión...</p>
        <p><strong>DECISIÓN CRÍTICA:</strong> ¿Qué camino tomas?</p>
    `,

    goodEnding: `
        <p><strong>REFUGIO SUBTERRÁNEO - 2 KM AL NORTE</strong></p>
        <p>Tu análisis era correcto. La señal electrónica te llevó a un refugio oculto bajo las dunas.</p>
        <p>Dentro encuentras al ladrón: un antiguo hacker renegado intentando descifrar los datos robados.</p>
        <p><strong>"¡Maldición! ¿Cómo me encontraste tan rápido?"</strong></p>
        <p>Lo capturas sin resistencia. Recuperas las <strong>BASES DE DATOS INTACTAS</strong>.</p>
        <p>Transmites a la Orden: <em>"Misión cumplida. Datos recuperados. Ladrón bajo custodia."</em></p>
        <p style="color: var(--pixel-green);" class="blink">🎉 ¡MISIÓN EXITOSA! 🎉</p>
    `,

    badEnding: `
        <p><strong>DESIERTO DE ARENA ROJA - UBICACIÓN DESCONOCIDA</strong></p>
        <p>Decidiste seguir las huellas sin analizar. Avanzas con confianza por las dunas...</p>
        <p>De repente, la arena bajo tus pies se hunde.</p>
        <p><strong>¡RUGIDO ENSORDECEDOR!</strong></p>
        <p>Un <strong>GUSANO DE ARENA</strong> gigantesco emerge de las profundidades. 
        Sus múltiples mandíbulas se abren revelando hileras de dientes afilados.</p>
        <p>Tu armadura no es rival para una criatura de este tamaño.</p>
        <p>Lo último que ves es oscuridad...</p>
        <p style="color: var(--pixel-red);" class="blink">💀 FIN - DEVORADO POR EL GUSANO 💀</p>
        <p><em>La Orden envía un segundo equipo... pero para ti, la misión ha terminado.</em></p>
    `,

    merchantsEncounter: `
        <p><strong>CAMPAMENTO DE MERCADERES - LÍMITE ESTE DEL DESIERTO</strong></p>
        <p>Decides investigar la señal de emergencia. A unos kilómetros encuentras un pequeño campamento.</p>
        <p>Un grupo de <strong>MERCADERES INTERESTELARES</strong> te recibe con alivio.</p>
        <p><em>"¡Gracias a las estrellas! Nuestro MECH DE CARGA se averió hace horas. 
        No tenemos las herramientas para repararlo."</em></p>
        <p>El líder del grupo te mira con esperanza:</p>
        <p><strong>"Si nos ayudas a repararlo, te pagaremos generosamente. 
        Tenemos... información valiosa. Coordenadas que podrían interesarte."</strong></p>
        <p>Miras tu cronómetro. Ayudarlos te tomará al menos <strong>dos días</strong>. 
        El ladrón podría escapar del planeta en ese tiempo...</p>
        <p><strong>NUEVA DECISIÓN:</strong></p>
        <p style="color: var(--pixel-blue);">¿Los ayudas y arriesgas tu misión principal...</p>
        <p style="color: var(--pixel-red);">...o los ignoras y continúas solo?</p>
    `,

    secretEnding: `
        <p><strong>TEMPLO ANTIGUO - COORDENADAS ENCRIPTADAS</strong></p>
        <p>Pasaste dos días ayudando a los mercaderes. Finalmente, el mech está operativo.</p>
        <p>Como agradecimiento, te entregan un <strong>CRISTAL DE DATOS ENCRIPTADO</strong>:</p>
        <p><em>"Lo encontramos en unas ruinas. Nunca pudimos descifrarlo, pero tú tienes la tecnología de la Orden."</em></p>
        <p>Tu escáner descifra el cristal. Son <strong>COORDENADAS</strong>.</p>
        <p>Viajas a la ubicación. Bajo las arenas, oculto durante milenios...</p>
        <p>Un <strong>TEMPLO DE LA ORDEN</strong> perdido hace siglos.</p>
        <p>En su interior, intactos y perfectamente preservados:</p>
        <p>📜 <strong>LOS PLANOS ORIGINALES</strong> de la primera nave interestelar de la Orden.</p>
        <p>Estos planos se creían perdidos para siempre. Su valor histórico y tecnológico es <strong>INCALCULABLE</strong>.</p>
        <p>Transmites a la Orden. Largo silencio. Luego:</p>
        <p><em>"Caballero... has hecho un descubrimiento que cambiará la historia de la Orden. 
        Te concedemos la <strong>MEDALLA DEL BIT SUPREMO</strong> 
        y el rango de <strong>MAESTRO DIGITAL</strong>."</em></p>
        <p style="color: var(--pixel-purple);" class="blink">✨ ¡FINAL SECRETO DESBLOQUEADO! ✨</p>
        <p><strong>🏆 ASCENDIDO A MAESTRO DIGITAL 🏆</strong></p>
    `,

    abandonmentEnding: `
        <p><strong>DESIERTO DE XAR-7 - DÍAS DESPUÉS</strong></p>
        <p>Decidiste no ayudar a los mercaderes. "No tengo tiempo para esto", pensaste.</p>
        <p>Continuaste tu búsqueda del ladrón, adentrándote más en el desierto...</p>
        <p>De repente, el cielo se oscurece. <strong>TORMENTA DE ARENA</strong>.</p>
        <p>Arena roja te golpea desde todas direcciones. Pierdes la orientación.</p>
        <p>El sistema de navegación falla. Las comunicaciones se cortan.</p>
        <p><strong>TRES DÍAS PERDIDO EN LA TORMENTA.</strong></p>
        <p>Cuando finalmente la tormenta cesa, apenas puedes caminar. 
        Llegas a tu nave con lo último de tu energía.</p>
        <p>El ladrón escapó hace tiempo. Misión fallida.</p>
        <p>Transmisión de la Orden:</p>
        <p><em>"Tu falta de criterio puso en riesgo la misión. 
        Las bases de datos siguen perdidas. 
        <strong>ERES DEGRADADO DE RANGO</strong>."</em></p>
        <p style="color: var(--pixel-red);" class="blink">⚠️ FIN - MISIÓN FALLIDA ⚠️</p>
        <p><strong>REPRENSIÓN DEL CONSEJO - DEGRADACIÓN</strong></p>
    `
};


// ============================================
// 🎨 FEEDBACKS VISUALES DE FINALES
// ============================================
// ! NO TOCAR ESTA SECCIÓN - Ya está completa
// * Este objeto contiene el HTML de feedback para cada final
// * Lo usarás en la FASE 5 para mostrar la caja de resultados

const feedbacks = {
    goodEnding: `
        <div class="ending-title">✅ FINAL BUENO ✅</div>
        <p>MISIÓN COMPLETADA</p>
        <p>DATOS RECUPERADOS</p>
        <p>LADRÓN CAPTURADO</p>
        <p style="margin-top: 20px; color: var(--pixel-gold);">
            +500 PUNTOS DE EXPERIENCIA
        </p>
    `,

    badEnding: `
        <div class="ending-title">❌ FINAL MALO ❌</div>
        <p>MISIÓN FALLIDA</p>
        <p>CABALLERO CAÍDO</p>
        <p>GUSANO DE ARENA VICTORIOSO</p>
        <p style="margin-top: 20px; color: var(--pixel-gold);">
            "La paciencia es virtud del guerrero digital."
        </p>
    `,

    secretEnding: `
        <div class="ending-title">🌟 FINAL SECRETO 🌟</div>
        <p>DESCUBRIMIENTO HISTÓRICO</p>
        <p>PLANOS ANCESTRALES RECUPERADOS</p>
        <p>RANGO: MAESTRO DIGITAL</p>
        <p style="margin-top: 20px; color: var(--pixel-gold);">
            +10,000 PUNTOS DE EXPERIENCIA
        </p>
        <p class="blink">¡LOGRO DESBLOQUEADO!</p>
    `,

    abandonmentEnding: `
        <div class="ending-title">❌ FINAL MALO ❌</div>
        <p>MISIÓN FALLIDA</p>
        <p>PERDIDO EN LA TORMENTA</p>
        <p>DEGRADADO DE RANGO</p>
        <p style="margin-top: 20px; color: var(--pixel-gold);">
            "La compasión también es fortaleza."
        </p>
    `
};


// ============================================
// ! FASE 2: ESCENA DE INTRODUCCIÓN
// ============================================
// * Esta es la primera escena que ve el jugador
// * Aquí debes configurar la imagen, texto y botón de inicio

console.log('🎮 Iniciando La Orden del Bit - Misión XAR-7');
gameImage.src = 'images/1.png';
narrativeText.innerHTML = narratives.intro;


const btnStart = document.createElement('button');
btnStart.classList.add('btn-pixel', 'btn-primary-pixel');
btnStart.textContent = '▶ INICIAR MISIÓN';

btnStart.addEventListener('click', () => {
    currentScene = 'decision1';
    showDecision1();
});

buttonContainer.appendChild(btnStart);

// TODO: Cambia la imagen del juego a la imagen de introducción
// * Pista: gameImage.src = 'ruta/de/la/imagen'
// * La imagen de intro es: 'images/1.png'



// TODO: Cambia el texto narrativo para mostrar la introducción
// * Pista: narrativeText.innerHTML = narratives.???
// * Recuerda que 'intro' es la clave del objeto narratives



// TODO: Crea el botón de "INICIAR MISIÓN"
// * Sigue estos pasos:
// 1. Crea un nuevo elemento button: document.createElement('button')
// 2. Dale las clases CSS: 'btn-pixel btn-primary-pixel'
// 3. Dale el texto: '▶ INICIAR MISIÓN'
// 4. Agrega un evento click que cambie currentScene a 'decision1'
// 5. Muestra la primera decisión (llama a la función showDecision1)
// 6. Agrega el botón al buttonContainer

// * Estructura de ejemplo:
// const btnStart = document.createElement('button');
// btnStart.className = 'btn-pixel btn-primary-pixel';
// btnStart.textContent = '▶ INICIAR MISIÓN';
// btnStart.addEventListener('click', () => {
//     currentScene = 'decision1';
//     showDecision1(); // Llama a la función de la fase 3
// });
// buttonContainer.appendChild(btnStart);




// ============================================
// ! FASE 3: PRIMERA DECISIÓN (3 CAMINOS)
// ============================================
// * Cuando el jugador hace click en "INICIAR MISIÓN"
// * debe aparecer la escena 'decision1' con 3 botones

// TODO: Crea una función llamada showDecision1()
// * Esta función debe:
// 1. Cambiar la imagen a 'images/2.png'
// 2. Cambiar el texto narrativo a narratives.decision1
// 3. Limpiar los botones anteriores con: buttonContainer.innerHTML = ''
// 4. Crear 3 nuevos botones para las 3 opciones

function showDecision1() {
    gameImage.src = 'images/2.png';
    narrativeText.innerHTML = narratives.decision1;
    buttonContainer.innerHTML = '';
    const buttonA = document.createElement('button');
    const buttonB = document.createElement('button');
    const buttonC = document.createElement('button');

    buttonA.classList.add('btn-pixel', 'btn-success-pixel');
    buttonB.classList.add('btn-pixel', 'btn-danger-pixel');
    buttonC.classList.add('btn-pixel', 'btn-warning-pixel');

    buttonA.textContent = '🔍 ANALIZAR SEÑALES';
    buttonB.textContent = '⚡ AVANZAR SIN ANÁLISIS';
    buttonC.textContent = '🆘 INVESTIGAR EMERGENCIA';

    buttonA.addEventListener('click', () => {
        currentScene = 'goodEnding';
        showGoodEnding();
    });

    buttonB.addEventListener('click', () => {
        currentScene = 'badEnding';
        showBadEnding();
    });

    buttonC.addEventListener('click', () => {
        currentScene = 'merchantsEncounter';
        showMerchantsEncounter();
    });

    buttonContainer.appendChild(buttonA);
    buttonContainer.appendChild(document.createElement('br'));
    buttonContainer.appendChild(buttonB);
    buttonContainer.appendChild(document.createElement('br'));
    buttonContainer.appendChild(buttonC);



    // TODO: Cambia el texto narrativo
    // narrativeText.innerHTML = ???


    // TODO: Limpia los botones anteriores
    // buttonContainer.innerHTML = '';


    // ! BOTÓN A: 🔍 ANALIZAR SEÑALES
    // * Este botón lleva al FINAL BUENO
    // TODO: Crea el botón A con:
    // - Clases: 'btn-pixel btn-success-pixel'
    // - Texto: '🔍 ANALIZAR SEÑALES'
    // - Click: cambiar currentScene a 'goodEnding' y llamar a showGoodEnding()



    // * Separador visual
    // buttonContainer.appendChild(document.createElement('br'));


    // ! BOTÓN B: ⚡ AVANZAR SIN ANÁLISIS
    // * Este botón lleva al FINAL MALO (gusano)
    // TODO: Crea el botón B con:
    // - Clases: 'btn-pixel btn-danger-pixel'
    // - Texto: '⚡ AVANZAR SIN ANÁLISIS'
    // - Click: cambiar currentScene a 'badEnding' y llamar a showBadEnding()



    // * Separador visual
    // buttonContainer.appendChild(document.createElement('br'));


    // ! BOTÓN C: 🆘 INVESTIGAR EMERGENCIA
    // * Este botón lleva al ENCUENTRO CON MERCADERES
    // TODO: Crea el botón C con:
    // - Clases: 'btn-pixel btn-warning-pixel'
    // - Texto: '🆘 INVESTIGAR EMERGENCIA'
    // - Click: cambiar currentScene a 'merchantsEncounter' y llamar a showMerchantsEncounter()



}
function loadPlayCount() {
    const savedCount = localStorage.getItem('xar7_play_count');

    if (savedCount) {
        playCount = parseInt(savedCount);
    } else {
        playCount = 0;
    }

    updatePlayCounterUI();
}

function updatePlayCounterUI() {
    let counterElement = document.querySelector('#play-counter');

    if (!counterElement) {
        counterElement = document.createElement('div');
        counterElement.id = 'play-counter';
        counterElement.style.textAlign = 'center';
        counterElement.style.marginTop = '10px';
        counterElement.style.color = 'var(--pixel-gold)';
        document.querySelector('.game-header').appendChild(counterElement);
    }

    counterElement.textContent = `🕹️ Partidas jugadas: ${playCount}`;
}


// ============================================
// ! FASE 4: ENCUENTRO CON MERCADERES
// ============================================
// * Si el jugador eligió investigar la emergencia (BOTÓN C)
// * llega a esta escena y debe decidir si ayudar o no

// TODO: Crea una función llamada showMerchantsEncounter()
// * Esta función debe:
// 1. Cambiar imagen a 'images/5.png'
// 2. Cambiar texto a narratives.merchantsEncounter
// 3. Limpiar botones anteriores
// 4. Crear 2 nuevos botones

function showMerchantsEncounter() {
    gameImage.src = 'images/5.png';
    narrativeText.innerHTML = narratives.merchantsEncounter;
    buttonContainer.innerHTML = '';
    const boton1 = document.createElement('button');
    const boton2 = document.createElement('button');

    boton1.classList.add('btn-pixel', 'btn-primary-pixel');
    boton2.classList.add('btn-pixel', 'btn-danger-pixel');

    boton1.textContent = '🔧 AYUDAR A REPARAR';
    boton2.textContent = '❌ CONTINUAR SOLO';

    boton1.addEventListener('click', () => {
        currentScene = 'secretEnding';
        showSecretEnding();
    });

    boton2.addEventListener('click', () => {
        currentScene = 'abandonmentEnding';
        showAbandonmentEnding();
    });
    buttonContainer.appendChild(boton1);
    buttonContainer.appendChild(document.createElement('br'));
    buttonContainer.appendChild(boton2);

};
    // TODO: Cambia la imagen
    // gameImage.src = ???


    // TODO: Cambia el texto
    // narrativeText.innerHTML = ???


    // TODO: Limpia los botones
    // buttonContainer.innerHTML = '';


    // ! BOTÓN 1: 🔧 AYUDAR A REPARAR
    // * Este botón lleva al FINAL SECRETO
    // TODO: Crea el botón con:
    // - Clases: 'btn-pixel btn-primary-pixel'
    // - Texto: '🔧 AYUDAR A REPARAR'
    // - Click: cambiar currentScene a 'secretEnding' y llamar a showSecretEnding()



    // * Separador visual
    // buttonContainer.appendChild(document.createElement('br'));


    // ! BOTÓN 2: ❌ CONTINUAR SOLO
    // * Este botón lleva al FINAL MALO ALTERNATIVO (tormenta)
    // TODO: Crea el botón con:
    // - Clases: 'btn-pixel btn-danger-pixel'
    // - Texto: '❌ CONTINUAR SOLO'
    // - Click: cambiar currentScene to 'abandonmentEnding' y llamar a showAbandonmentEnding()






// ============================================
// ! FASE 5: MOSTRAR FINALES CON FEEDBACK
// ============================================
// * Hay 4 finales posibles, cada uno necesita su propia función
// * Todos los finales siguen el mismo patrón

// ============================================
// ? FINAL 1: FINAL BUENO (Analizar Señales)
// ============================================
function showGoodEnding() {
    // TODO: Cambia la imagen
    gameImage.src = 'images/3.png';
    narrativeText.innerHTML = narratives.goodEnding;
    // TODO: Cambia el texto narrativo
    // narrativeText.innerHTML = ???


    // TODO: Marca que el juego terminó
    gameEnded = true;
    buttonContainer.innerHTML = '';
    // TODO: Limpia los botones
    // buttonContainer.innerHTML = '';
    endingFeedback.classList.remove('hidden');
    endingFeedback.className = 'ending-feedback ending-good';
    endingFeedback.innerHTML = feedbacks.goodEnding;

    createRestartButton();

    // TODO: Configura el feedback visual
    // 1. Remueve la clase 'hidden' para que sea visible
    // 2. Asigna las clases: 'ending-feedback ending-good'
    // 3. Asigna el HTML del feedback: feedbacks.goodEnding

    // endingFeedback.classList.remove('hidden');
    // endingFeedback.className = ???
    // endingFeedback.innerHTML = ???




    // TODO: Crea el botón de reinicio
    // createRestartButton(); // Llamarás a esta función de la FASE 6

}


// ============================================
// ? FINAL 2: FINAL MALO (Avanzar sin Análisis - Gusano)
// ============================================
function showBadEnding() {
    // TODO: Cambia la imagen a 'images/4.png'
    gameImage.src = 'images/4.png';

    // TODO: Cambia el texto narrativo a narratives.badEnding
    narrativeText.innerHTML = narratives.badEnding;

    // TODO: Marca gameEnded = true
    gameEnded = true;

    // TODO: Limpia los botones
    buttonContainer.innerHTML = '';

    // TODO: Configura el feedback visual
    // * Clases: 'ending-feedback ending-bad'
    // * HTML: feedbacks.badEnding
    endingFeedback.classList.remove('hidden');
    endingFeedback.className = 'ending-feedback ending-bad';
    endingFeedback.innerHTML = feedbacks.badEnding;
    createRestartButton();



    // TODO: Crea el botón de reinicio
    // createRestartButton();

}


// ============================================
// ? FINAL 3: FINAL SECRETO (Ayudar a Mercaderes)
// ============================================
function showSecretEnding() {
    // TODO: Cambia la imagen a 'images/6.png'
    gameImage.src = 'images/6.png';

    // TODO: Cambia el texto narrativo a narratives.secretEnding
    narrativeText.innerHTML = narratives.secretEnding;

    // TODO: Marca gameEnded = true
    gameEnded = true;   

    // TODO: Limpia los botones
    buttonContainer.innerHTML = '';

    // TODO: Configura el feedback visual
    // * Clases: 'ending-feedback ending-secret'
    // * HTML: feedbacks.secretEnding
    endingFeedback.classList.remove('hidden');
    endingFeedback.className = "ending-feedback ending-secret";
    endingFeedback.innerHTML = feedbacks.secretEnding;
    createRestartButton();


    // TODO: Crea el botón de reinicio
    // createRestartButton();

}


// ============================================
// ? FINAL 4: FINAL MALO ALTERNATIVO (Abandonar Mercaderes - Tormenta)
// ============================================
function showAbandonmentEnding() {
    // TODO: Cambia la imagen a 'images/7.png'
    gameImage.src = 'images/7.png';

    // TODO: Cambia el texto narrativo a narratives.abandonmentEnding
    narrativeText.innerHTML = narratives.abandonmentEnding;

    // TODO: Marca gameEnded = true
    gameEnded = true;

    // TODO: Limpia los botones
    buttonContainer.innerHTML = '';

    // TODO: Configura el feedback visual
    // * Clases: 'ending-feedback ending-bad'
    // * HTML: feedbacks.abandonmentEnding
    endingFeedback.classList.remove('hidden');
    endingFeedback.className = 'ending-feedback ending-bad';
    endingFeedback.innerHTML = feedbacks.abandonmentEnding;


    createRestartButton();

    // TODO: Crea el botón de reinicio
    // createRestartButton();

}


// ============================================
// ! FASE 6: BOTÓN DE REINICIO
// ============================================
// * Cuando el juego termina, debe aparecer un botón para volver a jugar
// * Este botón reinicia todas las variables y vuelve a mostrar la intro

// TODO: Crea una función llamada createRestartButton()
function createRestartButton() {
    const btnRestart = document.createElement('button');
    btnRestart.className = 'btn-pixel btn-restart';
    btnRestart.textContent = '🔄 VOLVER A JUGAR';

    btnRestart.addEventListener('click', () => {
        currentScene = 'intro';
        gameEnded = false;
        endingFeedback.classList.add('hidden');
        restartGame();
    });

    buttonContainer.appendChild(btnRestart);
}
    // TODO: Crea un botón de reinicio con:
    // - Clases: 'btn-pixel btn-restart'
    // - Texto: '🔄 VOLVER A JUGAR'
    // - Click: debe hacer 4 cosas:
    //   1. Cambiar currentScene a 'intro'
    //   2. Cambiar gameEnded a false
    //   3. Ocultar el endingFeedback (agregar clase 'hidden')
    //   4. Llamar a restartGame() para mostrar la intro de nuevo

    // const btnRestart = document.createElement('button');
    // btnRestart.className = ???
    // btnRestart.textContent = ???
    // btnRestart.addEventListener('click', () => {
    //     currentScene = ???
    //     gameEnded = ???
    //     endingFeedback.classList.add('hidden');
    //     restartGame();
    // });
    // buttonContainer.appendChild(btnRestart);




// ============================================
// * FUNCIÓN AUXILIAR: REINICIAR EL JUEGO
// ============================================
// * Esta función vuelve a mostrar la escena de introducción
// ! NO TOCAR - Ya está completa

function restartGame() {
    // Vuelve a la intro
    gameImage.src = 'images/1.png';
    narrativeText.innerHTML = narratives.intro;
    buttonContainer.innerHTML = '';

    // Crea de nuevo el botón de inicio
    const btnStart = document.createElement('button');
    btnStart.className = 'btn-pixel btn-primary-pixel';
    btnStart.textContent = '▶ INICIAR MISIÓN';
    btnStart.addEventListener('click', () => {
        currentScene = 'decision1';
        showDecision1();
    });
    buttonContainer.appendChild(btnStart);
}


// ============================================
// 💡 CONSEJOS Y ESTRATEGIAS
// ============================================
//
// ? TIP 1: TRABAJA FASE POR FASE
// * No intentes hacer todo a la vez. Completa cada fase en orden:
// * ✅ FASE 1: Conectar DOM - Captura los elementos
// * ✅ FASE 2: Introducción - Muestra intro y botón inicio
// * ✅ FASE 3: Primera decisión - Crea los 3 botones
// * ✅ FASE 4: Mercaderes - Crea la segunda decisión
// * ✅ FASE 5: Finales - Muestra los 4 finales
// * ✅ FASE 6: Reinicio - Permite volver a jugar
//
// ? TIP 2: USA CONSOLE.LOG()
// * Cada vez que hagas click en un botón, usa console.log()
// * para verificar que tu código se está ejecutando
// * Ejemplo: console.log('Click en Analizar Señales');
// * Ejemplo: console.log('Escena actual:', currentScene);
//
// ? TIP 3: REVISA LA CONSOLA (F12)
// * Si algo no funciona, abre la consola del navegador (F12)
// * Ahí verás los errores y tus console.log()
// * Los errores te dicen exactamente qué línea está mal
//
// ? TIP 4: SIGUE LOS EJEMPLOS
// * La función restartGame() al final del archivo es un ejemplo completo
// * Úsala como referencia para crear tus funciones
// * Todas las funciones de finales siguen el mismo patrón
//
// ? TIP 5: PRUEBA CADA RUTA
// * Hay 4 finales diferentes, prueba que todos funcionen:
// * 🔍 Analizar Señales → Final Bueno
// * ⚡ Avanzar sin Análisis → Final Malo (Gusano)
// * 🆘 Emergencia → 🔧 Ayudar → Final Secreto
// * 🆘 Emergencia → ❌ No Ayudar → Final Malo (Tormenta)
//
// ============================================
// 🎯 MAPA MENTAL DEL FLUJO DEL JUEGO
// ============================================
//
// INTRO (imagen 1)
//    ↓
// [Botón: INICIAR MISIÓN]
//    ↓
// DECISIÓN 1 (imagen 2)
//    ├─ [A: Analizar] → showGoodEnding() → FINAL BUENO (imagen 3) ✅
//    ├─ [B: Avanzar] → showBadEnding() → FINAL MALO (imagen 4) ❌
//    └─ [C: Emergencia] → showMerchantsEncounter() → MERCADERES (imagen 5)
//                           ↓
//                        DECISIÓN 2
//                        ├─ [Ayudar] → showSecretEnding() → FINAL SECRETO (imagen 6) 🌟
//                        └─ [No Ayudar] → showAbandonmentEnding() → FINAL MALO (imagen 7) ❌
//    ↓
// [Todos los finales tienen: createRestartButton()]
//    ↓
// Regresa a INTRO con restartGame()
//
// ============================================
// 🚀 ¡ADELANTE, CABALLERO DEL BIT!
// ============================================
// * Tienes todo lo necesario para completar esta misión
// * Lee cada TODO con atención
// * Usa los ejemplos y pistas
// * No tengas miedo de experimentar
// * ¡Diviértete programando! 🎮
// ============================================
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'BUTTON') {
        playClickSound();
    }
});
