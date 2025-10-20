document.addEventListener('DOMContentLoaded', function() {
    const mainAccordion = document.querySelector('.accordion-header-main');
    const mainContent = document.querySelector('.accordion-content-main');
    
    // Configuração para o acordeão principal (o grande que contém tudo)
    mainContent.style.display = 'block'; // Deixa o conteúdo principal visível por padrão
    
    // Configuração para os acordeões dos itens (as "gavetas")
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            
            // Alterna a classe 'active' e mostra/oculta o conteúdo
            header.classList.toggle('active');
            if (content.style.display === 'block') {
                content.style.display = 'none';
            } else {
                content.style.display = 'block';
            }
        });
    });
});



