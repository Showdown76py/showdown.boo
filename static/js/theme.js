const button = document.querySelector('.theme-button');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

function applyTheme(dark) {
    document.body.classList.toggle('dark-theme', dark);
    document.body.classList.toggle('light-theme', !dark);
    button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}

function syncTheme() {
    const saved = document.cookie.match(/(?:^|;\s*)theme=(dark|light)-theme(?:;|$)/);
    applyTheme(saved ? saved[1] === 'dark' : systemDark.matches);
}

syncTheme();
systemDark.addEventListener('change', syncTheme);
window.addEventListener('pageshow', syncTheme);

button.addEventListener('click', () => {
    const dark = document.body.classList.contains('light-theme');
    applyTheme(dark);
    document.cookie = `theme=${dark ? 'dark' : 'light'}-theme; path=/; max-age=31536000`;
});
