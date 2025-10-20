document.addEventListener('DOMContentLoaded', () => {
    // COLOQUE O ID COPIADO AQUI!
    const SERVER_ID = '1425671153824825435'; 
    const WIDGET_URL = `https://discord.com/api/widgets/${SERVER_ID}.json`;
    const countElement = document.getElementById('online-count');

    fetch(WIDGET_URL)
        .then(response => {
            if (!response.ok) {
                // Se o Widget ainda não estiver ativo, ele vai cair aqui.
                throw new Error('Widget indisponível no momento.');
            }
            return response.json();
        })
        .then(data => {
            // Se o Widget estiver ativo, mostra os dados
            if (countElement && data.presence_count !== undefined) {
                countElement.textContent = data.presence_count.toLocaleString('pt-BR');
            }
            // ... (coloque aqui o código para atualizar o nome e o ícone também)
        })
        .catch(error => {
            console.error('Erro ao buscar dados do Discord:', error);
            // Mensagem amigável enquanto espera a análise
            if (countElement) {
                countElement.textContent = 'Em breve!'; 
            }
        });
});