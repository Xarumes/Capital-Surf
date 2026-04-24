// ==============================================
// УЛУЧШЕННАЯ ИГРА "ЖИЗНЬ УЧИТЕЛЯ" - CAPITAL SURF
// ==============================================

class TeacherGameEnhanced {
    constructor() {
        this.initState();
        this.loadGame();
        this.initGame();
    }

    initState() {
        this.state = {
            year: 1,
            age: 22,
            cash: 3000,
            monthlySalary: 750,
            happiness: 70,
            maxHappiness: 100,
            minHappiness: 50,

            // Флаги года (исправление багов)
            salaryCollected: false,
            insurancePaid: false,
            currentYearPaid: false,

            // Удача от благотворительности
            luck: 0,
            maxLuck: 50,

            // Образование
            education: {
                online: false,
                higher: false,
                phd: false
            },

            // Активы
            assets: {
                car: { owned: false, price: 12000, sellPrice: 0, purchasedYear: 0 },
                house: { owned: false, price: 80000, sellPrice: 0, purchasedYear: 0 },
                yacht: { owned: false, price: 200000, sellPrice: 0, purchasedYear: 0 }
            },

            // Инвестиции
            investments: {
                stock: 0,
                crypto: 0,
                bond: 0,
                realEstate: 0
            },
            investmentReturns: {
                stock: { min: -0.25, max: 0.15 },
                crypto: { min: -0.40, max: 0.30 },
                bond: { min: -0.10, max: 0.06 },
                realEstate: { min: -0.15, max: 0.08 }
            },

            // Семья
            family: {
                hasChild: false,
                childAge: 0,
                childInsurance: false,
                childEvents: []
            },

            // Кредиты
            loans: [],
            loansTaken: 0,
            maxLoans: 2,
            loanRate: 0.12,

            // Статистика
            stats: {
                totalIncome: 0,
                totalExpenses: 0,
                totalProfit: 0,
                wishesCompleted: 0,
                dreamsCompleted: 0,
                investmentsMade: 0,
                opportunitiesTaken: 0,
                successfulOpportunities: 0,
                charityDonations: 0,
                totalCharity: 0
            },

            // Лог операций
            operationsLog: [],

            // Текущий год
            wishesGenerated: false,
            wishesCompletedCount: 0,
            wishesList: [],

            // Дополнительные доходы
            opportunities: [],
            opportunityChance: 0.5,

            // Мечта
            currentDream: null,
            dreamDeadline: 30,
            dreamCost: 0,

            // Лотерея
            lotteryAvailable: false,
            lotteryPlayed: false,

            // Жизненные события
            lifeEvents: [],

            // Инфляция
            inflationRate: 0.05,
            inflationMultiplier: 1,

            // Цитаты
            moneyQuotes: [
                "Деньги — хороший слуга, но плохой хозяин",
                "Богатство — это способность полноценно прожить жизнь",
                "Инвестируй в то, что понимаешь",
                "Лучшее время для инвестиций — вчера, второе лучшее — сегодня",
                "Секрет успеха в жизни — быть готовым к возможности, когда она появится",
                "Деньги должны работать, а не лежать без дела",
                "Финансовая грамотность — ключ к свободе",
                "Маленькие ежедневные улучшения приводят к большим результатам"
            ],

            saveVersion: "1.2" // обновлено
        };
    }

    // ========== СОХРАНЕНИЕ / ЗАГРУЗКА ==========
    saveGame() {
        try {
            localStorage.setItem('teacherGameSave', JSON.stringify(this.state));
            console.log("Игра сохранена");
        } catch (e) {
            console.error("Ошибка сохранения:", e);
        }
    }

    loadGame() {
        try {
            const saved = localStorage.getItem('teacherGameSave');
            if (saved) {
                const savedState = JSON.parse(saved);
                if (savedState.saveVersion === this.state.saveVersion) {
                    this.state = savedState;
                    console.log("Игра загружена");
                    return true;
                } else {
                    console.log("Сохранение устарело, начинаем новую игру");
                    localStorage.removeItem('teacherGameSave');
                }
            }
        } catch (e) {
            console.error("Ошибка загрузки:", e);
            localStorage.removeItem('teacherGameSave');
        }
        return false;
    }

    clearSave() {
        localStorage.removeItem('teacherGameSave');
        this.initState();
        this.updateUI();
        this.addToLog("Сохранение очищено, игра перезапущена", "info");
    }

    // ========== БЛАГОТВОРИТЕЛЬНОСТЬ ==========
    donateToCharity() {
        const donationAmount = 500;
        if (this.state.cash >= donationAmount) {
            this.state.cash -= donationAmount;
            this.state.luck = Math.min(this.state.maxLuck, this.state.luck + 5);
            this.state.happiness = Math.min(this.state.maxHappiness, this.state.happiness + 3);
            this.state.stats.charityDonations++;
            this.state.stats.totalCharity += donationAmount;
            this.state.stats.totalExpenses += donationAmount;
            this.showLuckNotification();
            this.addToLog(`Пожертвовано ${this.formatMoney(donationAmount)} на благотворительность! +5% удачи, +3 счастья`, "money");
            this.updateUI();
            this.saveGame();
        } else {
            this.addToLog("Недостаточно средств для благотворительности!", "error");
        }
    }

    showLuckNotification() {
        const notification = document.getElementById('luck-notification');
        notification.style.display = 'block';
        const ripple = document.createElement('div');
        ripple.className = 'lucky-ripple';
        ripple.style.top = '50%';
        ripple.style.left = '50%';
        ripple.style.width = '100px';
        ripple.style.height = '100px';
        notification.appendChild(ripple);
        setTimeout(() => {
            notification.style.display = 'none';
            ripple.remove();
        }, 2000);
    }

