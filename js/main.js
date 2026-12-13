/* Contador */

function updateCounter() {

    // Inicio de la rela
    const start = new Date(2025, 0, 18);

    // Fecha actual
    const now = new Date();

    // Calcular dias, meses y años
    let y = now.getFullYear() - start.getFullYear();
    let m = now.getMonth() - start.getMonth();
    let d = now.getDate() - start.getDate();

    // Ajustar días en negativo
    if (d < 0) {
        m--;
        d += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }

    // Ajustar meses en negativo
    if (m < 0) {
        y--;
        m += 12;
    }

    document.getElementById('y').textContent = y;
    document.getElementById('m').textContent = m;
    document.getElementById('d').textContent = d;

    // Calcular total de dias
    const totalDays = Math.floor((now - start) / 86400000);

    document.getElementById('tot').textContent =
        'Son ' + totalDays + ' días en total, y contando 💞';

}


/* Confetti de emojis */

const icons = ['💗', '🎀', '🌸', '💖', '✨', '🎂', '🩷'];

function rain(n) {

    for (let i = 0; i < n; i++) {

        // Crear elemento flotante
        const e = document.createElement('div');

        e.className = 'fl';

        // Elegir cualquier emoji
        e.textContent = icons[Math.floor(Math.random() * icons.length)];

        // Posición horizontal aleatoria
        e.style.left = Math.random() * 100 + 'vw';

        // Tamaño aleatorio
        e.style.fontSize = (18 + Math.random() * 26) + 'px';

        // Duración de la animacion
        e.style.animationDuration = (3 + Math.random() * 3) + 's';

        // Delay
        e.style.animationDelay = (Math.random() * 1.2) + 's';

        // Agregar al documento
        document.body.appendChild(e);

        // Eliminar después de la animación
        setTimeout(() => {
            e.remove();
        }, 7000);

    }

}


/* Boton de confetti */

document.getElementById('b1').onclick = function () {
    rain(50);
};


/* Abrir la carta*/

document.getElementById('b2').onclick = function () {

    // Mostrar la carta
    document.getElementById('letter').classList.add('open');

    // Ocultar el botón
    this.style.display = 'none';

    // Lanzar lluvia de emojis
    rain(30);

};


/* Galeria de fotitos */
document.getElementById('b3').onclick = function () {

    // Mostrar u ocultar las fotos
    const gallery = document.getElementById('gallery');

    gallery.classList.toggle('open');

    // Cambiar texto del boton
    if (gallery.classList.contains('open')) {
        this.textContent = 'Ocultar fotitos 🎀';
    } else {
        this.textContent = 'Ver nuestras fotitos 🎀';
    }

};


/* Reproducir audio */
const saludoHarry = document.getElementById('saludoHarry');
const audioButton = document.getElementById('b4');
const audioStatus = document.getElementById('audioStatus');

audioButton.onclick = function () {

    // Si esta reproduciendose, pausar
    if (!saludoHarry.paused) {

        saludoHarry.pause();

        audioButton.textContent = '▶ Continuar audio';
        audioStatus.textContent = 'Pausadito por ahora 💗';

    } else {

        // Reproducir audio
        saludoHarry.play()
            .then(() => {

                audioButton.textContent = '⏸ Pausar audio';
                audioStatus.textContent = 'Es el mismísimo Harry Styles!! 💕';

            })
            .catch(() => {

                audioStatus.textContent =
                    'Que? Otra vez error? Ese tarao no aprende no? Anda pegale';
            });
    }
};


// Cuando termine el audio
saludoHarry.onended = function () {

    audioButton.textContent = '▶ Reproducir audio';
    audioStatus.textContent = 'Espero que te haya gustado 💗';

};

/* Al entrar*/

// Ejecutar el contador al cargar la página y que se actualice + emojis
updateCounter();
setInterval(updateCounter, 60000);
rain(25);




/* Música de fondo */
const musicaFondo = document.getElementById('musicaFondo');
const musicToggle = document.getElementById('musicToggle');

// Volumen inicial: 15%
musicaFondo.volume = 0.15;

// Actualizar apariencia del botón
function actualizarBotonMusica() {
    if (musicaFondo.paused) {
        musicToggle.textContent = '▶';
        musicToggle.setAttribute('aria-label', 'Reproducir música');
    } else if (musicaFondo.muted) {
        musicToggle.textContent = '🔇';
        musicToggle.setAttribute('aria-label', 'Activar música');
    } else {
        musicToggle.textContent = '♫';
        musicToggle.setAttribute('aria-label', 'Silenciar música');
    }
}

// Intentar reproducción automática
musicaFondo.play()
    .then(() => {
        actualizarBotonMusica();
    })
    .catch(() => {
        actualizarBotonMusica();
    });

// Si el navegador bloquea el autoplay,
// intentar reproducir en la primera interacción
function iniciarMusica() {
    if (musicaFondo.paused) {
        musicaFondo.play()
            .then(actualizarBotonMusica)
            .catch(() => {});
    }

    document.removeEventListener('click', iniciarMusica);
    document.removeEventListener('touchstart', iniciarMusica);
}

document.addEventListener('click', iniciarMusica);
document.addEventListener('touchstart', iniciarMusica);

// Botón flotante: reproducir / silenciar
musicToggle.addEventListener('click', async () => {
    if (musicaFondo.paused) {
        try {
            await musicaFondo.play();
            musicaFondo.muted = false;
        } catch (error) {
            console.log('No se pudo reproducir la música:', error);
        }
    } else {
        musicaFondo.muted = !musicaFondo.muted;
    }

    actualizarBotonMusica();
});
