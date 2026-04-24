// game-engine.js - основной игровой движок
class CashflowGame {
    constructor(config) {
        this.config = config || window.GameConfig.getConfig();

        // Получаем данные профессии и валюты
        this.profession = Professions.getProfession(this.config.profession);
        this.currency = Currencies.getCurrency(this.config.currency);

        // Игровое состояние
        this.state = {
            year: 1,
            cash: this.profession.startCash,
            salary: this.profession.salary,
            expenses: this.profession.expenses,
            happiness: this.profession.happiness,
            portfolio: 0,
            loan: 0,
            loanTerm: 0,
            insurance: {
                health: true,
                car: false,
                house: false,
                child: false
            },
            assets: {
                car: false,
                house: false,
                yacht: false
            },
            education: {
                online: false,
                higher: false,
                mba: false
            },
            investments: {
                stock: 0,
                bond: 0,
                crypto: 0,
                realEstate: 0
            },
            completedWishes: 0,
            yearlyStats: []
        };

        this.initUI();
    }

    // Форматирование денег с учетом валюты
    formatMoney(amount) {
        return Currencies.format(amount, this.currency.id);
    }

    // Обновление интерфейса
    initUI() {
        // Обновляем заголовки
        document.getElementById('current-profession').textContent =
            this.profession.name[this.config.language] || this.profession.name.ru;

        document.getElementById('current-currency').textContent =
            this.currency.symbol;

        // Обновляем начальные значения
        this.updateMoneyDisplay();
        this.updateYearDisplay();
        this.updateHappinessDisplay();
    }

    updateMoneyDisplay() {
        document.getElementById('cash-amount').textContent =
            this.formatMoney(this.state.cash);

        document.getElementById('portfolio-value').textContent =
            this.formatMoney(this.state.portfolio);

        document.getElementById('living-expenses').textContent =
            this.formatMoney(this.state.expenses);
    }

    updateYearDisplay() {
        document.getElementById('current-year').textContent = this.state.year;
    }

    updateHappinessDisplay() {
        const happinessEl = document.getElementById('happiness-level');
        const barEl = document.getElementById('happiness-fill');

        if (happinessEl) happinessEl.textContent = this.state.happiness;
        if (barEl) barEl.style.width = `${this.state.happiness}%`;
    }

    // Основные игровые действия
    payExpenses() {
        if (this.state.cash >= this.state.expenses) {
            this.state.cash -= this.state.expenses;
            this.updateMoneyDisplay();
            this.addLog('Расходы на жизнь оплачены');
            return true;
        } else {
            this.addLog('Недостаточно средств для оплаты расходов!', 'error');
            this.state.happiness -= 10;
            this.updateHappinessDisplay();
            return false;
        }
    }

    receiveSalary() {
        this.state.cash += this.state.salary;
        this.updateMoneyDisplay();
        this.addLog(`Получена зарплата: ${this.formatMoney(this.state.salary)}`);
    }

    nextYear() {
        // Проверки перед завершением года
        if (this.state.cash < this.state.expenses) {
            this.addLog('Нельзя завершить год с долгами!', 'error');
            return;
        }

        // Применяем инфляцию к расходам
        this.state.expenses = Math.round(this.state.expenses * 1.08);

        // Обновляем инвестиции
        this.calculateInvestments();

        // Сохраняем статистику года
        this.saveYearStats();

        this.state.year++;
        this.updateYearDisplay();
        this.updateMoneyDisplay();

        this.addLog(`Год ${this.state.year - 1} завершен. Начинается год ${this.state.year}`);

        // Показываем результаты года
        this.showYearResults();
    }

    calculateInvestments() {
        // Здесь логика расчета доходности инвестиций
        // С учетом риска профессии
        const riskMultiplier = this.profession.investmentRisk;

        Object.keys(this.state.investments).forEach(type => {
            if (this.state.investments[type] > 0) {
                // Случайная доходность -50% до +50%
                const randomReturn = (Math.random() - 0.5) * riskMultiplier;
                const profit = this.state.investments[type] * randomReturn;

                this.state.investments[type] += profit;
                this.state.portfolio += profit;

                if (profit > 0) {
                    this.addLog(`Инвестиции в ${type}: +${this.formatMoney(profit)}`, 'success');
                } else if (profit < 0) {
                    this.addLog(`Инвестиции в ${type}: ${this.formatMoney(profit)}`, 'warning');
                }
            }
        });
    }

    addLog(message, type = 'info') {
        const logContainer = document.getElementById('event-log');
        if (!logContainer) return;

        const logEntry = document.createElement('div');
        logEntry.className = `log-entry ${type}`;

        const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        logEntry.innerHTML = `
            <span class="log-time">[${time}]</span>
            <span class="log-message">${message}</span>
        `;

        logContainer.prepend(logEntry);

        // Ограничиваем количество записей
        while (logContainer.children.length > 50) {
            logContainer.removeChild(logContainer.lastChild);
        }
    }

    saveYearStats() {
        const yearStat = {
            year: this.state.year,
            income: this.state.salary * 12,
            expenses: this.state.expenses,
            cash: this.state.cash,
            portfolio: this.state.portfolio,
            happiness: this.state.happiness
        };

        this.state.yearlyStats.push(yearStat);
    }

    showYearResults() {
        const modal = document.getElementById('year-result-modal');
        if (!modal) return;

        const lastYear = this.state.yearlyStats[this.state.yearlyStats.length - 2];
        if (!lastYear) return;

        // Заполняем статистику
        const statsEl = document.getElementById('result-stats');
        if (statsEl) {
            statsEl.innerHTML = `
                <div class="stat-row">
                    <span>Доходы за год:</span>
                    <span>${this.formatMoney(lastYear.income)}</span>
                </div>
                <div class="stat-row">
                    <span>Расходы за год:</span>
                    <span>${this.formatMoney(lastYear.expenses)}</span>
                </div>
                <div class="stat-row">
                    <span>Изменение капитала:</span>
                    <span>${this.formatMoney(lastYear.cash + lastYear.portfolio)}</span>
                </div>
                <div class="stat-row">
                    <span>Уровень счастья:</span>
                    <span>${lastYear.happiness}</span>
                </div>
            `;
        }

        // Показываем модальное окно
        modal.style.display = 'flex';
    }

    // Другие методы...
    buyAsset(assetType, cost) {
        // Логика покупки активов
    }

    takeLoan(amount, years) {
        // Логика взятия кредита
    }

    invest(type, amount) {
        // Логика инвестирования
    }
}

// Экспортируем класс
window.CashflowGame = CashflowGame;