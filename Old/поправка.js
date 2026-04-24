привет
надо немного свойства изменить в сайте помоги пожалуйста
stat card hapiness надо изменить счастье чтоб было от 70 так начиналось не 70% потом  до бесконечности но если не покупать машину, дом и яхту оно будет уменьшаться на 5 от каждого потом есть хотелки и если его не делать то тоже будет уменьшаться а если делать то будет увеличиваться минимум 50 счастье если меньше 50 будет то игра закончится
year action desk нужно убрать кнопку пропустить можно либо сделать хотелки либо нельзя
game section investment section тут надо 50/50 сделать чтоб когда то прибыль давали а когда нет акции облигации и криптовалюта а недвижимость раз в 3 года не давала ничего
achievements grid должны заполняться по достижению цели игры
счастье должно опускаться ниже 70 минимум 50 если ниже 50 то сразу закончили игру
потом кнопка должна работать после отказа или принятие действий при окончании года так потом начинается новый год
 цены на образование повысить Высшее образование
$6,000 - 12000 $
MBA
$12,000 - 24000$

сделай все в четком виде пожалуйста чтоб не лагало и сайт чтоб был в приличном виде
весь код надо переписать чтоб я мог просто взять и ставить
index.html

<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cashflow - Учитель</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="game.css">
</head>
<body>
    <!-- Звезды -->
    <div class="star"></div>
    <div class="star"></div>
    <div class="star"></div>
    <div class="star"></div>
    <div class="star"></div>

    <div class="teacher-container">
        <!-- Шапка с годом -->
        <header class="game-header">
            <div class="year-display">
                <i class="fas fa-calendar-alt"></i>
                <h1>Год: <span id="current-year">1</span></h1>
                <div class="salary-status available" id="salary-status">
                    <i class="fas fa-money-check-alt"></i>
                    Зарплата: <span id="salary-status-text">Доступна</span>
                </div>
            </div>
            <div class="header-buttons">
                <button id="next-year-btn" class="year-btn">
                    <i class="fas fa-forward"></i> Завершить год <span id="current-year-display">1</span>
                </button>
                <button id="reset-game-btn" class="back-btn reset-btn">
                    <i class="fas fa-redo"></i> Новая игра
                </button>
                <button id="back-to-menu" class="back-btn">
                    <i class="fas fa-home"></i> Главное меню
                </button>
            </div>
        </header>

        <!-- Основные показатели -->
        <div class="main-stats">
            <div class="stat-card portfolio">
                <div class="stat-icon">
                    <i class="fas fa-briefcase"></i>
                </div>
                <h3>Портфель</h3>
                <div class="stat-value" id="portfolio-value">$0</div>
                <div class="stat-subtitle">Всего вложено</div>
                <div class="stat-change" id="portfolio-change">+$0</div>
            </div>

            <div class="stat-card money">
                <div class="stat-icon">
                    <i class="fas fa-money-bill-wave"></i>
                </div>
                <h3>Деньги</h3>
                <div class="stat-value" id="cash-amount">$7,000</div>
                <div class="stat-subtitle">Свободные средства</div>
                <div class="money-controls">
                    <button id="deposit-all-btn" class="small-btn">
                        <i class="fas fa-arrow-right-to-bracket"></i> Вложить всё
                    </button>
                </div>
            </div>

            <div class="stat-card happiness">
                <div class="stat-icon">
                    <i class="fas fa-smile"></i>
                </div>
                <h3>Счастье</h3>
                <div class="stat-value" id="happiness-level">700</div>
                <div class="stat-subtitle">/1000 (минимум 70)</div>
                <div class="happiness-bar">
                    <div class="happiness-fill" id="happiness-fill" style="width: 70%"></div>
                </div>
                <div class="happiness-percent" id="happiness-percent">70%</div>
                <div class="happiness-change" id="happiness-change">+0</div>
            </div>
        </div>

        <!-- Основной контент -->
        <div class="game-content">
            <!-- Левая колонка -->
            <div class="left-column">
                <!-- Расходы на жизнь -->
                <div class="game-section">
                    <h3><i class="fas fa-home"></i> Расходы на жизнь</h3>
                    <div class="expense-card">
                        <div class="expense-info">
                            <span>Годовые расходы:</span>
                            <span class="expense-amount" id="living-expenses">$2,500</span>
                            <span class="payment-status" id="living-expenses-status">❌ Не оплачено</span>
                        </div>
                        <div class="expense-detail">
                            <p><i class="fas fa-info-circle"></i> Включает: аренда, еда, коммуналка, транспорт</p>
                            <p><i class="fas fa-chart-line"></i> +8% инфляции каждый год</p>
                            <p class="happiness-warning" id="happiness-warning">
                                <i class="fas fa-exclamation-triangle"></i> Не оплата уменьшает счастье на 50!
                            </p>
                        </div>
                        <button id="pay-living-btn" class="action-button primary">
                            <i class="fas fa-money-bill"></i> Оплатить расходы ($2,500)
                        </button>
                    </div>
                </div>

                <!-- Страхование -->
                <div class="game-section">
                    <h3><i class="fas fa-shield-alt"></i> Страхование</h3>
                    <div class="insurance-cards">
                        <div class="insurance-card active">
                            <div class="insurance-type">
                                <i class="fas fa-heartbeat"></i>
                                <span>Здоровье</span>
                            </div>
                            <div class="insurance-cost">$100/год</div>
                            <div class="insurance-status">Обязательно</div>
                        </div>
                        <div class="insurance-card" id="car-insurance">
                            <div class="insurance-type">
                                <i class="fas fa-car"></i>
                                <span>Авто</span>
                            </div>
                            <div class="insurance-cost">$200/год</div>
                            <div class="insurance-status">Не куплено</div>
                        </div>
                        <div class="insurance-card" id="house-insurance">
                            <div class="insurance-type">
                                <i class="fas fa-home"></i>
                                <span>Дом</span>
                            </div>
                            <div class="insurance-cost">$300/год</div>
                            <div class="insurance-status">Не куплено</div>
                        </div>
                        <div class="insurance-card" id="child-insurance" style="display: none;">
                            <div class="insurance-type">
                                <i class="fas fa-baby"></i>
                                <span>Ребёнок</span>
                            </div>
                            <div class="insurance-cost">$400/год</div>
                            <div class="insurance-status">С 5-го года</div>
                        </div>
                    </div>
                    <div class="total-insurance">
                        <span>Итого за год:</span>
                        <span id="total-insurance">$100</span>
                        <span class="payment-status" id="insurance-status">❌ Не оплачено</span>
                    </div>
                    <button id="pay-insurance-btn" class="action-button secondary">
                        <i class="fas fa-shield-alt"></i> Оплатить страховку
                    </button>
                </div>

                <!-- Статистика года -->
                <div class="game-section">
                    <h3><i class="fas fa-chart-bar"></i> Статистика года</h3>
                    <div class="year-stats">
                        <div class="year-stat">
                            <div class="year-stat-label">Доходы</div>
                            <div class="year-stat-value" id="year-income">$0</div>
                            <div class="year-stat-change" id="year-income-change">+0%</div>
                        </div>
                        <div class="year-stat">
                            <div class="year-stat-label">Расходы</div>
                            <div class="year-stat-value" id="year-expenses">$2,600</div>
                            <div class="year-stat-change" id="year-expenses-change">+0%</div>
                        </div>
                        <div class="year-stat">
                            <div class="year-stat-label">Баланс</div>
                            <div class="year-stat-value" id="year-balance">-$2,600</div>
                            <div class="year-stat-change" id="year-balance-change">+0%</div>
                        </div>
                        <div class="year-stat">
                            <div class="year-stat-label">Счастье</div>
                            <div class="year-stat-value" id="year-happiness">700</div>
                            <div class="year-stat-change" id="year-happiness-change">+0%</div>
                        </div>
                    </div>
                    <div class="year-total">
                        <span>Чистая прибыль за год:</span>
                        <span id="year-net-profit" class="negative">-$2,600</span>
                    </div>
                </div>
            </div>

            <!-- Центральная колонка -->
            <div class="center-column">
                <!-- Магазин -->
                <div class="game-section">
                    <h3><i class="fas fa-store"></i> Магазин <span class="section-badge">Увеличивает счастье</span></h3>
                    <div class="shop-items">
                        <div class="shop-item" data-type="car">
                            <div class="shop-icon">
                                <i class="fas fa-car"></i>
                            </div>
                            <div class="shop-details">
                                <h4>Автомобиль</h4>
                                <div class="shop-price" id="car-price">$5,000</div>
                                <div class="shop-benefit">
                                    <i class="fas fa-smile"></i> +50 счастья/год
                                </div>
                                <div class="shop-desc">Транспорт для комфорта</div>
                            </div>
                            <button class="buy-btn shop-btn" data-cost="5000">
                                <i class="fas fa-shopping-cart"></i> Купить
                            </button>
                            <div class="shop-status" id="car-status">Не куплено</div>
                        </div>

                        <div class="shop-item" data-type="house">
                            <div class="shop-icon">
                                <i class="fas fa-home"></i>
                            </div>
                            <div class="shop-details">
                                <h4>Дом</h4>
                                <div class="shop-price" id="house-price">$30,000</div>
                                <div class="shop-benefit">
                                    <i class="fas fa-smile"></i> +100 счастья/год
                                </div>
                                <div class="shop-desc">Собственное жильё</div>
                            </div>
                            <button class="buy-btn shop-btn" data-cost="30000">
                                <i class="fas fa-shopping-cart"></i> Купить
                            </button>
                            <div class="shop-status" id="house-status">Не куплено</div>
                        </div>

                        <div class="shop-item" data-type="yacht">
                            <div class="shop-icon">
                                <i class="fas fa-ship"></i>
                            </div>
                            <div class="shop-details">
                                <h4>Яхта</h4>
                                <div class="shop-price" id="yacht-price">$40,000</div>
                                <div class="shop-benefit">
                                    <i class="fas fa-smile"></i> +150 счастья/год
                                </div>
                                <div class="shop-desc">Роскошь и отдых</div>
                            </div>
                            <button class="buy-btn shop-btn" data-cost="40000">
                                <i class="fas fa-shopping-cart"></i> Купить
                            </button>
                            <div class="shop-status" id="yacht-status">Не куплено</div>
                        </div>
                    </div>
                </div>

                <!-- Банк -->
                <div class="game-section">
                    <h3><i class="fas fa-university"></i> Банк <span class="section-badge">Кредиты</span></h3>
                    <div class="bank-section">
                        <div class="loan-info">
                            <h4><i class="fas fa-hand-holding-usd"></i> Кредит</h4>
                            <p><i class="fas fa-dollar-sign"></i> Максимум: $15,000</p>
                            <p><i class="fas fa-percentage"></i> Ставка: 6% годовых</p>
                            <p><i class="fas fa-calendar"></i> Срок: до 5 лет</p>
                        </div>
                        <div class="loan-controls">
                            <div class="loan-input">
                                <label for="loan-amount"><i class="fas fa-money-bill-wave"></i> Сумма кредита:</label>
                                <div class="input-with-icon">
                                    <input type="number" id="loan-amount" min="0" max="15000" value="0" step="100">
                                    <span class="input-icon">$</span>
                                </div>
                            </div>
                            <div class="loan-input">
                                <label for="loan-years"><i class="fas fa-clock"></i> Срок (лет):</label>
                                <input type="number" id="loan-years" min="1" max="5" value="1">
                            </div>
                            <button id="take-loan-btn" class="action-button primary">
                                <i class="fas fa-handshake"></i> Взять кредит
                            </button>
                        </div>
                        <div class="current-loan" id="current-loan">
                            <h4><i class="fas fa-file-invoice-dollar"></i> Текущий кредит</h4>
                            <div class="loan-details">
                                <p><span>Сумма:</span> $0</p>
                                <p><span>Ежегодный платёж:</span> $0</p>
                                <p><span>Осталось лет:</span> 0</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Правая колонка -->
            <div class="right-column">
                <!-- Образование -->
                <div class="game-section">
                    <h3><i class="fas fa-graduation-cap"></i> Образование <span class="section-badge">Повышает зарплату</span></h3>
                    <div class="education-cards">
                        <div class="education-card" data-type="online">
                            <div class="edu-header">
                                <h4><i class="fas fa-laptop"></i> Онлайн-курсы</h4>
                                <div class="edu-price" id="online-price">$2,000</div>
                            </div>
                            <div class="edu-benefit"><i class="fas fa-chart-line"></i> +6-12% к зарплате</div>
                            <div class="edu-desc">Современные навыки</div>
                            <button class="buy-btn edu-btn" data-cost="2000">
                                <i class="fas fa-graduation-cap"></i> Купить
                            </button>
                            <div class="edu-status" id="online-status">Не куплено</div>
                        </div>

                        <div class="education-card" data-type="higher">
                            <div class="edu-header">
                                <h4><i class="fas fa-university"></i> Высшее образование</h4>
                                <div class="edu-price" id="higher-price">$6,000</div>
                            </div>
                            <div class="edu-benefit"><i class="fas fa-chart-line"></i> +20-30% к зарплате</div>
                            <div class="edu-desc">Фундаментальные знания</div>
                            <button class="buy-btn edu-btn" data-cost="6000">
                                <i class="fas fa-graduation-cap"></i> Купить
                            </button>
                            <div class="edu-status" id="higher-status">Не куплено</div>
                        </div>

                        <div class="education-card" data-type="mba">
                            <div class="edu-header">
                                <h4><i class="fas fa-briefcase"></i> MBA</h4>
                                <div class="edu-price" id="mba-price">$12,000</div>
                            </div>
                            <div class="edu-benefit"><i class="fas fa-chart-line"></i> +40-60% к зарплате</div>
                            <div class="edu-desc">Бизнес-администрирование</div>
                            <button class="buy-btn edu-btn" data-cost="12000">
                                <i class="fas fa-graduation-cap"></i> Купить
                            </button>
                            <div class="edu-status" id="mba-status">Не куплено</div>
                        </div>
                    </div>
                    <div class="salary-info">
                        <p><i class="fas fa-money-check-alt"></i> Текущая зарплата: <span id="current-salary">$2,500</span>/мес</p>
                        <p><i class="fas fa-award"></i> Бонус от образования: <span id="education-bonus">0%</span></p>
                    </div>
                </div>

                <!-- Лог событий -->
                <div class="game-section">
                    <h3><i class="fas fa-history"></i> Лог событий</h3>
                    <div class="event-log" id="event-log">
                        <div class="log-entry info">
                            <span class="log-time">[00:00]</span>
                            <span class="log-message">Добро пожаловать в игру! Вы - учитель.</span>
                        </div>
                        <div class="log-entry info">
                            <span class="log-time">[00:00]</span>
                            <span class="log-message">Начальный капитал: $7,000</span>
                        </div>
                        <div class="log-entry info">
                            <span class="log-time">[00:00]</span>
                            <span class="log-message">Годовые расходы: $2,500</span>
                        </div>
                    </div>
                    <div class="log-controls">
                        <button id="clear-log-btn" class="small-btn">
                            <i class="fas fa-trash"></i> Очистить лог
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Нижняя панель с инвестициями и возможностями -->
        <div class="bottom-panel">
            <!-- Инвестиции -->
            <div class="game-section investments-section">
                <h3><i class="fas fa-chart-line"></i> Инвестиции <span class="section-badge">Риск и доход</span></h3>
                <div class="investments-grid">
                    <!-- Акции -->
                    <div class="investment-card" data-type="stock">
                        <div class="investment-header">
                            <div class="investment-title">
                                <i class="fas fa-chart-bar"></i>
                                <h4>Акции</h4>
                            </div>
                            <div class="return-info">
                                <span class="return-label">Доходность:</span>
                                <span class="return-value" id="stock-return">0%</span>
                            </div>
                        </div>
                        <div class="invest-details">
                            <p><i class="fas fa-wallet"></i> Вложено: $<span id="stock-invested">0</span></p>
                            <p><i class="fas fa-exclamation-triangle"></i> Риск: Высокий</p>
                            <p><i class="fas fa-sync-alt"></i> Можно вносить и выводить</p>
                        </div>
                        <div class="investment-controls">
                            <div class="invest-input-group">
                                <input type="number" id="stock-amount" min="0" value="" placeholder="Сумма" class="invest-input">
                                <div class="input-buttons">
                                    <button class="input-btn" onclick="setInvestAmount('stock', 1000)">1K</button>
                                    <button class="input-btn" onclick="setInvestAmount('stock', 5000)">5K</button>
                                    <button class="input-btn" onclick="setInvestAmount('stock', 10000)">10K</button>
                                </div>
                            </div>
                            <div class="invest-btn-group">
                                <button class="invest-add-btn" data-type="stock">
                                    <i class="fas fa-plus"></i> Внести
                                </button>
                                <button class="invest-withdraw-btn" data-type="stock">
                                    <i class="fas fa-minus"></i> Вывести
                                </button>
                                <button class="invest-withdraw-all-btn" data-type="stock" title="Вывести все">
                                    <i class="fas fa-money-bill-wave"></i> Все
                                </button>
                                <button class="calc-btn" data-type="stock" title="Калькулятор">
                                    <i class="fas fa-calculator"></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Облигации -->
                    <div class="investment-card" data-type="bond">
                        <div class="investment-header">
                            <div class="investment-title">
                                <i class="fas fa-landmark"></i>
                                <h4>Облигации</h4>
                            </div>
                            <div class="return-info">
                                <span class="return-label">Доходность:</span>
                                <span class="return-value positive" id="bond-return">4%</span>
                            </div>
                        </div>
                        <div class="invest-details">
                            <p><i class="fas fa-wallet"></i> Вложено: $<span id="bond-invested">0</span></p>
                            <p><i class="fas fa-shield-alt"></i> Риск: Низкий</p>
                            <p><i class="fas fa-sync-alt"></i> Можно вносить и выводить</p>
                        </div>
                        <div class="investment-controls">
                            <div class="invest-input-group">
                                <input type="number" id="bond-amount" min="0" value="" placeholder="Сумма" class="invest-input">
                                <div class="input-buttons">
                                    <button class="input-btn" onclick="setInvestAmount('bond', 1000)">1K</button>
                                    <button class="input-btn" onclick="setInvestAmount('bond', 5000)">5K</button>
                                    <button class="input-btn" onclick="setInvestAmount('bond', 10000)">10K</button>
                                </div>
                            </div>
                            <div class="invest-btn-group">
                                <button class="invest-add-btn" data-type="bond">
                                    <i class="fas fa-plus"></i> Внести
                                </button>
                                <button class="invest-withdraw-btn" data-type="bond">
                                    <i class="fas fa-minus"></i> Вывести
                                </button>
                                <button class="invest-withdraw-all-btn" data-type="bond" title="Вывести все">
                                    <i class="fas fa-money-bill-wave"></i> Все
                                </button>
                                <button class="calc-btn" data-type="bond" title="Калькулятор">
                                    <i class="fas fa-calculator"></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Криптовалюта -->
                    <div class="investment-card" data-type="crypto">
                        <div class="investment-header">
                            <div class="investment-title">
                                <i class="fas fa-coins"></i>
                                <h4>Криптовалюта</h4>
                            </div>
                            <div class="return-info">
                                <span class="return-label">Доходность:</span>
                                <span class="return-value" id="crypto-return">0%</span>
                            </div>
                        </div>
                        <div class="invest-details">
                            <p><i class="fas fa-wallet"></i> Вложено: $<span id="crypto-invested">0</span></p>
                            <p><i class="fas fa-radiation-alt"></i> Риск: Очень высокий</p>
                            <p><i class="fas fa-sync-alt"></i> Можно вносить и выводить</p>
                        </div>
                        <div class="investment-controls">
                            <div class="invest-input-group">
                                <input type="number" id="crypto-amount" min="0" value="" placeholder="Сумма" class="invest-input">
                                <div class="input-buttons">
                                    <button class="input-btn" onclick="setInvestAmount('crypto', 1000)">1K</button>
                                    <button class="input-btn" onclick="setInvestAmount('crypto', 5000)">5K</button>
                                    <button class="input-btn" onclick="setInvestAmount('crypto', 10000)">10K</button>
                                </div>
                            </div>
                            <div class="invest-btn-group">
                                <button class="invest-add-btn" data-type="crypto">
                                    <i class="fas fa-plus"></i> Внести
                                </button>
                                <button class="invest-withdraw-btn" data-type="crypto">
                                    <i class="fas fa-minus"></i> Вывести
                                </button>
                                <button class="invest-withdraw-all-btn" data-type="crypto" title="Вывести все">
                                    <i class="fas fa-money-bill-wave"></i> Все
                                </button>
                                <button class="calc-btn" data-type="crypto" title="Калькулятор">
                                    <i class="fas fa-calculator"></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Недвижимость -->
                    <div class="investment-card" data-type="realEstate">
                        <div class="investment-header">
                            <div class="investment-title">
                                <i class="fas fa-building"></i>
                                <h4>Недвижимость</h4>
                            </div>
                            <div class="return-info">
                                <span class="return-label">Доходность:</span>
                                <span class="return-value positive" id="realestate-return">13%</span>
                            </div>
                        </div>
                        <div class="invest-details">
                            <p><i class="fas fa-tag"></i> Цена: $<span id="realestate-price">30,000</span></p>
                            <p><i class="fas fa-home"></i> В собственности: <span id="realestate-owned">0</span> шт.</p>
                            <p><i class="fas fa-exchange-alt"></i> Покупается и продается целиком</p>
                        </div>
                        <div class="investment-controls">
                            <div class="invest-btn-group">
                                <button class="invest-add-btn" data-type="realEstate">
                                    <i class="fas fa-plus"></i> Купить объект
                                </button>
                                <button class="invest-withdraw-btn" data-type="realEstate">
                                    <i class="fas fa-minus"></i> Продать объект
                                </button>
                                <button class="calc-btn" data-type="realEstate">
                                    <i class="fas fa-calculator"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Возможности и быстрые действия -->
            <div class="game-section opportunities-section">
                <h3><i class="fas fa-lightbulb"></i> Возможности <span class="section-badge">Дополнительный доход</span></h3>
                <div class="opportunities-grid">
                    <div class="opportunity-card">
                        <div class="opp-header">
                            <div class="opp-title">
                                <i class="fas fa-rocket"></i>
                                <h4>Инвестиции в стартап</h4>
                            </div>
                            <div class="opp-price">$10,000</div>
                        </div>
                        <div class="opp-details">
                            <p><i class="fas fa-money-bill-wave"></i> Прибыль: $2,000/год</p>
                            <p><i class="fas fa-balance-scale"></i> Риск: Средний</p>
                            <p><i class="fas fa-retweet"></i> Можно вывести в любое время</p>
                        </div>
                        <button class="buy-btn opp-btn" data-cost="10000">
                            <i class="fas fa-hand-holding-usd"></i> Инвестировать
                        </button>
                        <div class="opp-status" id="startup-status">Доступно</div>
                    </div>

                    <div class="opportunity-card">
                        <div class="opp-header">
                            <div class="opp-title">
                                <i class="fas fa-campground"></i>
                                <h4>Летний лагерь</h4>
                            </div>
                            <div class="opp-price">$1,000</div>
                        </div>
                        <div class="opp-details">
                            <p><i class="fas fa-money-bill-wave"></i> Доход: $3,000 (разово)</p>
                            <p><i class="fas fa-exclamation-triangle"></i> Риск: 20% потерять</p>
                            <p><i class="fas fa-calendar"></i> Только раз в год</p>
                        </div>
                        <button class="buy-btn opp-btn" data-cost="1000">
                            <i class="fas fa-campground"></i> Организовать
                        </button>
                        <div class="opp-status" id="camp-status">Доступно</div>
                    </div>

                    <div class="opportunity-card">
                        <div class="opp-header">
                            <div class="opp-title">
                                <i class="fas fa-beer"></i>
                                <h4>Пивной бизнес</h4>
                            </div>
                            <div class="opp-price">$5,000</div>
                        </div>
                        <div class="opp-details">
                            <p><i class="fas fa-money-bill-wave"></i> Прибыль: $1,200/год</p>
                            <p><i class="fas fa-shield-alt"></i> Риск: Низкий</p>
                            <p><i class="fas fa-retweet"></i> Можно вывести с 10% штрафом</p>
                        </div>
                        <button class="buy-btn opp-btn" data-cost="5000">
                            <i class="fas fa-store"></i> Инвестировать
                        </button>
                        <div class="opp-status" id="beer-status">Доступно</div>
                    </div>

                    <div class="quick-actions-card">
                        <h4><i class="fas fa-bolt"></i> Быстрые действия</h4>
                        <div class="quick-actions-grid">
                            <button id="collect-income-btn" class="quick-action-btn income">
                                <i class="fas fa-hand-holding-usd"></i>
                                <span>Получить зарплату</span>
                            </button>
                            <button id="pay-all-btn" class="quick-action-btn expense">
                                <i class="fas fa-money-bill"></i>
                                <span>Оплатить всё</span>
                            </button>
                            <button id="check-status-btn" class="quick-action-btn stats">
                                <i class="fas fa-chart-bar"></i>
                                <span>Статистика</span>
                            </button>
                            <button id="save-game-btn" class="quick-action-btn save">
                                <i class="fas fa-save"></i>
                                <span>Сохранить</span>
                            </button>
                            <button id="load-game-btn" class="quick-action-btn load">
                                <i class="fas fa-download"></i>
                                <span>Загрузить</span>
                            </button>
                            <button id="hint-btn" class="quick-action-btn hint">
                                <i class="fas fa-question-circle"></i>
                                <span>Подсказка</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Панель достижений -->
        <div class="achievements-panel">
            <div class="game-section">
                <h3><i class="fas fa-trophy"></i> Достижения <span class="section-badge">Цели игры</span></h3>
                <div class="achievements-grid">
                    <div class="achievement" data-id="millionaire">
                        <div class="achievement-icon">
                            <i class="fas fa-money-bill-wave"></i>
                        </div>
                        <div class="achievement-info">
                            <h4>Первый миллионер</h4>
                            <p>Накопить $1,000,000</p>
                        </div>
                        <div class="achievement-progress">
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 0%"></div>
                            </div>
                            <span class="progress-text">0%</span>
                        </div>
                    </div>
                    <div class="achievement" data-id="retirement">
                        <div class="achievement-icon">
                            <i class="fas fa-umbrella-beach"></i>
                        </div>
                        <div class="achievement-info">
                            <h4>Досрочная пенсия</h4>
                            <p>Дожить до 65 лет</p>
                        </div>
                        <div class="achievement-progress">
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 0%"></div>
                            </div>
                            <span class="progress-text">0%</span>
                        </div>
                    </div>
                    <div class="achievement" data-id="family">
                        <div class="achievement-icon">
                            <i class="fas fa-users"></i>
                        </div>
                        <div class="achievement-info">
                            <h4>Счастливая семья</h4>
                            <p>Иметь дом, машину и ребенка</p>
                        </div>
                        <div class="achievement-progress">
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 0%"></div>
                            </div>
                            <span class="progress-text">0%</span>
                        </div>
                    </div>
                    <div class="achievement" data-id="education">
                        <div class="achievement-icon">
                            <i class="fas fa-graduation-cap"></i>
                        </div>
                        <div class="achievement-info">
                            <h4>Высшее образование</h4>
                            <p>Получить все виды образования</p>
                        </div>
                        <div class="achievement-progress">
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 0%"></div>
                            </div>
                            <span class="progress-text">0%</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Модальное окно результатов года -->
    <div id="year-result-modal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-trophy"></i> Результаты года <span id="result-year">1</span></h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="result-stats" id="result-stats">
                <!-- Заполняется JS -->
            </div>
            <button id="continue-game-btn" class="modal-btn">
                <i class="fas fa-forward"></i> Продолжить
            </button>
        </div>
    </div>

    <!-- Модальное окно действий года -->
    <div id="year-actions-modal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-tasks"></i> Действия года <span id="actions-year">1</span></h2>
                <button class="modal-close">&times;</button>
            </div>
            <p class="modal-subtitle">Выберите действия для выполнения (макс +20 счастья каждое):</p>
            <div id="year-actions-container"></div>
            <button id="skip-actions-btn" class="modal-btn secondary">
                <i class="fas fa-forward"></i> Пропустить
            </button>
        </div>
    </div>

    <!-- Модальное окно подсказки -->
    <div id="hint-modal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-question-circle"></i> Подсказки по игре</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="hint-content">
                <div class="hint-section">
                    <h3><i class="fas fa-lightbulb"></i> Основные советы</h3>
                    <ul>
                        <li><strong>Счастье должно быть от 70 до 1000</strong></li>
                        <li>Каждое действие года дает максимум +20 счастья</li>
                        <li>Не оплата расходов уменьшает счастье на 50</li>
                        <li>Все инвестиции можно вывести полностью</li>
                    </ul>
                </div>
                <div class="hint-section">
                    <h3><i class="fas fa-chart-line"></i> Стратегия инвестиций</h3>
                    <ul>
                        <li>Недвижимость: стабильный доход 13%</li>
                        <li>Облигации: безопасно, но мало прибыли</li>
                        <li>Акции: высокий риск, высокая прибыль</li>
                        <li>Криптовалюта: очень высокий риск</li>
                    </ul>
                </div>
                <div class="hint-section">
                    <h3><i class="fas fa-graduation-cap"></i> Развитие</h3>
                    <ul>
                        <li>Образование повышает зарплату навсегда</li>
                        <li>Покупки дают постоянный бонус к счастью</li>
                        <li>Ребенок появляется на 5-м году</li>
                    </ul>
                </div>
            </div>
            <button class="modal-btn" onclick="closeModal('hint-modal')">
                <i class="fas fa-check"></i> Понятно
            </button>
        </div>
    </div>

    <!-- Модальное окно сброса игры -->
    <div id="reset-modal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-exclamation-triangle"></i> Новая игра</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <p>Вы уверены, что хотите начать новую игру?</p>
                <p class="warning-text">Весь текущий прогресс будет безвозвратно утерян!</p>
                <div class="reset-stats">
                    <p><i class="fas fa-calendar"></i> Текущий год: <span id="reset-year">1</span></p>
                    <p><i class="fas fa-money-bill"></i> Текущий капитал: $<span id="reset-cash">7,000</span></p>
                    <p><i class="fas fa-smile"></i> Уровень счастья: <span id="reset-happiness">700</span></p>
                </div>
            </div>
            <div class="modal-footer">
                <button id="confirm-reset-btn" class="modal-btn danger">
                    <i class="fas fa-redo"></i> Да, начать заново
                </button>
                <button onclick="closeModal('reset-modal')" class="modal-btn secondary">
                    <i class="fas fa-times"></i> Отмена
                </button>
            </div>
        </div>
    </div>

    <!-- Уведомления -->
    <div id="notification-container"></div>

    <script src="game.js"></script>