    // ========== ОБНОВЛЕНИЕ ИНТЕРФЕЙСА ==========
    updateUI() {
        document.getElementById('current-year').textContent = this.state.year;
        document.getElementById('current-age').textContent = this.state.age;
        document.getElementById('current-salary').textContent = this.formatMoney(this.state.monthlySalary);
        document.getElementById('cash-amount').textContent = this.formatMoney(this.state.cash);
        document.getElementById('happiness-level').textContent = this.state.happiness;
        document.getElementById('happiness-fill').style.width = this.state.happiness + '%';

        document.getElementById('current-luck').textContent = this.state.luck + '%';
        document.getElementById('luck-level').textContent = this.state.luck;
        document.getElementById('luck-indicator').style.display = this.state.luck > 0 ? 'flex' : 'none';

        const baseChance = 50;
        const totalChance = Math.min(90, baseChance + this.state.luck);
        document.getElementById('success-chance').textContent = totalChance;
        this.state.opportunityChance = totalChance / 100;

        const totalInvested =
            this.state.investments.stock +
            this.state.investments.crypto +
            this.state.investments.bond +
            this.state.investments.realEstate;
        document.getElementById('portfolio-value').textContent = this.formatMoney(totalInvested);

        const profit = this.state.stats.totalProfit;
        document.getElementById('portfolio-profit').textContent = this.formatMoney(profit);
        document.getElementById('portfolio-profit').style.color = profit >= 0 ? '#4ecdc4' : '#ff7e5f';
        document.getElementById('portfolio-income').textContent = this.formatMoney(this.state.stats.totalIncome);
        document.getElementById('portfolio-expenses').textContent = this.formatMoney(this.state.stats.totalExpenses);

        document.getElementById('stock-invested').textContent = this.formatMoney(this.state.investments.stock);
        document.getElementById('crypto-invested').textContent = this.formatMoney(this.state.investments.crypto);
        document.getElementById('bond-invested').textContent = this.formatMoney(this.state.investments.bond);
        document.getElementById('realestate-invested').textContent = this.formatMoney(this.state.investments.realEstate);

        const yearlyExpenses = this.calculateYearlyExpenses();
        document.getElementById('total-expenses').textContent = this.formatMoney(yearlyExpenses);
        document.getElementById('inflation-rate').textContent = (this.state.inflationRate * 100).toFixed(0) + '%';
        document.getElementById('loans-available').textContent = this.state.maxLoans - this.state.loansTaken;

        const yachtBtn = document.getElementById('yacht-btn');
        const yachtItem = document.getElementById('yacht-item');
        if (this.state.age < 25) {
            yachtBtn.disabled = true;
            yachtItem.style.opacity = '0.5';
            yachtBtn.textContent = 'Доступно с 25 лет';
        } else {
            yachtBtn.disabled = false;
            yachtItem.style.opacity = '1';
            yachtBtn.textContent = this.formatMoney(this.state.assets.yacht.price);
        }

        this.updateAssetButtons();
        this.updateEducationButtons();
        this.updateYearlyActionButtons();

        if (this.state.happiness < this.state.minHappiness) {
            this.gameOver("Ваше счастье упало ниже 50! Игра окончена.");
        }
        if (this.state.age >= 75) {
            this.gameOver("Вы прожили долгую жизнь до 75 лет. Игра окончена.");
        }
        this.saveGame();
    }

    updateYearlyActionButtons() {
        // Блокировка/разблокировка кнопок в зависимости от флагов года
        const salaryBtn = document.getElementById('collect-salary-btn');
        const expensesBtn = document.getElementById('pay-expenses-btn');
        const insuranceBtn = document.getElementById('pay-insurance-btn');

        if (salaryBtn) {
            salaryBtn.disabled = this.state.salaryCollected;
        }
        if (expensesBtn) {
            expensesBtn.disabled = this.state.currentYearPaid;
        }
        if (insuranceBtn) {
            insuranceBtn.disabled = this.state.insurancePaid;
        }
    }

    updateEducationButtons() {
        const onlineBtn = document.getElementById('online-education-btn');
        const higherBtn = document.getElementById('higher-education-btn');
        const phdBtn = document.getElementById('phd-education-btn');

        onlineBtn.disabled = this.state.education.online;
        onlineBtn.textContent = this.state.education.online ? 'Куплено' : 'Купить';
        onlineBtn.style.opacity = this.state.education.online ? '0.5' : '1';

        higherBtn.disabled = this.state.education.higher;
        higherBtn.textContent = this.state.education.higher ? 'Куплено' : 'Купить';
        higherBtn.style.opacity = this.state.education.higher ? '0.5' : '1';

        phdBtn.disabled = this.state.education.phd;
        phdBtn.textContent = this.state.education.phd ? 'Куплено' : 'Купить';
        phdBtn.style.opacity = this.state.education.phd ? '0.5' : '1';
    }

    formatMoney(amount) {
        return '$' + amount.toLocaleString('ru-RU', { maximumFractionDigits: 0 });
    }

    // ========== ЦИТАТЫ ==========
    displayRandomQuote() {
        const quotes = this.state.moneyQuotes;
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        document.getElementById('money-quote').textContent = randomQuote;
    }

    // ========== ЛОГ ОПЕРАЦИЙ ==========
    addToLog(message, type = "info") {
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const logEntry = {
            time: timestamp,
            year: this.state.year,
            message: message,
            type: type
        };
        this.state.operationsLog.unshift(logEntry);
        if (this.state.operationsLog.length > 100) this.state.operationsLog.pop();
        if (document.getElementById('log-section').style.display === 'block') {
            this.displayLog();
        }
    }

    displayLog() {
        const logContainer = document.getElementById('event-log');
        logContainer.innerHTML = '';
        this.state.operationsLog.forEach(entry => {
            const logEntry = document.createElement('div');
            logEntry.className = 'log-entry';
            let icon = 'ℹ️', color = '#4ecdc4';
            switch(entry.type) {
                case 'money': icon = '💰'; color = '#4ecdc4'; break;
                case 'expense': icon = '💸'; color = '#ff7e5f'; break;
                case 'happiness': icon = '😊'; color = '#ef476f'; break;
                case 'investment': icon = '📈'; color = '#ffd166'; break;
                case 'opportunity': icon = '🎯'; color = '#06d6a0'; break;
                case 'success': icon = '✅'; color = '#06d6a0'; break;
                case 'warning': icon = '⚠️'; color = '#ffd166'; break;
                case 'error': icon = '❌'; color = '#ef476f'; break;
                case 'start': icon = '🚀'; color = '#4ecdc4'; break;
            }
            logEntry.innerHTML = `
                <span class="log-time" style="color: ${color}">[${entry.time}]</span>
                <span style="color: ${color}">${icon}</span>
                <span style="color: rgba(255, 255, 255, 0.9)">${entry.message}</span>
            `;
            logContainer.appendChild(logEntry);
        });
    }

    // ========== РАСЧЕТЫ ==========
    calculateYearlyExpenses() {
        let expenses = 5000;
        expenses *= this.state.inflationMultiplier;
        if (this.state.family.hasChild) {
            expenses += 3000;
            if (this.state.family.childAge >= 3 && this.state.family.childAge < 7) expenses += 2000;
            if (this.state.family.childAge >= 7 && this.state.family.childAge < 18) expenses += 4000;
            if (this.state.family.childAge >= 18) expenses += 8000;
            if (this.state.family.childInsurance) expenses += 400;
        }
        return Math.round(expenses);
    }

    // ========== ОСНОВНЫЕ ДЕЙСТВИЯ ==========
    collectSalary() {
        if (this.state.salaryCollected) {
            this.addToLog("Вы уже получили зарплату в этом году!", "warning");
            return;
        }

        let salary = this.state.monthlySalary * 12;
        if (this.state.education.online) salary *= 1.1;
        if (this.state.education.higher) salary *= 1.3;
        if (this.state.education.phd) salary *= 1.5;

        this.state.cash += salary;
        this.state.stats.totalIncome += salary;
        this.state.salaryCollected = true;

        this.addToLog(`Получена зарплата: ${this.formatMoney(salary)}`, "money");
        this.updateUI();
        this.saveGame();
    }

