// Contenido para cada día del calendario
// Tipos disponibles: "normal", "scratch", "question", "multimedia", "special"
const adventContent = {
    1: {
        type: "normal",
        title: "Día 1 - ¡Bienvenida, mi amor! 💕",
        message: "¡Feliz inicio del Adviento! Cada día te espera una sorpresa especial llena de amor. Este calendario fue hecho especialmente para ti. 🌟",
        emoji: "🎁"
    },
    2: {
        type: "question",
        title: "Día 2",
        message: "¡Respuesta correcta! Eres increíble. Recuerdo cuando viajamos juntos, nuestras manos entrelazadas mientras descubríamos nuevos lugares. Esos momentos son tesoros que guardo en mi corazón. Cada viaje contigo es una aventura que quiero repetir por siempre. 💕",
        emoji: "💝",
        question: "¿Cuál es mi color favorito?",
        answer: "negro",
        hint: "Es un color elegante y clásico 🖤",
        wrongMessage: "Intenta de nuevo, mi amor. Es un color muy elegante 🌤️",
        image: "assets/images/Foto de nuestras manos cuando viajamos juntos.jpeg"
    },
    3: {
        type: "normal",
        title: "Día 3",
        message: "Eres la persona más hermosa que conozco. Esta foto captura tu belleza natural, esa que me deja sin aliento cada vez que te veo. Cada día me enamoro más de tu sonrisa, de tu forma de ser, de todo lo que eres. 💕",
        emoji: "⭐",
        image: "assets/images/EllaMuyBonita.jpg"
    },
    4: {
        type: "normal",
        title: "Día 4",
        message: "Este selfie casual de nuestras caras juntas es uno de mis favoritos. Ver nuestras sonrisas juntas me recuerda que los momentos más simples contigo son los más especiales. Tu presencia ilumina mi vida de una manera que no puedo explicar con palabras. 😊",
        emoji: "🎄",
        image: "assets/images/FotoSelfieDeNuestaCaraCasual.jpg"
    },
    5: {
        type: "normal",
        title: "Día 5",
        message: "Esta foto guarda un recuerdo especial que solo nosotros conocemos. Cada foto nuestra es un tesoro que atesoro, porque captura momentos únicos que solo compartimos tú y yo. Tú eres mi mayor esperanza y mi razón para sonreír cada mañana. 🌟",
        emoji: "🕯️",
        image: "assets/images/1f7a3894e2a6631c49b914cd25d6a514_0.jpeg"
    },
    6: {
        type: "question",
        title: "Día 6",
        message: "¡Correcto! Eres la mejor. Nuestras sombras juntas, nuestras manos unidas... ese momento captura perfectamente lo que somos: dos almas que encontraron su hogar la una en la otra. Incluso nuestras sombras saben que estamos hechos para estar juntos. 🎁",
        emoji: "🎅",
        question: "¿Dónde nos conocimos?",
        answer: "pensión",
        hint: "Fue donde vivíamos 📚",
        wrongMessage: "Casi, piensa en donde vivíamos juntos 🎓",
        image: "assets/images/Foto de nuestras sombras agarrados de la mano.jpeg"
    },
    7: {
        type: "normal",
        title: "Día 7",
        message: "Nuestras manos juntas en esa cena... ese momento fue mágico. Sentir tu mano en la mía mientras compartíamos una comida juntos me hizo sentir que estábamos en nuestro pequeño mundo perfecto. Eres la mejor persona que conozco. 👨‍👩‍👧‍👦",
        emoji: "🏠",
        image: "assets/images/FotoDeNuestrasManosEnUnaCena.jpg"
    },
    8: {
        type: "normal",
        title: "Día 8",
        message: "Este selfie con nuestras manos tapando un poco del rostro es tan juguetón y divertido. Me encanta cómo podemos ser tontos juntos y reírnos de nosotros mismos. Tu risa es la melodía más hermosa que conozco. 🎵",
        emoji: "🎶",
        image: "assets/images/FotoTipoSelfieConNuestrasManosTapandoUnPocoDelRostro.jpg"
    },
    9: {
        type: "normal",
        title: "Día 9",
        message: "Esta foto con el filtro de Kwai nos muestra jugando y divirtiéndonos juntos. Me encanta cómo podemos experimentar con filtros y efectos, y siempre terminamos riéndonos. Tú iluminas mi vida cada día con tu amor y tu presencia. 💡",
        emoji: "💫",
        image: "assets/images/FotoKwaiConFiltro.jpg"
    },
    10: {
        type: "question",
        title: "Día 10",
        message: "¡Perfecto! Te conozco tan bien. Recuerdo cuando estábamos sentados en ese parque, simplemente disfrutando de estar juntos. Esos momentos simples son los más valiosos para mí. Contigo, hasta sentarnos en silencio se siente como el paraíso. 🤲",
        emoji: "🎁",
        question: "¿Cómo se llama nuestro hijo?",
        answer: "enano",
        hint: "Es nuestro pequeño peludo 🐕",
        wrongMessage: "Intenta de nuevo, piensa en nuestro pequeño 🐶",
        image: "assets/images/Foto sentados en un parque.jpeg"
    },
    11: {
        type: "normal",
        title: "Día 11",
        message: "Este selfie con nuestro pequeño Enano es tan especial. Ver cómo lo amas y cómo él nos ama a ambos me hace sentir que somos una familia perfecta. Cada momento contigo, incluso con nuestro peludo, es invaluable. ⏰",
        emoji: "⛄",
        image: "assets/images/SelfieConNuestroPerro.jpg"
    },
    12: {
        type: "normal",
        title: "Día 12",
        message: "Este beso en tu cachete captura un momento tan tierno y lleno de amor. Me encanta poder besarte así, de manera dulce y cariñosa. Estoy infinitamente agradecido por tenerte en mi vida, por cada día que paso contigo. 🙏",
        emoji: "❄️",
        image: "assets/images/BesoEnElCachete.jpg"
    },
    13: {
        type: "normal",
        title: "Día 13",
        message: "Esta captura de nuestra videollamada me recuerda que incluso cuando estamos lejos, tu presencia se siente cerca. Ver tu cara en la pantalla siempre me hace sonreír. Tu sonrisa es mi paz, incluso a través de la distancia. ☮️",
        emoji: "🕊️",
        image: "assets/images/Videollamada.jpg"
    },
    14: {
        type: "normal",
        title: "Día 14",
        message: "Verte en el río con tu traje de baño fue un momento que nunca olvidaré. Tu belleza natural brillando bajo el sol, disfrutando del agua... eres simplemente perfecta. Cada momento que hemos compartido es un tesoro que guardo en mi corazón. 📸",
        emoji: "📷",
        image: "assets/images/EllaEnElRioConTrajeDeBaño.jpg"
    },
    15: {
        type: "question",
        title: "Día 15",
        message: "¡Excelente! Eres increíble. Ese día con barro en nuestras caras fue uno de los más divertidos. Me encanta cómo podemos reírnos juntos, hacer locuras y disfrutar cada momento sin importar qué tan sucios terminemos. Contigo, hasta el barro se siente romántico. 💚",
        emoji: "🌲",
        question: "¿Cuál es mi comida favorita?",
        answer: "ceviche",
        hint: "Es un plato peruano muy rico 🍽️",
        wrongMessage: "Casi, piensa en comida peruana 🍝",
        image: "assets/images/Selfie con barro en nuestro rostro.jpeg"
    },
    16: {
        type: "normal",
        title: "Día 16",
        message: "Esta foto de ti en el río, cuerpo completo, es hermosa. Verte disfrutar del agua, tan libre y feliz, me llena de alegría. Contigo la alegría es infinita y eres mi fuente de felicidad constante. 😄",
        emoji: "🎉",
        image: "assets/images/EnElRioCuerpoCompletoElla.jpg",
        prize: "🎁 Premio: Te ganaste un abrazo muy fuerte (lo reclamas cuando vengas a Tingo María)"
    },
    17: {
        type: "normal",
        title: "Día 17",
        message: "Metidos en el río, abrazándote por la cintura... ese momento fue tan íntimo y especial. Sentirte cerca, el agua fresca, nuestras risas... esos son los momentos que quiero repetir por siempre. Cada segundo contigo es un tesoro. ⏰",
        emoji: "⏰",
        image: "assets/images/MetidosEnElRioAbrazandoPorLaCintura.jpg"
    },
    18: {
        type: "normal",
        title: "Día 18",
        message: "En la piscina, cargándote mientras estabas sentada en mi cuello... qué momento tan divertido y lleno de confianza. Me encanta poder sostenerte así, literalmente tenerte en mis hombros. Contigo, cada día es una nueva aventura llena de posibilidades. 🌅",
        emoji: "🌄",
        image: "assets/images/EnLaPiscinaCargandolaElla sentadaEnMiCuelloDentroDeLaPiscina.jpg"
    },
    19: {
        type: "question",
        title: "Día 19",
        message: "¡Correcto! Me conoces tan bien. Ese beso en tu cachete en el parque fue espontáneo y lleno de amor. Me encanta cómo puedo besarte en cualquier momento, en cualquier lugar, y siempre se siente perfecto. Eres mi persona favorita para compartir esos pequeños gestos de cariño. 🌱",
        emoji: "🌿",
        question: "¿Cómo se llama mi pueblito?",
        answer: "cachicoto",
        hint: "Es un lugar muy especial para mí 🏞️",
        wrongMessage: "Intenta de nuevo, piensa en mi lugar favorito 💕",
        image: "assets/images/Selfie con beso en el cachete en un parque.jpeg"
    },
    20: {
        type: "special",
        title: "Día 20",
        message: "Este selfie dentro de otro selfie en el río es tan creativo y especial. Me encanta cómo capturamos ese momento de manera única, mostrando que incluso en la foto dentro de otra foto, seguimos siendo nosotros. Tú eres el detalle más mágico de mi vida. ✨",
        emoji: "🔔",
        image: "assets/images/SelfieDentroDeOtroSelfieEnElRioCuerpoCompleto.jpg",
        prize: "💋 Premio: Te ganaste un beso muy especial (lo reclamas cuando vengas a Tingo María)"
    },
    21: {
        type: "normal",
        title: "Día 21",
        message: "Agarrando tu cintura en tu cuarto... ese momento fue tan íntimo y romántico. Sentirte cerca, en tu espacio personal, me hace sentir que pertenezco. El amor es el mejor regalo de todos, y te amo más de lo que las palabras pueden expresar. 💖",
        emoji: "💌",
        image: "assets/images/CuerpoCompletoAgarrandoSuCinturaEnSuCuarto.jpg"
    },
    22: {
        type: "normal",
        title: "Día 22",
        message: "Sentados en una cama, yo abrazándote por detrás... qué momento tan cómodo y lleno de paz. Me encanta poder abrazarte así, sintiendo tu espalda contra mi pecho. La emoción de estar contigo es constante, cada día es especial. 🎈",
        emoji: "🎈",
        image: "assets/images/SentadosEnUnaCamaYoAbrazandolaPorDetras.jpg"
    },
    23: {
        type: "normal",
        title: "Día 23",
        message: "Este último cumpleaños que celebramos juntos fue especial. Ver tu sonrisa mientras soplabas las velas, estar ahí para celebrar otro año de tu vida... esos son los momentos que quiero vivir por siempre. Eres el mejor regalo que la vida me ha dado. 🎄",
        emoji: "🎁",
        image: "assets/images/UltimoCumpleaños.jpg"
    },
    24: {
        type: "special",
        title: "Día 24 - ¡Feliz Navidad, mi amor! 🎄",
        message: "¡Feliz Navidad! Que este día esté lleno de amor, alegría y momentos especiales. Eres la mejor persona que conozco y estoy agradecido por tenerte en mi vida. Te amo infinitamente. 🎄🎅🌟💕",
        emoji: "🎉",
        prize: "💕 Premio: Te ganaste un día completo juntos (lo reclamas cuando vengas a Tingo María)"
    },
    25: {
        type: "normal",
        title: "Día 25",
        message: "Después de Navidad, el amor continúa. Y mi amor por ti crece cada día más. Recuerdo ese selfie en el ascensor, un momento simple pero lleno de felicidad. Contigo, incluso los lugares más comunes se convierten en momentos especiales. Eres mi persona favorita en todo el mundo. 🌟",
        emoji: "✨",
        image: "assets/images/Selfie en un Asensor.jpeg"
    },
    26: {
        type: "normal",
        title: "Día 26",
        message: "Cada día a tu lado es una celebración. Tu presencia hace que cada momento sea especial y lleno de magia. Te amo más de lo que puedo expresar. 💫",
        emoji: "💫",
        prize: "🤗 Premio: Te ganaste un abrazo que nunca quiero soltar (lo reclamas cuando vengas a Tingo María)"
    },
    27: {
        type: "special",
        title: "Día 27 - ¡Feliz Cumpleaños, mi amor! 🎂",
        message: "¡Feliz Cumpleaños, mi vida! Hoy celebramos no solo tu día, sino cada momento que has iluminado mi vida. Eres la persona más especial que conozco, y tenerte en mi vida es el mejor regalo que podría pedir. Que este nuevo año de tu vida esté lleno de felicidad, amor y todos tus sueños hechos realidad. Te amo infinitamente. 🎂🎉💕",
        emoji: "🎂",
        prize: "🎂 Premio: Te ganaste unas alitas acevichadaspor tu cumple, lo reclamas cuando vengas a Tingo María"
    }
};