</body>
</html>

game.css
/* Основная сетка */
.game-content {
    display: grid;
    grid-template-columns: 1fr 2fr 1fr;
    gap: 20px;
    margin-top: 20px;
}

@media (max-width: 1200px) {
    .game-content {
        grid-template-columns: 1fr 1fr;
    }
}

@media (max-width: 900px) {
    .game-content {
        grid-template-columns: 1fr;
    }
}

/* Шапка игры */
.game-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: rgba(30, 30, 60, 0.95);
    padding: 15px 25px;
    border-radius: 15px;
    margin-bottom: 20px;
    border: 1px solid rgba(100, 100, 255, 0.2);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}

.year-display {
    display: flex;
    align-items: center;
    gap: 20px;
}

.year-display i {
    font-size: 2rem;
    color: #3498db;
}

.year-display h1 {
    margin: 0;
    font-size: 1.8rem;
    color: white;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

.salary-status {
    padding: 8px 15px;
    border-radius: 20px;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    gap: 8px;
    background: rgba(46, 204, 113, 0.2);
    color: #2ecc71;
    border: 1px solid rgba(46, 204, 113, 0.3);
}

.salary-status.received {
    background: rgba(149, 165, 166, 0.2);
    color: #95a5a6;
}

.header-buttons {
    display: flex;
    gap: 10px;
}

.year-btn, .back-btn, .reset-btn {
    padding: 10px 20px;
    border: none;
    border-radius: 25px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.3s;
    display: flex;
    align-items: center;
    gap: 8px;
}

.year-btn {
    background: linear-gradient(135deg, #3498db, #2980b9);
    color: white;
}

.year-btn:disabled {
    background: linear-gradient(135deg, #7f8c8d, #95a5a6);
    cursor: not-allowed;
    opacity: 0.7;
}

.back-btn {
    background: rgba(255, 255, 255, 0.1);
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.2);
}

.reset-btn {
    background: linear-gradient(135deg, #e74c3c, #c0392b);
    color: white;
}

.year-btn:hover:not(:disabled), .back-btn:hover, .reset-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}

/* Основные показатели */
.main-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin-bottom: 30px;
}

.stat-card {
    background: rgba(40, 40, 80, 0.8);
    border: 1px solid rgba(100, 100, 255, 0.2);
    border-radius: 15px;
    padding: 20px;
    text-align: center;
    transition: all 0.3s;
    backdrop-filter: blur(5px);
    position: relative;
}

.stat-card:hover {
    transform: translateY(-5px);
    border-color: rgba(52, 152, 219, 0.5);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
}

.stat-icon {
    font-size: 2.5rem;
    margin-bottom: 15px;
    color: #3498db;
}

.portfolio .stat-icon { color: #9b59b6; }
.money .stat-icon { color: #2ecc71; }
.happiness .stat-icon { color: #f1c40f; }

.stat-card h3 {
    margin: 0 0 10px 0;
    color: #fff;
    font-size: 1.2rem;
}

.stat-value {
    font-size: 2.2rem;
    font-weight: bold;
    margin: 10px 0;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

.portfolio .stat-value { color: #9b59b6; }
.money .stat-value { color: #2ecc71; }
.happiness .stat-value { color: #f1c40f; }

.stat-subtitle {
    color: #bdc3c7;
    font-size: 0.9rem;
    margin-bottom: 10px;
}

.stat-change {
    font-size: 0.9rem;
    font-weight: bold;
    padding: 4px 8px;
    border-radius: 10px;
    background: rgba(0, 0, 0, 0.2);
    margin-top: 10px;
}

.positive { color: #2ecc71; }
.negative { color: #e74c3c; }
.neutral { color: #bdc3c7; }

.happiness-bar {
    height: 12px;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 6px;
    overflow: hidden;
    margin: 10px 0;
}

.happiness-fill {
    height: 100%;
    background: linear-gradient(90deg, #f1c40f, #e74c3c);
    width: 70%;
    transition: width 0.5s ease-in-out;
}

.happiness-percent {
    font-size: 0.9rem;
    color: #bdc3c7;
    margin-top: 5px;
}

.happiness-change {
    font-size: 0.9rem;
    font-weight: bold;
    margin-top: 5px;
}

/* Секции игры */
.game-section {
    background: rgba(40, 40, 80, 0.8);
    border: 1px solid rgba(100, 100, 255, 0.2);
    border-radius: 15px;
    padding: 20px;
    margin-bottom: 20px;
}

.game-section h3 {
    margin-top: 0;
    margin-bottom: 20px;
    color: white;
    font-size: 1.3rem;
    display: flex;
    align-items: center;
    gap: 10px;
}

.game-section h3 i {
    color: #3498db;
}

.section-badge {
    background: rgba(52, 152, 219, 0.2);
    color: #3498db;
    padding: 4px 10px;
    border-radius: 12px;
    font-size: 0.8rem;
    margin-left: auto;
}

/* Кнопки */
.action-button, .buy-btn, .small-btn, .quick-btn, .modal-btn, .quick-action-btn {
    padding: 10px 20px;
    border: none;
    border-radius: 8px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.3s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    margin-top: 10px;
}

.action-button.primary {
    background: linear-gradient(135deg, #3498db, #2980b9);
    color: white;
}

.action-button.secondary {
    background: linear-gradient(135deg, #9b59b6, #8e44ad);
    color: white;
}

.buy-btn {
    background: linear-gradient(135deg, #2ecc71, #27ae60);
    color: white;
}

.buy-btn:disabled {
    background: linear-gradient(135deg, #7f8c8d, #95a5a6);
    cursor: not-allowed;
    opacity: 0.7;
}

.small-btn {
    padding: 5px 10px;
    font-size: 0.8rem;
    background: rgba(255, 255, 255, 0.05);
    color: #bdc3c7;
    border: 1px solid rgba(255, 255, 255, 0.1);
}

.quick-action-btn {
    padding: 12px;
    flex-direction: column;
    height: 100%;
    background: rgba(50, 50, 90, 0.8);
    border: 1px solid rgba(100, 100, 255, 0.2);
}

.quick-action-btn i {
    font-size: 1.5rem;
    margin-bottom: 5px;
}

.quick-action-btn.income {
    border-color: rgba(46, 204, 113, 0.3);
    color: #2ecc71;
}

.quick-action-btn.expense {
    border-color: rgba(231, 76, 60, 0.3);
    color: #e74c3c;
}

.quick-action-btn.stats {
    border-color: rgba(155, 89, 182, 0.3);
    color: #9b59b6;
}

.quick-action-btn.save {
    border-color: rgba(52, 152, 219, 0.3);
    color: #3498db;
}

.quick-action-btn.load {
    border-color: rgba(241, 196, 15, 0.3);
    color: #f1c40f;
}

.quick-action-btn.hint {
    border-color: rgba(41, 128, 185, 0.3);
    color: #2980b9;
}

.action-button:hover:not(:disabled),
.buy-btn:hover:not(:disabled),
.quick-btn:hover:not(:disabled),
.small-btn:hover:not(:disabled),
.quick-action-btn:hover:not(:disabled),
.modal-btn:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}

/* Расходы на жизнь */
.expense-card {
    background: rgba(50, 50, 90, 0.8);
    border-radius: 10px;
    padding: 15px;
    border: 1px solid rgba(100, 100, 255, 0.2);
}

.expense-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
    padding-bottom: 10px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.expense-amount {
    color: #f1c40f;
    font-weight: bold;
    font-size: 1.2rem;
}

.expense-detail p {
    margin: 5px 0;
    font-size: 0.9rem;
    color: #bdc3c7;
    display: flex;
    align-items: center;
    gap: 8px;
}

.happiness-warning {
    color: #e74c3c;
    background: rgba(231, 76, 60, 0.1);
    padding: 8px;
    border-radius: 5px;
    border-left: 3px solid #e74c3c;
    margin: 10px 0;
    display: flex;
    align-items: center;
    gap: 8px;
}

/* Страхование */
.insurance-cards {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    margin-bottom: 15px;
}

.insurance-card {
    background: rgba(50, 50, 90, 0.8);
    border: 1px solid rgba(100, 100, 255, 0.2);
    border-radius: 8px;
    padding: 10px;
    text-align: center;
    transition: all 0.3s;
}

.insurance-card.active {
    border-color: #2ecc71;
    background: rgba(46, 204, 113, 0.1);
}

.insurance-type {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 5px;
    justify-content: center;
    color: white;
}

.insurance-cost {
    color: #f1c40f;
    font-weight: bold;
    font-size: 1.1rem;
}

.insurance-status {
    font-size: 0.8rem;
    color: #bdc3c7;
    margin-top: 5px;
}

.total-insurance {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 15px 0;
    padding: 10px;
    background: rgba(0, 0, 0, 0.2);
    border-radius: 8px;
}

.payment-status {
    color: #e74c3c;
    font-weight: bold;
}

.payment-status.paid {
    color: #2ecc71;
}

/* Статистика года */
.year-stats {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
}

.year-stat {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 8px;
    padding: 10px;
    text-align: center;
}

.year-stat-label {
    color: #bdc3c7;
    font-size: 0.9rem;
    margin-bottom: 5px;
}

.year-stat-value {
    color: white;
    font-weight: bold;
    font-size: 1.2rem;
}

.year-stat-change {
    font-size: 0.8rem;
    color: #bdc3c7;
    margin-top: 3px;
}

.year-total {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 15px;
    padding: 10px;
    background: rgba(0, 0, 0, 0.2);
    border-radius: 8px;
    font-weight: bold;
}

/* Магазин */
.shop-items, .education-cards {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.shop-item, .education-card {
    background: rgba(50, 50, 90, 0.8);
    border: 1px solid rgba(100, 100, 255, 0.2);
    border-radius: 10px;
    padding: 15px;
    transition: all 0.3s;
}

.shop-item:hover, .education-card:hover {
    border-color: rgba(52, 152, 219, 0.5);
    transform: translateY(-3px);
}

.shop-icon {
    font-size: 1.5rem;
    color: #3498db;
    margin-bottom: 10px;
}

.shop-details h4, .edu-header h4 {
    margin: 0 0 5px 0;
    color: white;
    display: flex;
    align-items: center;
    gap: 8px;
}

.shop-price, .edu-price {
    color: #f1c40f;
    font-weight: bold;
    margin: 5px 0;
    font-size: 1.1rem;
}

.shop-benefit, .edu-benefit {
    color: #2ecc71;
    font-weight: bold;
    margin: 5px 0;
    display: flex;
    align-items: center;
    gap: 8px;
}

.shop-desc, .edu-desc {
    color: #bdc3c7;
    font-size: 0.9rem;
    margin: 5px 0;
}

.shop-status, .edu-status {
    color: #bdc3c7;
    font-size: 0.9rem;
    margin-top: 10px;
}

.salary-info {
    background: rgba(0, 0, 0, 0.2);
    padding: 10px;
    border-radius: 8px;
    margin-top: 15px;
}

.salary-info p {
    margin: 5px 0;
    display: flex;
    align-items: center;
    gap: 8px;
}

/* Банк */
.bank-section {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.loan-info h4 {
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.loan-info p {
    margin: 5px 0;
    color: #bdc3c7;
    display: flex;
    align-items: center;
    gap: 8px;
}

.loan-controls {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.loan-input {
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.loan-input label {
    color: #bdc3c7;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    gap: 8px;
}

.loan-input input {
    padding: 8px;
    background: rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 4px;
    color: white;
    font-size: 1rem;
}

.input-with-icon {
    position: relative;
}

.input-icon {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    color: #f1c40f;
}

.current-loan {
    background: rgba(0, 0, 0, 0.2);
    padding: 15px;
    border-radius: 8px;
    margin-top: 10px;
}

.current-loan h4 {
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.loan-details {
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.loan-details p {
    display: flex;
    justify-content: space-between;
}

/* Инвестиции */
.bottom-panel {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 20px;
    margin-top: 20px;
}

@media (max-width: 1200px) {
    .bottom-panel {
        grid-template-columns: 1fr;
    }
}

.investments-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
}

@media (max-width: 900px) {
    .investments-grid {
        grid-template-columns: 1fr;
    }
}

.investment-card {
    background: rgba(50, 50, 90, 0.8);
    border: 1px solid rgba(100, 100, 255, 0.2);
    border-radius: 10px;
    padding: 15px;
    transition: all 0.3s;
}

.investment-card:hover {
    border-color: rgba(52, 152, 219, 0.5);
    transform: translateY(-3px);
}

.investment-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
    padding-bottom: 10px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.investment-title {
    display: flex;
    align-items: center;
    gap: 8px;
}

.investment-title h4 {
    margin: 0;
    color: white;
}

.return-info {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
}

.return-label {
    font-size: 0.8rem;
    color: #bdc3c7;
}

.return-value {
    font-weight: bold;
    font-size: 1.1rem;
}

.return-value.positive {
    color: #2ecc71;
}

.return-value.negative {
    color: #e74c3c;
}

.invest-details p {
    margin: 5px 0;
    color: #bdc3c7;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.9rem;
}

.investment-controls {
    margin-top: 15px;
}

.invest-input-group {
    display: flex;
    gap: 5px;
    margin-bottom: 10px;
}

.invest-input {
    flex: 1;
    padding: 8px;
    background: rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 4px;
    color: white;
    font-size: 0.9rem;
}

.input-buttons {
    display: flex;
    gap: 5px;
}

.input-btn {
    padding: 8px 12px;
    background: rgba(52, 152, 219, 0.2);
    border: 1px solid rgba(52, 152, 219, 0.3);
    color: #3498db;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.8rem;
    font-weight: bold;
}

.invest-btn-group {
    display: flex;
    gap: 5px;
    flex-wrap: wrap;
}

.invest-add-btn, .invest-withdraw-btn, .invest-withdraw-all-btn, .calc-btn {
    flex: 1;
    min-width: 80px;
    padding: 8px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.8rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    font-weight: bold;
}

.invest-add-btn {
    background: rgba(46, 204, 113, 0.2);
    color: #2ecc71;
    border: 1px solid rgba(46, 204, 113, 0.3);
}

.invest-withdraw-btn {
    background: rgba(231, 76, 60, 0.2);
    color: #e74c3c;
    border: 1px solid rgba(231, 76, 60, 0.3);
}

.invest-withdraw-all-btn {
    background: rgba(241, 196, 15, 0.2);
    color: #f1c40f;
    border: 1px solid rgba(241, 196, 15, 0.3);
}

.calc-btn {
    background: rgba(155, 89, 182, 0.2);
    color: #9b59b6;
    border: 1px solid rgba(155, 89, 182, 0.3);
}

/* Возможности */
.opportunities-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
}

@media (max-width: 900px) {
    .opportunities-grid {
        grid-template-columns: 1fr;
    }
}

.opportunity-card {
    background: rgba(50, 50, 90, 0.8);
    border: 1px solid rgba(100, 100, 255, 0.2);
    border-radius: 10px;
    padding: 15px;
    transition: all 0.3s;
}

.opportunity-card:hover {
    border-color: rgba(52, 152, 219, 0.5);
    transform: translateY(-3px);
}

.opp-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 10px;
}

.opp-title {
    display: flex;
    align-items: center;
    gap: 8px;
}

.opp-title h4 {
    margin: 0;
    color: white;
}

.opp-price {
    color: #f1c40f;
    font-weight: bold;
    font-size: 1.1rem;
}

.opp-details p {
    margin: 5px 0;
    color: #bdc3c7;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.9rem;
}

.opp-status {
    color: #bdc3c7;
    font-size: 0.9rem;
    margin-top: 10px;
    text-align: center;
}

.quick-actions-card {
    background: rgba(50, 50, 90, 0.8);
    border: 1px solid rgba(100, 100, 255, 0.2);
    border-radius: 10px;
    padding: 15px;
}

.quick-actions-card h4 {
    margin: 0 0 15px 0;
    color: white;
    display: flex;
    align-items: center;
    gap: 8px;
}

.quick-actions-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
}

@media (max-width: 768px) {
    .quick-actions-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

/* Достижения */
.achievements-panel {
    margin-top: 20px;
}

.achievements-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 15px;
}

@media (max-width: 1200px) {
    .achievements-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {
    .achievements-grid {
        grid-template-columns: 1fr;
    }
}

.achievement {
    background: rgba(50, 50, 90, 0.8);
    border: 1px solid rgba(100, 100, 255, 0.2);
    border-radius: 10px;
    padding: 15px;
    display: flex;
    align-items: center;
    gap: 15px;
    transition: all 0.3s;
}

.achievement:hover {
    border-color: rgba(52, 152, 219, 0.5);
    transform: translateY(-3px);
}

.achievement-icon {
    font-size: 2rem;
    color: #f1c40f;
}

.achievement-info {
    flex: 1;
}

.achievement-info h4 {
    margin: 0 0 5px 0;
    color: white;
}

.achievement-info p {
    margin: 0;
    color: #bdc3c7;
    font-size: 0.9rem;
}

.achievement-progress {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
}

.progress-bar {
    width: 80px;
    height: 8px;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 4px;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #3498db, #9b59b6);
    transition: width 0.5s ease-in-out;
}

.progress-text {
    font-size: 0.8rem;
    color: #bdc3c7;
}

/* Лог событий */
.event-log {
    height: 200px;
    overflow-y: auto;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 8px;
    padding: 10px;
    margin-bottom: 10px;
}

.log-entry {
    padding: 5px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 0.9rem;
}

.log-entry:last-child {
    border-bottom: none;
}

.log-time {
    color: #3498db;
    margin-right: 8px;
}

.log-message {
    color: #bdc3c7;
}

.log-entry.info .log-message { color: #bdc3c7; }
.log-entry.success .log-message { color: #2ecc71; }
.log-entry.warning .log-message { color: #f39c12; }
.log-entry.error .log-message { color: #e74c3c; }
.log-entry.income .log-message { color: #2ecc71; }
.log-entry.expense .log-message { color: #e74c3c; }
.log-entry.investment .log-message { color: #3498db; }
.log-entry.action .log-message { color: #9b59b6; }

.log-controls {
    display: flex;
    justify-content: flex-end;
}

/* Модальные окна */
.modal {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    z-index: 2000;
    align-items: center;
    justify-content: center;
    padding: 20px;
}

.modal-content {
    background: rgba(30, 30, 60, 0.95);
    border: 2px solid #3498db;
    border-radius: 15px;
    padding: 30px;
    max-width: 600px;
    width: 90%;
    max-height: 80vh;
    overflow-y: auto;
    position: relative;
}

.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    padding-bottom: 15px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.modal-header h2 {
    margin: 0;
    color: white;
    font-size: 1.5rem;
    display: flex;
    align-items: center;
    gap: 10px;
}

.modal-close {
    background: none;
    border: none;
    color: #bdc3c7;
    font-size: 1.5rem;
    cursor: pointer;
    padding: 5px;
    transition: color 0.3s;
}

.modal-close:hover {
    color: #e74c3c;
}

.modal-subtitle {
    color: #bdc3c7;
    margin-bottom: 20px;
    text-align: center;
}

.modal-body {
    margin: 20px 0;
}

.modal-footer {
    display: flex;
    gap: 10px;
    margin-top: 20px;
}

.modal-btn {
    background: linear-gradient(135deg, #3498db, #2980b9);
    color: white;
    border: none;
    padding: 12px 30px;
    border-radius: 25px;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
}

.modal-btn.secondary {
    background: linear-gradient(135deg, #9b59b6, #8e44ad);
}

.modal-btn.danger {
    background: linear-gradient(135deg, #e74c3c, #c0392b);
}

.modal-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}

/* Результаты года в модальном окне */
.result-stats {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 10px;
    padding: 15px;
}

.result-item {
    display: flex;
    justify-content: space-between;
    padding: 10px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.result-item:last-child {
    border-bottom: none;
}

.investment-results {
    margin-top: 20px;
    padding-top: 15px;
    border-top: 2px solid rgba(255, 255, 255, 0.1);
}

.investment-results h4 {
    margin: 0 0 10px 0;
    color: #3498db;
}

.investment-result {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.total-investment {
    display: flex;
    justify-content: space-between;
    padding: 10px 0;
    font-weight: bold;
    border-top: 2px solid rgba(255, 255, 255, 0.1);
    margin-top: 10px;
}

/* Действия года */
.year-action-card {
    background: rgba(50, 50, 90, 0.8);
    border: 1px solid rgba(100, 100, 255, 0.2);
    border-radius: 10px;
    padding: 15px;
    margin-bottom: 15px;
}

.year-action-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
}

.year-action-header i {
    font-size: 1.5rem;
    color: #3498db;
}

.year-action-header h4 {
    margin: 0;
    color: white;
    font-size: 1.1rem;
}

.year-action-desc {
    color: #bdc3c7;
    font-size: 0.9rem;
    margin: 10px 0;
}

.year-action-cost {
    color: #f1c40f;
    font-weight: bold;
    font-size: 1.1rem;
    margin: 10px 0;
}

.year-action-effects {
    display: flex;
    justify-content: space-between;
    margin: 15px 0;
    padding: 10px;
    background: rgba(0, 0, 0, 0.2);
    border-radius: 5px;
}

.year-action-effect.success {
    color: #2ecc71;
    font-weight: bold;
}

.year-action-effect.fail {
    color: #e74c3c;
    font-weight: bold;
}

.year-action-buttons {
    display: flex;
    gap: 10px;
    margin-top: 15px;
}

.year-action-btn {
    flex: 1;
    padding: 12px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s;
    font-weight: bold;
    font-size: 0.9rem;
}

.year-action-btn.complete {
    background: linear-gradient(to right, #2ecc71, #27ae60);
    color: white;
}

.year-action-btn.decline {
    background: linear-gradient(to right, #e74c3c, #c0392b);
    color: white;
}

.year-action-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}

/* Подсказки */
.hint-content {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.hint-section {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 10px;
    padding: 15px;
}

.hint-section h3 {
    margin: 0 0 10px 0;
    color: white;
    font-size: 1.1rem;
    display: flex;
    align-items: center;
    gap: 8px;
}

.hint-section ul {
    margin: 0;
    padding-left: 20px;
}

.hint-section li {
    color: #bdc3c7;
    margin: 5px 0;
    line-height: 1.4;
}

/* Сброс игры */
.warning-text {
    color: #e74c3c;
    font-weight: bold;
    text-align: center;
    margin: 15px 0;
    padding: 10px;
    background: rgba(231, 76, 60, 0.1);
    border-radius: 5px;
    border: 1px solid rgba(231, 76, 60, 0.3);
}

.reset-stats {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 10px;
    padding: 15px;
    margin: 15px 0;
}

.reset-stats p {
    margin: 8px 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

/* Уведомления */
#notification-container {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 3000;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.notification {
    background: rgba(30, 30, 60, 0.95);
    border-left: 4px solid #3498db;
    border-radius: 8px;
    padding: 15px;
    min-width: 300px;
    max-width: 400px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
    animation: slideIn 0.3s ease-out;
    display: flex;
    align-items: flex-start;
    gap: 10px;
}

.notification.success {
    border-left-color: #2ecc71;
}

.notification.warning {
    border-left-color: #f1c40f;
}

.notification.error {
    border-left-color: #e74c3c;
}

.notification i {
    font-size: 1.2rem;
    margin-top: 2px;
}

.notification-content {
    flex: 1;
}

.notification-title {
    font-weight: bold;
    margin-bottom: 5px;
    color: white;
}

.notification-message {
    color: #bdc3c7;
    font-size: 0.9rem;
}

@keyframes slideIn {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

/* Скроллбар */
::-webkit-scrollbar {
    width: 8px;
}

::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.2);
}

::-webkit-scrollbar-thumb {
    background: rgba(100, 100, 255, 0.5);
    border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
    background: rgba(100, 100, 255, 0.7);
}

/* Анимации */
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}

.game-section {
    animation: fadeIn 0.5s ease-out;
}

/* Адаптивность */
@media (max-width: 768px) {
    .game-header {
        flex-direction: column;
        gap: 15px;
    }

    .year-display {
        flex-direction: column;
        text-align: center;
        gap: 10px;
    }

    .header-buttons {
        width: 100%;
    }

    .year-btn, .back-btn, .reset-btn {
        width: 100%;
    }

    .main-stats {
        grid-template-columns: 1fr;
    }

    .game-content {
        grid-template-columns: 1fr;
    }

    .bottom-panel {
        grid-template-columns: 1fr;
    }

    .modal-content {
        padding: 20px;
    }
}

game.js
// Основные данные игры
const gameState = {
    year: 1,
    cash: 7000,
    happiness: 700, // От 70 до 1000
    portfolio: 0,
    salary: 2500,
    educationBonus: 0,
    livingExpenses: 2500,
    hasChild: false,
    childYear: 0,
    salaryReceived: false,
    insurance: {
        health: 100,
        car: 0,
        house: 0,
        child: 0
    },
    purchased: {
        car: false,
        house: false,
        yacht: false,
        onlineCourse: false,
        higherEdu: false,
        mba: false,
        realEstate: 0,
        startup: false,
        camp: false,
        beer: false
    },
    investments: {
        stock: {amount: 0, history: [], annualReturn: 0, lastReturn: 0},
        bond: {amount: 0, history: [], annualReturn: 4, lastReturn: 0},
        crypto: {amount: 0, history: [], annualReturn: 0, lastReturn: 0},
        realEstate: {amount: 0, history: [], annualReturn: 13, lastReturn: 0}
    },
    loan: {
        amount: 0,
        years: 0,
        annualPayment: 0,
        remainingYears: 0,
        interestRate: 6
    },
    prices: {
        car: 5000,
        house: 30000,
        yacht: 40000,
        online: 2000,
        higher: 6000,
        mba: 12000,
        realEstate: 30000
    },
    payments: {
        livingExpensesPaid: false,
        insurancePaid: false
    },
    previousStats: {
        cash: 7000,
        portfolio: 0,
        happiness: 700,
        yearIncome: 0,
        yearExpenses: 2500,
        yearBalance: -2500,
        yearHappiness: 700
    },
    yearStats: {
        income: {salary: 0, investments: 0, opportunities: 0, total: 0},
        expenses: {living: 0, insurance: 0, loan: 0, child: 0, total: 0},
        investmentReturns: {stock: 0, bond: 0, crypto: 0, realEstate: 0, total: 0},
        netProfit: 0
    },
    lifetimeStats: {
        totalEarned: 0,
        totalSpent: 0,
        totalInvested: 0,
        totalReturn: 0,
        netWorth: 0
    },
    achievements: {
        millionaire: {progress: 0, completed: false},
        retirement: {progress: 0, completed: false},
        family: {progress: 0, completed: false},
        education: {progress: 0, completed: false}
    }
};

// 20 действий года с ограничением счастья (макс +20)
const yearActions = [
    {
        id: 1,
        title: 'Купить телефон маме',
        description: 'Маме нужен новый телефон для общения',
        cost: 200,
        happinessComplete: 15,
        happinessFail: -15,
        icon: 'fa-mobile-alt'
    },
    {
        id: 2,
        title: 'Полететь на море',
        description: 'Отдых на море восстановит силы',
        cost: 700,
        happinessComplete: 20,
        happinessFail: -20,
        icon: 'fa-umbrella-beach'
    },
    {
        id: 3,
        title: 'Купить новый компьютер',
        description: 'Современный компьютер для работы и игр',
        cost: 1200,
        happinessComplete: 18,
        happinessFail: -18,
        icon: 'fa-laptop'
    },
    {
        id: 4,
        title: 'Сходить в ресторан',
        description: 'Ужин в хорошем ресторане поднимет настроение',
        cost: 150,
        happinessComplete: 12,
        happinessFail: -12,
        icon: 'fa-utensils'
    },
    {
        id: 5,
        title: 'Купить абонемент в спортзал',
        description: 'Регулярные тренировки улучшат здоровье',
        cost: 300,
        happinessComplete: 14,
        happinessFail: -14,
        icon: 'fa-dumbbell'
    },
    {
        id: 6,
        title: 'Посетить спа-салон',
        description: 'Расслабляющие процедуры снимут стресс',
        cost: 250,
        happinessComplete: 16,
        happinessFail: -16,
        icon: 'fa-spa'
    },
    {
        id: 7,
        title: 'Купить книгу по инвестициям',
        description: 'Новые знания помогут лучше управлять финансами',
        cost: 50,
        happinessComplete: 8,
        happinessFail: -8,
        icon: 'fa-book'
    },
    {
        id: 8,
        title: 'Посетить концерт',
        description: 'Любимая музыка зарядит позитивом',
        cost: 100,
        happinessComplete: 12,
        happinessFail: -12,
        icon: 'fa-music'
    },
    {
        id: 9,
        title: 'Купить подарок другу',
        description: 'Порадовать близкого человека',
        cost: 80,
        happinessComplete: 10,
        happinessFail: -10,
        icon: 'fa-gift'
    },
    {
        id: 10,
        title: 'Отправиться в поход',
        description: 'Природа и свежий воздух восстановят силы',
        cost: 200,
        happinessComplete: 18,
        happinessFail: -18,
        icon: 'fa-hiking'
    },
    {
        id: 11,
        title: 'Купить билет в театр',
        description: 'Культурное обогащение и новые впечатления',
        cost: 120,
        happinessComplete: 12,
        happinessFail: -12,
        icon: 'fa-theater-masks'
    },
    {
        id: 12,
        title: 'Заказать пиццу на дом',
        description: 'Вечер без готовки и любимая еда',
        cost: 40,
        happinessComplete: 6,
        happinessFail: -6,
        icon: 'fa-pizza-slice'
    },
    {
        id: 13,
        title: 'Купить настольную игру',
        description: 'Веселое времяпровождение с семьей',
        cost: 60,
        happinessComplete: 8,
        happinessFail: -8,
        icon: 'fa-dice'
    },
    {
        id: 14,
        title: 'Сходить в кино',
        description: 'Новый фильм и попкорн',
        cost: 50,
        happinessComplete: 7,
        happinessFail: -7,
        icon: 'fa-film'
    },
    {
        id: 15,
        title: 'Купить цветы жене',
        description: 'Маленький сюрприз для любимой',
        cost: 70,
        happinessComplete: 9,
        happinessFail: -9,
        icon: 'fa-seedling'
    },
    {
        id: 16,
        title: 'Поехать на рыбалку',
        description: 'Отдых на природе в тишине',
        cost: 120,
        happinessComplete: 14,
        happinessFail: -14,
        icon: 'fa-fish'
    },
    {
        id: 17,
        title: 'Купить кофеварку',
        description: 'Ароматный кофе каждое утро',
        cost: 180,
        happinessComplete: 11,
        happinessFail: -11,
        icon: 'fa-coffee'
    },
    {
        id: 18,
        title: 'Сходить в аквапарк',
        description: 'Водные аттракционы для всей семьи',
        cost: 250,
        happinessComplete: 18,
        happinessFail: -18,
        icon: 'fa-swimming-pool'
    },
    {
        id: 19,
        title: 'Купить наушники',
        description: 'Качественный звук для музыки и фильмов',
        cost: 150,
        happinessComplete: 10,
        happinessFail: -10,
        icon: 'fa-headphones'
    },
    {
        id: 20,
        title: 'Поехать на экскурсию',
        description: 'Новые места и впечатления',
        cost: 350,
        happinessComplete: 17,
        happinessFail: -17,
        icon: 'fa-bus'
    }
];

// Инициализация игры
document.addEventListener('DOMContentLoaded', function() {
    loadGameState();
    setupEventListeners();
    initializeInvestments();
    updateUI();
    updateAchievements();
    addLog("🎮 Игра началась! Вы - учитель.", 'info');
    addLog("💰 Начальный капитал: $7,000", 'info');
    addLog("🏠 Годовые расходы: $2,500", 'info');
});

// Инициализация инвестиций
function initializeInvestments() {
    gameState.investments.stock.annualReturn = (Math.random() * 70 - 20);
    gameState.investments.crypto.annualReturn = (Math.random() * 250 - 50);
    updateInvestmentsUI();
}

// Загрузка состояния игры
function loadGameState() {
    const saved = localStorage.getItem('cashflowTeacherGame');
    if (saved) {
        try {
            const loaded = JSON.parse(saved);
            Object.keys(gameState).forEach(key => {
                if (loaded[key] !== undefined) {
                    if (typeof gameState[key] === 'object' && gameState[key] !== null && !Array.isArray(gameState[key])) {
                        Object.assign(gameState[key], loaded[key]);
                    } else {
                        gameState[key] = loaded[key];
                    }
                }
            });
            showNotification('Игра загружена', 'Игра успешно загружена из сохранения', 'success');
        } catch (e) {
            console.error('Ошибка загрузки игры:', e);
            showNotification('Ошибка загрузки', 'Не удалось загрузить сохранение', 'error');
        }
    }
}

// Сохранение состояния игры
function saveGameState() {
    try {
        localStorage.setItem('cashflowTeacherGame', JSON.stringify(gameState));
        showNotification('Игра сохранена', 'Ваш прогресс успешно сохранен', 'success');
    } catch (e) {
        console.error('Ошибка сохранения игры:', e);
        showNotification('Ошибка сохранения', 'Не удалось сохранить игру', 'error');
    }
}

// Показать уведомление
function showNotification(title, message, type = 'info') {
    const container = document.getElementById('notification-container');
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;

    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'warning') icon = 'fa-exclamation-triangle';
    if (type === 'error') icon = 'fa-times-circle';

    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <div class="notification-content">
            <div class="notification-title">${title}</div>
            <div class="notification-message">${message}</div>
        </div>
    `;

    container.appendChild(notification);

    // Автоматическое удаление через 5 секунд
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Основные кнопки
    document.getElementById('next-year-btn').addEventListener('click', completeYear);
    document.getElementById('reset-game-btn').addEventListener('click', () => showModal('reset-modal'));
    document.getElementById('back-to-menu').addEventListener('click', () => {
        if (confirm('Вернуться в главное меню? Прогресс будет сохранён.')) {
            saveGameState();
            window.location.href = 'index.html';
        }
    });

    // Подтверждение сброса игры
    document.getElementById('confirm-reset-btn').addEventListener('click', resetGame);

    // Кнопка подсказки
    document.getElementById('hint-btn').addEventListener('click', () => showModal('hint-modal'));

    // Закрытие модальных окон
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.style.display = 'none';
        });
    });

    // Клик вне модального окна
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    });

    // Покупка образования
    document.querySelectorAll('.edu-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const type = this.closest('.education-card').dataset.type;
            buyEducation(type);
        });
    });

    // Покупка в магазине
    document.querySelectorAll('.shop-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const type = this.closest('.shop-item').dataset.type;
            buyItem(type);
        });
    });

    // Кредит
    document.getElementById('take-loan-btn').addEventListener('click', takeLoan);

    // Инвестиции
    document.querySelectorAll('.invest-add-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const type = this.dataset.type;
            let amount = 0;
            if (type === 'realEstate') {
                amount = gameState.prices.realEstate;
            } else {
                amount = parseInt(document.getElementById(`${type}-amount`).value) || 0;
            }
            if (amount > 0) addInvestment(type, amount);
        });
    });

    document.querySelectorAll('.invest-withdraw-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const type = this.dataset.type;
            let amount = 0;
            if (type === 'realEstate') {
                amount = gameState.prices.realEstate;
            } else {
                amount = parseInt(document.getElementById(`${type}-amount`).value) || 0;
            }
            if (amount > 0) withdrawInvestment(type, amount);
        });
    });

    document.querySelectorAll('.invest-withdraw-all-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const type = this.dataset.type;
            withdrawInvestment(type, 'all');
        });
    });

    // Возможности
    document.querySelectorAll('.opp-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const cost = parseInt(this.dataset.cost);
            const card = this.closest('.opportunity-card');
            const title = card.querySelector('h4').textContent;
            investInOpportunity(title, cost);
        });
    });

    // Быстрые действия
    document.getElementById('pay-all-btn').addEventListener('click', payAllExpenses);
    document.getElementById('collect-income-btn').addEventListener('click', collectAllIncome);
    document.getElementById('check-status-btn').addEventListener('click', showDetailedStats);
    document.getElementById('save-game-btn').addEventListener('click', saveGameState);
    document.getElementById('load-game-btn').addEventListener('click', () => {
        loadGameState();
        updateUI();
        updateAchievements();
        addLog("Игра загружена из сохранения", 'info');
    });
    document.getElementById('clear-log-btn').addEventListener('click', clearLog);
    document.getElementById('deposit-all-btn').addEventListener('click', depositAllMoney);
    document.getElementById('pay-living-btn').addEventListener('click', payLivingExpenses);
    document.getElementById('pay-insurance-btn').addEventListener('click', payInsurance);

    // Калькуляторы инвестиций
    document.querySelectorAll('.calc-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const type = this.dataset.type;
            showInvestmentCalculator(type);
        });
    });

    // Модальные окна
    document.getElementById('continue-game-btn').addEventListener('click', () => {
        closeModal('year-result-modal');
    });

    document.getElementById('skip-actions-btn').addEventListener('click', () => {
        closeModal('year-actions-modal');
    });

    // Обновление кнопок при вводе
    document.querySelectorAll('input[type="number"]').forEach(input => {
        input.addEventListener('input', updateButtonStates);
    });
}

// Показать модальное окно
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        // Обновляем данные в окне сброса
        if (modalId === 'reset-modal') {
            document.getElementById('reset-year').textContent = gameState.year;
            document.getElementById('reset-cash').textContent = gameState.cash.toLocaleString();
            document.getElementById('reset-happiness').textContent = gameState.happiness;
        }
        modal.style.display = 'flex';
    }
}

// Закрыть модальное окно
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Обновление интерфейса
function updateUI() {
    // Сохраняем предыдущие значения для расчета изменений
    const prevCash = gameState.previousStats.cash;
    const prevPortfolio = gameState.previousStats.portfolio;
    const prevHappiness = gameState.previousStats.happiness;

    // Обновляем ограничения счастья
    gameState.happiness = Math.max(70, Math.min(1000, gameState.happiness));

    // Основные показатели
    document.getElementById('current-year').textContent = gameState.year;
    document.getElementById('current-year-display').textContent = gameState.year;

    // Деньги
    document.getElementById('cash-amount').textContent = `$${gameState.cash.toLocaleString()}`;
    const cashChange = gameState.cash - prevCash;
    const cashChangeElement = document.getElementById('portfolio-change');
    cashChangeElement.textContent = cashChange >= 0 ? `+$${Math.abs(cashChange).toLocaleString()}` : `-$${Math.abs(cashChange).toLocaleString()}`;
    cashChangeElement.className = cashChange >= 0 ? 'stat-change positive' : 'stat-change negative';

    // Счастье
    document.getElementById('happiness-level').textContent = gameState.happiness;
    const happinessChange = gameState.happiness - prevHappiness;
    document.getElementById('happiness-change').textContent = happinessChange >= 0 ? `+${happinessChange}` : `${happinessChange}`;
    document.getElementById('happiness-change').className = happinessChange >= 0 ? 'happiness-change positive' : 'happiness-change negative';

    // Портфель
    document.getElementById('portfolio-value').textContent = `$${gameState.portfolio.toLocaleString()}`;
    const portfolioChange = gameState.portfolio - prevPortfolio;
    const portfolioChangeElement = document.querySelector('.portfolio .stat-change');
    portfolioChangeElement.textContent = portfolioChange >= 0 ? `+$${Math.abs(portfolioChange).toLocaleString()}` : `-$${Math.abs(portfolioChange).toLocaleString()}`;
    portfolioChangeElement.className = portfolioChange >= 0 ? 'stat-change positive' : 'stat-change negative';

    // Проверка на рождение ребенка
    if (gameState.year >= 5 && !gameState.hasChild) {
        gameState.hasChild = true;
        gameState.childYear = gameState.year;
        gameState.insurance.child = 400;
        showNotification('🎉 Рождение ребенка!', 'Поздравляем! У вас родился ребёнок! Добавлена страховка: $400/год', 'success');
        addLog("🎉 Поздравляем! У вас родился ребёнок! Добавлена страховка: $400/год", 'success');
    }

    // Полоска счастья
    const happinessPercent = Math.max(0, (gameState.happiness / 1000) * 100);
    const happinessFill = document.getElementById('happiness-fill');
    happinessFill.style.width = `${Math.min(100, happinessPercent)}%`;
    document.getElementById('happiness-percent').textContent = `${Math.round(happinessPercent)}%`;

    // Цвет полоски счастья
    if (gameState.happiness < 200) {
        happinessFill.style.background = '#e74c3c';
    } else if (gameState.happiness < 400) {
        happinessFill.style.background = '#f39c12';
    } else if (gameState.happiness < 600) {
        happinessFill.style.background = '#f1c40f';
    } else if (gameState.happiness < 800) {
        happinessFill.style.background = '#3498db';
    } else {
        happinessFill.style.background = '#2ecc71';
    }

    // Предупреждение о низком счастье
    const warning = document.getElementById('happiness-warning');
    if (gameState.happiness < 200) {
        warning.style.display = 'flex';
    } else {
        warning.style.display = 'none';
    }

    // Статус зарплаты
    const salaryStatus = document.getElementById('salary-status');
    const salaryStatusText = document.getElementById('salary-status-text');
    if (gameState.salaryReceived) {
        salaryStatus.className = 'salary-status received';
        salaryStatusText.textContent = 'Получена';
    } else {
        salaryStatus.className = 'salary-status available';
        salaryStatusText.textContent = 'Доступна';
    }

    // Расходы на жизнь
    document.getElementById('living-expenses').textContent = `$${gameState.livingExpenses.toLocaleString()}`;

    // Страхование
    const totalInsurance = gameState.insurance.health + gameState.insurance.car +
                          gameState.insurance.house + gameState.insurance.child;
    document.getElementById('total-insurance').textContent = `$${totalInsurance}`;

    // Статусы оплаты
    const livingStatus = document.getElementById('living-expenses-status');
    const insuranceStatus = document.getElementById('insurance-status');

    livingStatus.textContent = gameState.payments.livingExpensesPaid ? '✅ Оплачено' : '❌ Не оплачено';
    livingStatus.className = gameState.payments.livingExpensesPaid ? 'payment-status paid' : 'payment-status';

    insuranceStatus.textContent = gameState.payments.insurancePaid ? '✅ Оплачено' : '❌ Не оплачено';
    insuranceStatus.className = gameState.payments.insurancePaid ? 'payment-status paid' : 'payment-status';

    // Кнопка оплаты расходов
    document.getElementById('pay-living-btn').innerHTML = `<i class="fas fa-money-bill"></i> Оплатить расходы ($${gameState.livingExpenses.toLocaleString()})`;

    // Страхование ребенка
    const childInsuranceCard = document.getElementById('child-insurance');
    if (gameState.hasChild) {
        childInsuranceCard.style.display = 'flex';
        childInsuranceCard.querySelector('.insurance-cost').textContent = '$400/год';
        childInsuranceCard.classList.add('active');
    } else {
        childInsuranceCard.style.display = 'none';
    }

    // Образование
    updateEducationUI();

    // Магазин
    updateShopUI();

    // Кредит
    updateLoanUI();

    // Инвестиции
    updateInvestmentsUI();

    // Возможности
    updateOpportunitiesUI();

    // Статистика
    updateStatsUI();

    // Кнопки
    updateButtonStates();

    // Достижения
    updateAchievements();

    // Сохраняем текущие значения для следующего обновления
    gameState.previousStats = {
        cash: gameState.cash,
        portfolio: gameState.portfolio,
        happiness: gameState.happiness,
        yearIncome: gameState.yearStats.income.total,
        yearExpenses: gameState.yearStats.expenses.total,
        yearBalance: gameState.yearStats.netProfit,
        yearHappiness: gameState.happiness
    };

    saveGameState();
}

// Обновление UI образования
function updateEducationUI() {
    const totalSalary = gameState.salary * (1 + gameState.educationBonus/100);
    document.getElementById('current-salary').textContent = `$${Math.round(totalSalary).toLocaleString()}`;
    document.getElementById('education-bonus').textContent = `${gameState.educationBonus}%`;

    // Цены
    document.getElementById('online-price').textContent = `$${gameState.prices.online.toLocaleString()}`;
    document.getElementById('higher-price').textContent = `$${gameState.prices.higher.toLocaleString()}`;
    document.getElementById('mba-price').textContent = `$${gameState.prices.mba.toLocaleString()}`;

    // Статусы
    document.getElementById('online-status').textContent = gameState.purchased.onlineCourse ? '✅ Куплено' : 'Не куплено';
    document.getElementById('higher-status').textContent = gameState.purchased.higherEdu ? '✅ Куплено' : 'Не куплено';
    document.getElementById('mba-status').textContent = gameState.purchased.mba ? '✅ Куплено' : 'Не куплено';
}

// Обновление UI магазина
function updateShopUI() {
    document.getElementById('car-price').textContent = `$${gameState.prices.car.toLocaleString()}`;
    document.getElementById('house-price').textContent = `$${gameState.prices.house.toLocaleString()}`;
    document.getElementById('yacht-price').textContent = `$${gameState.prices.yacht.toLocaleString()}`;

    document.getElementById('car-status').textContent = gameState.purchased.car ? '✅ Куплено' : 'Не куплено';
    document.getElementById('house-status').textContent = gameState.purchased.house ? '✅ Куплено' : 'Не куплено';
    document.getElementById('yacht-status').textContent = gameState.purchased.yacht ? '✅ Куплено' : 'Не куплено';

    // Страхование
    const carInsuranceCard = document.getElementById('car-insurance');
    const houseInsuranceCard = document.getElementById('house-insurance');

    if (gameState.purchased.car) {
        carInsuranceCard.classList.add('active');
        carInsuranceCard.querySelector('.insurance-status').textContent = 'Активно';
        gameState.insurance.car = 200;
    }

    if (gameState.purchased.house) {
        houseInsuranceCard.classList.add('active');
        houseInsuranceCard.querySelector('.insurance-status').textContent = 'Активно';
        gameState.insurance.house = 300;
    }
}

// Обновление UI кредита
function updateLoanUI() {
    const loanInfo = document.getElementById('current-loan');
    if (gameState.loan.amount > 0) {
        loanInfo.innerHTML = `
            <h4><i class="fas fa-file-invoice-dollar"></i> Текущий кредит</h4>
            <div class="loan-details">
                <p><span>Сумма:</span> $${gameState.loan.amount.toLocaleString()}</p>
                <p><span>Ежегодный платёж:</span> $${gameState.loan.annualPayment.toLocaleString()}</p>
                <p><span>Осталось лет:</span> ${gameState.loan.remainingYears}</p>
            </div>
        `;
    } else {
        loanInfo.innerHTML = '<p>Нет активных кредитов</p>';
    }
}

// Обновление UI инвестиций
function updateInvestmentsUI() {
    // Суммы
    document.getElementById('stock-invested').textContent = gameState.investments.stock.amount.toLocaleString();
    document.getElementById('bond-invested').textContent = gameState.investments.bond.amount.toLocaleString();
    document.getElementById('crypto-invested').textContent = gameState.investments.crypto.amount.toLocaleString();
    document.getElementById('realestate-owned').textContent = gameState.purchased.realEstate;

    // Доходность
    const stockReturn = document.getElementById('stock-return');
    const bondReturn = document.getElementById('bond-return');
    const cryptoReturn = document.getElementById('crypto-return');

    stockReturn.textContent = `${gameState.investments.stock.annualReturn.toFixed(1)}%`;
    stockReturn.className = gameState.investments.stock.annualReturn >= 0 ? 'return-value positive' : 'return-value negative';

    bondReturn.textContent = `${gameState.investments.bond.annualReturn}%`;
    bondReturn.className = 'return-value positive';

    cryptoReturn.textContent = `${gameState.investments.crypto.annualReturn.toFixed(1)}%`;
    cryptoReturn.className = gameState.investments.crypto.annualReturn >= 0 ? 'return-value positive' : 'return-value negative';

    document.getElementById('realestate-return').textContent = `${gameState.investments.realEstate.annualReturn}%`;

    // Цена недвижимости
    document.getElementById('realestate-price').textContent = `$${gameState.prices.realEstate.toLocaleString()}`;
}

// Обновление UI возможностей
function updateOpportunitiesUI() {
    document.getElementById('startup-status').textContent = gameState.purchased.startup ? '✅ Инвестировано' : 'Доступно';
    document.getElementById('camp-status').textContent = gameState.purchased.camp ? '✅ Реализовано' : 'Доступно';
    document.getElementById('beer-status').textContent = gameState.purchased.beer ? '✅ Инвестировано' : 'Доступно';
}

// Обновление статистики
function updateStatsUI() {
    const yearIncome = gameState.yearStats.income.total;
    const yearExpenses = gameState.yearStats.expenses.total;
    const yearBalance = gameState.yearStats.netProfit;

    document.getElementById('year-income').textContent = `$${yearIncome.toLocaleString()}`;
    document.getElementById('year-expenses').textContent = `$${yearExpenses.toLocaleString()}`;
    document.getElementById('year-balance').textContent = `$${yearBalance.toLocaleString()}`;
    document.getElementById('year-happiness').textContent = gameState.happiness;

    // Процентные изменения
    const prevIncome = gameState.previousStats.yearIncome || 0;
    const prevExpenses = gameState.previousStats.yearExpenses || 2500;
    const prevBalance = gameState.previousStats.yearBalance || -2500;
    const prevHappiness = gameState.previousStats.yearHappiness || 700;

    const incomeChange = prevIncome > 0 ? Math.round(((yearIncome - prevIncome) / prevIncome) * 100) : 0;
    const expensesChange = prevExpenses > 0 ? Math.round(((yearExpenses - prevExpenses) / prevExpenses) * 100) : 0;
    const balanceChange = prevBalance !== 0 ? Math.round(((yearBalance - prevBalance) / Math.abs(prevBalance)) * 100) : 0;
    const happinessChange = Math.round(((gameState.happiness - prevHappiness) / 1000) * 100);

    document.getElementById('year-income-change').textContent = incomeChange >= 0 ? `+${incomeChange}%` : `${incomeChange}%`;
    document.getElementById('year-income-change').className = incomeChange >= 0 ? 'year-stat-change positive' : 'year-stat-change negative';

    document.getElementById('year-expenses-change').textContent = expensesChange >= 0 ? `+${expensesChange}%` : `${expensesChange}%`;
    document.getElementById('year-expenses-change').className = expensesChange >= 0 ? 'year-stat-change negative' : 'year-stat-change positive';

    document.getElementById('year-balance-change').textContent = balanceChange >= 0 ? `+${balanceChange}%` : `${balanceChange}%`;
    document.getElementById('year-balance-change').className = balanceChange >= 0 ? 'year-stat-change positive' : 'year-stat-change negative';

    document.getElementById('year-happiness-change').textContent = happinessChange >= 0 ? `+${happinessChange}%` : `${happinessChange}%`;
    document.getElementById('year-happiness-change').className = happinessChange >= 0 ? 'year-stat-change positive' : 'year-stat-change negative';

    document.getElementById('year-net-profit').textContent = yearBalance >= 0 ? `+$${yearBalance.toLocaleString()}` : `-$${Math.abs(yearBalance).toLocaleString()}`;
    document.getElementById('year-net-profit').className = yearBalance >= 0 ? 'positive' : 'negative';
}

// Обновление достижений
function updateAchievements() {
    // Прогресс достижений
    const totalNetWorth = gameState.cash + gameState.portfolio;
    const familyProgress = (gameState.purchased.car ? 1 : 0) + (gameState.purchased.house ? 1 : 0) + (gameState.hasChild ? 1 : 0);
    const educationProgress = (gameState.purchased.onlineCourse ? 1 : 0) + (gameState.purchased.higherEdu ? 1 : 0) + (gameState.purchased.mba ? 1 : 0);

    // Обновляем прогресс
    gameState.achievements.millionaire.progress = Math.min(100, Math.round((totalNetWorth / 1000000) * 100));
    gameState.achievements.retirement.progress = Math.min(100, Math.round((gameState.year / 65) * 100));
    gameState.achievements.family.progress = Math.min(100, Math.round((familyProgress / 3) * 100));
    gameState.achievements.education.progress = Math.min(100, Math.round((educationProgress / 3) * 100));

    // Обновляем UI
    document.querySelectorAll('.achievement').forEach(achievementEl => {
        const id = achievementEl.dataset.id;
        const achievement = gameState.achievements[id];
        const progressFill = achievementEl.querySelector('.progress-fill');
        const progressText = achievementEl.querySelector('.progress-text');

        progressFill.style.width = `${achievement.progress}%`;
        progressText.textContent = `${achievement.progress}%`;

        // Если достижение выполнено
        if (achievement.progress >= 100 && !achievement.completed) {
            achievement.completed = true;
            achievementEl.classList.add('completed');
            achievementEl.querySelector('.achievement-icon i').className = 'fas fa-trophy';
            showNotification('🏆 Достижение получено!', `Вы выполнили достижение: "${achievementEl.querySelector('h4').textContent}"`, 'success');
        }
    });
}

// Обновление состояния кнопок
function updateButtonStates() {
    // Образование
    document.querySelectorAll('.edu-btn').forEach(btn => {
        const cost = parseInt(btn.dataset.cost);
        const type = btn.closest('.education-card').dataset.type;
        let purchased = false;

        switch(type) {
            case 'online': purchased = gameState.purchased.onlineCourse; break;
            case 'higher': purchased = gameState.purchased.higherEdu; break;
            case 'mba': purchased = gameState.purchased.mba; break;
        }

        btn.disabled = purchased || gameState.cash < cost;
        btn.innerHTML = purchased ?
            '<i class="fas fa-check"></i> Куплено' :
            gameState.cash < cost ?
                '<i class="fas fa-times"></i> Недостаточно' :
                '<i class="fas fa-shopping-cart"></i> Купить';
    });

    // Магазин
    document.querySelectorAll('.shop-btn').forEach(btn => {
        const cost = parseInt(btn.dataset.cost);
        const type = btn.closest('.shop-item').dataset.type;
        let purchased = false;

        switch(type) {
            case 'car': purchased = gameState.purchased.car; break;
            case 'house': purchased = gameState.purchased.house; break;
            case 'yacht': purchased = gameState.purchased.yacht; break;
        }

        btn.disabled = purchased || gameState.cash < cost;
        btn.innerHTML = purchased ?
            '<i class="fas fa-check"></i> Куплено' :
            gameState.cash < cost ?
                '<i class="fas fa-times"></i> Недостаточно' :
                '<i class="fas fa-shopping-cart"></i> Купить';
    });

    // Кредит
    const loanAmount = parseInt(document.getElementById('loan-amount').value) || 0;
    const takeLoanBtn = document.getElementById('take-loan-btn');

    takeLoanBtn.disabled = gameState.loan.amount > 0 || loanAmount < 1000 || loanAmount > 15000;

    // Инвестиции
    document.querySelectorAll('.invest-add-btn').forEach(btn => {
        const type = btn.dataset.type;
        const amount = parseInt(document.getElementById(`${type}-amount`).value) || 0;

        if (type === 'realEstate') {
            btn.disabled = gameState.cash < gameState.prices.realEstate;
        } else {
            btn.disabled = amount <= 0 || gameState.cash < amount;
        }
    });

    document.querySelectorAll('.invest-withdraw-btn').forEach(btn => {
        const type = btn.dataset.type;
        const amount = parseInt(document.getElementById(`${type}-amount`).value) || 0;
        const invested = gameState.investments[type].amount;

        btn.disabled = amount <= 0 || amount > invested;
    });

    document.querySelectorAll('.invest-withdraw-all-btn').forEach(btn => {
        const type = btn.dataset.type;
        const invested = gameState.investments[type].amount;

        btn.disabled = invested <= 0;
    });

    // Возможности
    document.querySelectorAll('.opp-btn').forEach(btn => {
        const cost = parseInt(btn.dataset.cost);
        const card = btn.closest('.opportunity-card');
        const title = card.querySelector('h4').textContent;
        let purchased = false;

        if (title.includes('стартап')) purchased = gameState.purchased.startup;
        if (title.includes('лагерь')) purchased = gameState.purchased.camp;
        if (title.includes('Пивной')) purchased = gameState.purchased.beer;

        btn.disabled = purchased || gameState.cash < cost;
    });

    // Быстрые действия
    document.getElementById('collect-income-btn').disabled = gameState.salaryReceived;
}

// Добавление записи в лог
function addLog(message, type = 'info') {
    const log = document.getElementById('event-log');
    const entry = document.createElement('div');
    entry.className = `log-entry ${type}`;

    const now = new Date();
    const time = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    entry.innerHTML = `<span class="log-time">[${time}]</span> <span class="log-message">${message}</span>`;

    log.appendChild(entry);
    log.scrollTop = log.scrollHeight;
}

// Очистка лога
function clearLog() {
    const log = document.getElementById('event-log');
    log.innerHTML = '';
    addLog("Лог событий очищен", 'info');
}

// Вложить все деньги
function depositAllMoney() {
    const amount = gameState.cash;
    if (amount > 0) {
        // Распределяем: 40% в акции, 30% в облигации, 30% в крипту
        const stockAmount = Math.floor(amount * 0.4);
        const bondAmount = Math.floor(amount * 0.3);
        const cryptoAmount = amount - stockAmount - bondAmount; // Остаток в крипту

        if (stockAmount > 0) {
            document.getElementById('stock-amount').value = stockAmount;
            addInvestment('stock', stockAmount);
        }

        if (bondAmount > 0) {
            document.getElementById('bond-amount').value = bondAmount;
            addInvestment('bond', bondAmount);
        }

        if (cryptoAmount > 0) {
            document.getElementById('crypto-amount').value = cryptoAmount;
            addInvestment('crypto', cryptoAmount);
        }

        showNotification('Инвестиции', 'Все свободные средства распределены по инвестициям', 'success');
    }
}

// ПОКУПКА ОБРАЗОВАНИЯ
function buyEducation(type) {
    const educationData = {
        'online': {cost: gameState.prices.online, bonusRange: [6, 12], key: 'onlineCourse', name: 'онлайн-курсы'},
        'higher': {cost: gameState.prices.higher, bonusRange: [20, 30], key: 'higherEdu', name: 'высшее образование'},
        'mba': {cost: gameState.prices.mba, bonusRange: [40, 60], key: 'mba', name: 'MBA'}
    };

    const data = educationData[type];
    if (!data || gameState.purchased[data.key]) return;

    if (gameState.cash < data.cost) {
        showNotification('Недостаточно денег', `Нужно: $${data.cost}, имеется: $${gameState.cash}`, 'warning');
        return;
    }

    gameState.cash -= data.cost;
    gameState.portfolio += data.cost;
    gameState.lifetimeStats.totalSpent += data.cost;

    const bonus = Math.floor(Math.random() * (data.bonusRange[1] - data.bonusRange[0] + 1)) + data.bonusRange[0];
    gameState.educationBonus += bonus;
    gameState.purchased[data.key] = true;

    addLog(`🎓 Купили ${data.name} за $${data.cost.toLocaleString()}. Бонус к зарплате: +${bonus}%`, 'success');
    showNotification('Образование', `Куплено ${data.name}! Бонус к зарплате: +${bonus}%`, 'success');
    updateUI();
}

// ПОКУПКА ПРЕДМЕТОВ
function buyItem(type) {
    const itemsData = {
        'car': {cost: gameState.prices.car, happiness: 50, insurance: 200, key: 'car', name: 'автомобиль'},
        'house': {cost: gameState.prices.house, happiness: 100, insurance: 300, key: 'house', name: 'дом'},
        'yacht': {cost: gameState.prices.yacht, happiness: 150, insurance: 0, key: 'yacht', name: 'яхту'}
    };

    const data = itemsData[type];
    if (!data || gameState.purchased[data.key]) return;

    if (gameState.cash < data.cost) {
        showNotification('Недостаточно денег', `Нужно: $${data.cost}, имеется: $${gameState.cash}`, 'warning');
        return;
    }

    gameState.cash -= data.cost;
    gameState.portfolio += data.cost;
    gameState.lifetimeStats.totalSpent += data.cost;
    gameState.happiness += data.happiness;

    if (data.insurance > 0) {
        if (type === 'car') gameState.insurance.car = data.insurance;
        if (type === 'house') gameState.insurance.house = data.insurance;
        addLog(`🛡️ Добавлена страховка ${data.name}: $${data.insurance}/год`);
    }

    gameState.purchased[data.key] = true;

    addLog(`🛍️ Купили ${data.name} за $${data.cost.toLocaleString()}. Счастье +${data.happiness}`, 'success');
    showNotification('Покупка', `Куплен ${data.name}! Счастье +${data.happiness}`, 'success');
    updateUI();
}

// ВЗЯТИЕ КРЕДИТА
function takeLoan() {
    const amount = parseInt(document.getElementById('loan-amount').value) || 0;
    const years = parseInt(document.getElementById('loan-years').value) || 1;

    if (amount < 1000 || amount > 15000) {
        showNotification('Ошибка', 'Сумма кредита должна быть от $1,000 до $15,000', 'warning');
        return;
    }

    if (years < 1 || years > 5) {
        showNotification('Ошибка', 'Срок кредита должен быть от 1 до 5 лет', 'warning');
        return;
    }

    if (gameState.loan.amount > 0) {
        showNotification('Ошибка', 'У вас уже есть активный кредит!', 'warning');
        return;
    }

    const annualInterest = amount * (gameState.loan.interestRate / 100);
    const annualPayment = Math.round((amount / years) + annualInterest);

    gameState.loan = {
        amount: amount,
        years: years,
        annualPayment: annualPayment,
        remainingYears: years,
        interestRate: 6
    };

    gameState.cash += amount;

    addLog(`🏦 Взяли кредит: $${amount.toLocaleString()} на ${years} лет. Ежегодный платёж: $${annualPayment.toLocaleString()}`, 'loan');
    showNotification('Кредит получен', `Получен кредит на $${amount.toLocaleString()}. Ежегодный платёж: $${annualPayment.toLocaleString()}`, 'success');

    document.getElementById('loan-amount').value = '';
    document.getElementById('loan-years').value = 1;

    updateUI();
}

// ИНВЕСТИЦИИ: ВНЕСЕНИЕ СРЕДСТВ
function addInvestment(type, amount) {
    if (type === 'realEstate') {
        const cost = gameState.prices.realEstate;

        if (gameState.cash < cost) {
            showNotification('Недостаточно денег', `Нужно: $${cost}, имеется: $${gameState.cash}`, 'warning');
            return;
        }

        gameState.cash -= cost;
        gameState.portfolio += cost;
        gameState.purchased.realEstate++;
        gameState.investments.realEstate.amount += cost;
        gameState.investments.realEstate.history.push({
            year: gameState.year,
            amount: cost,
            type: 'buy'
        });

        gameState.lifetimeStats.totalInvested += cost;

        addLog(`🏠 Купили объект недвижимости за $${cost.toLocaleString()}`, 'investment');
        showNotification('Инвестиции', `Куплен объект недвижимости за $${cost.toLocaleString()}`, 'success');
    } else {
        if (gameState.cash < amount) {
            showNotification('Недостаточно денег', `Нужно: $${amount}, имеется: $${gameState.cash}`, 'warning');
            return;
        }

        gameState.cash -= amount;
        gameState.portfolio += amount;
        gameState.investments[type].amount += amount;
        gameState.investments[type].history.push({
            year: gameState.year,
            amount: amount,
            type: 'add'
        });

        gameState.lifetimeStats.totalInvested += amount;

        const names = {stock: 'акции', bond: 'облигации', crypto: 'криптовалюту'};
        addLog(`📈 Инвестировали $${amount.toLocaleString()} в ${names[type]}`, 'investment');
        showNotification('Инвестиции', `Вложено $${amount.toLocaleString()} в ${names[type]}`, 'success');
    }

    if (type !== 'realEstate') {
        document.getElementById(`${type}-amount`).value = '';
    }
    updateUI();
}

// ИНВЕСТИЦИИ: ВЫВОД СРЕДСТВ
function withdrawInvestment(type, amount) {
    const invested = gameState.investments[type].amount;

    if (amount === 'all') {
        amount = invested;
    }

    if (amount > invested) {
        showNotification('Ошибка', `Нельзя вывести больше чем вложено! Вложено: $${invested}`, 'warning');
        return;
    }

    if (type === 'realEstate') {
        if (gameState.purchased.realEstate === 0) {
            showNotification('Ошибка', 'У вас нет недвижимости для продажи!', 'warning');
            return;
        }

        const salePrice = Math.round(gameState.prices.realEstate * 0.95);
        gameState.cash += salePrice;
        gameState.portfolio -= gameState.prices.realEstate;
        gameState.purchased.realEstate--;
        gameState.investments.realEstate.amount -= gameState.prices.realEstate;

        gameState.investments.realEstate.history.push({
            year: gameState.year,
            amount: salePrice,
            type: 'sell'
        });

        addLog(`🏠 Продали недвижимость за $${salePrice.toLocaleString()}`, 'investment');
        showNotification('Продажа', `Продана недвижимость за $${salePrice.toLocaleString()}`, 'success');
    } else {
        gameState.cash += amount;
        gameState.portfolio -= amount;
        gameState.investments[type].amount -= amount;

        gameState.investments[type].history.push({
            year: gameState.year,
            amount: amount,
            type: 'withdraw'
        });

        const names = {stock: 'акций', bond: 'облигаций', crypto: 'криптовалюты'};
        addLog(`💸 Вывели $${amount.toLocaleString()} из ${names[type]}`, 'investment');
        showNotification('Вывод средств', `Выведено $${amount.toLocaleString()} из ${names[type]}`, 'success');
    }

    if (type !== 'realEstate') {
        document.getElementById(`${type}-amount`).value = '';
    }
    updateUI();
}

// ИНВЕСТИЦИИ: КАЛЬКУЛЯТОР ДОХОДНОСТИ
function showInvestmentCalculator(type) {
    const amount = parseInt(document.getElementById(`${type}-amount`).value) || 1000;
    const returnRate = gameState.investments[type].annualReturn;

    const yearlyProfit = amount * (returnRate / 100);
    const monthlyProfit = yearlyProfit / 12;

    const names = {
        stock: 'Акции',
        bond: 'Облигации',
        crypto: 'Криптовалюта',
        realEstate: 'Недвижимость'
    };

    let riskText = '';
    if (returnRate < 0) riskText = '• ⚠️ Отрицательная доходность - возможны убытки';
    else if (returnRate < 5) riskText = '• ✅ Низкий риск, стабильный доход';
    else if (returnRate < 20) riskText = '• ⚠️ Средний риск, хороший потенциал';
    else riskText = '• 🔥 Высокий риск, возможны большие колебания';

    const message = `
        📊 <strong>Калькулятор доходности (${names[type]})</strong>

        💰 <strong>Сумма:</strong> $${amount.toLocaleString()}
        📈 <strong>Годовая доходность:</strong> ${returnRate.toFixed(1)}%

        💵 <strong>Ожидаемая доходность:</strong>
        • За год: $${Math.round(yearlyProfit).toLocaleString()}
        • За месяц: $${Math.round(monthlyProfit).toLocaleString()}

        ${riskText}

        💡 <strong>Совет:</strong> ${type === 'bond' ? 'Безопасно для консервативных инвесторов' :
                                     type === 'realEstate' ? 'Стабильный долгосрочный актив' :
                                     type === 'stock' ? 'Диверсифицируйте портфель' :
                                     'Только для опытных инвесторов'}
    `;

    showNotification('Калькулятор доходности', message.replace(/\n/g, '<br>'), 'info');
}

// ВОЗМОЖНОСТИ
function investInOpportunity(title, cost) {
    if (title.includes('стартап')) {
        if (gameState.purchased.startup) {
            showNotification('Ошибка', 'Вы уже инвестировали в этот стартап!', 'warning');
            return;
        }

        if (gameState.cash < cost) {
            showNotification('Недостаточно денег', `Нужно: $${cost}, имеется: $${gameState.cash}`, 'warning');
            return;
        }

        gameState.cash -= cost;
        gameState.portfolio += cost;
        gameState.purchased.startup = true;
        gameState.lifetimeStats.totalInvested += cost;

        addLog(`🚀 Инвестировали $${cost.toLocaleString()} в стартап. Ожидаемая прибыль: $2,000/год`, 'opportunity');
        showNotification('Стартап', `Инвестировано $${cost.toLocaleString()} в стартап. Годовая прибыль: $2,000`, 'success');
    } else if (title.includes('лагерь')) {
        if (gameState.purchased.camp) {
            showNotification('Ошибка', 'Вы уже организовали лагерь в этом году!', 'warning');
            return;
        }

        if (gameState.cash < cost) {
            showNotification('Недостаточно денег', `Нужно: $${cost}, имеется: $${gameState.cash}`, 'warning');
            return;
        }

        gameState.cash -= cost;
        gameState.lifetimeStats.totalSpent += cost;

        if (Math.random() < 0.2) {
            addLog('🏕️ Летний лагерь провалился! Потеряли вложения: $' + cost, 'warning');
            showNotification('Лагерь провалился', 'Летний лагерь не удался. Потеряно: $' + cost, 'error');
        } else {
            const profit = 3000;
            gameState.cash += profit;
            gameState.lifetimeStats.totalEarned += profit;
            addLog(`🏕️ Летний лагерь успешен! Прибыль: $${profit}`, 'success');
            showNotification('Успех!', `Летний лагерь принес прибыль: $${profit}`, 'success');
        }

        gameState.purchased.camp = true;
    } else if (title.includes('Пивной')) {
        if (gameState.purchased.beer) {
            showNotification('Ошибка', 'Вы уже инвестировали в пивной бизнес!', 'warning');
            return;
        }

        if (gameState.cash < cost) {
            showNotification('Недостаточно денег', `Нужно: $${cost}, имеется: $${gameState.cash}`, 'warning');
            return;
        }

        gameState.cash -= cost;
        gameState.portfolio += cost;
        gameState.purchased.beer = true;
        gameState.lifetimeStats.totalInvested += cost;

        addLog(`🍻 Инвестировали $${cost.toLocaleString()} в пивной бизнес. Ожидаемая прибыль: $1,200/год`, 'opportunity');
        showNotification('Пивной бизнес', `Инвестировано $${cost.toLocaleString()}. Годовая прибыль: $1,200`, 'success');
    }

    updateUI();
}

// ОПЛАТА РАСХОДОВ НА ЖИЗНЬ
function payLivingExpenses() {
    if (gameState.cash < gameState.livingExpenses) {
        showNotification('Недостаточно денег', `Нужно: $${gameState.livingExpenses}, имеется: $${gameState.cash}`, 'warning');
        return;
    }

    gameState.cash -= gameState.livingExpenses;
    gameState.lifetimeStats.totalSpent += gameState.livingExpenses;
    gameState.yearStats.expenses.living = gameState.livingExpenses;
    gameState.payments.livingExpensesPaid = true;

    addLog(`🏠 Оплачены расходы на жизнь: $${gameState.livingExpenses.toLocaleString()}`, 'expense');
    showNotification('Расходы оплачены', `Оплачено: $${gameState.livingExpenses.toLocaleString()}`, 'success');
    updateUI();
}

// ОПЛАТА СТРАХОВКИ
function payInsurance() {
    const totalInsurance = gameState.insurance.health + gameState.insurance.car +
                          gameState.insurance.house + gameState.insurance.child;

    if (gameState.cash < totalInsurance) {
        showNotification('Недостаточно денег', `Нужно: $${totalInsurance}, имеется: $${gameState.cash}`, 'warning');
        return;
    }

    gameState.cash -= totalInsurance;
    gameState.lifetimeStats.totalSpent += totalInsurance;
    gameState.yearStats.expenses.insurance = totalInsurance;
    gameState.payments.insurancePaid = true;

    addLog(`🛡️ Оплачена страховка: $${totalInsurance.toLocaleString()}`, 'expense');
    showNotification('Страховка оплачена', `Оплачено: $${totalInsurance.toLocaleString()}`, 'success');
    updateUI();
}

// ОПЛАТА ВСЕХ РАСХОДОВ
function payAllExpenses() {
    payLivingExpenses();
    payInsurance();
}

// ПОЛУЧЕНИЕ ЗАРПЛАТЫ
function collectAllIncome() {
    if (gameState.salaryReceived) {
        showNotification('Ошибка', 'Вы уже получали зарплату в этом году!', 'warning');
        return;
    }

    // Зарплата
    const monthlySalary = gameState.salary * (1 + gameState.educationBonus/100);
    const annualSalary = monthlySalary * 12;
    gameState.cash += annualSalary;
    gameState.yearStats.income.salary = annualSalary;
    gameState.lifetimeStats.totalEarned += annualSalary;
    gameState.salaryReceived = true;

    addLog(`💰 Получили годовую зарплату: $${Math.round(annualSalary).toLocaleString()}`, 'income');
    showNotification('Зарплата получена', `Получено: $${Math.round(annualSalary).toLocaleString()}`, 'success');

    // Доход от стартапа
    if (gameState.purchased.startup) {
        const startupIncome = 2000;
        gameState.cash += startupIncome;
        gameState.yearStats.income.opportunities += startupIncome;
        gameState.lifetimeStats.totalEarned += startupIncome;
        addLog(`🚀 Доход от стартапа: $${startupIncome}`, 'income');
    }

    // Доход от пивного бизнеса
    if (gameState.purchased.beer) {
        const beerIncome = 1200;
        gameState.cash += beerIncome;
        gameState.yearStats.income.opportunities += beerIncome;
        gameState.lifetimeStats.totalEarned += beerIncome;
        addLog(`🍻 Доход от пивного бизнеса: $${beerIncome}`, 'income');
    }

    updateUI();
}

// ПОКАЗ ДЕЙСТВИЙ ГОДА
function showYearActions() {
    // Генерируем 3 случайных действия
    const shuffledActions = [...yearActions].sort(() => Math.random() - 0.5);
    const selectedActions = shuffledActions.slice(0, 3);

    const container = document.getElementById('year-actions-container');
    container.innerHTML = '';

    document.getElementById('actions-year').textContent = gameState.year;

    selectedActions.forEach((action, index) => {
        const actionCard = document.createElement('div');
        actionCard.className = 'year-action-card';
        actionCard.innerHTML = `
            <div class="year-action-header">
                <i class="fas ${action.icon}"></i>
                <h4>${action.title}</h4>
            </div>
            <p class="year-action-desc">${action.description}</p>
            <div class="year-action-cost">Стоимость: $${action.cost}</div>
            <div class="year-action-effects">
                <span class="year-action-effect success">Выполнить: +${action.happinessComplete} счастья</span>
                <span class="year-action-effect fail">Отказаться: ${action.happinessFail} счастья</span>
            </div>
            <div class="year-action-buttons">
                <button class="year-action-btn complete" data-index="${index}">
                    <i class="fas fa-check"></i> Выполнить
                </button>
                <button class="year-action-btn decline" data-index="${index}">
                    <i class="fas fa-times"></i> Отказаться
                </button>
            </div>
        `;
        container.appendChild(actionCard);
    });

    // Обработчики кнопок
    container.querySelectorAll('.year-action-btn.complete').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            completeYearAction(selectedActions[index], true);
            closeModal('year-actions-modal');
        });
    });

    container.querySelectorAll('.year-action-btn.decline').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            completeYearAction(selectedActions[index], false);
            closeModal('year-actions-modal');
        });
    });

    showModal('year-actions-modal');
}

// ВЫПОЛНЕНИЕ ДЕЙСТВИЯ ГОДА
function completeYearAction(action, isComplete) {
    if (isComplete) {
        if (gameState.cash < action.cost) {
            showNotification('Недостаточно денег', `Нужно: $${action.cost}, имеется: $${gameState.cash}`, 'warning');
            return;
        }

        gameState.cash -= action.cost;
        gameState.happiness = Math.min(1000, gameState.happiness + action.happinessComplete);
        gameState.lifetimeStats.totalSpent += action.cost;

        addLog(`✅ Выполнено: "${action.title}". Счастье +${action.happinessComplete}, потрачено: $${action.cost}`, 'action');
        showNotification('Действие выполнено', `${action.title}. Счастье +${action.happinessComplete}`, 'success');
    } else {
        gameState.happiness = Math.max(70, gameState.happiness + action.happinessFail);
        addLog(`❌ Отказались: "${action.title}". Счастье ${action.happinessFail}`, 'action');
        showNotification('Действие пропущено', `${action.title}. Счастье ${action.happinessFail}`, 'warning');
    }

    updateUI();
}

// ЗАВЕРШЕНИЕ ГОДА
function completeYear() {
    // Проверка уровня счастья (минимум 70)
    if (gameState.happiness < 70) {
        showNotification('Игра окончена', 'Ваш уровень счастья упал ниже 70!', 'error');
        setTimeout(() => {
            alert('🎮 ИГРА ОКОНЧЕНА!\n\nВаш уровень счастья упал ниже 70.\n\nПричины:\n• Недостаточно развлечений\n• Слишком много стресса\n• Отсутствие баланса между работой и личной жизнью');
            resetGame();
        }, 1000);
        return;
    }

    // Штрафы за неуплату расходов
    if (!gameState.payments.livingExpensesPaid) {
        gameState.happiness = Math.max(70, gameState.happiness - 50);
        addLog(`⚠️ Вы не оплатили расходы на жизнь! Счастье -50`, 'warning');
    }

    if (!gameState.payments.insurancePaid) {
        gameState.happiness = Math.max(70, gameState.happiness - 30);
        addLog(`⚠️ Вы не оплатили страховку! Счастье -30`, 'warning');
    }

    // Проверка на максимальный год
    if (gameState.year >= 100) {
        showNotification('Поздравляем!', 'Вы достигли 100 лет!', 'success');
        setTimeout(() => {
            alert('🏆 ВЫ ДОСТИГЛИ 100 ЛЕТ!\n\nИгра завершена. Вы прошли весь жизненный путь!\n\nПосмотрите вашу пожизненную статистику.');
            showFinalStats();
        }, 1000);
        return;
    }

    // Платеж по кредиту
    if (gameState.loan.amount > 0) {
        if (gameState.cash < gameState.loan.annualPayment) {
            showNotification('Игра окончена', 'Недостаточно денег для выплаты по кредиту!', 'error');
            setTimeout(() => {
                alert('Недостаточно денег для выплаты по кредиту! Игра окончена.');
                resetGame();
            }, 1000);
            return;
        }

        gameState.cash -= gameState.loan.annualPayment;
        gameState.loan.remainingYears--;
        gameState.yearStats.expenses.loan = gameState.loan.annualPayment;
        gameState.lifetimeStats.totalSpent += gameState.loan.annualPayment;

        addLog(`🏦 Выплата по кредиту: $${gameState.loan.annualPayment.toLocaleString()}`);

        if (gameState.loan.remainingYears <= 0) {
            gameState.loan = { amount: 0, years: 0, annualPayment: 0, remainingYears: 0, interestRate: 6 };
            addLog('✅ Кредит полностью погашен!', 'success');
            showNotification('Кредит погашен', 'Кредит полностью погашен!', 'success');
        }
    }

    // РАСЧЁТ ДОХОДА ОТ ИНВЕСТИЦИЙ
    let totalInvestmentReturn = 0;
    let investmentDetails = '';

    Object.keys(gameState.investments).forEach(type => {
        if (gameState.investments[type].amount > 0) {
            let returnRate = gameState.investments[type].annualReturn;
            let returnAmount = gameState.investments[type].amount * (returnRate / 100);

            // Сохраняем доходность для отображения
            gameState.investments[type].lastReturn = returnAmount;

            // Обновляем доходность для акций и крипты
            if (type === 'stock' || type === 'crypto') {
                gameState.investments[type].annualReturn = (Math.random() * (type === 'stock' ? 70 : 250) - (type === 'stock' ? 20 : 50));
                returnRate = gameState.investments[type].annualReturn;
                returnAmount = gameState.investments[type].amount * (returnRate / 100);
            }

            if (returnAmount !== 0) {
                gameState.cash += returnAmount;
                totalInvestmentReturn += returnAmount;
                gameState.yearStats.investmentReturns[type] = returnAmount;
                gameState.lifetimeStats.totalReturn += returnAmount;
                gameState.lifetimeStats.totalEarned += returnAmount;

                const names = {
                    stock: 'Акции',
                    bond: 'Облигации',
                    crypto: 'Криптовалюта',
                    realEstate: 'Недвижимость'
                };

                const emoji = returnAmount > 0 ? '📈' : '📉';
                addLog(`${emoji} ${names[type]}: ${returnRate.toFixed(1)}% ($${Math.round(returnAmount).toLocaleString()})`,
                      returnAmount > 0 ? 'success' : 'warning');

                // Сохраняем детали для модального окна
                investmentDetails += `
                    <div class="investment-result">
                        <span>${names[type]}:</span>
                        <span class="${returnAmount >= 0 ? 'positive' : 'negative'}">
                            ${returnAmount >= 0 ? '+' : ''}$${Math.round(returnAmount).toLocaleString()}
                        </span>
                    </div>
                `;
            }
        }
    });

    gameState.yearStats.income.investments = totalInvestmentReturn;

    // Обновление статистики
    gameState.yearStats.income.total = gameState.yearStats.income.salary +
                                      gameState.yearStats.income.investments +
                                      gameState.yearStats.income.opportunities;

    gameState.yearStats.expenses.total = gameState.yearStats.expenses.living +
                                        gameState.yearStats.expenses.insurance +
                                        gameState.yearStats.expenses.loan +
                                        gameState.yearStats.expenses.child;

    gameState.yearStats.netProfit = gameState.yearStats.income.total - gameState.yearStats.expenses.total;

    // Изменение уровня счастья за год
    let happinessChange = -20; // Базовая деградация

    // Бонусы от имущества
    if (gameState.purchased.car) happinessChange += 10;
    if (gameState.purchased.house) happinessChange += 15;
    if (gameState.purchased.yacht) happinessChange += 20;

    // Бонус от положительного дохода
    if (gameState.yearStats.netProfit > 0) {
        happinessChange += Math.min(20, Math.floor(gameState.yearStats.netProfit / 500));
    }

    // Штраф за убытки
    if (gameState.yearStats.netProfit < 0) {
        happinessChange -= Math.min(20, Math.floor(Math.abs(gameState.yearStats.netProfit) / 300));
    }

    // Бонус за ребенка
    if (gameState.hasChild) {
        happinessChange += 10;
    }

    gameState.happiness = Math.max(70, Math.min(1000, gameState.happiness + happinessChange));

    if (happinessChange !== 0) {
        addLog(`😊 Изменение счастья: ${happinessChange > 0 ? '+' : ''}${happinessChange}`,
              happinessChange > 0 ? 'success' : 'warning');
    }

    // ИНФЛЯЦИЯ 8%
    Object.keys(gameState.prices).forEach(key => {
        gameState.prices[key] = Math.round(gameState.prices[key] * 1.08);
    });

    gameState.livingExpenses = Math.round(gameState.livingExpenses * 1.08);

    // Инфляция зарплаты (только 3% - меньше чем инфляция)
    gameState.salary = Math.round(gameState.salary * 1.03);

    // Сброс одноразовых возможностей
    gameState.purchased.camp = false;

    // Сброс статуса зарплаты
    gameState.salaryReceived = false;

    // Сброс статусов оплаты
    gameState.payments.livingExpensesPaid = false;
    gameState.payments.insurancePaid = false;

    // Сброс статистики года
    gameState.yearStats = {
        income: {salary: 0, investments: 0, opportunities: 0, total: 0},
        expenses: {living: 0, insurance: 0, loan: 0, child: 0, total: 0},
        investmentReturns: {stock: 0, bond: 0, crypto: 0, realEstate: 0, total: 0},
        netProfit: 0
    };

    gameState.year++;

    // Показываем результаты года
    showYearResults(totalInvestmentReturn, investmentDetails);

    // Показываем действия года через 2 секунды
    setTimeout(() => {
        showYearActions();
    }, 2000);
}

// ПОКАЗ РЕЗУЛЬТАТОВ ГОДА
function showYearResults(totalInvestmentReturn, investmentDetails) {
    const modal = document.getElementById('year-result-modal');
    const prevYear = gameState.year - 1;

    document.getElementById('result-year').textContent = prevYear;

    // Заполняем статистику
    const resultStats = document.getElementById('result-stats');
    resultStats.innerHTML = `
        <div class="result-item">
            <span>Остаток денег:</span>
            <span id="result-cash">$${gameState.cash.toLocaleString()}</span>
        </div>
        <div class="result-item">
            <span>Уровень счастья:</span>
            <span id="result-happiness">${gameState.happiness}</span>
        </div>
        <div class="result-item">
            <span>Общие активы:</span>
            <span id="result-assets">$${gameState.portfolio.toLocaleString()}</span>
        </div>
        <div class="result-item">
            <span>Общий доход:</span>
            <span id="result-income">$${gameState.yearStats.income.total.toLocaleString()}</span>
        </div>
        <div class="result-item">
            <span>Общие расходы:</span>
            <span id="result-expenses">$${gameState.yearStats.expenses.total.toLocaleString()}</span>
        </div>
        <div class="result-item">
            <span>Чистая прибыль:</span>
            <span id="result-profit" class="${gameState.yearStats.netProfit >= 0 ? 'positive' : 'negative'}">
                $${gameState.yearStats.netProfit.toLocaleString()}
            </span>
        </div>
        <div class="investment-results">
            <h4>📊 Результаты инвестиций за год:</h4>
            ${investmentDetails || '<p>Нет активных инвестиций</p>'}
            <div class="total-investment">
                <span>Итого по инвестициям:</span>
                <span class="${totalInvestmentReturn >= 0 ? 'positive' : 'negative'}">
                    ${totalInvestmentReturn >= 0 ? '+' : ''}$${Math.round(totalInvestmentReturn).toLocaleString()}
                </span>
            </div>
        </div>
    `;

    showModal('year-result-modal');
}

// ПОКАЗ ДЕТАЛЬНОЙ СТАТИСТИКИ
function showDetailedStats() {
    const statsHTML = `
        <div class="stats-container">
            <h3>📊 ПОДРОБНАЯ СТАТИСТИКА</h3>

            <div class="stats-section">
                <h4><i class="fas fa-calendar"></i> ТЕКУЩИЙ ГОД</h4>
                <div class="stats-grid">
                    <div class="stat-item">
                        <span>Год:</span>
                        <span>${gameState.year}</span>
                    </div>
                    <div class="stat-item">
                        <span>Деньги на счету:</span>
                        <span>$${gameState.cash.toLocaleString()}</span>
                    </div>
                    <div class="stat-item">
                        <span>Общий портфель:</span>
                        <span>$${gameState.portfolio.toLocaleString()}</span>
                    </div>
                    <div class="stat-item">
                        <span>Чистая стоимость:</span>
                        <span>$${(gameState.cash + gameState.portfolio).toLocaleString()}</span>
                    </div>
                </div>
            </div>

            <div class="stats-section">
                <h4><i class="fas fa-chart-line"></i> ИНВЕСТИЦИИ</h4>
                <div class="stats-grid">
                    ${Object.keys(gameState.investments).map(type => {
                        const inv = gameState.investments[type];
                        const names = {
                            stock: 'Акции',
                            bond: 'Облигации',
                            crypto: 'Криптовалюта',
                            realEstate: 'Недвижимость'
                        };
                        const lastReturn = inv.lastReturn || 0;
                        return `
                            <div class="stat-item">
                                <span>${names[type]}:</span>
                                <span>$${inv.amount.toLocaleString()} (${inv.annualReturn.toFixed(1)}%)</span>
                            </div>
                            <div class="stat-item">
                                <span>Доход за год:</span>
                                <span class="${lastReturn >= 0 ? 'positive' : 'negative'}">
                                    ${lastReturn >= 0 ? '+' : ''}$${Math.round(lastReturn).toLocaleString()}
                                </span>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>

            <div class="stats-section">
                <h4><i class="fas fa-history"></i> ПОЖИЗНЕННАЯ СТАТИСТИКА</h4>
                <div class="stats-grid">
                    <div class="stat-item">
                        <span>Всего заработано:</span>
                        <span>$${gameState.lifetimeStats.totalEarned.toLocaleString()}</span>
                    </div>
                    <div class="stat-item">
                        <span>Всего потрачено:</span>
                        <span>$${gameState.lifetimeStats.totalSpent.toLocaleString()}</span>
                    </div>
                    <div class="stat-item">
                        <span>Всего инвестировано:</span>
                        <span>$${gameState.lifetimeStats.totalInvested.toLocaleString()}</span>
                    </div>
                    <div class="stat-item">
                        <span>Доход от инвестиций:</span>
                        <span class="${gameState.lifetimeStats.totalReturn >= 0 ? 'positive' : 'negative'}">
                            ${gameState.lifetimeStats.totalReturn >= 0 ? '+' : ''}$${Math.round(gameState.lifetimeStats.totalReturn).toLocaleString()}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    `;

    const statsModal = document.createElement('div');
    statsModal.className = 'modal';
    statsModal.id = 'stats-modal';
    statsModal.innerHTML = `
        <div class="modal-content large-modal">
            <div class="modal-header">
                <h2><i class="fas fa-chart-bar"></i> Детальная статистика</h2>
                <button class="modal-close">&times;</button>
            </div>
            ${statsHTML}
            <button onclick="document.getElementById('stats-modal').remove()" class="modal-btn">
                <i class="fas fa-times"></i> Закрыть
            </button>
        </div>
    `;

    document.body.appendChild(statsModal);
    statsModal.style.display = 'flex';
}

// ПОКАЗ ФИНАЛЬНОЙ СТАТИСТИКИ
function showFinalStats() {
    const finalHTML = `
        <div class="final-stats">
            <h2><i class="fas fa-trophy"></i> ИГРА ЗАВЕРШЕНА!</h2>
            <p>Вы прожили 100 лет и завершили свой жизненный путь.</p>

            <div class="final-score">
                <h3><i class="fas fa-star"></i> ИТОГОВЫЙ СЧЁТ</h3>
                <div class="score-item">
                    <span>Финальный капитал:</span>
                    <span class="score-value">$${(gameState.cash + gameState.portfolio).toLocaleString()}</span>
                </div>
                <div class="score-item">
                    <span>Всего заработано за жизнь:</span>
                    <span class="score-value">$${gameState.lifetimeStats.totalEarned.toLocaleString()}</span>
                </div>
                <div class="score-item">
                    <span>Доходность инвестиций:</span>
                    <span class="score-value">${gameState.lifetimeStats.totalInvested > 0 ?
                        ((gameState.lifetimeStats.totalReturn / gameState.lifetimeStats.totalInvested) * 100).toFixed(1) : 0}%</span>
                </div>
                <div class="score-item">
                    <span>Финальный уровень счастья:</span>
                    <span class="score-value">${gameState.happiness}/1000</span>
                </div>
            </div>
        </div>
    `;

    const finalModal = document.createElement('div');
    finalModal.className = 'modal';
    finalModal.innerHTML = `
        <div class="modal-content xlarge-modal">
            ${finalHTML}
            <button onclick="resetGame()" class="modal-btn">
                <i class="fas fa-redo"></i> Начать новую игру
            </button>
        </div>
    `;

    document.body.appendChild(finalModal);
    finalModal.style.display = 'flex';
}

// СБРОС ИГРЫ
function resetGame() {
    closeModal('reset-modal');

    // Создаем начальное состояние
    const initialState = {
        year: 1,
        cash: 7000,
        happiness: 700,
        portfolio: 0,
        salary: 2500,
        educationBonus: 0,
        livingExpenses: 2500,
        hasChild: false,
        childYear: 0,
        salaryReceived: false,
        insurance: {
            health: 100,
            car: 0,
            house: 0,
            child: 0
        },
        purchased: {
            car: false,
            house: false,
            yacht: false,
            onlineCourse: false,
            higherEdu: false,
            mba: false,
            realEstate: 0,
            startup: false,
            camp: false,
            beer: false
        },
        investments: {
            stock: {amount: 0, history: [], annualReturn: 0, lastReturn: 0},
            bond: {amount: 0, history: [], annualReturn: 4, lastReturn: 0},
            crypto: {amount: 0, history: [], annualReturn: 0, lastReturn: 0},
            realEstate: {amount: 0, history: [], annualReturn: 13, lastReturn: 0}
        },
        loan: {
            amount: 0,
            years: 0,
            annualPayment: 0,
            remainingYears: 0,
            interestRate: 6
        },
        prices: {
            car: 5000,
            house: 30000,
            yacht: 40000,
            online: 2000,
            higher: 6000,
            mba: 12000,
            realEstate: 30000
        },
        payments: {
            livingExpensesPaid: false,
            insurancePaid: false
        },
        previousStats: {
            cash: 7000,
            portfolio: 0,
            happiness: 700,
            yearIncome: 0,
            yearExpenses: 2500,
            yearBalance: -2500,
            yearHappiness: 700
        },
        yearStats: {
            income: {salary: 0, investments: 0, opportunities: 0, total: 0},
            expenses: {living: 0, insurance: 0, loan: 0, child: 0, total: 0},
            investmentReturns: {stock: 0, bond: 0, crypto: 0, realEstate: 0, total: 0},
            netProfit: 0
        },
        lifetimeStats: {
            totalEarned: 0,
            totalSpent: 0,
            totalInvested: 0,
            totalReturn: 0,
            netWorth: 0
        },
        achievements: {
            millionaire: {progress: 0, completed: false},
            retirement: {progress: 0, completed: false},
            family: {progress: 0, completed: false},
            education: {progress: 0, completed: false}
        }
    };

    // Заменяем состояние игры
    Object.keys(gameState).forEach(key => {
        if (initialState[key] !== undefined) {
            if (typeof initialState[key] === 'object' && initialState[key] !== null && !Array.isArray(initialState[key])) {
                Object.assign(gameState[key], initialState[key]);
            } else {
                gameState[key] = initialState[key];
            }
        }
    });

    // Удаляем сохранение
    localStorage.removeItem('cashflowTeacherGame');

    // Обновляем интерфейс
    initializeInvestments();
    updateUI();
    updateAchievements();

    // Очищаем лог
    const log = document.getElementById('event-log');
    log.innerHTML = '';

    // Добавляем начальные сообщения
    addLog("🎮 Начата новая игра!", 'info');
    addLog("💰 Начальный капитал: $7,000", 'info');
    addLog("🏠 Годовые расходы: $2,500", 'info');

    showNotification('Новая игра', 'Игра успешно сброшена. Удачи!', 'success');
}

// Глобальная функция для установки суммы инвестиций
window.setInvestAmount = function(type, amount) {
    const input = document.getElementById(type + '-amount');
    if (input) {
        input.value = amount;
        input.dispatchEvent(new Event('input'));
    }
};

// Экспорт для отладки
window.gameState = gameState;
window.showDetailedStats = showDetailedStats;
window.showModal = showModal;
window.closeModal = closeModal;









// Список всех хотелок (20 штук)
const ALL_WISHES = [
    { id: 'gift_mom', name: 'Подарок маме', icon: 'fa-gift', cost: { min: 500, max: 1500 }, happiness: 10, special: true },
    { id: 'maldives', name: 'Поездка на Мальдивы', icon: 'fa-umbrella-beach', cost: { min: 5000, max: 10000 }, happiness: 15 },
    { id: 'new_phone', name: 'Новый телефон', icon: 'fa-mobile-alt', cost: { min: 800, max: 1500 }, happiness: 8 },
    { id: 'laptop', name: 'Ноутбук', icon: 'fa-laptop', cost: { min: 1000, max: 3000 }, happiness: 10 },
    { id: 'concert', name: 'Концерт любимой группы', icon: 'fa-music', cost: { min: 300, max: 800 }, happiness: 7 },
    { id: 'restaurant', name: 'Ужин в ресторане', icon: 'fa-utensils', cost: { min: 100, max: 300 }, happiness: 5 },
    { id: 'spa', name: 'День в спа-салоне', icon: 'fa-spa', cost: { min: 200, max: 600 }, happiness: 6 },
    { id: 'books', name: 'Коллекция книг', icon: 'fa-book', cost: { min: 150, max: 500 }, happiness: 4 },
    { id: 'gaming', name: 'Игровая приставка', icon: 'fa-gamepad', cost: { min: 400, max: 800 }, happiness: 8 },
    { id: 'watch', name: 'Наручные часы', icon: 'fa-clock', cost: { min: 300, max: 1200 }, happiness: 6 },
    { id: 'perfume', name: 'Дорогой парфюм', icon: 'fa-wind', cost: { min: 200, max: 600 }, happiness: 5 },
    { id: 'art', name: 'Картина для интерьера', icon: 'fa-palette', cost: { min: 500, max: 2000 }, happiness: 7 },
    { id: 'course', name: 'Онлайн-курс', icon: 'fa-graduation-cap', cost: { min: 300, max: 1000 }, happiness: 5 },
    { id: 'fitness', name: 'Абонемент в спортзал', icon: 'fa-dumbbell', cost: { min: 200, max: 600 }, happiness: 6 },
    { id: 'theater', name: 'Посещение театра', icon: 'fa-theater-masks', cost: { min: 150, max: 400 }, happiness: 4 },
    { id: 'hobby', name: 'Набор для хобби', icon: 'fa-paint-brush', cost: { min: 100, max: 500 }, happiness: 5 },
    { id: 'shopping', name: 'Шоппинг', icon: 'fa-shopping-bag', cost: { min: 400, max: 1200 }, happiness: 7 },
    { id: 'weekend', name: 'Выходные на природе', icon: 'fa-campground', cost: { min: 300, max: 800 }, happiness: 6 },
    { id: 'photo', name: 'Фотосессия', icon: 'fa-camera', cost: { min: 200, max: 700 }, happiness: 5 },
    { id: 'language', name: 'Курсы иностранного языка', icon: 'fa-language', cost: { min: 400, max: 1200 }, happiness: 6 }
];

// Основные данные игры
const gameState = {
    year: 1,
    cash: 7000,
    happiness: 70,
    portfolio: 0,
    salary: 2500,
    educationBonus: 0,
    livingExpenses: 2500,
    hasChild: false,
    childYear: 0,
    salaryReceived: false,
    insurance: {
        health: 100,
        car: 0,
        house: 0,
        child: 0
    },
    purchased: {
        car: false,
        house: false,
        yacht: false,
        onlineCourse: false,
        higherEdu: false,
        mba: false,
        realEstate: 0,
        startup: false,
        camp: false,
        beer: false
    },
    investments: {
        stock: { amount: 0, lastReturn: 0 },
        bond: { amount: 0, lastReturn: 0 },
        crypto: { amount: 0, lastReturn: 0 },
        realEstate: { amount: 0, lastReturn: 0 }
    },
    loan: {
        amount: 0,
        years: 0,
        annualPayment: 0,
        remainingYears: 0,
        interestRate: 6
    },
    prices: {
        car: 5000,
        house: 30000,
        yacht: 40000,
        online: 2000,
        higher: Math.floor(Math.random() * (12000 - 6000 + 1)) + 6000,
        mba: Math.floor(Math.random() * (32000 - 21451 + 1)) + 21451,
        realEstate: 30000
    },
    payments: {
        livingExpensesPaid: false,
        insurancePaid: false
    },
    yearStats: {
        income: { salary: 0, investments: 0, opportunities: 0, total: 0 },
        expenses: { living: 0, insurance: 0, loan: 0, child: 0, total: 0 },
        investmentReturns: { stock: 0, bond: 0, crypto: 0, realEstate: 0, total: 0 },
        netProfit: 0
    },
    lifetimeStats: {
        totalEarned: 0,
        totalSpent: 0,
        totalInvested: 0,
        totalReturn: 0,
        netWorth: 0
    },
    wishes: {
        allWishes: ALL_WISHES,
        currentWishes: [],
        completedWishes: [],
        rejectedWishes: [],
        specialWishes: ['gift_mom']
    },
    gameOver: false
};

// Кэш для DOM элементов для оптимизации
const domCache = {
    elements: {},
    get: function(id) {
        if (!this.elements[id]) {
            this.elements[id] = document.getElementById(id);
        }
        return this.elements[id];
    }
};

// Инициализация игры
document.addEventListener('DOMContentLoaded', function() {
    initGame();
});

// Оптимизированная инициализация
function initGame() {
    loadGameState();
    setupEventListeners();
    updateUI();
    selectWishesForYear();
    renderWishes();
    addLog("🎮 Игра началась! Вы - учитель.", 'info');
    addLog("💰 Начальный капитал: $7,000", 'info');
    addLog("🏠 Годовые расходы: $2,500", 'info');
    addLog("😊 Начальное счастье: 70 (минимум 50)", 'info');
}

// Оптимизированная загрузка состояния игры
function loadGameState() {
    const saved = localStorage.getItem('cashflowTeacherGame');
    if (saved) {
        try {
            const loaded = JSON.parse(saved);

            // Восстанавливаем только основные поля
            const fieldsToRestore = [
                'year', 'cash', 'happiness', 'portfolio', 'salary', 'educationBonus',
                'livingExpenses', 'hasChild', 'childYear', 'salaryReceived',
                'insurance', 'purchased', 'investments', 'loan', 'prices',
                'payments', 'yearStats', 'lifetimeStats', 'wishes', 'gameOver'
            ];

            fieldsToRestore.forEach(field => {
                if (loaded[field] !== undefined) {
                    if (typeof gameState[field] === 'object' && gameState[field] !== null) {
                        Object.assign(gameState[field], loaded[field]);
                    } else {
                        gameState[field] = loaded[field];
                    }
                }
            });

            showNotification('Игра загружена', 'Игра успешно загружена из сохранения', 'success');
        } catch (e) {
            console.error('Ошибка загрузки игры:', e);
            showNotification('Ошибка загрузки', 'Не удалось загрузить сохранение', 'error');
        }
    }
}

// Оптимизированное сохранение состояния игры
function saveGameState() {
    try {
        // Сохраняем только необходимые данные
        const saveData = {
            year: gameState.year,
            cash: gameState.cash,
            happiness: gameState.happiness,
            portfolio: gameState.portfolio,
            salary: gameState.salary,
            educationBonus: gameState.educationBonus,
            livingExpenses: gameState.livingExpenses,
            hasChild: gameState.hasChild,
            childYear: gameState.childYear,
            salaryReceived: gameState.salaryReceived,
            insurance: gameState.insurance,
            purchased: gameState.purchased,
            investments: gameState.investments,
            loan: gameState.loan,
            prices: gameState.prices,
            payments: gameState.payments,
            yearStats: gameState.yearStats,
            lifetimeStats: gameState.lifetimeStats,
            wishes: gameState.wishes,
            gameOver: gameState.gameOver
        };

        localStorage.setItem('cashflowTeacherGame', JSON.stringify(saveData));
        showNotification('Игра сохранена', 'Ваш прогресс успешно сохранен', 'success');
    } catch (e) {
        console.error('Ошибка сохранения игры:', e);
        showNotification('Ошибка сохранения', 'Не удалось сохранить игру', 'error');
    }
}

// Показать уведомление
function showNotification(title, message, type = 'info') {
    if (gameState.gameOver) return;

    const container = domCache.get('notification-container');
    if (!container) return;

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;

    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'warning') icon = 'fa-exclamation-triangle';
    if (type === 'error') icon = 'fa-times-circle';

    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <div class="notification-content">
            <div class="notification-title">${title}</div>
            <div class="notification-message">${message}</div>
        </div>
    `;

    container.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Оптимизированная функция выбора хотелок
function selectWishesForYear() {
    // Очищаем только currentWishes, сохраняя историю
    gameState.wishes.currentWishes = [];

    // Используем более эффективный алгоритм выбора
    const availableWishes = [...ALL_WISHES];

    // Перемешиваем массив
    for (let i = availableWishes.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [availableWishes[i], availableWishes[j]] = [availableWishes[j], availableWishes[i]];
    }

    // Фильтруем выполненные и отклоненные хотелки
    const filteredWishes = availableWishes.filter(wish =>
        !gameState.wishes.completedWishes.includes(wish.id) &&
        !gameState.wishes.rejectedWishes.includes(wish.id)
    );

    // Выбираем первые 3 подходящих хотелки
    for (let i = 0; i < Math.min(3, filteredWishes.length); i++) {
        const selectedWish = { ...filteredWishes[i] };

        // Генерируем случайную стоимость
        selectedWish.randomCost = Math.floor(Math.random() *
            (selectedWish.cost.max - selectedWish.cost.min + 1)) + selectedWish.cost.min;

        // Генерируем случайное счастье
        const happinessVariation = Math.floor(Math.random() * (selectedWish.happiness * 0.4 + 1)) -
            selectedWish.happiness * 0.2;
        selectedWish.randomHappiness = Math.max(1, selectedWish.happiness + happinessVariation);

        selectedWish.status = 'pending';
        selectedWish.isSpecial = selectedWish.special || false;

        gameState.wishes.currentWishes.push(selectedWish);
    }

    // Обязательно включаем подарок маме, если он еще не был выполнен
    const hasGiftForMom = gameState.wishes.currentWishes.find(w => w.id === 'gift_mom');
    const momGiftCompleted = gameState.wishes.completedWishes.includes('gift_mom');

    if (!hasGiftForMom && !momGiftCompleted) {
        const momWish = ALL_WISHES.find(w => w.id === 'gift_mom');
        if (momWish) {
            const momWishCopy = { ...momWish };
            momWishCopy.randomCost = Math.floor(Math.random() * (1500 - 500 + 1)) + 500;
            momWishCopy.randomHappiness = 10;
            momWishCopy.status = 'pending';
            momWishCopy.isSpecial = true;

            // Заменяем первую хотелку, если есть место, иначе добавляем
            if (gameState.wishes.currentWishes.length > 0) {
                gameState.wishes.currentWishes[0] = momWishCopy;
            } else {
                gameState.wishes.currentWishes.push(momWishCopy);
            }
        }
    }
}

// Оптимизированная отрисовка хотелок
function renderWishes() {
    const container = domCache.get('wishes-container');
    if (!container) return;

    // Используем DocumentFragment для оптимизации
    const fragment = document.createDocumentFragment();
    let completedCount = 0;

    gameState.wishes.currentWishes.forEach((wish, index) => {
        const wishCard = document.createElement('div');
        wishCard.className = `wish-card ${wish.status === 'fulfilled' ? 'fulfilled' : ''} ${wish.status === 'rejected' ? 'rejected' : ''} ${wish.isSpecial ? 'special' : ''}`;

        const statusText = wish.status === 'fulfilled' ? '✅ Выполнено' :
                          wish.status === 'rejected' ? '❌ Отклонено' : '⏳ Ожидает решения';

        wishCard.innerHTML = `
            <div class="wish-header">
                <div class="wish-title">
                    <i class="fas ${wish.icon} wish-icon"></i>
                    <h4>${wish.name}</h4>
                </div>
                <div class="wish-price">$${wish.randomCost.toLocaleString()}</div>
            </div>
            <div class="wish-details">
                <p><i class="fas fa-info-circle"></i> Стоимость: $${wish.randomCost.toLocaleString()}</p>
                <p><i class="fas fa-smile"></i> Влияние на счастье:
                    <span class="happiness-effect ${wish.randomHappiness >= 0 ? 'positive' : 'negative'}">
                        <i class="fas fa-${wish.randomHappiness >= 0 ? 'plus' : 'minus'}"></i>
                        ${Math.abs(wish.randomHappiness)}
                    </span>
                </p>
                ${wish.isSpecial ? '<p><i class="fas fa-exclamation-triangle"></i> Особое желание: штраф за невыполнение!</p>' : ''}
            </div>
            ${wish.status === 'pending' ? `
                <div class="wish-controls">
                    <button class="wish-btn fulfill" data-index="${index}" ${gameState.cash < wish.randomCost ? 'disabled' : ''}>
                        <i class="fas fa-check"></i> Выполнить ($${wish.randomCost.toLocaleString()})
                    </button>
                    <button class="wish-btn reject" data-index="${index}">
                        <i class="fas fa-times"></i> Отказаться
                    </button>
                </div>
            ` : `
                <div class="wish-status ${wish.status === 'fulfilled' ? 'fulfilled' : 'rejected'}">
                    <i class="fas fa-${wish.status === 'fulfilled' ? 'check-circle' : 'times-circle'}"></i>
                    ${statusText}
                </div>
            `}
        `;

        fragment.appendChild(wishCard);
        if (wish.status !== 'pending') completedCount++;
    });

    // Очищаем и добавляем фрагмент
    container.innerHTML = '';
    container.appendChild(fragment);

    // Обновляем счетчик
    const wishesCompletedEl = domCache.get('wishes-completed');
    if (wishesCompletedEl) {
        wishesCompletedEl.textContent = `${completedCount}/3`;
    }

    // Добавляем обработчики событий
    attachWishEventListeners();
    updateNextYearButton();
}

// Функция для привязки обработчиков событий к хотелкам
function attachWishEventListeners() {
    const container = domCache.get('wishes-container');
    if (!container) return;

    container.querySelectorAll('.fulfill').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            fulfillWish(index);
        });
    });

    container.querySelectorAll('.reject').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            rejectWish(index);
        });
    });
}

// Функция выполнения хотелки
function fulfillWish(index) {
    if (index >= gameState.wishes.currentWishes.length) return;

    const wish = gameState.wishes.currentWishes[index];

    if (gameState.cash < wish.randomCost) {
        showNotification('Недостаточно денег', `Нужно: $${wish.randomCost}, имеется: $${gameState.cash}`, 'warning');
        return;
    }

    gameState.cash -= wish.randomCost;
    gameState.happiness += wish.randomHappiness; // ПРАВИЛЬНО: счастье прибавляется при выполнении
    gameState.lifetimeStats.totalSpent += wish.randomCost;
    wish.status = 'fulfilled';

    if (!gameState.wishes.completedWishes.includes(wish.id)) {
        gameState.wishes.completedWishes.push(wish.id);
    }

    addLog(`🎁 Выполнили хотелку: "${wish.name}" за $${wish.randomCost.toLocaleString()}. Счастье +${wish.randomHappiness}`, 'success');
    showNotification('Хотелка выполнена', `Выполнено: ${wish.name}. Счастье +${wish.randomHappiness}`, 'success');

    updateUI();
    renderWishes();
}

// Функция отказа от хотелки
function rejectWish(index) {
    if (index >= gameState.wishes.currentWishes.length) return;

    const wish = gameState.wishes.currentWishes[index];

    // Проверяем, не был ли уже решен
    if (wish.status !== 'pending') return;

    wish.status = 'rejected';

    if (!gameState.wishes.rejectedWishes.includes(wish.id)) {
        gameState.wishes.rejectedWishes.push(wish.id);
    }

    // ПРАВИЛЬНО: счастье списывается при отказе
    if (wish.id === 'gift_mom') {
        gameState.happiness -= 10; // Штраф за отказ от особой хотелки
        addLog(`❌ Отказались от подарка маме! Счастье -10`, 'warning');
        showNotification('Штраф!', 'Отказ от подарка маме уменьшает счастье на 10', 'error');
    } else {
        gameState.happiness -= 3; // Штраф за отказ от обычной хотелки
        addLog(`❌ Отказались от хотелки: "${wish.name}". Счастье -3`, 'warning');
    }

    updateUI();
    renderWishes();
}

// Проверка возможности завершения года
function updateNextYearButton() {
    const nextYearBtn = domCache.get('next-year-btn');
    if (!nextYearBtn) return;

    // Проверяем, все ли хотелки решены
    const allWishesDecided = gameState.wishes.currentWishes.length === 0 ||
        gameState.wishes.currentWishes.every(wish =>
            wish.status === 'fulfilled' || wish.status === 'rejected');

    // Проверяем оплату обязательных расходов
    const expensesPaid = gameState.payments.livingExpensesPaid && gameState.payments.insurancePaid;

    nextYearBtn.disabled = !allWishesDecided || !expensesPaid;

    let tooltip = '';
    if (!allWishesDecided) {
        tooltip = 'Не все хотелки решены';
    } else if (!expensesPaid) {
        tooltip = 'Не все обязательные расходы оплачены';
    }

    nextYearBtn.title = tooltip;

    if (nextYearBtn.disabled) {
        nextYearBtn.innerHTML = '<i class="fas fa-lock"></i> Завершить год <span id="current-year-display">' + gameState.year + '</span>';
        nextYearBtn.classList.add('disabled');
    } else {
        nextYearBtn.innerHTML = '<i class="fas fa-forward"></i> Завершить год <span id="current-year-display">' + gameState.year + '</span>';
        nextYearBtn.classList.remove('disabled');
    }
}

// Оптимизированная настройка обработчиков событий
function setupEventListeners() {
    // Основные кнопки
    const nextYearBtn = domCache.get('next-year-btn');
    if (nextYearBtn) nextYearBtn.addEventListener('click', completeYear);

    const resetGameBtn = domCache.get('reset-game-btn');
    if (resetGameBtn) resetGameBtn.addEventListener('click', () => showModal('reset-modal'));

    const confirmResetBtn = domCache.get('confirm-reset-btn');
    if (confirmResetBtn) confirmResetBtn.addEventListener('click', resetGame);

    // Делегирование событий для динамических элементов
    document.addEventListener('click', function(event) {
        const target = event.target;

        // Обработка хотелок через делегирование
        if (target.closest('.fulfill')) {
            const index = parseInt(target.closest('.fulfill').dataset.index);
            fulfillWish(index);
        }

        if (target.closest('.reject')) {
            const index = parseInt(target.closest('.reject').dataset.index);
            rejectWish(index);
        }

        // Обработка образования
        if (target.closest('.edu-btn')) {
            const card = target.closest('.education-card');
            if (card) {
                const type = card.dataset.type;
                buyEducation(type);
            }
        }

        // Обработка магазина
        if (target.closest('.shop-btn')) {
            const item = target.closest('.shop-item');
            if (item) {
                const type = item.dataset.type;
                buyItem(type);
            }
        }

        // Обработка возможностей (ИСПРАВЛЕНО!)
        if (target.closest('.opp-btn')) {
            const btn = target.closest('.opp-btn');
            const cost = parseInt(btn.dataset.cost) || 0;
            const card = target.closest('.opportunity-card');
            if (card) {
                const title = card.querySelector('h4').textContent;
                investInOpportunity(title, cost);
            }
        }

        // Закрытие модальных окон
        if (target.classList.contains('modal-close') || target.classList.contains('modal-btn')) {
            const modal = target.closest('.modal');
            if (modal) modal.style.display = 'none';
        }
    });

    // Клик вне модального окна
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    });

    // Кредит
    const takeLoanBtn = domCache.get('take-loan-btn');
    if (takeLoanBtn) takeLoanBtn.addEventListener('click', takeLoan);

    // Инвестиции
    document.querySelectorAll('.invest-add-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const type = this.dataset.type;
            let amount = 0;
            if (type === 'realEstate') {
                amount = gameState.prices.realEstate;
            } else {
                const input = domCache.get(`${type}-amount`);
                amount = input ? parseInt(input.value) || 0 : 0;
            }
            if (amount > 0) addInvestment(type, amount);
        });
    });

    document.querySelectorAll('.invest-withdraw-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const type = this.dataset.type;
            let amount = 0;
            if (type === 'realEstate') {
                amount = gameState.prices.realEstate;
            } else {
                const input = domCache.get(`${type}-amount`);
                amount = input ? parseInt(input.value) || 0 : 0;
            }
            if (amount > 0) withdrawInvestment(type, amount);
        });
    });

    document.querySelectorAll('.invest-withdraw-all-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const type = this.dataset.type;
            withdrawInvestment(type, 'all');
        });
    });

    // Обработчики для полей ввода инвестиций
    ['stock', 'bond', 'crypto'].forEach(type => {
        const input = domCache.get(`${type}-amount`);
        if (input) input.addEventListener('input', updateButtonStates);
    });

    // Быстрые действия
    const payAllBtn = domCache.get('pay-all-btn');
    if (payAllBtn) payAllBtn.addEventListener('click', payAllExpenses);

    const collectIncomeBtn = domCache.get('collect-income-btn');
    if (collectIncomeBtn) collectIncomeBtn.addEventListener('click', collectAllIncome);

    const checkStatusBtn = domCache.get('check-status-btn');
    if (checkStatusBtn) checkStatusBtn.addEventListener('click', showDetailedStats);

    const saveGameBtn = domCache.get('save-game-btn');
    if (saveGameBtn) saveGameBtn.addEventListener('click', saveGameState);

    const loadGameBtn = domCache.get('load-game-btn');
    if (loadGameBtn) {
        loadGameBtn.addEventListener('click', () => {
            loadGameState();
            updateUI();
            renderWishes();
            addLog("Игра загружена из сохранения", 'info');
        });
    }

    const clearLogBtn = domCache.get('clear-log-btn');
    if (clearLogBtn) clearLogBtn.addEventListener('click', clearLog);

    const depositAllBtn = domCache.get('deposit-all-btn');
    if (depositAllBtn) depositAllBtn.addEventListener('click', depositAllMoney);

    const payLivingBtn = domCache.get('pay-living-btn');
    if (payLivingBtn) payLivingBtn.addEventListener('click', payLivingExpenses);

    const payInsuranceBtn = domCache.get('pay-insurance-btn');
    if (payInsuranceBtn) payInsuranceBtn.addEventListener('click', payInsurance);

    const continueGameBtn = domCache.get('continue-game-btn');
    if (continueGameBtn) {
        continueGameBtn.addEventListener('click', () => {
            closeModal('year-result-modal');
        });
    }
}

// Показать модальное окно
function showModal(modalId) {
    const modal = domCache.get(modalId);
    if (modal) {
        if (modalId === 'reset-modal') {
            const resetYear = domCache.get('reset-year');
            const resetCash = domCache.get('reset-cash');
            const resetHappiness = domCache.get('reset-happiness');

            if (resetYear) resetYear.textContent = gameState.year;
            if (resetCash) resetCash.textContent = gameState.cash.toLocaleString();
            if (resetHappiness) resetHappiness.textContent = gameState.happiness;
        }
        modal.style.display = 'flex';
    }
}

// Закрыть модальное окно
function closeModal(modalId) {
    const modal = domCache.get(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Оптимизированное обновление интерфейса
function updateUI() {
    // Проверка на конец игры
    if (checkGameOver()) return;

    // Основные показатели
    const currentYearEl = domCache.get('current-year');
    if (currentYearEl) currentYearEl.textContent = gameState.year;

    const currentYearDisplayEl = domCache.get('current-year-display');
    if (currentYearDisplayEl) currentYearDisplayEl.textContent = gameState.year;

    // Деньги
    const cashAmountEl = domCache.get('cash-amount');
    if (cashAmountEl) cashAmountEl.textContent = `$${gameState.cash.toLocaleString()}`;

    // Портфель
    const totalPortfolio = gameState.investments.stock.amount + gameState.investments.bond.amount +
                        gameState.investments.crypto.amount + gameState.investments.realEstate.amount;
    gameState.portfolio = totalPortfolio;

    const portfolioValueEl = domCache.get('portfolio-value');
    if (portfolioValueEl) portfolioValueEl.textContent = `$${gameState.portfolio.toLocaleString()}`;

    // Счастье
    const happinessLevelEl = domCache.get('happiness-level');
    if (happinessLevelEl) happinessLevelEl.textContent = gameState.happiness;

    const happinessPercent = Math.min(100, Math.max(0, (gameState.happiness / 100) * 100));
    const happinessFill = domCache.get('happiness-fill');
    if (happinessFill) {
        happinessFill.style.width = `${happinessPercent}%`;

        // Цвет полоски счастья
        if (gameState.happiness < 50) {
            happinessFill.style.background = '#f87171';
        } else if (gameState.happiness < 60) {
            happinessFill.style.background = '#fbbf24';
        } else if (gameState.happiness < 80) {
            happinessFill.style.background = '#fbbf24';
        } else {
            happinessFill.style.background = '#4ade80';
        }
    }

    const happinessPercentEl = domCache.get('happiness-percent');
    if (happinessPercentEl) happinessPercentEl.textContent = `${Math.round(happinessPercent)}%`;

    // Статус зарплаты
    const salaryStatus = domCache.get('salary-status');
    const salaryStatusText = domCache.get('salary-status-text');

    if (salaryStatus && salaryStatusText) {
        if (gameState.salaryReceived) {
            salaryStatus.className = 'salary-status received';
            salaryStatusText.textContent = 'Получена';
        } else {
            salaryStatus.className = 'salary-status available';
            salaryStatusText.textContent = 'Доступна';
        }
    }

    // Расходы на жизнь
    const livingExpensesEl = domCache.get('living-expenses');
    if (livingExpensesEl) livingExpensesEl.textContent = `$${gameState.livingExpenses.toLocaleString()}`;

    // Страхование
    const totalInsurance = gameState.insurance.health + gameState.insurance.car +
                        gameState.insurance.house + gameState.insurance.child;
    const totalInsuranceEl = domCache.get('total-insurance');
    if (totalInsuranceEl) totalInsuranceEl.textContent = `$${totalInsurance}`;

    // Статусы оплаты
    const livingStatus = domCache.get('living-expenses-status');
    const insuranceStatus = domCache.get('insurance-status');

    if (livingStatus) {
        livingStatus.textContent = gameState.payments.livingExpensesPaid ? '✅ Оплачено' : '❌ Не оплачено';
        livingStatus.className = gameState.payments.livingExpensesPaid ? 'payment-status paid' : 'payment-status';
    }

    if (insuranceStatus) {
        insuranceStatus.textContent = gameState.payments.insurancePaid ? '✅ Оплачено' : '❌ Не оплачено';
        insuranceStatus.className = gameState.payments.insurancePaid ? 'payment-status paid' : 'payment-status';
    }

    // Кнопка оплаты расходов
    const payLivingBtn = domCache.get('pay-living-btn');
    if (payLivingBtn) {
        payLivingBtn.innerHTML = `<i class="fas fa-money-bill"></i> Оплатить расходы ($${gameState.livingExpenses.toLocaleString()})`;
    }

    // Страхование ребенка
    const childInsuranceCard = domCache.get('child-insurance');
    if (childInsuranceCard) {
        if (gameState.hasChild) {
            childInsuranceCard.style.display = 'flex';
            const costEl = childInsuranceCard.querySelector('.insurance-cost');
            if (costEl) costEl.textContent = '$400/год';
            childInsuranceCard.classList.add('active');
        } else {
            childInsuranceCard.style.display = 'none';
        }
    }

    // Образование
    updateEducationUI();

    // Магазин
    updateShopUI();

    // Кредит
    updateLoanUI();

    // Инвестиции
    updateInvestmentsUI();

    // Возможности
    updateOpportunitiesUI();

    // Статистика
    updateStatsUI();

    // Кнопки
    updateButtonStates();

    // Обновляем статус хотелок
    updateNextYearButton();

    // Сохраняем игру
    saveGameState();
}

// Проверка на конец игры
function checkGameOver() {
    if (gameState.happiness < 50 && !gameState.gameOver) {
        gameState.gameOver = true;
        showNotification('Игра окончена!', 'Ваш уровень счастья упал ниже 50!', 'error');

        // Показываем экран конца игры
        setTimeout(() => {
            const gameOverScreen = document.createElement('div');
            gameOverScreen.className = 'game-over';
            gameOverScreen.innerHTML = `
                <div class="game-over-content">
                    <h2>ВЫ ПРОИГРАЛИ!</h2>
                    <p>Ваш уровень счастья упал ниже 50.<br>Забота о себе так же важна, как и финансы!</p>
                    <div class="game-over-stats">
                        <div class="game-over-stat">
                            <span>Достигнутый год:</span>
                            <span>${gameState.year}</span>
                        </div>
                        <div class="game-over-stat">
                            <span>Финальный капитал:</span>
                            <span>$${gameState.cash.toLocaleString()}</span>
                        </div>
                        <div class="game-over-stat">
                            <span>Общие активы:</span>
                            <span>$${gameState.portfolio.toLocaleString()}</span>
                        </div>
                        <div class="game-over-stat">
                            <span>Уровень счастья:</span>
                            <span>${gameState.happiness}</span>
                        </div>
                    </div>
                    <button class="game-over-btn" onclick="resetGame()">
                        <i class="fas fa-redo"></i> Новая игра
                    </button>
                </div>
            `;
            document.body.appendChild(gameOverScreen);
        }, 1000);
        return true;
    }
    return false;
}

// Обновление UI образования
function updateEducationUI() {
    const totalSalary = gameState.salary * (1 + gameState.educationBonus / 100);
    const currentSalaryEl = domCache.get('current-salary');
    if (currentSalaryEl) currentSalaryEl.textContent = `$${Math.round(totalSalary).toLocaleString()}`;

    const educationBonusEl = domCache.get('education-bonus');
    if (educationBonusEl) educationBonusEl.textContent = `${gameState.educationBonus}%`;

    // Цены
    const onlinePriceEl = domCache.get('online-price');
    if (onlinePriceEl) onlinePriceEl.textContent = `$${gameState.prices.online.toLocaleString()}`;

    const higherPriceEl = domCache.get('higher-price');
    if (higherPriceEl) higherPriceEl.textContent = `$${gameState.prices.higher.toLocaleString()}`;

    const mbaPriceEl = domCache.get('mba-price');
    if (mbaPriceEl) mbaPriceEl.textContent = `$${gameState.prices.mba.toLocaleString()}`;

    // Статусы
    const onlineStatusEl = domCache.get('online-status');
    if (onlineStatusEl) onlineStatusEl.textContent = gameState.purchased.onlineCourse ? '✅ Куплено' : 'Не куплено';

    const higherStatusEl = domCache.get('higher-status');
    if (higherStatusEl) higherStatusEl.textContent = gameState.purchased.higherEdu ? '✅ Куплено' : 'Не куплено';

    const mbaStatusEl = domCache.get('mba-status');
    if (mbaStatusEl) mbaStatusEl.textContent = gameState.purchased.mba ? '✅ Куплено' : 'Не куплено';

    // Обновляем цену MBA на кнопке
    const mbaBtn = document.querySelector('.education-card[data-type="mba"] .buy-btn');
    if (mbaBtn) {
        mbaBtn.dataset.cost = gameState.prices.mba;
        mbaBtn.innerHTML = `<i class="fas fa-graduation-cap"></i> Купить ($${gameState.prices.mba.toLocaleString()})`;
    }
}

// Обновление UI магазина
function updateShopUI() {
    const carPriceEl = domCache.get('car-price');
    if (carPriceEl) carPriceEl.textContent = `$${gameState.prices.car.toLocaleString()}`;

    const housePriceEl = domCache.get('house-price');
    if (housePriceEl) housePriceEl.textContent = `$${gameState.prices.house.toLocaleString()}`;

    const yachtPriceEl = domCache.get('yacht-price');
    if (yachtPriceEl) yachtPriceEl.textContent = `$${gameState.prices.yacht.toLocaleString()}`;

    const carStatusEl = domCache.get('car-status');
    if (carStatusEl) carStatusEl.textContent = gameState.purchased.car ? '✅ Куплено' : 'Не куплено';

    const houseStatusEl = domCache.get('house-status');
    if (houseStatusEl) houseStatusEl.textContent = gameState.purchased.house ? '✅ Куплено' : 'Не куплено';

    const yachtStatusEl = domCache.get('yacht-status');
    if (yachtStatusEl) yachtStatusEl.textContent = gameState.purchased.yacht ? '✅ Куплено' : 'Не куплено';

    // Страхование
    const carInsuranceCard = domCache.get('car-insurance');
    const houseInsuranceCard = domCache.get('house-insurance');

    if (carInsuranceCard) {
        if (gameState.purchased.car) {
            carInsuranceCard.classList.add('active');
            const statusEl = carInsuranceCard.querySelector('.insurance-status');
            if (statusEl) statusEl.textContent = 'Активно';
            gameState.insurance.car = 200;
        } else {
            carInsuranceCard.classList.remove('active');
            const statusEl = carInsuranceCard.querySelector('.insurance-status');
            if (statusEl) statusEl.textContent = 'Не куплено';
            gameState.insurance.car = 0;
        }
    }

    if (houseInsuranceCard) {
        if (gameState.purchased.house) {
            houseInsuranceCard.classList.add('active');
            const statusEl = houseInsuranceCard.querySelector('.insurance-status');
            if (statusEl) statusEl.textContent = 'Активно';
            gameState.insurance.house = 300;
        } else {
            houseInsuranceCard.classList.remove('active');
            const statusEl = houseInsuranceCard.querySelector('.insurance-status');
            if (statusEl) statusEl.textContent = 'Не куплено';
            gameState.insurance.house = 0;
        }
    }
}

// Обновление UI кредита
function updateLoanUI() {
    const loanInfo = domCache.get('current-loan');
    if (loanInfo) {
        if (gameState.loan.amount > 0) {
            loanInfo.innerHTML = `
                <h4><i class="fas fa-file-invoice-dollar"></i> Текущий кредит</h4>
                <div class="loan-details">
                    <p><span>Сумма:</span> $${gameState.loan.amount.toLocaleString()}</p>
                    <p><span>Ежегодный платёж:</span> $${gameState.loan.annualPayment.toLocaleString()}</p>
                    <p><span>Осталось лет:</span> ${gameState.loan.remainingYears}</p>
                </div>
            `;
        } else {
            loanInfo.innerHTML = '<p>Нет активных кредитов</p>';
        }
    }
}

// Обновление UI инвестиций
function updateInvestmentsUI() {
    // Суммы
    const stockInvestedEl = domCache.get('stock-invested');
    if (stockInvestedEl) stockInvestedEl.textContent = gameState.investments.stock.amount.toLocaleString();

    const bondInvestedEl = domCache.get('bond-invested');
    if (bondInvestedEl) bondInvestedEl.textContent = gameState.investments.bond.amount.toLocaleString();

    const cryptoInvestedEl = domCache.get('crypto-invested');
    if (cryptoInvestedEl) cryptoInvestedEl.textContent = gameState.investments.crypto.amount.toLocaleString();

    const realestateOwnedEl = domCache.get('realestate-owned');
    if (realestateOwnedEl) realestateOwnedEl.textContent = gameState.purchased.realEstate;

    // Цена недвижимости
    const realestatePriceEl = domCache.get('realestate-price');
    if (realestatePriceEl) realestatePriceEl.textContent = `$${gameState.prices.realEstate.toLocaleString()}`;
}

// Обновление UI возможностей
function updateOpportunitiesUI() {
    const startupStatusEl = domCache.get('startup-status');
    if (startupStatusEl) startupStatusEl.textContent = gameState.purchased.startup ? '✅ Инвестировано' : 'Доступно';

    const campStatusEl = domCache.get('camp-status');
    if (campStatusEl) campStatusEl.textContent = gameState.purchased.camp ? '✅ Реализовано' : 'Доступно';

    const beerStatusEl = domCache.get('beer-status');
    if (beerStatusEl) beerStatusEl.textContent = gameState.purchased.beer ? '✅ Инвестировано' : 'Доступно';

    // Обновляем кнопки возможностей
    document.querySelectorAll('.opportunity-card').forEach(card => {
        const btn = card.querySelector('.opp-btn');
        const title = card.querySelector('h4').textContent;
        const cost = parseInt(btn.dataset.cost) || 0;

        let purchased = false;
        if (title.includes('стартап')) purchased = gameState.purchased.startup;
        if (title.includes('лагерь')) purchased = gameState.purchased.camp;
        if (title.includes('Пивной')) purchased = gameState.purchased.beer;

        if (btn) {
            btn.disabled = purchased || gameState.cash < cost;
            btn.innerHTML = purchased ?
                '<i class="fas fa-check"></i> Куплено' :
                gameState.cash < cost ?
                    `<i class="fas fa-times"></i> Недостаточно ($${cost.toLocaleString()})` :
                    `<i class="fas fa-shopping-cart"></i> Купить ($${cost.toLocaleString()})`;
        }
    });
}

// Обновление статистики
function updateStatsUI() {
    const yearIncome = gameState.yearStats.income.total;
    const yearExpenses = gameState.yearStats.expenses.total;
    const yearBalance = gameState.yearStats.netProfit;

    const yearIncomeEl = domCache.get('year-income');
    if (yearIncomeEl) yearIncomeEl.textContent = `$${yearIncome.toLocaleString()}`;

    const yearExpensesEl = domCache.get('year-expenses');
    if (yearExpensesEl) yearExpensesEl.textContent = `$${yearExpenses.toLocaleString()}`;

    const yearBalanceEl = domCache.get('year-balance');
    if (yearBalanceEl) {
        yearBalanceEl.textContent = yearBalance >= 0 ? `$${yearBalance.toLocaleString()}` : `-$${Math.abs(yearBalance).toLocaleString()}`;
        yearBalanceEl.className = yearBalance >= 0 ? 'positive' : 'negative';
    }

    const yearHappinessEl = domCache.get('year-happiness');
    if (yearHappinessEl) yearHappinessEl.textContent = gameState.happiness;

    const yearNetProfitEl = domCache.get('year-net-profit');
    if (yearNetProfitEl) {
        yearNetProfitEl.textContent = yearBalance >= 0 ? `$${yearBalance.toLocaleString()}` : `-$${Math.abs(yearBalance).toLocaleString()}`;
        yearNetProfitEl.className = yearBalance >= 0 ? 'positive' : 'negative';
    }
}

// Оптимизированное обновление состояния кнопок
function updateButtonStates() {
    if (gameState.gameOver) {
        document.querySelectorAll('button').forEach(btn => {
            btn.disabled = true;
        });
        return;
    }

    // Образование
    document.querySelectorAll('.edu-btn').forEach(btn => {
        const cost = parseInt(btn.dataset.cost) || 0;
        const card = btn.closest('.education-card');
        if (!card) return;

        const type = card.dataset.type;
        let purchased = false;

        switch (type) {
            case 'online': purchased = gameState.purchased.onlineCourse; break;
            case 'higher': purchased = gameState.purchased.higherEdu; break;
            case 'mba': purchased = gameState.purchased.mba; break;
        }

        btn.disabled = purchased || gameState.cash < cost;
        btn.innerHTML = purchased ?
            '<i class="fas fa-check"></i> Куплено' :
            gameState.cash < cost ?
                `<i class="fas fa-times"></i> Недостаточно ($${cost.toLocaleString()})` :
                `<i class="fas fa-graduation-cap"></i> Купить ($${cost.toLocaleString()})`;
    });

    // Магазин
    document.querySelectorAll('.shop-btn').forEach(btn => {
        const cost = parseInt(btn.dataset.cost) || 0;
        const item = btn.closest('.shop-item');
        if (!item) return;

        const type = item.dataset.type;
        let purchased = false;

        switch (type) {
            case 'car': purchased = gameState.purchased.car; break;
            case 'house': purchased = gameState.purchased.house; break;
            case 'yacht': purchased = gameState.purchased.yacht; break;
        }

        btn.disabled = purchased || gameState.cash < cost;
        btn.innerHTML = purchased ?
            '<i class="fas fa-check"></i> Куплено' :
            gameState.cash < cost ?
                `<i class="fas fa-times"></i> Недостаточно ($${cost.toLocaleString()})` :
                `<i class="fas fa-shopping-cart"></i> Купить ($${cost.toLocaleString()})`;
    });

    // Кредит
    const loanAmountInput = domCache.get('loan-amount');
    const loanAmount = loanAmountInput ? parseInt(loanAmountInput.value) || 0 : 0;
    const takeLoanBtn = domCache.get('take-loan-btn');

    if (takeLoanBtn) {
        takeLoanBtn.disabled = gameState.loan.amount > 0 || loanAmount < 1000 || loanAmount > 15000;
    }

    // Инвестиции
    document.querySelectorAll('.invest-add-btn').forEach(btn => {
        const type = btn.dataset.type;
        const input = domCache.get(`${type}-amount`);
        const amount = input ? parseInt(input.value) || 0 : 0;

        if (type === 'realEstate') {
            btn.disabled = gameState.cash < gameState.prices.realEstate;
        } else {
            btn.disabled = amount <= 0 || gameState.cash < amount;
        }
    });

    document.querySelectorAll('.invest-withdraw-btn').forEach(btn => {
        const type = btn.dataset.type;
        const input = domCache.get(`${type}-amount`);
        const amount = input ? parseInt(input.value) || 0 : 0;
        const invested = gameState.investments[type].amount;

        if (type === 'realEstate') {
            btn.disabled = gameState.purchased.realEstate === 0;
        } else {
            btn.disabled = amount <= 0 || amount > invested;
        }
    });

    document.querySelectorAll('.invest-withdraw-all-btn').forEach(btn => {
        const type = btn.dataset.type;
        const invested = gameState.investments[type].amount;

        btn.disabled = invested <= 0;
    });

    // Возможности (уже обновляются в updateOpportunitiesUI)

    // Быстрые действия
    const collectIncomeBtn = domCache.get('collect-income-btn');
    if (collectIncomeBtn) collectIncomeBtn.disabled = gameState.salaryReceived;

    const payLivingBtn = domCache.get('pay-living-btn');
    if (payLivingBtn) payLivingBtn.disabled = gameState.payments.livingExpensesPaid || gameState.cash < gameState.livingExpenses;

    const payInsuranceBtn = domCache.get('pay-insurance-btn');
    if (payInsuranceBtn) {
        const totalInsurance = gameState.insurance.health + gameState.insurance.car +
            gameState.insurance.house + gameState.insurance.child;
        payInsuranceBtn.disabled = gameState.payments.insurancePaid || gameState.cash < totalInsurance;
    }
}

// Добавление записи в лог
function addLog(message, type = 'info') {
    const log = domCache.get('event-log');
    if (!log) return;

    const entry = document.createElement('div');
    entry.className = `log-entry ${type}`;

    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    entry.innerHTML = `<span class="log-time">[${time}]</span> <span class="log-message">${message}</span>`;

    log.appendChild(entry);
    log.scrollTop = log.scrollHeight;
}

// Очистка лога
function clearLog() {
    const log = domCache.get('event-log');
    if (log) {
        log.innerHTML = '';
        addLog("Лог событий очищен", 'info');
    }
}

// Вложить все деньги
function depositAllMoney() {
    const amount = gameState.cash;
    if (amount > 0) {
        // Распределяем: 40% в акции, 30% в облигации, 30% в крипту
        const stockAmount = Math.floor(amount * 0.4);
        const bondAmount = Math.floor(amount * 0.3);
        const cryptoAmount = amount - stockAmount - bondAmount;

        if (stockAmount > 0) {
            const stockInput = domCache.get('stock-amount');
            if (stockInput) stockInput.value = stockAmount;
            addInvestment('stock', stockAmount);
        }

        if (bondAmount > 0) {
            const bondInput = domCache.get('bond-amount');
            if (bondInput) bondInput.value = bondAmount;
            addInvestment('bond', bondAmount);
        }

        if (cryptoAmount > 0) {
            const cryptoInput = domCache.get('crypto-amount');
            if (cryptoInput) cryptoInput.value = cryptoAmount;
            addInvestment('crypto', cryptoAmount);
        }

        showNotification('Инвестиции', 'Все свободные средства распределены по инвестициям', 'success');
    }
}

// ПОКУПКА ОБРАЗОВАНИЯ
function buyEducation(type) {
    const educationData = {
        'online': { cost: gameState.prices.online, bonusRange: [6, 12], key: 'onlineCourse', name: 'онлайн-курсы' },
        'higher': { cost: gameState.prices.higher, bonusRange: [20, 30], key: 'higherEdu', name: 'высшее образование' },
        'mba': { cost: gameState.prices.mba, bonusRange: [40, 60], key: 'mba', name: 'MBA' }
    };

    const data = educationData[type];
    if (!data || gameState.purchased[data.key]) return;

    if (gameState.cash < data.cost) {
        showNotification('Недостаточно денег', `Нужно: $${data.cost}, имеется: $${gameState.cash}`, 'warning');
        return;
    }

    gameState.cash -= data.cost;
    gameState.lifetimeStats.totalSpent += data.cost;

    const bonus = Math.floor(Math.random() * (data.bonusRange[1] - data.bonusRange[0] + 1)) + data.bonusRange[0];
    gameState.educationBonus += bonus;
    gameState.purchased[data.key] = true;

    addLog(`🎓 Купили ${data.name} за $${data.cost.toLocaleString()}. Бонус к зарплате: +${bonus}%`, 'success');
    showNotification('Образование', `Куплено ${data.name}! Бонус к зарплате: +${bonus}%`, 'success');
    updateUI();
}

// ПОКУПКА ПРЕДМЕТОВ
function buyItem(type) {
    const itemsData = {
        'car': { cost: gameState.prices.car, happiness: 50, insurance: 200, key: 'car', name: 'автомобиль' },
        'house': { cost: gameState.prices.house, happiness: 100, insurance: 300, key: 'house', name: 'дом' },
        'yacht': { cost: gameState.prices.yacht, happiness: 150, insurance: 0, key: 'yacht', name: 'яхту' }
    };

    const data = itemsData[type];
    if (!data || gameState.purchased[data.key]) return;

    if (gameState.cash < data.cost) {
        showNotification('Недостаточно денег', `Нужно: $${data.cost}, имеется: $${gameState.cash}`, 'warning');
        return;
    }

    gameState.cash -= data.cost;
    gameState.lifetimeStats.totalSpent += data.cost;
    gameState.happiness += data.happiness;

    if (data.insurance > 0) {
        if (type === 'car') gameState.insurance.car = data.insurance;
        if (type === 'house') gameState.insurance.house = data.insurance;
        addLog(`🛡️ Добавлена страховка ${data.name}: $${data.insurance}/год`);
    }

    gameState.purchased[data.key] = true;

    addLog(`🛍️ Купили ${data.name} за $${data.cost.toLocaleString()}. Счастье +${data.happiness}`, 'success');
    showNotification('Покупка', `Куплен ${data.name}! Счастье +${data.happiness}`, 'success');
    updateUI();
}

// ВЗЯТИЕ КРЕДИТА
function takeLoan() {
    const loanAmountInput = domCache.get('loan-amount');
    const loanYearsInput = domCache.get('loan-years');

    if (!loanAmountInput || !loanYearsInput) return;

    const amount = parseInt(loanAmountInput.value) || 0;
    const years = parseInt(loanYearsInput.value) || 1;

    if (amount < 1000 || amount > 15000) {
        showNotification('Ошибка', 'Сумма кредита должна быть от $1,000 до $15,000', 'warning');
        return;
    }

    if (years < 1 || years > 5) {
        showNotification('Ошибка', 'Срок кредита должен быть от 1 до 5 лет', 'warning');
        return;
    }

    if (gameState.loan.amount > 0) {
        showNotification('Ошибка', 'У вас уже есть активный кредит!', 'warning');
        return;
    }

    const annualInterest = amount * (gameState.loan.interestRate / 100);
    const annualPayment = Math.round((amount / years) + annualInterest);

    gameState.loan = {
        amount: amount,
        years: years,
        annualPayment: annualPayment,
        remainingYears: years,
        interestRate: 6
    };

    gameState.cash += amount;

    addLog(`🏦 Взяли кредит: $${amount.toLocaleString()} на ${years} лет. Ежегодный платёж: $${annualPayment.toLocaleString()}`, 'loan');
    showNotification('Кредит получен', `Получен кредит на $${amount.toLocaleString()}. Ежегодный платёж: $${annualPayment.toLocaleString()}`, 'success');

    loanAmountInput.value = '';
    loanYearsInput.value = 1;

    updateUI();
}

// ИНВЕСТИЦИИ: ВНЕСЕНИЕ СРЕДСТВ
function addInvestment(type, amount) {
    if (type === 'realEstate') {
        const cost = gameState.prices.realEstate;

        if (gameState.cash < cost) {
            showNotification('Недостаточно денег', `Нужно: $${cost}, имеется: $${gameState.cash}`, 'warning');
            return;
        }

        gameState.cash -= cost;
        gameState.purchased.realEstate++;
        gameState.investments.realEstate.amount += cost;

        gameState.lifetimeStats.totalInvested += cost;

        addLog(`🏠 Купили объект недвижимости за $${cost.toLocaleString()}`, 'investment');
        showNotification('Инвестиции', `Куплен объект недвижимости за $${cost.toLocaleString()}`, 'success');
    } else {
        if (gameState.cash < amount) {
            showNotification('Недостаточно денег', `Нужно: $${amount}, имеется: $${gameState.cash}`, 'warning');
            return;
        }

        if (amount <= 0) {
            showNotification('Ошибка', 'Введите сумму для инвестирования', 'warning');
            return;
        }

        gameState.cash -= amount;
        gameState.investments[type].amount += amount;

        gameState.lifetimeStats.totalInvested += amount;

        const names = { stock: 'акции', bond: 'облигации', crypto: 'криптовалюту' };
        addLog(`📈 Инвестировали $${amount.toLocaleString()} в ${names[type]}`, 'investment');
        showNotification('Инвестиции', `Вложено $${amount.toLocaleString()} в ${names[type]}`, 'success');
    }

    if (type !== 'realEstate') {
        const input = domCache.get(`${type}-amount`);
        if (input) input.value = '';
    }
    updateUI();
}

// ИНВЕСТИЦИИ: ВЫВОД СРЕДСТВ
function withdrawInvestment(type, amount) {
    const invested = gameState.investments[type].amount;

    if (amount === 'all') {
        amount = invested;
    }

    if (amount > invested) {
        showNotification('Ошибка', `Нельзя вывести больше чем вложено! Вложено: $${invested.toLocaleString()}`, 'warning');
        return;
    }

    if (type === 'realEstate') {
        if (gameState.purchased.realEstate === 0) {
            showNotification('Ошибка', 'У вас нет недвижимости для продажи!', 'warning');
            return;
        }

        const salePrice = Math.round(gameState.prices.realEstate * 0.95);
        gameState.cash += salePrice;
        gameState.purchased.realEstate--;
        gameState.investments.realEstate.amount -= gameState.prices.realEstate;

        addLog(`🏠 Продали недвижимость за $${salePrice.toLocaleString()}`, 'investment');
        showNotification('Продажа', `Продана недвижимость за $${salePrice.toLocaleString()}`, 'success');
    } else {
        if (amount <= 0) {
            showNotification('Ошибка', 'Введите сумму для вывода', 'warning');
            return;
        }

        gameState.cash += amount;
        gameState.investments[type].amount -= amount;

        const names = { stock: 'акций', bond: 'облигаций', crypto: 'криптовалюты' };
        addLog(`💸 Вывели $${amount.toLocaleString()} из ${names[type]}`, 'investment');
        showNotification('Вывод средств', `Выведено $${amount.toLocaleString()} из ${names[type]}`, 'success');
    }

    if (type !== 'realEstate') {
        const input = domCache.get(`${type}-amount`);
        if (input) input.value = '';
    }
    updateUI();
}

// ВОЗМОЖНОСТИ (ИСПРАВЛЕНО!)
function investInOpportunity(title, cost) {
    if (title.includes('стартап')) {
        if (gameState.purchased.startup) {
            showNotification('Ошибка', 'Вы уже инвестировали в этот стартап!', 'warning');
            return;
        }

        if (gameState.cash < cost) {
            showNotification('Недостаточно денег', `Нужно: $${cost}, имеется: $${gameState.cash}`, 'warning');
            return;
        }

        gameState.cash -= cost;
        gameState.purchased.startup = true;
        gameState.lifetimeStats.totalInvested += cost;

        addLog(`🚀 Инвестировали $${cost.toLocaleString()} в стартап. Ожидаемая прибыль: $2,000/год`, 'opportunity');
        showNotification('Стартап', `Инвестировано $${cost.toLocaleString()} в стартап. Годовая прибыль: $2,000`, 'success');
    } else if (title.includes('лагерь')) {
        if (gameState.purchased.camp) {
            showNotification('Ошибка', 'Вы уже организовали лагерь в этом году!', 'warning');
            return;
        }

        if (gameState.cash < cost) {
            showNotification('Недостаточно денег', `Нужно: $${cost}, имеется: $${gameState.cash}`, 'warning');
            return;
        }

        gameState.cash -= cost;
        gameState.lifetimeStats.totalSpent += cost;

        if (Math.random() < 0.2) {
            addLog('🏕️ Летний лагерь провалился! Потеряли вложения: $' + cost, 'warning');
            showNotification('Лагерь провалился', 'Летний лагерь не удался. Потеряно: $' + cost, 'error');
        } else {
            const profit = 3000;
            gameState.cash += profit;
            gameState.lifetimeStats.totalEarned += profit;
            addLog(`🏕️ Летний лагерь успешен! Прибыль: $${profit}`, 'success');
            showNotification('Успех!', `Летний лагерь принес прибыль: $${profit}`, 'success');
        }

        gameState.purchased.camp = true;
    } else if (title.includes('Пивной')) {
        if (gameState.purchased.beer) {
            showNotification('Ошибка', 'Вы уже инвестировали в пивной бизнес!', 'warning');
            return;
        }

        if (gameState.cash < cost) {
            showNotification('Недостаточно денег', `Нужно: $${cost}, имеется: $${gameState.cash}`, 'warning');
            return;
        }

        gameState.cash -= cost;
        gameState.purchased.beer = true;
        gameState.lifetimeStats.totalInvested += cost;

        addLog(`🍻 Инвестировали $${cost.toLocaleString()} в пивной бизнес. Ожидаемая прибыль: $1,200/год`, 'opportunity');
        showNotification('Пивной бизнес', `Инвестировано $${cost.toLocaleString()}. Годовая прибыль: $1,200`, 'success');
    }

    updateUI();
}

// ОПЛАТА РАСХОДОВ НА ЖИЗНЬ
function payLivingExpenses() {
    if (gameState.cash < gameState.livingExpenses) {
        showNotification('Недостаточно денег', `Нужно: $${gameState.livingExpenses}, имеется: $${gameState.cash}`, 'warning');
        return;
    }

    gameState.cash -= gameState.livingExpenses;
    gameState.lifetimeStats.totalSpent += gameState.livingExpenses;
    gameState.yearStats.expenses.living = gameState.livingExpenses;
    gameState.payments.livingExpensesPaid = true;

    addLog(`🏠 Оплачены расходы на жизнь: $${gameState.livingExpenses.toLocaleString()}`, 'expense');
    showNotification('Расходы оплачены', `Оплачено: $${gameState.livingExpenses.toLocaleString()}`, 'success');
    updateUI();
}

// ОПЛАТА СТРАХОВКИ
function payInsurance() {
    const totalInsurance = gameState.insurance.health + gameState.insurance.car +
        gameState.insurance.house + gameState.insurance.child;

    if (gameState.cash < totalInsurance) {
        showNotification('Недостаточно денег', `Нужно: $${totalInsurance}, имеется: $${gameState.cash}`, 'warning');
        return;
    }

    gameState.cash -= totalInsurance;
    gameState.lifetimeStats.totalSpent += totalInsurance;
    gameState.yearStats.expenses.insurance = totalInsurance;
    gameState.payments.insurancePaid = true;

    addLog(`🛡️ Оплачена страховка: $${totalInsurance.toLocaleString()}`, 'expense');
    showNotification('Страховка оплачена', `Оплачено: $${totalInsurance.toLocaleString()}`, 'success');
    updateUI();
}

// ОПЛАТА ВСЕХ РАСХОДОВ
function payAllExpenses() {
    payLivingExpenses();
    payInsurance();
}

// ПОЛУЧЕНИЕ ЗАРПЛАТЫ
function collectAllIncome() {
    if (gameState.salaryReceived) {
        showNotification('Ошибка', 'Вы уже получали зарплату в этом году!', 'warning');
        return;
    }

    // Зарплата
    const monthlySalary = gameState.salary * (1 + gameState.educationBonus / 100);
    const annualSalary = monthlySalary * 12;
    gameState.cash += annualSalary;
    gameState.yearStats.income.salary = annualSalary;
    gameState.lifetimeStats.totalEarned += annualSalary;
    gameState.salaryReceived = true;

    addLog(`💰 Получили годовую зарплату: $${Math.round(annualSalary).toLocaleString()}`, 'income');
    showNotification('Зарплата получена', `Получено: $${Math.round(annualSalary).toLocaleString()}`, 'success');

    // Доход от стартапа (если инвестировали)
    if (gameState.purchased.startup) {
        const startupIncome = 2000;
        gameState.cash += startupIncome;
        gameState.yearStats.income.opportunities += startupIncome;
        gameState.lifetimeStats.totalEarned += startupIncome;
        addLog(`🚀 Доход от стартапа: $${startupIncome}`, 'income');
    }

    // Доход от пивного бизнеса (если инвестировали)
    if (gameState.purchased.beer) {
        const beerIncome = 1200;
        gameState.cash += beerIncome;
        gameState.yearStats.income.opportunities += beerIncome;
        gameState.lifetimeStats.totalEarned += beerIncome;
        addLog(`🍻 Доход от пивного бизнеса: $${beerIncome}`, 'income');
    }

    updateUI();
}

// ЗАВЕРШЕНИЕ ГОДА
function completeYear() {
    // Автоматически отклоняем нерешенные хотелки в конце года
    gameState.wishes.currentWishes.forEach((wish, index) => {
        if (wish.status === 'pending') {
            wish.status = 'rejected';
            if (!gameState.wishes.rejectedWishes.includes(wish.id)) {
                gameState.wishes.rejectedWishes.push(wish.id);
            }

            // Особый штраф за отказ от подарка маме
            if (wish.id === 'gift_mom') {
                gameState.happiness -= 10;
                addLog(`❌ Отказались от подарка маме! Счастье -10`, 'warning');
            } else {
                // Штраф за отказ от обычной хотелки
                gameState.happiness -= 3;
                addLog(`❌ Отказались от хотелки: "${wish.name}". Счастье -3`, 'warning');
            }
        }
    });

    // Проверка уровня счастья
    if (checkGameOver()) return;

    // Проверка на максимальный год
    if (gameState.year >= 100) {
        showNotification('Поздравляем!', 'Вы достигли 100 лет!', 'success');
        setTimeout(() => {
            alert('🏆 ВЫ ДОСТИГЛИ 100 ЛЕТ!\n\nИгра завершена. Вы прошли весь жизненный путь!\n\nПосмотрите вашу пожизненную статистику.');
            showFinalStats();
        }, 1000);
        return;
    }

    // Штрафы за неуплату расходов
    if (!gameState.payments.livingExpensesPaid) {
        gameState.happiness = Math.max(0, gameState.happiness - 50);
        addLog(`⚠️ Вы не оплатили расходы на жизнь! Счастье -50`, 'warning');
        showNotification('Штраф!', 'Не оплачены расходы на жизнь. Счастье -50', 'error');
    }

    if (!gameState.payments.insurancePaid) {
        gameState.happiness = Math.max(0, gameState.happiness - 30);
        addLog(`⚠️ Вы не оплатили страховку! Счастье -30`, 'warning');
        showNotification('Штраф!', 'Не оплачена страховка. Счастье -30', 'error');
    }

    // Штраф за отсутствие имущества
    let missingItems = 0;
    if (!gameState.purchased.car) {
        gameState.happiness -= 5;
        missingItems++;
    }
    if (!gameState.purchased.house) {
        gameState.happiness -= 5;
        missingItems++;
    }
    if (!gameState.purchased.yacht) {
        gameState.happiness -= 5;
        missingItems++;
    }

    if (missingItems > 0) {
        addLog(`🚗 Отсутствие имущества: -${missingItems * 5} счастья`, 'warning');
    }

    // Проверка уровня счастья после штрафов
    if (checkGameOver()) return;

    // Платеж по кредиту
    if (gameState.loan.amount > 0) {
        if (gameState.cash < gameState.loan.annualPayment) {
            showNotification('Игра окончена', 'Недостаточно денег для выплаты по кредиту!', 'error');
            setTimeout(() => {
                alert('Недостаточно денег для выплаты по кредиту! Игра окончена.');
                resetGame();
            }, 1000);
            return;
        }

        gameState.cash -= gameState.loan.annualPayment;
        gameState.loan.remainingYears--;
        gameState.yearStats.expenses.loan = gameState.loan.annualPayment;
        gameState.lifetimeStats.totalSpent += gameState.loan.annualPayment;

        addLog(`🏦 Выплата по кредиту: $${gameState.loan.annualPayment.toLocaleString()}`);

        if (gameState.loan.remainingYears <= 0) {
            gameState.loan = { amount: 0, years: 0, annualPayment: 0, remainingYears: 0, interestRate: 6 };
            addLog('✅ Кредит полностью погашен!', 'success');
            showNotification('Кредит погашен', 'Кредит полностью погашен!', 'success');
        }
    }

    // РАСЧЁТ ДОХОДА ОТ ИНВЕСТИЦИЙ
    let totalInvestmentReturn = 0;
    let investmentDetails = '';

    Object.keys(gameState.investments).forEach(type => {
        if (gameState.investments[type].amount > 0) {
            let returnAmount = 0;

            // 50/50 шанс на прибыль
            if (Math.random() > 0.5) {
                // Прибыль
                let returnRate = 0;
                if (type === 'realEstate') {
                    // Недвижимость: каждые 3 года 0%
                    if (gameState.year % 3 === 0) {
                        returnRate = 0;
                    } else {
                        returnRate = 13; // 13% в обычные годы
                    }
                } else {
                    // Акции: 5-15%, Облигации: 3-7%, Крипта: 10-30%
                    if (type === 'stock') returnRate = 5 + Math.random() * 10;
                    else if (type === 'bond') returnRate = 3 + Math.random() * 4;
                    else if (type === 'crypto') returnRate = 10 + Math.random() * 20;
                }

                returnAmount = gameState.investments[type].amount * (returnRate / 100);
            } else {
                // Убыток
                let lossRate = 0;
                if (type === 'realEstate') {
                    lossRate = 5; // 5% убыток для недвижимости
                } else {
                    if (type === 'stock') lossRate = 5 + Math.random() * 10;
                    else if (type === 'bond') lossRate = 2 + Math.random() * 3;
                    else if (type === 'crypto') lossRate = 15 + Math.random() * 25;
                }
                returnAmount = -(gameState.investments[type].amount * (lossRate / 100));
            }

            // Сохраняем доходность
            gameState.investments[type].lastReturn = returnAmount;

            if (returnAmount !== 0) {
                gameState.cash += returnAmount;
                totalInvestmentReturn += returnAmount;
                gameState.yearStats.investmentReturns[type] = returnAmount;
                gameState.lifetimeStats.totalReturn += returnAmount;
                gameState.lifetimeStats.totalEarned += returnAmount;

                const names = {
                    stock: 'Акции',
                    bond: 'Облигации',
                    crypto: 'Криптовалюта',
                    realEstate: 'Недвижимость'
                };

                const emoji = returnAmount > 0 ? '📈' : '📉';
                addLog(`${emoji} ${names[type]}: ${returnAmount > 0 ? '+' : ''}$${Math.round(returnAmount).toLocaleString()}`,
                    returnAmount > 0 ? 'success' : 'warning');

                investmentDetails += `
                    <div class="investment-result">
                        <span>${names[type]}:</span>
                        <span class="${returnAmount >= 0 ? 'positive' : 'negative'}">
                            ${returnAmount >= 0 ? '+' : ''}$${Math.round(returnAmount).toLocaleString()}
                        </span>
                    </div>
                `;
            }
        }
    });

    gameState.yearStats.income.investments = totalInvestmentReturn;

    // Обновление статистики
    gameState.yearStats.income.total = gameState.yearStats.income.salary +
        gameState.yearStats.income.investments +
        gameState.yearStats.income.opportunities;

    gameState.yearStats.expenses.total = gameState.yearStats.expenses.living +
        gameState.yearStats.expenses.insurance +
        gameState.yearStats.expenses.loan +
        gameState.yearStats.expenses.child;

    gameState.yearStats.netProfit = gameState.yearStats.income.total - gameState.yearStats.expenses.total;

    // Изменение уровня счастья за год
    let happinessChange = 0;

    // Бонус от положительного дохода
    if (gameState.yearStats.netProfit > 0) {
        happinessChange += Math.min(10, Math.floor(gameState.yearStats.netProfit / 1000));
    }

    // Штраф за убытки
    if (gameState.yearStats.netProfit < 0) {
        happinessChange -= Math.min(10, Math.floor(Math.abs(gameState.yearStats.netProfit) / 1000));
    }

    gameState.happiness = Math.max(0, gameState.happiness + happinessChange);

    if (happinessChange !== 0) {
        addLog(`😊 Изменение счастья от доходов: ${happinessChange > 0 ? '+' : ''}${happinessChange}`,
            happinessChange > 0 ? 'success' : 'warning');
    }

    // Проверка на рождение ребенка
    if (gameState.year >= 5 && !gameState.hasChild) {
        gameState.hasChild = true;
        gameState.childYear = gameState.year;
        gameState.insurance.child = 400;
        showNotification('🎉 Рождение ребенка!', 'Поздравляем! У вас родился ребёнок! Добавлена страховка: $400/год', 'success');
        addLog("🎉 Поздравляем! У вас родился ребёнок! Добавлена страховка: $400/год", 'success');
    }

    // ИНФЛЯЦИЯ 8%
    Object.keys(gameState.prices).forEach(key => {
        gameState.prices[key] = Math.round(gameState.prices[key] * 1.08);
    });

    gameState.livingExpenses = Math.round(gameState.livingExpenses * 1.08);

    // Инфляция зарплаты (3%)
    gameState.salary = Math.round(gameState.salary * 1.03);

    // Сброс одноразовых возможностей
    gameState.purchased.camp = false;

    // Сброс статуса зарплаты
    gameState.salaryReceived = false;

    // Сброс статусов оплаты
    gameState.payments.livingExpensesPaid = false;
    gameState.payments.insurancePaid = false;

    // Сброс статистики года
    gameState.yearStats = {
        income: { salary: 0, investments: 0, opportunities: 0, total: 0 },
        expenses: { living: 0, insurance: 0, loan: 0, child: 0, total: 0 },
        investmentReturns: { stock: 0, bond: 0, crypto: 0, realEstate: 0, total: 0 },
        netProfit: 0
    };

    gameState.year++;

    // Выбираем новые хотелки на следующий год
    selectWishesForYear();
    renderWishes();

    // Показываем результаты года
    showYearResults(totalInvestmentReturn, investmentDetails);
}

// ПОКАЗ РЕЗУЛЬТАТОВ ГОДА
function showYearResults(totalInvestmentReturn, investmentDetails) {
    const modal = domCache.get('year-result-modal');
    if (!modal) return;

    const prevYear = gameState.year - 1;

    const resultYearEl = domCache.get('result-year');
    if (resultYearEl) resultYearEl.textContent = prevYear;

    const resultStats = domCache.get('result-stats');
    if (resultStats) {
        resultStats.innerHTML = `
            <div class="result-item">
                <span>Остаток денег:</span>
                <span id="result-cash">$${gameState.cash.toLocaleString()}</span>
            </div>
            <div class="result-item">
                <span>Уровень счастья:</span>
                <span id="result-happiness">${gameState.happiness}</span>
            </div>
            <div class="result-item">
                <span>Общие активы:</span>
                <span id="result-assets">$${gameState.portfolio.toLocaleString()}</span>
            </div>
            <div class="result-item">
                <span>Общий доход:</span>
                <span id="result-income">$${gameState.yearStats.income.total.toLocaleString()}</span>
            </div>
            <div class="result-item">
                <span>Общие расходы:</span>
                <span id="result-expenses">$${gameState.yearStats.expenses.total.toLocaleString()}</span>
            </div>
            <div class="result-item">
                <span>Чистая прибыль:</span>
                <span id="result-profit" class="${gameState.yearStats.netProfit >= 0 ? 'positive' : 'negative'}">
                    $${gameState.yearStats.netProfit.toLocaleString()}
                </span>
            </div>
            ${investmentDetails ? `
            <div class="investment-results">
                <h4>📊 Результаты инвестиций за год:</h4>
                ${investmentDetails}
                <div class="total-investment">
                    <span>Итого по инвестициям:</span>
                    <span class="${totalInvestmentReturn >= 0 ? 'positive' : 'negative'}">
                        ${totalInvestmentReturn >= 0 ? '+' : ''}$${Math.round(totalInvestmentReturn).toLocaleString()}
                    </span>
                </div>
            </div>
            ` : ''}
        `;
    }

    showModal('year-result-modal');
}

// ПОКАЗ ДЕТАЛЬНОЙ СТАТИСТИКИ
function showDetailedStats() {
    const statsHTML = `
        <div class="stats-container">
            <h3>📊 ПОДРОБНАЯ СТАТИСТИКА</h3>

            <div class="stats-section">
                <h4><i class="fas fa-calendar"></i> ТЕКУЩИЙ ГОД</h4>
                <div class="stats-grid">
                    <div class="stat-item">
                        <span>Год:</span>
                        <span>${gameState.year}</span>
                    </div>
                    <div class="stat-item">
                        <span>Деньги на счету:</span>
                        <span>$${gameState.cash.toLocaleString()}</span>
                    </div>
                    <div class="stat-item">
                        <span>Уровень счастья:</span>
                        <span>${gameState.happiness}</span>
                    </div>
                </div>
            </div>

            <div class="stats-section">
                <h4><i class="fas fa-chart-line"></i> ИНВЕСТИЦИИ</h4>
                <div class="stats-grid">
                    <div class="stat-item">
                        <span>Акции:</span>
                        <span>$${gameState.investments.stock.amount.toLocaleString()}</span>
                    </div>
                    <div class="stat-item">
                        <span>Облигации:</span>
                        <span>$${gameState.investments.bond.amount.toLocaleString()}</span>
                    </div>
                    <div class="stat-item">
                        <span>Криптовалюта:</span>
                        <span>$${gameState.investments.crypto.amount.toLocaleString()}</span>
                    </div>
                    <div class="stat-item">
                        <span>Недвижимость:</span>
                        <span>${gameState.purchased.realEstate} шт.</span>
                    </div>
                </div>
            </div>

            <div class="stats-section">
                <h4><i class="fas fa-history"></i> ПОЖИЗНЕННАЯ СТАТИСТИКА</h4>
                <div class="stats-grid">
                    <div class="stat-item">
                        <span>Всего заработано:</span>
                        <span>$${gameState.lifetimeStats.totalEarned.toLocaleString()}</span>
                    </div>
                    <div class="stat-item">
                        <span>Всего потрачено:</span>
                        <span>$${gameState.lifetimeStats.totalSpent.toLocaleString()}</span>
                    </div>
                    <div class="stat-item">
                        <span>Всего инвестировано:</span>
                        <span>$${gameState.lifetimeStats.totalInvested.toLocaleString()}</span>
                    </div>
                    <div class="stat-item">
                        <span>Доход от инвестиций:</span>
                        <span class="${gameState.lifetimeStats.totalReturn >= 0 ? 'positive' : 'negative'}">
                            ${gameState.lifetimeStats.totalReturn >= 0 ? '+' : ''}$${Math.round(gameState.lifetimeStats.totalReturn).toLocaleString()}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    `;

    const statsModal = document.createElement('div');
    statsModal.className = 'modal';
    statsModal.id = 'stats-modal';
    statsModal.innerHTML = `
        <div class="modal-content" style="max-width: 700px;">
            <div class="modal-header">
                <h2><i class="fas fa-chart-bar"></i> Детальная статистика</h2>
                <button class="modal-close">&times;</button>
            </div>
            ${statsHTML}
            <button onclick="document.getElementById('stats-modal').remove()" class="modal-btn">
                <i class="fas fa-times"></i> Закрыть
            </button>
        </div>
    `;

    document.body.appendChild(statsModal);
    statsModal.style.display = 'flex';
}

// Функция для показа финальной статистики
function showFinalStats() {
    showDetailedStats();
}

// СБРОС ИГРЫ
function resetGame() {
    closeModal('reset-modal');

    // Удаляем экран конца игры если есть
    const gameOverScreen = document.querySelector('.game-over');
    if (gameOverScreen) {
        gameOverScreen.remove();
    }

    // Удаляем другие модальные окна
    const statsModal = document.getElementById('stats-modal');
    if (statsModal) statsModal.remove();

    const yearResultModal = domCache.get('year-result-modal');
    if (yearResultModal) yearResultModal.style.display = 'none';

    // Создаем начальное состояние
    const initialState = {
        year: 1,
        cash: 7000,
        happiness: 70,
        portfolio: 0,
        salary: 2500,
        educationBonus: 0,
        livingExpenses: 2500,
        hasChild: false,
        childYear: 0,
        salaryReceived: false,
        insurance: {
            health: 100,
            car: 0,
            house: 0,
            child: 0
        },
        purchased: {
            car: false,
            house: false,
            yacht: false,
            onlineCourse: false,
            higherEdu: false,
            mba: false,
            realEstate: 0,
            startup: false,
            camp: false,
            beer: false
        },
        investments: {
            stock: { amount: 0, lastReturn: 0 },
            bond: { amount: 0, lastReturn: 0 },
            crypto: { amount: 0, lastReturn: 0 },
            realEstate: { amount: 0, lastReturn: 0 }
        },
        loan: {
            amount: 0,
            years: 0,
            annualPayment: 0,
            remainingYears: 0,
            interestRate: 6
        },
        prices: {
            car: 5000,
            house: 30000,
            yacht: 40000,
            online: 2000,
            higher: Math.floor(Math.random() * (12000 - 6000 + 1)) + 6000,
            mba: Math.floor(Math.random() * (32000 - 21451 + 1)) + 21451,
            realEstate: 30000
        },
        payments: {
            livingExpensesPaid: false,
            insurancePaid: false
        },
        yearStats: {
            income: { salary: 0, investments: 0, opportunities: 0, total: 0 },
            expenses: { living: 0, insurance: 0, loan: 0, child: 0, total: 0 },
            investmentReturns: { stock: 0, bond: 0, crypto: 0, realEstate: 0, total: 0 },
            netProfit: 0
        },
        lifetimeStats: {
            totalEarned: 0,
            totalSpent: 0,
            totalInvested: 0,
            totalReturn: 0,
            netWorth: 0
        },
        wishes: {
            allWishes: ALL_WISHES,
            currentWishes: [],
            completedWishes: [],
            rejectedWishes: [],
            specialWishes: ['gift_mom']
        },
        gameOver: false
    };

    // Заменяем состояние игры
    Object.keys(gameState).forEach(key => {
        if (initialState[key] !== undefined) {
            if (typeof initialState[key] === 'object' && initialState[key] !== null && !Array.isArray(initialState[key])) {
                Object.assign(gameState[key], initialState[key]);
            } else {
                gameState[key] = initialState[key];
            }
        }
    });

    // Очищаем кэш DOM элементов
    domCache.elements = {};

    // Удаляем сохранение
    localStorage.removeItem('cashflowTeacherGame');

    // Обновляем интерфейс
    updateUI();

    // Выбираем хотелки на первый год
    selectWishesForYear();
    renderWishes();

    // Очищаем лог
    const log = domCache.get('event-log');
    if (log) {
        log.innerHTML = '';
    }

    // Добавляем начальные сообщения
    addLog("🎮 Начата новая игра!", 'info');
    addLog("💰 Начальный капитал: $7,000", 'info');
    addLog("🏠 Годовые расходы: $2,500", 'info');
    addLog("😊 Начальное счастье: 70 (минимум 50)", 'info');

    showNotification('Новая игра', 'Игра успешно сброшена. Удачи!', 'success');
}

// Функция для отображения сводки по хотелкам
function showWishesSummary() {
    const fulfilledCount = gameState.wishes.currentWishes.filter(w => w.status === 'fulfilled').length;
    const rejectedCount = gameState.wishes.currentWishes.filter(w => w.status === 'rejected').length;
    const pendingCount = gameState.wishes.currentWishes.filter(w => w.status === 'pending').length;

    let summary = `Хотелки в этом году:\n`;
    summary += `✅ Выполнено: ${fulfilledCount}\n`;
    summary += `❌ Отклонено: ${rejectedCount}\n`;

    if (pendingCount > 0) {
        summary += `⏳ Ожидают решения: ${pendingCount}`;
        gameState.wishes.currentWishes.forEach(wish => {
            if (wish.status === 'pending') {
                summary += `\n- ${wish.name}: $${wish.randomCost}`;
            }
        });
    }

    showNotification('Статус хотелок', summary, pendingCount > 0 ? 'warning' : 'info');
}

// Глобальная функция для установки суммы инвестиций
window.setInvestAmount = function (type, amount) {
    const input = domCache.get(type + '-amount');
    if (input) {
        input.value = amount;
        input.dispatchEvent(new Event('input'));
    }
};

// Экспорт для отладки
window.gameState = gameState;
window.showDetailedStats = showDetailedStats;
window.showModal = showModal;
window.closeModal = closeModal;
window.resetGame = resetGame;
window.fulfillWish = fulfillWish;
window.rejectWish = rejectWish;
window.showWishesSummary = showWishesSummary;