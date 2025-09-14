document.addEventListener('DOMContentLoaded', () => {
    const pages = document.querySelectorAll('.page');
    const bookContainer = document.querySelector('.book-container');

    let currentPageIndex = 0;
    let isFirstClick = true;

    // Selecciona todos los audios por sus IDs
    const audios = {
        'page-1': document.getElementById('audio-page-1'),
        'page-2': document.getElementById('audio-page-2'),
        'page-3': document.getElementById('audio-page-3'),
        'background-music': document.getElementById('background-music')
    };

    // Ajusta el volumen de la música de fondo si existe
    if (audios['background-music']) {
        audios['background-music'].volume = 0.1;
    }

    /**
     * Detiene todos los audios de página y los reinicia.
     */
    function stopPageAudios() {
        ['page-1', 'page-2', 'page-3'].forEach(key => {
            if (audios[key]) {
                audios[key].pause();
                audios[key].currentTime = 0;
            }
        });
    }

    /**
     * Reproduce el audio de la página actual.
     */
    function playCurrentPageAudio() {
        const currentPageId = pages[currentPageIndex].id;
        const currentAudio = audios[currentPageId];
        
        if (currentAudio) {
            currentAudio.play().catch(e => {
                console.error("Error al reproducir el audio de la página:", e);
                // Si falla, es probable por la política de autoplay.
                // Podrías añadir un mensaje al usuario aquí si quieres.
            });
        }
    }

    /**
     * Maneja la lógica del primer clic del usuario.
     * @param {Event} event - El objeto de evento del clic.
     */
    function handleFirstClick(event) {
        event.stopPropagation();
        
        // Inicia la música de fondo solo si está presente
        if (audios['background-music']) {
            audios['background-music'].play().catch(e => {
                console.error("Error al reproducir la música de fondo:", e);
            });
        }

        // Reproduce el audio de la primera página
        playCurrentPageAudio();

        isFirstClick = false;
    }

    /**
     * Maneja la lógica para cambiar de página.
     */
    function changePage() {
        // Oculta la página actual
        pages[currentPageIndex].classList.remove('active');
        pages[currentPageIndex].classList.add('hidden');
        
        // Avanza al siguiente índice de página
        currentPageIndex = (currentPageIndex + 1) % pages.length;

        // Muestra la nueva página
        pages[currentPageIndex].classList.remove('hidden');
        pages[currentPageIndex].classList.add('active');

        // Detiene el audio de la página anterior y reproduce el de la nueva
        stopPageAudios();
        playCurrentPageAudio();
    }

    // Inicializa la visibilidad de las páginas
    pages.forEach((page, index) => {
        if (index === 0) {
            page.classList.add('active');
        } else {
            page.classList.add('hidden');
        }
    });

    // Añade el evento de clic al contenedor del libro
    bookContainer.addEventListener('click', (event) => {
        if (isFirstClick) {
            handleFirstClick(event);
        } else {
            changePage();
        }
    });
});