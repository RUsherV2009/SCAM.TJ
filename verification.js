let currentOTP = null;

window.initVerification = function (userEmail) {
    const card = document.getElementById('verify-card');
    card.innerHTML = `
        <div class="space-y-8">
            <div>
                <label class="block text-xs uppercase tracking-widest text-white/60 mb-2">Почтаи электронӣ</label>
                <input id="verify-email" type="email" value="${userEmail}" class="w-full bg-white/5 border border-white/10 focus:border-cyan-400 rounded-2xl px-6 py-4 text-white outline-none">
            </div>

            <button id="send-code-btn" class="w-full bg-cyan-400 hover:bg-cyan-300 text-black font-bold py-4 rounded-3xl text-lg">Коди 6-рақамаӣ фиристед</button>

            <div id="code-area" class="hidden">
                <p class="text-emerald-400 text-center mb-6">✅ Код ба почтаи шумо фиристода шуд!<br><span class="text-xs text-white/60">(Демо: код дар консол ва дар экран нишон дода мешавад)</span></p>
                
                <div class="text-center mb-6">
                    <div class="text-sm uppercase tracking-widest text-white/60 mb-3">Коди 6-рақамаиро ворид кунед</div>
                    <div class="otp-container" id="otp-container"></div>
                </div>

                <button id="verify-code-btn" class="w-full bg-emerald-400 hover:bg-emerald-300 text-black font-bold py-4 rounded-3xl text-lg">Тасдиқ кунед</button>
            </div>

            <div id="verify-result" class="hidden text-center"></div>
        </div>
    `;

    // Генерация кода
    document.getElementById('send-code-btn').addEventListener('click', () => {
        currentOTP = Math.floor(100000 + Math.random() * 900000).toString();
        console.log('%c🔑 КОД ФИРИСТОДА ШУД (ДЕМО): ' + currentOTP, 'color:#22d3ee; font-size:16px; font-family:monospace');
        
        document.getElementById('send-code-btn').classList.add('hidden');
        document.getElementById('code-area').classList.remove('hidden');

        // Создаём 6 полей для OTP
        const container = document.getElementById('otp-container');
        container.innerHTML = '';
        for (let i = 0; i < 6; i++) {
            const input = document.createElement('input');
            input.type = 'text';
            input.maxLength = 1;
            input.className = 'otp-input';
            input.dataset.index = i;
            container.appendChild(input);

            input.addEventListener('input', (e) => {
                if (e.target.value && i < 5) container.children[i+1].focus();
            });
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && !e.target.value && i > 0) container.children[i-1].focus();
            });
        }
    });

    // Проверка кода
    document.addEventListener('click', function handler(e) {
        if (e.target.id === 'verify-code-btn') {
            const inputs = document.querySelectorAll('.otp-input');
            const entered = Array.from(inputs).map(i => i.value).join('');
            
            const resultEl = document.getElementById('verify-result');
            if (entered === currentOTP) {
                resultEl.innerHTML = `<div class="text-3xl font-bold text-emerald-400">🎉 Почтаи шумо тасдиқ шуд!</div><p class="text-white/70 mt-3">Акнун ҳисоби шумо пурра муҳофизат шудааст.</p>`;
            } else {
                resultEl.innerHTML = `<div class="text-3xl font-bold text-red-400">❌ Код нодуруст аст</div>`;
            }
            resultEl.classList.remove('hidden');
            document.getElementById('verify-code-btn').disabled = true;
        }
    });
};