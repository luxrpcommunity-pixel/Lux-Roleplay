document.addEventListener('DOMContentLoaded', () => {
    // Declaração de todas as constantes e elementos
    const pvSlider = document.getElementById('pv-slider');
    const selectedPvDisplay = document.getElementById('selected-pv');
    const totalPriceDisplay = document.getElementById('total-price');
    const quickButtons = document.querySelectorAll('.btn-quick');
    const confirmPvButton = document.getElementById('btn-confirm-pv');
    const buyBenefitButtons = document.querySelectorAll('.btn-buy-benefit');
    const paymentModal = document.getElementById('payment-modal');
    const paymentItemDetails = document.getElementById('payment-item-details');
    const paymentPriceDetails = document.getElementById('payment-price-details');
    const paymentButtons = document.querySelectorAll('.btn-payment');
    const closeModalButton = document.getElementById('btn-close-modal');

    // Variáveis de estado
    let currentItem = null;
    let currentPrice = 0;
    let currentPvAmount = 0;

    // Função para atualizar os valores de PV e preço
    const updatePvValues = (pvAmount) => {
        currentPvAmount = pvAmount;
        currentPrice = pvAmount / 1000;
        selectedPvDisplay.textContent = `PVs: ${currentPvAmount.toLocaleString('pt-BR')}`;
        totalPriceDisplay.textContent = `Total: R$ ${currentPrice.toFixed(2).replace('.', ',')}`;
    };

    // Inicializa a exibição de valores com o valor padrão do slider
    updatePvValues(parseInt(pvSlider.value));

    // Evento para o slider
    pvSlider.addEventListener('input', () => {
        updatePvValues(parseInt(pvSlider.value));
        quickButtons.forEach(btn => btn.classList.remove('active'));
    });

    // Evento para os botões de opção rápida
    quickButtons.forEach(button => {
        button.addEventListener('click', () => {
            let pvAmount = parseInt(button.dataset.pv);
            let finalPvAmount = pvAmount;

            // Lógica do bônus
            if (button.dataset.bonus === "true") {
                const bonusPv = Math.floor(pvAmount * 0.10);
                finalPvAmount += bonusPv;
                alert(`Parabéns! Você receberá ${bonusPv.toLocaleString('pt-BR')} PVs de bônus. Total de PVs: ${finalPvAmount.toLocaleString('pt-BR')}`);
            }

            // Atualiza os valores e o slider
            updatePvValues(finalPvAmount);
            pvSlider.value = finalPvAmount;
            
            // Gerencia a classe 'active'
            quickButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });

    // Evento para o botão de confirmação de PVs
    confirmPvButton.addEventListener('click', () => {
        if (currentPvAmount > 0) {
            currentItem = 'Pontos de Vantagem';
            currentPrice = currentPvAmount / 1000;
            openPaymentModal(currentItem, currentPrice);
        } else {
            alert('Por favor, selecione uma quantidade de PVs para continuar.');
        }
    });

    // Evento para os botões de compra de benefícios
    buyBenefitButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const itemElement = event.target.closest('.benefit-item');
            currentItem = itemElement.querySelector('h3').textContent;
            currentPrice = parseFloat(itemElement.dataset.price);
            openPaymentModal(currentItem, currentPrice);
        });
    });

    // Função para abrir o modal de pagamento
    const openPaymentModal = (item, price) => {
        paymentItemDetails.textContent = `Item: ${item}`;
        paymentPriceDetails.textContent = `Preço: R$ ${price.toFixed(2).replace('.', ',')}`;
        paymentModal.classList.add('show');
    };

    // Evento para fechar o modal
    closeModalButton.addEventListener('click', () => {
        paymentModal.classList.remove('show');
    });

    // Eventos para os botões de pagamento (lógica de redirecionamento)
    paymentButtons.forEach(button => {
        button.addEventListener('click', () => {
            const method = button.dataset.method;
            
            alert(`Você será redirecionado para o ${method.toUpperCase()} para pagar R$ ${currentPrice.toFixed(2).replace('.', ',')} e receber seu(s) item(s) de forma automática.`);
            
            // Simulação de pagamento, aqui você faria a chamada real à API
            console.log(`Simulando pagamento de ${currentItem} no valor de R$ ${currentPrice.toFixed(2)} via ${method}`);
            
            // Fecha o modal após a simulação
            paymentModal.classList.remove('show');
        });
    });
});







