// config.js - настройки игры
class GameConfig {
    constructor() {
        this.profession = 'teacher';     // Профессия по умолчанию
        this.currency = 'usd';          // Валюта по умолчанию
        this.language = 'ru';           // Язык по умолчанию

        this.loadFromStorage();
        this.loadFromURL();
    }

    loadFromStorage() {
        try {
            const saved = localStorage.getItem('cashflowConfig');
            if (saved) {
                const config = JSON.parse(saved);
                this.profession = config.profession || this.profession;
                this.currency = config.currency || this.currency;
                this.language = config.language || this.language;
            }
        } catch (e) {
            console.warn('Не удалось загрузить настройки:', e);
        }
    }

    loadFromURL() {
        const params = new URLSearchParams(window.location.search);
        if (params.has('profession')) this.profession = params.get('profession');
        if (params.has('currency')) this.currency = params.get('currency');
        if (params.has('lang')) this.language = params.get('lang');
    }

    save() {
        const config = {
            profession: this.profession,
            currency: this.currency,
            language: this.language
        };
        localStorage.setItem('cashflowConfig', JSON.stringify(config));
    }

    setProfession(prof) {
        this.profession = prof;
        this.save();
    }

    setCurrency(curr) {
        this.currency = curr;
        this.save();
    }

    setLanguage(lang) {
        this.language = lang;
        this.save();
    }

    getConfig() {
        return {
            profession: this.profession,
            currency: this.currency,
            language: this.language
        };
    }
}

// Создаем глобальный экземпляр
window.GameConfig = new GameConfig();