    payExpenses() {
        if (this.state.currentYearPaid) {
            this.addToLog("Расходы уже оплачены в этом году!", "warning");
            return;
        }

        const expenses = this.calculateYearlyExpenses();
        if (this.state.cash >= expenses) {
            this.state.cash -= expenses;
            this.state.stats.totalExpenses += expenses;
            this.state.currentYearPaid = true;

            this.addToLog(`Расходы на жизнь оплачены: ${this.formatMoney(expenses)}`, "expense");

            if (!this.state.wishesGenerated) {
                this.generateWishes();
                document.getElementById('wishes-section').style.display = 'block';
            }
            this.updateUI();
        } else {
            this.addToLog("Недостаточно средств для оплаты расходов!", "error");
            alert("Недостаточно средств! Нужно найти дополнительные доходы или взять кредит.");
        }
    }

    payInsurance() {
        if (this.state.insurancePaid) {
            this.addToLog("Страховка уже оплачена в этом году!", "warning");
            return;
        }

        let insuranceCost = 600;
        if (this.state.family.hasChild && !this.state.family.childInsurance) {
            insuranceCost += 400;
        }

        if (this.state.cash >= insuranceCost) {
            this.state.cash -= insuranceCost;
            this.state.stats.totalExpenses += insuranceCost;
            this.state.insurancePaid = true;

            if (this.state.family.hasChild) {
                this.state.family.childInsurance = true;
                this.addToLog(`Страховка оплачена: ${this.formatMoney(insuranceCost)} (включая ребенка)`, "expense");
            } else {
                this.addToLog(`Страховка оплачена: ${this.formatMoney(insuranceCost)}`, "expense");
            }
            this.updateUI();
        } else {
            this.addToLog("Недостаточно средств для страховки!", "error");
        }
    }

    // ========== ХОТЕЛКИ ==========
    generateWishes() {
        this.state.wishesList = [];
        this.state.wishesCompletedCount = 0;

        const expensiveWishes = [
            { name: "Путешествие за границу", category: "путешествие" },
            { name: "Новый компьютер", category: "техника" },
            { name: "Ремонт в квартире", category: "дом" },
            { name: "Курс иностранного языка", category: "образование" }
        ];
        const expensiveWish = expensiveWishes[Math.floor(Math.random() * expensiveWishes.length)];
        expensiveWish.cost = Math.floor(Math.random() * 5000) + 3000;
        expensiveWish.happinessBonus = 20;
        expensiveWish.happinessPenalty = -15;
        expensiveWish.completed = false;
        expensiveWish.id = 1;
        this.state.wishesList.push(expensiveWish);

        const cheapWishes = [
            { name: "Новый телефон", category: "техника" },
            { name: "Поход в ресторан", category: "развлечения" },
            { name: "Концерт любимой группы", category: "развлечения" },
            { name: "Спортивный инвентарь", category: "спорт" },
            { name: "Книги для профессионального роста", category: "образование" },
            { name: "Курс массажа", category: "здоровье" },
            { name: "Велосипед", category: "спорт" },
            { name: "Уикенд на природе", category: "отдых" },
            { name: "Посещение спа-салона", category: "красота" },
            { name: "Мастер-класс по кулинарии", category: "хобби" }
        ];

        for (let i = 0; i < 4; i++) {
            const wish = { ...cheapWishes[Math.floor(Math.random() * cheapWishes.length)] };
            wish.cost = Math.floor(Math.random() * 1000) + 200;
            wish.happinessBonus = 10;
            wish.happinessPenalty = -5;
            wish.completed = false;
            wish.id = i + 2;
            this.state.wishesList.push(wish);
        }

        this.displayWishes();
        this.state.wishesGenerated = true;
    }

    displayWishes() {
        const container = document.getElementById('wishes-container');
        container.innerHTML = '';
        this.state.wishesList.forEach(wish => {
            const wishElement = document.createElement('div');
            wishElement.className = 'opportunity-card';
            wishElement.style.marginBottom = '10px';
            const buttonClass = wish.completed ? 'secondary' : 'primary';
            const buttonText = wish.completed ? '✅ Выполнено' : 'Выполнить';
            const isDisabled = wish.completed || this.state.cash < wish.cost;
            wishElement.innerHTML = `
                <div class="opp-header">
                    <div class="opp-title">
                        <i class="fas fa-star" style="color: #ffd166;"></i>
                        <h4>${wish.name}</h4>
                    </div>
                    <div class="opp-price">${this.formatMoney(wish.cost)}</div>
                </div>
                <div class="opp-details">
                    <p style="color: #06d6a0;">+${wish.happinessBonus} счастья</p>
                    <p style="color: #ef476f; font-size: 0.9em;">-${-wish.happinessPenalty} если не сделать</p>
                </div>
                <button class="action-button ${buttonClass}"
                        data-wish-id="${wish.id}"
                        ${isDisabled ? 'disabled' : ''}>
                    ${buttonText}
                </button>
            `;
            container.appendChild(wishElement);
        });
        document.getElementById('wishes-completed').textContent = this.state.wishesCompletedCount + '/5';
    }

    completeWish(wishId) {
        const wish = this.state.wishesList.find(w => w.id === wishId);
        if (wish && !wish.completed && this.state.cash >= wish.cost) {
            this.state.cash -= wish.cost;
            this.state.happiness += wish.happinessBonus;
            wish.completed = true;
            this.state.wishesCompletedCount++;
            this.state.stats.wishesCompleted++;
            this.state.stats.totalExpenses += wish.cost;
            this.addToLog(`Выполнена хотелка "${wish.name}": ${this.formatMoney(wish.cost)} (+${wish.happinessBonus} счастья)`, "happiness");
            this.displayWishes();
            this.updateUI();
        }
    }

    // ========== МАГАЗИН ==========
    getAssetName(assetType) {
        const names = { 'car': 'автомобиль', 'house': 'дом', 'yacht': 'яхту' };
        return names[assetType] || assetType;
    }

    updateAssetButtons() {
        Object.keys(this.state.assets).forEach(assetType => {
            const asset = this.state.assets[assetType];
            const button = document.querySelector(`.shop-btn[data-type="${assetType}"]`);
            const item = document.querySelector(`.shop-item[data-type="${assetType}"]`);
            if (button && item) {
                if (asset.owned) {
                    button.textContent = 'Продать за ' + this.formatMoney(asset.sellPrice);
                    button.classList.remove('primary');
                    button.classList.add('secondary');
                    button.dataset.action = 'sell';
                    item.style.opacity = '0.7';
                } else {
                    button.textContent = this.formatMoney(asset.price);
                    button.classList.remove('secondary');
                    button.classList.add('primary');
                    button.dataset.action = 'buy';
                    item.style.opacity = '1';
                }
            }
        });
    }

    buyAsset(assetType, cost) {
        const asset = this.state.assets[assetType];
        if (!asset) return;
        if (asset.owned) {
            this.addToLog(`У вас уже есть ${this.getAssetName(assetType)}!`, "error");
            return;
        }
        if (this.state.cash >= cost) {
            this.state.cash -= cost;
            asset.owned = true;
            asset.purchasedYear = this.state.year;
            asset.sellPrice = Math.round(cost * 0.5);
            let happinessBonus = 0, assetName = '';
            switch(assetType) {
                case 'car': happinessBonus = 5; assetName = 'автомобиль'; break;
                case 'house': happinessBonus = 10; assetName = 'дом'; break;
                case 'yacht': happinessBonus = 15; assetName = 'яхту'; break;
            }
            this.state.happiness += happinessBonus;
            this.state.stats.totalExpenses += cost;
            this.addToLog(`Куплен ${assetName}: ${this.formatMoney(cost)} (+${happinessBonus} счастья)`, "money");
            this.updateUI();
            this.updateAssetButtons();
        } else {
            this.addToLog("Недостаточно средств для покупки!", "error");
        }
    }

