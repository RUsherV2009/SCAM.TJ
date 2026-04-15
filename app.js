// app.js - Fixed Auth + Per-User Names + Loading

let currentMode = 'login';

function showAuthScreen() {
    document.getElementById('auth-screen').classList.remove('hidden');
    document.getElementById('app-screen').classList.add('hidden');
}

function showAppScreen(user) {
    document.getElementById('auth-screen').classList.add('hidden');
    document.getElementById('app-screen').classList.remove('hidden');
    
    // Load per-user name
    const nameEl = document.getElementById('profile-name');
    if (nameEl) nameEl.textContent = user.displayName || 'Пользователь';
    
    const emailEl = document.getElementById('profile-email');
    if (emailEl) emailEl.textContent = user.email;

    switchToTab('scan');
}

function switchToTab(tab) {
    document.querySelectorAll('.nav-tab').forEach(b => b.classList.remove('active'));
    const active = document.querySelector(`.nav-tab[data-tab="${tab}"]`);
    if (active) active.classList.add('active');

    document.querySelectorAll('.tab-content').forEach(s => s.classList.add('hidden'));
    const target = document.getElementById(tab + '-section');
    if (target) target.classList.remove('hidden');
}

function initializeApp() {
    const authForm = document.getElementById('auth-form');
    const loginTab = document.getElementById('login-tab');
    const registerTab = document.getElementById('register-tab');
    const submitText = document.getElementById('submit-text');
    const loadingContainer = document.getElementById('auth-loading');

    // Tab switching
    loginTab.addEventListener('click', () => {
        currentMode = 'login';
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        submitText.textContent = 'Войти';
    });

    registerTab.addEventListener('click', () => {
        currentMode = 'register';
        registerTab.classList.add('active');
        loginTab.classList.remove('active');
        submitText.textContent = 'Создать аккаунт';
    });

    // Form submit with loading
    authForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('auth-email').value.trim();
        const password = document.getElementById('auth-password').value.trim();

        if (!email || !password) {
            window.showAuthMessage('Заполните все поля', true);
            return;
        }

        // Show loading
        loadingContainer.classList.remove('hidden');
        authForm.style.opacity = '0.4';

        try {
            let user;
            if (currentMode === 'login') {
                user = await window.performLogin(email, password);
                window.showAuthMessage('✅ Успешный вход!', false);
                showAppScreen(user);
            } else {
                await window.performSignupWithVerification(email, password);
                return;
            }
        } catch (err) {
            let msg = 'Ошибка';
            if (err.code === 'auth/email-already-in-use') msg = 'Этот email уже зарегистрирован';
            else if (err.code === 'auth/wrong-password') msg = 'Неверный пароль';
            window.showAuthMessage(msg, true);
        } finally {
            // Hide loading
            loadingContainer.classList.add('hidden');
            authForm.style.opacity = '1';
        }
    });

    // Rest of your listeners (logout, tabs, theme, etc.)
    document.getElementById('logout-btn').addEventListener('click', () => window.performLogout());
    document.getElementById('logout-from-profile').addEventListener('click', () => window.performLogout());

    document.getElementById('theme-toggle').addEventListener('click', window.toggleTheme);

    document.querySelectorAll('.nav-tab').forEach(btn => {
        btn.addEventListener('click', () => switchToTab(btn.getAttribute('data-tab')));
    });

    auth.onAuthStateChanged(user => {
        if (user) showAppScreen(user);
        else showAuthScreen();
    });
}

initializeApp();