// Variables globales
let scratchCanvas, scratchCtx;
let isScratching = false;

// Función para obtener el día actual
function getCurrentDay() {
    const today = new Date();
    const day = today.getDate();
    const month = today.getMonth(); // 0-11, donde 11 es diciembre
    
    // Solo permitir abrir días en diciembre
    if (month === 11 && day >= 1 && day <= 27) {
        return day;
    }
    // Si estamos antes de diciembre, no se puede abrir nada
    if (month < 11) {
        return 0;
    }
    // Si estamos después del 27, todos los días están disponibles
    if (month === 11 && day > 27) {
        return 27;
    }
    return 0;
}

// Función para actualizar contador de días
function updateDateCounter() {
    const today = new Date();
    const christmas = new Date(today.getFullYear(), 11, 25); // 25 de diciembre
    const diffTime = christmas - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const counter = document.getElementById('dateCounter');
    if (diffDays > 0) {
        counter.textContent = `Faltan ${diffDays} días para Navidad 🎄`;
    } else if (diffDays === 0) {
        counter.textContent = `¡Hoy es Navidad! 🎉`;
    } else {
        counter.textContent = `¡Navidad pasó pero el amor continúa! 💕`;
    }
}

// Función para crear copos de nieve
function createSnowflakes() {
    const snowflakesContainer = document.getElementById('snowflakes');
    const snowflakeCount = 15;
    const snowflakeSymbols = ['❄', '❅', '❆', '✻', '✼', '✽'];
    
    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.textContent = snowflakeSymbols[Math.floor(Math.random() * snowflakeSymbols.length)];
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.animationDelay = Math.random() * 10 + 's';
        snowflake.style.animationDuration = (8 + Math.random() * 8) + 's';
        snowflake.style.fontSize = (1 + Math.random() * 1.5) + 'em';
        snowflake.style.setProperty('--drift', (Math.random() * 200 - 100) + 'px');
        snowflakesContainer.appendChild(snowflake);
    }
}

