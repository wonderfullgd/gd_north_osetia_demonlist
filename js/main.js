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
<div class="theme-customizer" style="display: flex; gap: 8px; align-items: center;">
    <select id="themeSelect" onchange="applyCustomTheme(this.value)">
        <option value="dark">Тёмная (Стандарт)</option>
        <option value="alania">Осетия (Бело-красно-золотая)</option>
        <option value="neon">Кибер-неон</option>
    </select>
    <input type="color" id="accentPicker" value="#ffaa00" onchange="setAccentColor(this.value)" title="Свой цвет акцента">
</div>
    
