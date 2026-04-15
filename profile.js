// profile.js - Per-user name saving
document.getElementById('save-name-btn').addEventListener('click', async () => {
    const newName = document.getElementById('edit-name').value.trim();
    if (!newName) return;

    try {
        const user = auth.currentUser;
        if (user) {
            await user.updateProfile({ displayName: newName });
            document.getElementById('profile-name').textContent = newName;
            window.showAuthMessage('Имя сохранено ✅', false);
        }
    } catch (err) {
        window.showAuthMessage('Ошибка сохранения имени', true);
    }
});