// Función para crear partículas flotantes
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 25;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (12 + Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Función para verificar si un día puede ser abierto
function canOpenDay(day) {
    // Permitir abrir cualquier día sin restricción de fecha
    return true;
}

// Función para verificar si un día ya fue abierto
function isDayOpened(day) {
    return localStorage.getItem(`advent_day_${day}`) === 'opened';
}

// Función para marcar un día como abierto
function markDayAsOpened(day) {
    localStorage.setItem(`advent_day_${day}`, 'opened');
}

// Función para crear el calendario
function createCalendar() {
    const grid = document.getElementById('calendarGrid');
    
    for (let day = 1; day <= 27; day++) {
        const dayBox = document.createElement('div');
        dayBox.className = 'day-box';
        dayBox.id = `day-${day}`;
        
        const dayNumber = document.createElement('div');
        dayNumber.className = 'day-number';
        dayNumber.textContent = day;
        
        dayBox.appendChild(dayNumber);
        
        // Agregar icono según el tipo de día
        const content = adventContent[day];
        if (content && canOpenDay(day)) {
            const icon = document.createElement('div');
            icon.className = 'day-type-icon';
            
            // Si es pregunta, mostrar icono de pregunta, sino todos usan scratch
            if (content.type === 'question') {
                icon.textContent = '❓';
            } else {
                // Todos los demás días usan scratch card
                icon.textContent = '🎫';
            }
            
            dayBox.appendChild(icon);
        }
        
        // Verificar estado del día
        if (!canOpenDay(day)) {
            dayBox.classList.add('locked');
        } else if (isDayOpened(day)) {
            dayBox.classList.add('opened');
        }
        
        // Agregar evento click
        dayBox.addEventListener('click', () => {
            if (canOpenDay(day)) {
                handleDayClick(day);
            } else {
                showLockedMessage(day);
            }
        });
        
        grid.appendChild(dayBox);
    }
}

// Función para manejar el click en un día
function handleDayClick(day) {
    const content = adventContent[day];
    if (!content) return;
    
    // Si es pregunta, primero mostrar la pregunta
    if (content.type === "question") {
        showQuestion(day);
    } else {
        // TODOS los demás días usan scratch card
        showScratchCard(day);
    }
}

// Función para mostrar pregunta
function showQuestion(day) {
    const content = adventContent[day];
    const modal = document.getElementById('questionModal');
    const questionBody = document.getElementById('questionBody');
    
    questionBody.innerHTML = `
        <h3>${content.emoji} ${content.title}</h3>
        <div class="question-text">${content.question}</div>
        <input type="text" id="answerInput" placeholder="Escribe tu respuesta..." autocomplete="off">
        <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-top: 10px;">
            <button onclick="checkAnswer(${day})" style="flex: 1; min-width: 120px;">Responder</button>
            ${content.hint ? `<button class="hint-btn" onclick="showHint('${content.hint}')" style="flex: 1; min-width: 100px;">💡 Pista</button>` : ''}
        </div>
        <div id="feedback"></div>
    `;
    
    modal.style.display = 'block';
    
    // Focus en el input
    setTimeout(() => {
        document.getElementById('answerInput').focus();
    }, 100);
    
    // Enter para responder
    document.getElementById('answerInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkAnswer(day);
        }
    });
}

