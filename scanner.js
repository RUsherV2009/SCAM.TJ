// scanner.js - Fixed & Safer Version

window.scanURL = function (url) {
    if (!url || typeof url !== "string") {
        return { score: 0, status: "SAFE", reasons: [] };
    }

    const trimmed = url.trim();
    const lower = trimmed.toLowerCase();

    let score = 0;
    const reasons = [];

    // Protocol check
    if (!lower.startsWith("https://")) {
        if (lower.startsWith("http://")) {
            score += 40;
            reasons.push("Используется небезопасный HTTP");
        } else {
            score += 35;
            reasons.push("Отсутствует HTTPS");
        }
    }

    if (lower.includes("@")) {
        score += 55;
        reasons.push("Содержит @ — признак фишинга");
    }

    if (lower.length > 80) {
        score += 25;
        reasons.push("Слишком длинный URL");
    }

    // Keywords (only on suspicious domains)
    const keywords = ["login", "verify", "bank", "account", "password", "secure", "update", "confirm", "wallet"];
    const trusted = lower.includes("instagram.com") || lower.includes("youtube.com") || 
                   lower.includes("t.me") || lower.includes("facebook.com") || lower.includes("google.com");

    if (!trusted) {
        keywords.forEach(kw => {
            if (lower.includes(kw)) {
                score += 22;
                reasons.push(`Подозрительное слово: "${kw}"`);
            }
        });
    }

    if (score > 100) score = 100;

    let status = score >= 75 ? "DANGER" : score >= 40 ? "SUSPICIOUS" : "SAFE";

    return { score, status, reasons };
};

window.renderScanResults = function (result, originalUrl) {
    const container = document.getElementById("scan-results");
    
    // Safety check
    if (!container) {
        console.error("scan-results element not found!");
        return;
    }

        // Save scan to history
    if (typeof window.addToHistory === 'function') {
        window.addToHistory(originalUrl, result.score, result.status);
    }

    container.classList.remove("hidden");

    // Default values if something is missing
    result = result || { score: 0, status: "SAFE", reasons: [] };
    originalUrl = originalUrl || "Unknown URL";

    let statusClass = result.status === "SAFE" ? "status-safe" : 
                     result.status === "SUSPICIOUS" ? "status-suspicious" : "status-danger";

    let statusText = result.status === "SAFE" ? "БЕХАТАР" : 
                    result.status === "SUSPICIOUS" ? "ХОЛАТИ ХАТАР" : "ХАТАР";

    let reasonsHTML = "";
    if (result.reasons && result.reasons.length > 0) {
        reasonsHTML = result.reasons.map(r => `
            <li style="padding:10px 0; border-top:1px solid rgba(255,255,255,0.08); color:#f87171;">
                ⚠ ${r}
            </li>
        `).join('');
    } else {
        reasonsHTML = `<li style="padding:10px 0; color:#4ade80;">✅ URL выглядит безопасным</li>`;
    }

    const html = `
        <div style="margin-bottom:20px; font-family:monospace; word-break:break-all; color:#94a3b8; font-size:0.95rem;">
            ${originalUrl}
        </div>
        
        <div style="font-size:4.8rem; font-weight:800; line-height:1; color:#22d3ee; margin-bottom:8px;">
            ${result.score}
        </div>
        <div class="${statusClass}" style="font-size:1.4rem; font-weight:700; margin-bottom:24px;">
            ${statusText}
        </div>

        <h4 style="color:#94a3b8; margin-bottom:12px;">Таҳлили муфассал</h4>
        <ul style="list-style:none; padding:0; margin:0;">
            ${reasonsHTML}
        </ul>
    `;

    container.innerHTML = html;

    // Update scan counter
    const countEl = document.getElementById("scan-count");
    if (countEl) {
        let count = parseInt(countEl.textContent) || 0;
        countEl.textContent = count + 1;
    }
};