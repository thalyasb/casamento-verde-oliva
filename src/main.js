const gifts = [
    { id: 1, title: 'Jantar Romântico', price: 200, icon: '🍷' },
    { id: 2, title: 'Cota de Lua de Mel', price: 500, icon: '✈️' },
    { id: 3, title: 'Passeio de Barco', price: 150, icon: '⛵' },
    { id: 4, title: 'Café da Manhã no Quarto', price: 100, icon: '🥐' },
    { id: 5, title: 'Spa para o Casal', price: 300, icon: '💆‍♂️' },
    { id: 6, title: 'Fundo para Nova Casa', price: 1000, icon: '🏠' },
    { id: 7, title: 'Presente de Teste', price: 2, icon: '🛠️' }
];

const PIX_KEY = '+5568992212123';
const RECEIVER_NAME = 'THALYA DA SILVA BATISTA';
const CITY = 'RIO BRANCO';

function removeAccents(str) {
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

document.addEventListener('DOMContentLoaded', () => {
    initCountdown();
    renderGifts();
    initModal();
});

function initCountdown() {
    const targetDate = new Date('2026-09-05T00:00:00').getTime();
    
    const update = () => {
        const now = new Date().getTime();
        const diff = targetDate - now;
        
        if (diff < 0) return;
        
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        
        document.getElementById('days').innerText = d.toString().padStart(2, '0');
        document.getElementById('hours').innerText = h.toString().padStart(2, '0');
        document.getElementById('minutes').innerText = m.toString().padStart(2, '0');
    };
    
    update();
    setInterval(update, 1000 * 60);
}

function renderGifts() {
    const grid = document.querySelector('.gift-grid');
    grid.innerHTML = gifts.map(gift => `
        <div class="gift-card">
            <span class="gift-icon">${gift.icon}</span>
            <h3>${gift.title}</h3>
            <span class="price">R$ ${gift.price.toFixed(2).replace('.', ',')}</span>
            <button class="btn-presentear" onclick="openPixModal(${gift.id})">Presentear</button>
        </div>
    `).join('');
}

const modal = document.getElementById('pixModal');
const closeBtn = document.querySelector('.close-button');

function initModal() {
    closeBtn.onclick = () => modal.style.display = 'none';
    window.onclick = (event) => {
        if (event.target == modal) modal.style.display = 'none';
    };

    document.getElementById('copyButton').onclick = () => {
        const payload = document.getElementById('pixPayload');
        payload.select();
        payload.setSelectionRange(0, 99999);
        navigator.clipboard.writeText(payload.value);
        
        const status = document.getElementById('copyStatus');
        status.innerText = 'Copiado com sucesso!';
        setTimeout(() => status.innerText = '', 3000);
    };
}

window.openPixModal = (giftId) => {
    const gift = gifts.find(g => g.id === giftId);
    if (!gift) return;

    document.getElementById('modalGiftTitle').innerText = gift.title;
    document.getElementById('modalGiftPrice').innerText = `R$ ${gift.price.toFixed(2).replace('.', ',')}`;

    // Gera o payload PIX
    const payload = generatePixPayload(PIX_KEY, removeAccents(RECEIVER_NAME), removeAccents(CITY), gift.price);
    document.getElementById('pixPayload').value = payload;

    // Gera o QR Code usando QRServer API (mais confiável em ambientes restritos)
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(payload)}`;
    document.getElementById('qrCodeImage').src = qrUrl;

    modal.style.display = 'block';
};
