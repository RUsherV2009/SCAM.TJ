// history.js - Persistent History (Fixed)
let scanHistory = [];

function loadHistory() {
    const saved = localStorage.getItem('scam-tj-history');
    scanHistory = saved ? JSON.parse(saved) : [];
    renderHistory();
}

function saveHistory() {
    localStorage.setItem('scam-tj-history', JSON.stringify(scanHistory));
}

window.addToHistory = function (url, score, status) {
    const entry = {
        id: Date.now(),
        url: url,
        score: score,
        status: status,
        date: new Date().toLocaleString('ru-RU')
    };
    scanHistory.unshift(entry);
    if (scanHistory.length > 50) scanHistory.pop();
    saveHistory();
    renderHistory();
};

function renderHistory() {
    const container = document.getElementById('history-list');
    if (!container) return;

    if (scanHistory.length === 0) {
        container.innerHTML = `<p style="text-align:center;color:#94a3b8;padding:60px 20px;">Пока нет сканирований</p>`;
        return;
    }

    let html = '';
    scanHistory.forEach(item => {
        const statusClass = item.status === 'SAFE' ? 'score-safe' : 
                           item.status === 'SUSPICIOUS' ? 'score-suspicious' : 'score-danger';
        html += `
            <div class="history-item">
                <div class="url">${item.url}</div>
                <div class="score ${statusClass}">${item.score}</div>
                <div style="font-size:0.85rem;color:#94a3b8;white-space:nowrap;">${item.date}</div>
            </div>
        `;
    });
    container.innerHTML = html;
}

document.getElementById('clear-history-btn').addEventListener('click', () => {
    if (confirm('Удалить всю историю?')) {
        scanHistory = [];
        saveHistory();
        renderHistory();
    }
});