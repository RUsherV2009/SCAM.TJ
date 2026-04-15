// qr-scanner.js - Сканер QR и Штрих-кодов
let html5QrCode = null;

function startQrScanner() {
    const reader = document.getElementById("qr-reader");
    const resultEl = document.getElementById("qr-result");

    html5QrCode = new Html5Qrcode("qr-reader");

    html5QrCode.start(
        { facingMode: "environment" },
        { fps: 15, qrbox: { width: 280, height: 280 } },
        (decodedText) => {
            stopQrScanner();
            resultEl.innerHTML = `✅ Отсканировано: <strong>${decodedText}</strong>`;

            // Автоматически анализируем как URL
            setTimeout(() => {
                const result = window.scanURL(decodedText);
                window.renderScanResults(result, decodedText);
                switchToTab("scan");
            }, 800);
        },
        (error) => {}
    ).catch(err => {
        resultEl.textContent = "Ошибка доступа к камере";
    });

    document.getElementById("start-qr-btn").style.display = "none";
    document.getElementById("stop-qr-btn").style.display = "inline-block";
}

function stopQrScanner() {
    if (html5QrCode) html5QrCode.stop();
    document.getElementById("start-qr-btn").style.display = "inline-block";
    document.getElementById("stop-qr-btn").style.display = "none";
}

document.getElementById("start-qr-btn").addEventListener("click", startQrScanner);
document.getElementById("stop-qr-btn").addEventListener("click", stopQrScanner);