// Función para verificar respuesta
function checkAnswer(day) {
    const content = adventContent[day];
    const input = document.getElementById('answerInput');
    const feedback = document.getElementById('feedback');
    const answer = input.value.trim().toLowerCase();
    const correctAnswer = content.answer.toLowerCase();
    
    if (answer === correctAnswer) {
        feedback.innerHTML = `<div class="feedback correct">¡Correcto! ${content.message}</div>`;
        setTimeout(() => {
            closeQuestionModal();
            // Después de responder correctamente, mostrar scratch card
            showScratchCard(day);
            createConfetti();
        }, 1500);
    } else {
        feedback.innerHTML = `<div class="feedback incorrect">${content.wrongMessage || 'Intenta de nuevo, mi amor 💕'}</div>`;
        input.value = '';
        input.focus();
    }
}

// Función para mostrar pista
function showHint(hint) {
    alert(`💡 Pista: ${hint}`);
}

// Función para cerrar modal de pregunta
function closeQuestionModal() {
    document.getElementById('questionModal').style.display = 'none';
}

// Función para mostrar scratch card
function showScratchCard(day) {
    const content = adventContent[day];
    const modal = document.getElementById('scratchModal');
    const scratchContent = document.getElementById('scratchContent');
    
    // Construir el contenido completo (mensaje + multimedia)
    let html = `
        <h2>${content.emoji} ${content.title}</h2>
        <p>${content.scratchMessage || content.message}</p>
    `;
    
    // Agregar imagen si existe (primero la imagen)
    if (content.image) {
        html += `<img src="${content.image}" alt="Día ${day}" onerror="this.style.display='none'">`;
    }
    
    // Agregar premio si existe (después de la imagen)
    if (content.prize) {
        html += `<div style="background: linear-gradient(135deg, rgba(255, 215, 0, 0.2), rgba(255, 107, 157, 0.2)); padding: 10px; border-radius: 12px; margin: 6px 0; border: 2px solid rgba(255, 215, 0, 0.5); font-weight: bold; color: #8b4513; font-size: 0.85rem; flex-shrink: 0;">${content.prize}</div>`;
    }
    
    scratchContent.innerHTML = html;
    
    // Guardar el día en el modal para usarlo después
    modal.dataset.day = day;
    
    modal.style.display = 'block';
    
    // Inicializar canvas (esto cubrirá el contenido)
    setTimeout(() => {
        initScratchCanvas(day);
    }, 100);
}

