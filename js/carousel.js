document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('main-carousel');
    // Seleciona todos os itens do carrossel
    const items = document.querySelectorAll('.carousel-item'); 
    const totalItems = items.length;
    let currentIndex = 0;
    const slideDuration = 6000; // 6 segundos por slide antes de passar para o próximo

    // ------------------------------------
    // 1. Cria e configura os indicadores (bolinhas)
    // ------------------------------------
    const dotsContainer = document.querySelector('.carousel-dots');
    for (let i = 0; i < totalItems; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        // Adiciona um listener para ir ao slide ao clicar na bolinha
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }
    const dots = document.querySelectorAll('.dot');

    // ------------------------------------
    // 2. Funções de Controle do Slider
    // ------------------------------------
    function updateSlider() {
        // Calcula a posição do slider (ex: 0% para o 1º, -20% para o 2º, -40% para o 3º, etc.)
        const offset = -currentIndex * (100 / totalItems);
        slider.style.transform = `translateX(${offset}%)`;

        // Atualiza as bolinhas ativas
        dots.forEach((dot, index) => {
            dot.classList.remove('active');
            if (index === currentIndex) {
                dot.classList.add('active');
            }
        });
    }

    function nextSlide() {
        // Incrementa o índice e usa o módulo (%) para fazer o loop voltar ao primeiro slide
        currentIndex = (currentIndex + 1) % totalItems;
        updateSlider();
    }

    function goToSlide(index) {
        currentIndex = index;
        updateSlider();
        // Opcional: Reseta o timer ao clicar em uma bolinha para dar tempo de leitura
        clearInterval(autoSlide);
        autoSlide = setInterval(nextSlide, slideDuration);
    }

    // ------------------------------------
    // 3. Inicialização
    // ------------------------------------

    // Inicia o primeiro slide
    updateSlider();
    
    // Inicia o loop automático
    let autoSlide = setInterval(nextSlide, slideDuration);
});