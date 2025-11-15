(function () {
    const root = document.documentElement;
    const panel = document.querySelector('.accessibility-panel');
    if (!panel) return;

    const themeButton = panel.querySelector('[data-action="theme"]');
    const scaleStorageKey = 'fontScale';
    const themeStorageKey = 'themeMode';

    let currentScale = parseInt(localStorage.getItem(scaleStorageKey), 10);
    if (Number.isNaN(currentScale) || !currentScale) {
        currentScale = 100;
    }

    let isDarkMode = localStorage.getItem(themeStorageKey) === 'dark';

    const applyScale = () => {
        const limited = Math.min(Math.max(currentScale, 80), 140);
        currentScale = limited;
        root.style.setProperty('--font-scale', `${currentScale}%`);
        localStorage.setItem(scaleStorageKey, String(currentScale));
    };

    const applyTheme = () => {
        document.body.classList.toggle('dark-mode', isDarkMode);
        localStorage.setItem(themeStorageKey, isDarkMode ? 'dark' : 'light');
        if (themeButton) {
            themeButton.setAttribute('aria-pressed', String(isDarkMode));
            themeButton.textContent = isDarkMode ? 'Claro' : 'Oscuro';
        }
    };

    applyScale();
    applyTheme();

    panel.addEventListener('click', (event) => {
        const button = event.target.closest('button[data-action]');
        if (!button) return;

        const action = button.dataset.action;
        if (action === 'increase') {
            currentScale += 10;
            applyScale();
        } else if (action === 'decrease') {
            currentScale -= 10;
            applyScale();
        } else if (action === 'theme') {
            isDarkMode = !isDarkMode;
            applyTheme();
        }
    });
})();