// Función para inicializar canvas de scratch
function initScratchCanvas(day) {
    scratchCanvas = document.getElementById('scratchCanvas');
    scratchCtx = scratchCanvas.getContext('2d');
    
    // Asegurarse de que el canvas esté visible y reseteado
    scratchCanvas.style.display = 'block';
    scratchCanvas.style.opacity = '1';
    scratchCanvas.style.pointerEvents = 'auto';
    
    const container = scratchCanvas.parentElement;
    
    // Esperar a que el contenedor se renderice
    setTimeout(() => {
        const containerRect = container.getBoundingClientRect();
        const scratchContent = document.getElementById('scratchContent');
        
        // El canvas debe tener el tamaño fijo del contenedor visible (altura fija)
        const width = containerRect.width;
        const height = containerRect.height; // Usar toda la altura del contenedor
        
        // Ajustar tamaño del canvas (importante: width y height del canvas, no style)
        scratchCanvas.width = width;
        scratchCanvas.height = height;
        
        // Ajustar tamaño visual del canvas
        scratchCanvas.style.width = width + 'px';
        scratchCanvas.style.height = height + 'px';
        
        // Asegurar que el contenido tenga al menos la altura del canvas para que no haya espacio
        if (scratchContent) {
            const contentHeight = scratchContent.scrollHeight;
            if (contentHeight < height) {
                scratchContent.style.minHeight = height + 'px';
            }
        }
        
        // Guardar el día en el canvas
        scratchCanvas.dataset.day = day;
        
        // Dibujar capa gris para raspar
        scratchCtx.globalCompositeOperation = 'source-over';
        scratchCtx.fillStyle = '#C0C0C0';
        scratchCtx.fillRect(0, 0, width, height);
        
        // Dibujar texto de instrucción
        scratchCtx.fillStyle = '#999';
        scratchCtx.font = 'bold 20px Poppins';
        scratchCtx.textAlign = 'center';
        scratchCtx.textBaseline = 'middle';
        scratchCtx.fillText('👆 ¡RASPA AQUÍ!', width / 2, height / 2);
        
        // Función para manejar el rascado (solo touch para móvil)
        const handleScratch = (e) => {
            e.preventDefault();
            e.stopPropagation();
            const rect = scratchCanvas.getBoundingClientRect();
            const touch = e.touches[0];
            const x = touch.clientX - rect.left;
            const y = touch.clientY - rect.top;
            
            // Asegurar que las coordenadas estén dentro del canvas
            if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
            
            // Convertir coordenadas del DOM a coordenadas del canvas
            const scaleX = scratchCanvas.width / rect.width;
            const scaleY = scratchCanvas.height / rect.height;
            const canvasX = x * scaleX;
            const canvasY = y * scaleY;
            
            // Hacer transparente el área raspada (diámetro aumentado para raspar más rápido)
            scratchCtx.globalCompositeOperation = 'destination-out';
            scratchCtx.beginPath();
            scratchCtx.arc(canvasX, canvasY, 50, 0, Math.PI * 2);
            scratchCtx.fill();
        };
        
        // Limpiar event listeners anteriores
        const newCanvas = scratchCanvas.cloneNode(false);
        scratchCanvas.parentNode.replaceChild(newCanvas, scratchCanvas);
        scratchCanvas = newCanvas;
        scratchCtx = scratchCanvas.getContext('2d');
        
        // Redibujar después de clonar
        scratchCanvas.width = width;
        scratchCanvas.height = height;
        scratchCanvas.style.width = width + 'px';
        scratchCanvas.style.height = height + 'px';
        scratchCanvas.dataset.day = day;
        
        scratchCtx.fillStyle = '#C0C0C0';
        scratchCtx.fillRect(0, 0, width, height);
        scratchCtx.fillStyle = '#999';
        scratchCtx.font = 'bold 20px Poppins';
        scratchCtx.textAlign = 'center';
        scratchCtx.textBaseline = 'middle';
        scratchCtx.fillText('👆 ¡RASPA AQUÍ!', width / 2, height / 2);
        
        // Event listeners SOLO para touch (móvil) - prevenir scroll cuando se raspa
        let isScratching = false;
        let touchStartY = 0;
        
        scratchCanvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            e.stopPropagation();
            isScratching = true;
            touchStartY = e.touches[0].clientY;
            const touch = e.touches[0];
            const rect = scratchCanvas.getBoundingClientRect();
            const x = touch.clientX - rect.left;
            const y = touch.clientY - rect.top;
            const scaleX = scratchCanvas.width / rect.width;
            const scaleY = scratchCanvas.height / rect.height;
            scratchCtx.globalCompositeOperation = 'destination-out';
            scratchCtx.beginPath();
            scratchCtx.arc(x * scaleX, y * scaleY, 50, 0, Math.PI * 2);
            scratchCtx.fill();
        }, { passive: false });
        
        scratchCanvas.addEventListener('touchmove', (e) => {
            if (isScratching) {
                e.preventDefault();
                e.stopPropagation();
                handleScratch(e);
            }
        }, { passive: false });
        
        scratchCanvas.addEventListener('touchend', () => {
            isScratching = false;
        }, { passive: true });
        
        // Permitir scroll normal en el contenedor cuando no se toca el canvas
        container.addEventListener('touchmove', (e) => {
            // Si no se está tocando el canvas, permitir scroll normal
            if (!isScratching && e.target !== scratchCanvas) {
                // Permitir scroll
                return;
            }
        }, { passive: true });
    }, 100);
}