    sellAsset(assetType) {
        const asset = this.state.assets[assetType];
        if (!asset || !asset.owned) return;
        this.state.cash += asset.sellPrice;
        asset.owned = false;
        let happinessPenalty = 0, assetName = '';
        switch(assetType) {
            case 'car': happinessPenalty = -5; assetName = 'автомобиль'; break;
            case 'house': happinessPenalty = -10; assetName = 'дом'; break;
            case 'yacht': happinessPenalty = -15; assetName = 'яхту'; break;
        }
        this.state.happiness += happinessPenalty;
        this.state.stats.totalIncome += asset.sellPrice;
        this.addToLog(`Продан ${assetName} за ${this.formatMoney(asset.sellPrice)} (${happinessPenalty} счастья)`, "money");
        this.updateUI();
        this.updateAssetButtons();
    }

    // ========== ИНВЕСТИЦИИ ==========
    invest(type, amount, isWithdraw = false) {
        amount = parseInt(amount);
        if (isNaN(amount) || amount <= 0) {
            this.addToLog("Введите корректную сумму!", "error");
            return;
        }
        if (type === 'bond' && amount < 1000 && !isWithdraw) {
            this.addToLog("Минимальная сумма для облигаций: $1,000", "error");
            return;
        }
        if (type === 'realEstate' && amount < 50000 && !isWithdraw) {
            this.addToLog("Минимальная сумма для недвижимости: $50,000", "error");
            return;
        }
        if (!isWithdraw) {
            if (this.state.cash >= amount) {
                this.state.cash -= amount;
                this.state.investments[type] += amount;
                this.state.stats.investmentsMade++;
                this.addToLog(`Вложено в ${type}: ${this.formatMoney(amount)}`, "investment");
                this.updateUI();
                this.saveGame();
            } else {
                this.addToLog("Недостаточно средств для инвестиций!", "error");
            }
        } else {
            if (this.state.investments[type] >= amount) {
                this.state.cash += amount;
                this.state.investments[type] -= amount;
                this.addToLog(`Выведено из ${type}: ${this.formatMoney(amount)}`, "money");
                this.updateUI();
                this.saveGame();
            } else {
                this.addToLog("Недостаточно средств для вывода!", "error");
            }
        }
    }

    buyRealEstate() {
        const amount = parseInt(document.getElementById('realestate-amount').value);
        if (isNaN(amount) || amount < 50000) {
            this.addToLog("Минимальная сумма для недвижимости: $50,000", "error");
            return;
        }
        if (this.state.cash >= amount) {
            this.state.cash -= amount;
            this.state.investments.realEstate += amount;
            this.state.stats.investmentsMade++;
            this.state.stats.totalExpenses += amount;
            this.addToLog(`Куплена недвижимость на ${this.formatMoney(amount)}`, "investment");
            this.updateUI();
            this.saveGame();
        } else {
            this.addToLog("Недостаточно средств для покупки недвижимости!", "error");
        }
    }

    sellRealEstate() {
        const amount = parseInt(document.getElementById('realestate-amount').value);
        if (this.state.investments.realEstate >= amount) {
            this.state.cash += amount;
            this.state.investments.realEstate -= amount;
            this.addToLog(`Продана недвижимость на ${this.formatMoney(amount)}`, "money");
            this.updateUI();
            this.saveGame();
        } else {
            this.addToLog("Недостаточно недвижимости для продажи!", "error");
        }
    }

    calculateInvestmentReturns() {
        let totalProfit = 0;
        Object.keys(this.state.investments).forEach(type => {
            if (this.state.investments[type] > 0) {
                const returns = this.state.investmentReturns[type];
                let returnRate = returns.min + Math.random() * (returns.max - returns.min);
                const luckBonus = (this.state.luck / 100) * 0.1;
                returnRate += luckBonus;
                const profit = Math.round(this.state.investments[type] * returnRate);
                this.state.investments[type] += profit;
                totalProfit += profit;
                if (profit > 0) {
                    this.addToLog(`Инвестиции в ${type}: +${this.formatMoney(profit)} ${luckBonus > 0 ? '(бонус удачи!)' : ''}`, "investment");
                } else if (profit < 0) {
                    this.addToLog(`Инвестиции в ${type}: ${this.formatMoney(profit)}`, "warning");
                }
            }
        });
        this.state.stats.totalProfit += totalProfit;
        return totalProfit;
    }

    // ========== КРЕДИТЫ ==========
    updateLoanInfo() {
        const amount = parseInt(document.getElementById('loan-amount').value);
        const years = parseInt(document.getElementById('loan-years').value);
        let rate = 0.08;
        if (this.state.year > 5) rate = 0.12;
        if (this.state.year > 10) rate = 0.16;
        if (this.state.year > 20) rate = 0.20;
        this.state.loanRate = rate;
        const yearlyPayment = Math.round(amount * (1 + rate * years) / years);
        document.getElementById('loan-rate').textContent = (rate * 100).toFixed(0) + '%';
        document.getElementById('loan-payment').textContent = this.formatMoney(yearlyPayment);
        this.state.maxLoans = this.state.year > 5 ? 3 : 2;
    }

    takeLoan() {
        if (this.state.loansTaken >= this.state.maxLoans) {
            this.addToLog(`Вы уже взяли максимальное количество кредитов (${this.state.maxLoans})!`, "error");
            return;
        }
        const amount = parseInt(document.getElementById('loan-amount').value);
        const years = parseInt(document.getElementById('loan-years').value);
        const yearlyPayment = Math.round(amount * (1 + this.state.loanRate * years) / years);
        const loan = {
            amount: amount,
            years: years,
            rate: this.state.loanRate,
            yearlyPayment: yearlyPayment,
            remainingYears: years
        };
        this.state.cash += amount;
        this.state.loans.push(loan);
        this.state.loansTaken++;
        this.state.stats.totalIncome += amount;
        this.addToLog(`Взят кредит: ${this.formatMoney(amount)} на ${years} лет под ${this.state.loanRate * 100}% годовых`, "money");
        this.updateUI();
        this.saveGame();
    }

