// currencies.js - данные валют
const Currencies = {
    usd: {
        id: 'usd',
        symbol: '$',
        code: 'USD',
        name: {
            ru: 'Доллар США',
            en: 'US Dollar',
            uz: 'AQSH dollari'
        },
        // Курс относительно USD (базовая валюта)
        rate: 1.0,
        // Форматирование
        locale: 'en-US',
        // Визуальные настройки
        color: '#4CAF50',
        flag: '🇺🇸'
    },

    eur: {
        id: 'eur',
        symbol: '€',
        code: 'EUR',
        name: {
            ru: 'Евро',
            en: 'Euro',
            uz: 'Yevro'
        },
        rate: 0.92, // Пример: 1 USD = 0.92 EUR
        locale: 'de-DE', // Европейский формат
        color: '#2196F3',
        flag: '🇪🇺'
    },

    rub: {
        id: 'rub',
        symbol: '₽',
        code: 'RUB',
        name: {
            ru: 'Российский рубль',
            en: 'Russian Ruble',
            uz: 'Rossiya rubli'
        },
        rate: 92.5, // 1 USD = 92.5 RUB
        locale: 'ru-RU',
        color: '#FF5252',
        flag: '🇷🇺'
    },

    uzs: {
        id: 'uzs',
        symbol: 'сум',
        code: 'UZS',
        name: {
            ru: 'Узбекский сум',
            en: 'Uzbek Som',
            uz: 'O\'zbek so\'mi'
        },
        rate: 12500, // 1 USD = 12500 UZS
        locale: 'uz-UZ',
        color: '#4CAF50',
        flag: '🇺🇿'
    }
};

// Функции для работы с валютами
Currencies.getCurrency = function(id) {
    return this[id] || this.usd;
};

Currencies.getAll = function() {
    return Object.values(this).filter(c => c.id);
};

Currencies.convert = function(amount, fromCurrency = 'usd', toCurrency = 'usd') {
    const from = this.getCurrency(fromCurrency);
    const to = this.getCurrency(toCurrency);

    if (!from || !to) return amount;

    // Конвертируем через USD
    const inUsd = amount / from.rate;
    return inUsd * to.rate;
};

Currencies.format = function(amount, currencyId = 'usd', locale = null) {
    const currency = this.getCurrency(currencyId);
    if (!currency) return `${amount}`;

    const converted = this.convert(amount, 'usd', currencyId);
    const useLocale = locale || currency.locale;

    try {
        return new Intl.NumberFormat(useLocale, {
            style: 'currency',
            currency: currency.code,
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(converted);
    } catch (e) {
        // Fallback форматирование
        return `${currency.symbol}${Math.round(converted).toLocaleString(useLocale)}`;
    }
};

Currencies.getSymbol = function(currencyId) {
    return this.getCurrency(currencyId)?.symbol || '$';
};

window.Currencies = Currencies;