// Función para abrir un día
function openDay(day) {
    const content = adventContent[day];
    if (!content) return;
    
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');
    
    let html = `
        <h2>${content.emoji} ${content.title}</h2>
        <p>${content.message}</p>
    `;
    
    // Agregar premio si existe
    if (content.prize) {
        html += `<div style="background: linear-gradient(135deg, rgba(255, 215, 0, 0.2), rgba(255, 107, 157, 0.2)); padding: 15px; border-radius: 15px; margin: 15px 0; border: 2px solid rgba(255, 215, 0, 0.5); font-weight: bold; color: #8b4513;">${content.prize}</div>`;
    }
    
    // Agregar imagen si existe
    if (content.image) {
        html += `<img src="${content.image}" alt="Día ${day}" onerror="this.style.display='none'">`;
    }
    
    modalBody.innerHTML = html;
    modal.style.display = 'block';
    
    // Efecto especial para días especiales
    if (content.type === 'special') {
        createConfetti();
    }
    
    // Marcar como abierto
    markDayAsOpened(day);
    
    // Actualizar visualmente
    const dayBox = document.getElementById(`day-${day}`);
    dayBox.classList.add('opened');
}

// Función para crear confeti
function createConfetti() {
    const colors = ['#ff6b9d', '#c44569', '#f8b500', '#ffd700', '#6c5ce7', '#a29bfe'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.width = (5 + Math.random() * 10) + 'px';
        confetti.style.height = confetti.style.width;
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
}

// Función para mostrar mensaje de día bloqueado
function showLockedMessage(day) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <h2>🔒 Día ${day}</h2>
        <p>Este día aún no está disponible.</p>
        <p>Vuelve el ${day} de diciembre para abrir esta ventana. 📅</p>
        <p style="margin-top: 20px; font-size: 0.9rem; color: #999;">La paciencia es una virtud, mi amor 💕</p>
    `;
    
    modal.style.display = 'block';
}

// Cerrar modales
function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

function closeScratchModal() {
    document.getElementById('scratchModal').style.display = 'none';
    // Marcar día como abierto cuando se cierra el modal
    const modal = document.getElementById('scratchModal');
    const day = parseInt(modal.dataset.day || '1');
    markDayAsOpened(day);
    const dayBox = document.getElementById(`day-${day}`);
    if (dayBox) dayBox.classList.add('opened');
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    createCalendar();
    createSnowflakes();
    createParticles();
    updateDateCounter();
    
    document.getElementById('closeModal').addEventListener('click', closeModal);
    document.getElementById('closeScratch').addEventListener('click', closeScratchModal);
    
    window.addEventListener('click', (event) => {
        const modal = document.getElementById('modal');
        const questionModal = document.getElementById('questionModal');
        const scratchModal = document.getElementById('scratchModal');
        
        if (event.target === modal) closeModal();
        if (event.target === questionModal) closeQuestionModal();
        if (event.target === scratchModal) closeScratchModal();
    });
});

// Hacer funciones disponibles globalmente
window.checkAnswer = checkAnswer;
window.showHint = showHint;