    // ========== ДОПОЛНИТЕЛЬНЫЕ ДОХОДЫ ==========
    generateOpportunities() {
        this.state.opportunities = [];
        const opportunityTypes = [
            { name: "Репетиторство", icon: "👨‍🏫", income: 3000, risk: 0.3, description: "Дополнительные занятия с учениками" },
            { name: "Проверка тетрадей", icon: "📚", income: 2000, risk: 0.2, description: "Сезонная работа" },
            { name: "Летний лагерь", icon: "🏕️", income: 5000, risk: 0.5, description: "Организация детского отдыха" },
            { name: "Написание учебника", icon: "📖", income: 8000, risk: 0.7, description: "Создание методического пособия" },
            { name: "Консультации", icon: "💼", income: 2500, risk: 0.4, description: "Консультации для родителей" },
            { name: "Ведение кружка", icon: "🎨", income: 1800, risk: 0.3, description: "Дополнительные занятия по интересам" },
            { name: "Подготовка к экзаменам", icon: "📝", income: 3500, risk: 0.4, description: "Интенсивная подготовка" },
            { name: "Организация мероприятия", icon: "🎪", income: 4000, risk: 0.6, description: "Школьный праздник" }
        ];
        for (let i = 0; i < 5; i++) {
            const type = opportunityTypes[Math.floor(Math.random() * opportunityTypes.length)];
            this.state.opportunities.push({
                ...type,
                id: i + 1,
                success: Math.random() > type.risk,
                tried: false
            });
        }
        this.displayOpportunities();
    }

    displayOpportunities() {
        const container = document.getElementById('opportunities-grid');
        container.innerHTML = '';
        this.state.opportunities.forEach(opp => {
            const oppElement = document.createElement('div');
            oppElement.className = 'opportunity-card';
            const buttonClass = opp.tried ? (opp.success ? 'success' : 'secondary') : 'primary';
            const buttonText = opp.tried ? (opp.success ? '✅ Успех' : '❌ Неудача') : 'Попробовать';
            const buttonDisabled = opp.tried;
            oppElement.innerHTML = `
                <div class="opp-header">
                    <div class="opp-title">
                        <span style="font-size: 1.2em;">${opp.icon}</span>
                        <h4>${opp.name}</h4>
                    </div>
                    <div class="opp-price">${this.formatMoney(opp.income)}</div>
                </div>
                <div class="opp-details">
                    <p>${opp.description}</p>
                </div>
                <button class="action-button ${buttonClass}"
                        data-opp-id="${opp.id}"
                        ${buttonDisabled ? 'disabled' : ''}>
                    ${buttonText}
                </button>
            `;
            container.appendChild(oppElement);
        });
    }

    tryOpportunity(oppId) {
        const opp = this.state.opportunities.find(o => o.id === oppId);
        if (opp && !opp.tried) {
            opp.tried = true;
            this.state.stats.opportunitiesTaken++;
            const actualSuccessChance = this.state.opportunityChance;
            const isSuccessful = Math.random() < actualSuccessChance;
            if (isSuccessful) {
                this.state.cash += opp.income;
                this.state.stats.totalIncome += opp.income;
                this.state.stats.successfulOpportunities++;
                this.addToLog(`Успех! ${opp.name} принес ${this.formatMoney(opp.income)}`, "success");
            } else {
                this.addToLog(`Неудача! ${opp.name} не принес дохода`, "warning");
            }
            this.displayOpportunities();
            this.updateUI();
            this.saveGame();
        }
    }

    // ========== МЕЧТЫ ==========
    generateDream() {
        const dreams = [
            { name: "Купить дом мечты", icon: "🏡", cost: 100000 },
            { name: "Объехать мир", icon: "✈️", cost: 50000 },
            { name: "Открыть школу", icon: "🏫", cost: 150000 },
            { name: "Купить спортивную машину", icon: "🏎️", cost: 80000 },
            { name: "Построить дачу", icon: "🌲", cost: 60000 },
            { name: "Спасти животных", icon: "🐾", cost: 40000 },
            { name: "Создать фонд помощи", icon: "🤝", cost: 120000 },
            { name: "Издать книгу", icon: "📚", cost: 20000 },
            { name: "Снять фильм", icon: "🎬", cost: 100000 },
            { name: "Создать мемориальный сад", icon: "🌷", cost: 30000 }
        ];
        const dream = dreams[Math.floor(Math.random() * dreams.length)];
        this.state.currentDream = dream;
        this.state.dreamCost = dream.cost;
        this.showDreamModal();
    }

    showDreamModal() {
        const dream = this.state.currentDream;
        const content = document.getElementById('dream-content');
        const canAfford = this.state.cash >= dream.cost;
        const yearsLeft = this.state.dreamDeadline - this.state.age;
        content.innerHTML = `
            <div style="text-align: center; margin-bottom: 25px;">
                <div style="font-size: 3em; margin-bottom: 10px;">${dream.icon}</div>
                <h3 style="color: #4ecdc4; margin-bottom: 10px;">${dream.name}</h3>
                <div style="font-size: 1.2em; margin-bottom: 5px;">${this.formatMoney(dream.cost)}</div>
            </div>
            <div style="background: rgba(255, 255, 255, 0.05); padding: 15px; border-radius: 10px; margin-bottom: 20px;">
                <p><i class="fas fa-gift"></i> Награда: <span style="color: #ef476f; font-weight: 600;">+200 счастья</span></p>
                <p><i class="fas fa-clock"></i> Срок: до ${this.state.dreamDeadline} лет</p>
                <p><i class="fas fa-hourglass-end"></i> Осталось лет: ${yearsLeft}</p>
                <p><i class="fas fa-exclamation-triangle"></i> Если не успеете: <span style="color: #ff7e5f;">-50 счастья</span></p>
            </div>
            <div style="display: flex; gap: 10px; margin-top: 25px;">
                <button class="action-button primary" id="fulfill-dream-btn"
                        style="flex: 1; ${canAfford ? '' : 'opacity: 0.5; cursor: not-allowed;'}"
                        ${canAfford ? '' : 'disabled'}>
                    <i class="fas fa-check"></i> Осуществить мечту
                </button>
                <button class="action-button secondary" id="postpone-dream-btn" style="flex: 1;">
                    <i class="fas fa-clock"></i> Отложить
                </button>
            </div>
            ${!canAfford ? `
                <div style="margin-top: 15px; padding: 10px; background: rgba(239, 71, 111, 0.1); border-radius: 8px; text-align: center;">
                    <i class="fas fa-exclamation-circle"></i> Недостаточно средств! Нужно ещё ${this.formatMoney(dream.cost - this.state.cash)}
                </div>
            ` : ''}
        `;
        document.getElementById('dream-modal').style.display = 'flex';
    }

    fulfillDream() {
        const dream = this.state.currentDream;
        if (this.state.cash >= dream.cost) {
            this.state.cash -= dream.cost;
            this.state.happiness += 200;
            this.state.stats.dreamsCompleted++;
            this.state.stats.totalExpenses += dream.cost;
            this.state.currentDream = null;
            this.state.dreamCost = 0;
            this.addToLog(`Осуществлена мечта "${dream.name}"! +200 счастья`, "happiness");
            document.getElementById('dream-modal').style.display = 'none';
            this.updateUI();
            this.saveGame();
        }
    }

