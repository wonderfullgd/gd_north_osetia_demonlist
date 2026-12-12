import routes from './routes.js';

export const store = Vue.reactive({
    dark: JSON.parse(localStorage.getItem('dark')) || false,
    toggleDark() {
        this.dark = !this.dark;
        localStorage.setItem('dark', JSON.stringify(this.dark));
    },
});

const app = Vue.createApp({
    data: () => ({ store }),
});
const router = VueRouter.createRouter({
    history: VueRouter.createWebHashHistory(),
    routes,
});

app.use(router);

app.mount('#app');
const themes = {
    dark: { bg: '#121318', surface: '#1b1d24', text: '#ffffff', primary: '#ffaa00' },
    alania: { bg: '#161113', surface: '#24181b', text: '#ffffff', primary: '#e63946' },
    neon: { bg: '#090a10', surface: '#121524', text: '#e0f7fa', primary: '#00f5d4' }
};

function applyCustomTheme(themeName) {
    const t = themes[themeName];
    if (!t) return;
    const root = document.documentElement;
    root.style.setProperty('--color-background', t.bg);
    root.style.setProperty('--color-surface', t.surface);
    root.style.setProperty('--color-on-background', t.text);
    root.style.setProperty('--color-primary', t.primary);
    localStorage.setItem('selectedTheme', themeName);
}

function setAccentColor(color) {
    document.documentElement.style.setProperty('--color-primary', color);
    localStorage.setItem('customAccent', color);
}

// Загрузка сохранённой темы при открытии сайта
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('selectedTheme');
    const savedAccent = localStorage.getItem('customAccent');
    if (savedTheme) {
        applyCustomTheme(savedTheme);
        document.getElementById('themeSelect').value = savedTheme;
    }
    if (savedAccent) {
        setAccentColor(savedAccent);
        document.getElementById('accentPicker').value = savedAccent;
    }
});

