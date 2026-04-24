// professions.js - данные всех профессий
const Professions = {
    teacher: {
        id: 'teacher',
        name: {
            ru: 'Учитель',
            en: 'Teacher',
            uz: 'O\'qituvchi'
        },
        icon: '👨‍🏫',
        color: '#4CAF50',
        description: {
            ru: 'Стабильная работа с социальной значимостью',
            en: 'Stable work with social significance',
            uz: 'Ijtimoiy ahamiyatga ega barqaror ish'
        },
        // Игровые параметры
        salary: 2500,        // Месячная зарплата в USD
        startCash: 7000,     // Начальный капитал в USD
        expenses: 2500,      // Годовые расходы в USD
        happiness: 70,       // Начальный уровень счастья
        // Бонусы/особенности
        educationBonus: 1.2,  // Мультипликатор доходности от образования
        investmentRisk: 0.8   // Меньше риск в инвестициях (0.8 = 80%)
    },

    doctor: {
        id: 'doctor',
        name: {
            ru: 'Доктор',
            en: 'Doctor',
            uz: 'Doktor'
        },
        icon: '👨‍⚕️',
        color: '#2196F3',
        description: {
            ru: 'Высокий доход, но большая ответственность',
            en: 'High income but great responsibility',
            uz: 'Yuqori daromad, lekin katta mas\'uliyat'
        },
        salary: 4500,
        startCash: 15000,
        expenses: 3500,
        happiness: 60,
        educationBonus: 1.1,
        investmentRisk: 0.9
    },

    builder: {
        id: 'builder',
        name: {
            ru: 'Строитель',
            en: 'Builder',
            uz: 'Quruvchi'
        },
        icon: '👷',
        color: '#FF9800',
        description: {
            ru: 'Физический труд с сезонными заработками',
            en: 'Physical work with seasonal earnings',
            uz: 'Mavsumiy daromadli jismoniy mehnat'
        },
        salary: 3000,
        startCash: 5000,
        expenses: 2000,
        happiness: 75,
        educationBonus: 1.3,    // Образование дает больший бонус
        investmentRisk: 1.2     // Больше риск в инвестициях
    },

    programmer: {
        id: 'programmer',
        name: {
            ru: 'Программист',
            en: 'Programmer',
            uz: 'Dasturchi'
        },
        icon: '👨‍💻',
        color: '#9C27B0',
        description: {
            ru: 'Высокотехнологичная профессия с гибким графиком',
            en: 'High-tech profession with flexible schedule',
            uz: 'Moslashuvchan jadval bilan yuqori texnologiyali kasb'
        },
        salary: 6000,
        startCash: 12000,
        expenses: 3000,
        happiness: 65,
        educationBonus: 1.4,
        investmentRisk: 1.1
    }
};

// Вспомогательные функции
Professions.getProfession = function(id) {
    return this[id] || this.teacher;
};

Professions.getAll = function() {
    return Object.values(this).filter(p => p.id);
};

Professions.getProfessionName = function(id, lang = 'ru') {
    const prof = this.getProfession(id);
    return prof.name[lang] || prof.name.ru;
};

window.Professions = Professions;