    // ========== СОБЫТИЯ ПО ГОДАМ ==========
    checkYearlyEvents() {
        if (this.state.year === 4 && !this.state.family.hasChild) {
            this.addToLog("🎉 У вас родился ребенок! +40 счастья", "happiness");
            this.state.family.hasChild = true;
            this.state.family.childAge = 0;
            this.state.happiness += 40;
        }
        if (this.state.family.hasChild) {
            this.state.family.childAge++;
            if (this.state.family.childAge === 3) this.addToLog("👶 Ваш ребенок пошел в детский сад (+$2,000 к расходам)", "info");
            if (this.state.family.childAge === 7) this.addToLog("🎒 Ваш ребенок пошел в школу (+$4,000 к расходам)", "info");
            if (this.state.family.childAge === 18) this.addToLog("🎓 Ваш ребенок пошел в университет (+$8,000 к расходам)", "info");
        }
        if (this.state.age === 50) {
            const treatmentCost = this.state.monthlySalary * 12 * 0.5;
            if (this.state.cash >= treatmentCost) {
                this.state.cash -= treatmentCost;
                this.addToLog(`💊 У вас обнаружили серьезную болезнь. Лечение стоило ${this.formatMoney(treatmentCost)}`, "expense");
            } else {
                this.gameOver("Вы не смогли оплатить лечение и умерли.");
            }
        }
        if (this.state.age === 60) {
            this.state.happiness += 50;
            this.state.monthlySalary *= 0.7;
            this.addToLog("🏖️ Вы вышли на пенсию! +50 счастья, зарплата уменьшена до 70%", "happiness");
        }
        if (this.state.year >= 10 && !this.state.lotteryPlayed) {
            this.state.lotteryAvailable = true;
            this.showLotteryModal();
        }
    }

    // ========== ЛОТЕРЕЯ ==========
    showLotteryModal() {
        const content = document.getElementById('lottery-content');
        content.innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <div style="font-size: 4em; margin-bottom: 20px;">🎰</div>
                <h3 style="color: #ffd166; margin-bottom: 15px;">Ежегодная лотерея для учителей</h3>
                <div id="lottery-wheel" style="margin: 20px 0; font-size: 2em; min-height: 60px; display: flex; justify-content: center; align-items: center;">
                    <div id="wheel-content">🎁 Нажмите "Крутить"</div>
                </div>
                <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 20px 0;">
                    <div style="background: rgba(78, 205, 196, 0.2); padding: 10px; border-radius: 8px;">$100</div>
                    <div style="background: rgba(78, 205, 196, 0.2); padding: 10px; border-radius: 8px;">$300</div>
                    <div style="background: rgba(78, 205, 196, 0.2); padding: 10px; border-radius: 8px;">$500</div>
                    <div style="background: rgba(78, 205, 196, 0.2); padding: 10px; border-radius: 8px;">$1,000</div>
                    <div style="background: rgba(78, 205, 196, 0.2); padding: 10px; border-radius: 8px;">$5,000</div>
                    <div style="background: rgba(78, 205, 196, 0.2); padding: 10px; border-radius: 8px;">$10,000</div>
                    <div style="background: rgba(78, 205, 196, 0.2); padding: 10px; border-radius: 8px;">$50,000</div>
                    <div style="background: rgba(255, 126, 95, 0.2); padding: 10px; border-radius: 8px;">$0</div>
                </div>
                <button class="action-button primary" id="spin-lottery-btn" style="font-size: 1.2em; padding: 15px 30px;">
                    <i class="fas fa-dice"></i> Крутить барабан (бесплатно)
                </button>
            </div>
        `;
        document.getElementById('lottery-modal').style.display = 'flex';
    }

    spinLottery() {
        const wheelContent = document.getElementById('wheel-content');
        const spinBtn = document.getElementById('spin-lottery-btn');
        if (spinBtn) spinBtn.disabled = true;
        const prizes = ['$100', '$300', '$500', '$1,000', '$5,000', '$10,000', '$50,000', '$0'];
        let spins = 0;
        const totalSpins = 20;
        const spinInterval = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * prizes.length);
            wheelContent.textContent = prizes[randomIndex];
            wheelContent.style.transform = `rotate(${spins * 10}deg)`;
            spins++;
            if (spins >= totalSpins) {
                clearInterval(spinInterval);
                setTimeout(() => {
                    wheelContent.textContent = '$0';
                    wheelContent.style.color = '#ff7e5f';
                    this.state.lotteryPlayed = true;
                    this.state.lotteryAvailable = false;
                    this.addToLog("Вы участвовали в лотерее и не выиграли ничего.", "warning");
                    if (spinBtn) spinBtn.disabled = false;
                    setTimeout(() => {
                        document.getElementById('lottery-modal').style.display = 'none';
                    }, 2000);
                }, 300);
            }
        }, 100);
    }

    // ========== ЗАВЕРШЕНИЕ ГОДА ==========
    finishYear() {
        const yearlyExpenses = this.calculateYearlyExpenses();
        if (!this.state.currentYearPaid) {
            if (this.state.cash >= yearlyExpenses) {
                this.state.cash -= yearlyExpenses;
                this.state.stats.totalExpenses += yearlyExpenses;
                this.state.currentYearPaid = true;
                this.addToLog(`Расходы автоматически оплачены: ${this.formatMoney(yearlyExpenses)}`, "expense");
            } else {
                alert("Сначала нужно оплатить расходы на жизнь!");
                return;
            }
        }
        if (!this.state.insurancePaid) {
            const confirmResult = confirm("Вы не оплатили страховку! Это снизит счастье на 10. Завершить год?");
            if (!confirmResult) return;
            this.state.happiness -= 10;
            this.addToLog("Страховка не оплачена: -10 счастья", "warning");
        }
        if (this.state.wishesGenerated) {
            this.state.wishesList.forEach(wish => {
                if (!wish.completed) {
                    this.state.happiness += wish.happinessPenalty;
                    this.addToLog(`Не выполнена хотелка "${wish.name}": ${wish.happinessPenalty} счастья`, "warning");
                }
            });
        }
        if (!this.state.assets.car.owned) { this.state.happiness -= 5; this.addToLog("Нет автомобиля: -5 счастья", "warning"); }
        if (!this.state.assets.house.owned) { this.state.happiness -= 10; this.addToLog("Нет дома: -10 счастья", "warning"); }
        if (this.state.age >= 25 && !this.state.assets.yacht.owned) { this.state.happiness -= 15; this.addToLog("Нет яхты (после 25 лет): -15 счастья", "warning"); }

        const investmentProfit = this.calculateInvestmentReturns();

        this.state.loans.forEach((loan, index) => {
            if (this.state.cash >= loan.yearlyPayment) {
                this.state.cash -= loan.yearlyPayment;
                loan.remainingYears--;
                this.state.stats.totalExpenses += loan.yearlyPayment;
                this.addToLog(`Платеж по кредиту: ${this.formatMoney(loan.yearlyPayment)}`, "expense");
                if (loan.remainingYears <= 0) {
                    this.state.loans.splice(index, 1);
                    this.state.loansTaken--;
                    this.addToLog("Кредит полностью погашен!", "success");
                }
            } else {
                this.state.happiness -= 20;
                this.addToLog("Просрочка по кредиту! -20 счастья", "error");
            }
        });

        if (this.state.currentDream && this.state.age >= this.state.dreamDeadline) {
            this.state.happiness -= 50;
            this.addToLog("Не успели осуществить мечту: -50 счастья", "error");
            this.state.currentDream = null;
            this.state.dreamCost = 0;
        }

        this.checkYearlyEvents();

        Object.keys(this.state.assets).forEach(assetType => {
            const asset = this.state.assets[assetType];
            asset.price = Math.round(asset.price * 1.05);
            if (asset.owned) {
                asset.sellPrice = Math.round(asset.price * 0.5);
            }
        });

        this.state.year++;
        this.state.age++;
        this.state.luck = Math.max(0, this.state.luck - 2);
        this.state.inflationMultiplier *= (1 + this.state.inflationRate);

        // Сброс флагов года
        this.state.currentYearPaid = false;
        this.state.insurancePaid = false;
        this.state.salaryCollected = false;
        this.state.wishesGenerated = false;
        this.state.wishesCompletedCount = 0;
        this.state.wishesList = [];
        this.state.family.childInsurance = false;

        this.generateOpportunities();
        this.updateLoanInfo();
        this.updateAssetButtons();
        document.getElementById('wishes-section').style.display = 'none';
        this.displayRandomQuote();
        this.showYearResults();
        this.updateUI();
    }

    showYearResults() {
        const statsDiv = document.getElementById('year-stats');
        const totalIncome = this.state.stats.totalIncome;
        const totalExpenses = this.state.stats.totalExpenses;
        const netProfit = totalIncome - totalExpenses;
        statsDiv.innerHTML = `
            <div style="text-align: center; margin-bottom: 25px;">
                <h3 style="color: #4ecdc4;">Итоги года ${this.state.year - 1}</h3>
                <p style="color: rgba(255, 255, 255, 0.7);">Возраст: ${this.state.age - 1} лет</p>
            </div>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 25px;">
                <div style="background: rgba(78, 205, 196, 0.1); padding: 15px; border-radius: 10px; text-align: center;">
                    <div style="font-size: 1.2em; color: #4ecdc4;">Доходы</div>
                    <div style="font-size: 1.5em; font-weight: 600;">${this.formatMoney(totalIncome)}</div>
                </div>
                <div style="background: rgba(255, 126, 95, 0.1); padding: 15px; border-radius: 10px; text-align: center;">
                    <div style="font-size: 1.2em; color: #ff7e5f;">Расходы</div>
                    <div style="font-size: 1.5em; font-weight: 600;">${this.formatMoney(totalExpenses)}</div>
                </div>
            </div>
            <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; border-radius: 10px; margin-bottom: 25px;">
                <h4 style="color: #ffd166; margin-bottom: 15px;">Достижения:</h4>
                <ul style="padding-left: 20px; margin: 0;">
                    <li>Хотелок выполнено: ${this.state.stats.wishesCompleted}</li>
                    <li>Мечтаний осуществлено: ${this.state.stats.dreamsCompleted}</li>
                    <li>Инвестиций сделано: ${this.state.stats.investmentsMade}</li>
                    <li>Успешных возможностей: ${this.state.stats.successfulOpportunities}/${this.state.stats.opportunitiesTaken}</li>
                    <li>Пожертвований: ${this.state.stats.charityDonations}</li>
                    <li>Удача: ${this.state.luck}%</li>
                </ul>
            </div>
            <div style="text-align: center;">
                <div style="font-size: 1.3em; margin-bottom: 10px; color: ${netProfit >= 0 ? '#4ecdc4' : '#ff7e5f'}">
                    Чистая прибыль: ${this.formatMoney(netProfit)}
                </div>
                <div style="display: flex; justify-content: center; gap: 10px;">
                    <button class="action-button primary" id="continue-btn" style="flex: 1;">
                        Продолжить
                    </button>
                </div>
            </div>
        `;
        document.getElementById('result-year').textContent = this.state.year - 1;
        document.getElementById('year-result-modal').style.display = 'flex';
    }

    // ========== КОНЕЦ ИГРЫ ==========
    gameOver(reason) {
        const finalStats = `
            <div style="text-align: center; padding: 30px;">
                <div style="font-size: 2em; color: #ef476f; margin-bottom: 20px;">Игра окончена!</div>
                <div style="font-size: 1.2em; margin-bottom: 30px; color: rgba(255, 255, 255, 0.8);">
                    ${reason}
                </div>
                <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; border-radius: 15px; margin-bottom: 30px;">
                    <h4 style="color: #4ecdc4; margin-bottom: 15px;">Итоговые результаты:</h4>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; text-align: left;">
                        <div>Прожито лет:</div><div style="text-align: right;">${this.state.age}</div>
                        <div>Итоговое счастье:</div><div style="text-align: right; color: #ef476f;">${this.state.happiness}</div>
                        <div>Итоговые деньги:</div><div style="text-align: right; color: #4ecdc4;">${this.formatMoney(this.state.cash)}</div>
                        <div>Хотелок выполнено:</div><div style="text-align: right;">${this.state.stats.wishesCompleted}</div>
                        <div>Мечтаний осуществлено:</div><div style="text-align: right;">${this.state.stats.dreamsCompleted}</div>
                        <div>Пожертвований:</div><div style="text-align: right;">${this.state.stats.charityDonations}</div>
                        <div>Итоговая удача:</div><div style="text-align: right; color: #ffd700;">${this.state.luck}%</div>
                    </div>
                </div>
                <div style="display: flex; gap: 10px; justify-content: center;">
                    <button class="action-button primary" id="restart-btn" style="font-size: 1.1em; padding: 15px 30px;">
                        <i class="fas fa-redo"></i> Начать заново
                    </button>
                    <button class="action-button secondary" id="clear-save-btn" style="font-size: 1.1em; padding: 15px 30px;">
                        <i class="fas fa-trash"></i> Удалить сохранение
                    </button>
                </div>
            </div>
        `;
        const gameOverModal = document.createElement('div');
        gameOverModal.className = 'modal';
        gameOverModal.style.display = 'flex';
        gameOverModal.innerHTML = `<div class="modal-content">${finalStats}</div>`;
        document.body.appendChild(gameOverModal);
        gameOverModal.querySelector('#restart-btn').addEventListener('click', () => {
            document.body.removeChild(gameOverModal);
            this.clearSave();
            this.initGame();
        });
        gameOverModal.querySelector('#clear-save-btn').addEventListener('click', () => {
            localStorage.removeItem('teacherGameSave');
            document.body.removeChild(gameOverModal);
            this.initState();
            this.initGame();
        });
    }

    // ========== ИНИЦИАЛИЗАЦИЯ ==========
    initGame() {
        this.addToLog("Игра началась! Вы - учитель с зарплатой $750/месяц.", "start");
        this.addToLog("Начальный капитал: $3,000", "money");
        this.addToLog("Годовые расходы: $5,000", "expense");
        this.addToLog("Уровень счастья: 70 (минимум 50)", "happiness");
        if (localStorage.getItem('teacherGameSave')) {
            this.addToLog("Игра загружена из сохранения", "success");
        }
        this.updateUI();
        this.setupEventListeners();
        this.generateOpportunities();
        this.updateLoanInfo();
        this.updateAssetButtons();
        this.displayRandomQuote();
    }

    setupEventListeners() {
        // Быстрые действия
        document.getElementById('collect-salary-btn').addEventListener('click', () => this.collectSalary());
        document.getElementById('new-game-btn').addEventListener('click', () => {
            if (confirm("Начать новую игру? Весь прогресс будет потерян.")) {
                this.clearSave();
                location.reload();
            }
        });
        document.getElementById('home-btn').addEventListener('click', () => {
            location.reload();
        });

        // Расходы и страховка
        document.getElementById('pay-expenses-btn').addEventListener('click', () => this.payExpenses());
        document.getElementById('pay-insurance-btn').addEventListener('click', () => this.payInsurance());
        document.getElementById('charity-btn').addEventListener('click', () => this.donateToCharity());

        // Лог портфеля
        document.getElementById('portfolio-log-btn').addEventListener('click', () => {
            document.getElementById('log-section').style.display = 'block';
            this.displayLog();
        });
        document.getElementById('close-log-btn').addEventListener('click', () => {
            document.getElementById('log-section').style.display = 'none';
        });

        // Хотелки
        document.getElementById('wishes-container').addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON' && e.target.dataset.wishId) {
                this.completeWish(parseInt(e.target.dataset.wishId));
            }
        });

        // Магазин
        document.querySelectorAll('.shop-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const assetType = e.target.dataset.type;
                const action = e.target.dataset.action || 'buy';
                if (action === 'buy') {
                    this.buyAsset(assetType, parseInt(e.target.dataset.cost));
                } else {
                    this.sellAsset(assetType);
                }
            });
        });

        // Инвестиции
        document.getElementById('stock-buy-btn').addEventListener('click', () => this.invest('stock', document.getElementById('stock-amount').value, false));
        document.getElementById('stock-sell-btn').addEventListener('click', () => this.invest('stock', document.getElementById('stock-amount').value, true));
        document.getElementById('crypto-buy-btn').addEventListener('click', () => this.invest('crypto', document.getElementById('crypto-amount').value, false));
        document.getElementById('crypto-sell-btn').addEventListener('click', () => this.invest('crypto', document.getElementById('crypto-amount').value, true));
        document.getElementById('bond-buy-btn').addEventListener('click', () => this.invest('bond', document.getElementById('bond-amount').value, false));
        document.getElementById('bond-sell-btn').addEventListener('click', () => this.invest('bond', document.getElementById('bond-amount').value, true));
        document.getElementById('buy-realestate-btn').addEventListener('click', () => this.buyRealEstate());
        document.getElementById('sell-realestate-btn').addEventListener('click', () => this.sellRealEstate());

        // Образование
        document.getElementById('online-education-btn').addEventListener('click', () => {
            if (!this.state.education.online && this.state.cash >= 1500) {
                this.state.cash -= 1500;
                this.state.education.online = true;
                this.state.monthlySalary *= 1.1;
                this.state.stats.totalExpenses += 1500;
                this.addToLog("Куплены онлайн-курсы! Зарплата +10%", "success");
                this.updateUI();
                this.saveGame();
            } else if (!this.state.education.online) {
                this.addToLog("Недостаточно средств для онлайн-курсов!", "error");
            }
        });
        document.getElementById('higher-education-btn').addEventListener('click', () => {
            if (!this.state.education.higher && this.state.cash >= 8000) {
                this.state.cash -= 8000;
                this.state.education.higher = true;
                this.state.monthlySalary *= 1.3;
                this.state.stats.totalExpenses += 8000;
                this.addToLog("Получено высшее образование! Зарплата +30%", "success");
                this.updateUI();
                this.saveGame();
            } else if (!this.state.education.higher) {
                this.addToLog("Недостаточно средств для высшего образования!", "error");
            }
        });
        document.getElementById('phd-education-btn').addEventListener('click', () => {
            if (!this.state.education.phd && this.state.cash >= 20000) {
                this.state.cash -= 20000;
                this.state.education.phd = true;
                this.state.monthlySalary *= 1.5;
                this.state.stats.totalExpenses += 20000;
                this.addToLog("Получена докторская степень! Зарплата +50%", "success");
                this.updateUI();
                this.saveGame();
            } else if (!this.state.education.phd) {
                this.addToLog("Недостаточно средств для докторской степени!", "error");
            }
        });

        // Кредит
        document.getElementById('take-loan-btn').addEventListener('click', () => this.takeLoan());
        document.getElementById('loan-amount').addEventListener('input', (e) => {
            document.getElementById('loan-display').textContent = this.formatMoney(parseInt(e.target.value));
            this.updateLoanInfo();
        });
        document.getElementById('loan-years').addEventListener('input', (e) => {
            document.getElementById('years-display').textContent = e.target.value + ' ' + this.getYearWord(e.target.value);
            this.updateLoanInfo();
        });

        // Дополнительные доходы
        document.getElementById('opportunities-grid').addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON' && e.target.dataset.oppId) {
                this.tryOpportunity(parseInt(e.target.dataset.oppId));
            }
        });

        // Мечта
        document.getElementById('dream-btn').addEventListener('click', () => {
            if (!this.state.currentDream && this.state.age < this.state.dreamDeadline) {
                this.generateDream();
            } else if (this.state.currentDream) {
                this.showDreamModal();
            } else {
                alert("Вы уже слишком стары для новых мечтаний!");
            }
        });

        // Модальные окна
        document.getElementById('dream-content').addEventListener('click', (e) => {
            if (e.target.id === 'fulfill-dream-btn') this.fulfillDream();
            else if (e.target.id === 'postpone-dream-btn') document.getElementById('dream-modal').style.display = 'none';
        });
        document.getElementById('close-dream-modal').addEventListener('click', () => document.getElementById('dream-modal').style.display = 'none');
        document.getElementById('close-result-modal').addEventListener('click', () => document.getElementById('year-result-modal').style.display = 'none');
        document.getElementById('year-stats').addEventListener('click', (e) => {
            if (e.target.id === 'continue-btn') document.getElementById('year-result-modal').style.display = 'none';
        });

        // Лотерея
        document.getElementById('lottery-content').addEventListener('click', (e) => {
            if (e.target.id === 'spin-lottery-btn') this.spinLottery();
        });
        document.getElementById('close-lottery-modal').addEventListener('click', () => document.getElementById('lottery-modal').style.display = 'none');

        // Завершение года
        document.getElementById('finish-year-btn').addEventListener('click', () => this.finishYear());

        // Горячие клавиши
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'R') {
                if (confirm("Очистить сохранение и начать заново?")) this.clearSave();
            }
        });
    }

    getYearWord(years) {
        years = parseInt(years);
        if (years % 10 === 1 && years % 100 !== 11) return 'год';
        if (years % 10 >= 2 && years % 10 <= 4 && (years % 100 < 10 || years % 100 >= 20)) return 'года';
        return 'лет';
    }
}

// ========== ЗАПУСК ПРИ ЗАГРУЗКЕ СТРАНИЦЫ ==========
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    window.game = new TeacherGameEnhanced();
});

// ========== ПАРЯЩИЕ ЧАСТИЦЫ ==========
function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = Math.random() * 4 + 1 + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDuration = Math.random() * 10 + 10 + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(particle);
    }
}