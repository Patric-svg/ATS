// Show/hide footprint chart logic
function initFootprintToggle() {
    const btn = document.getElementById('toggle-footprint-btn');
    const chartDiv = document.getElementById('footprint-placeholder');
    if (!btn || !chartDiv) return;
    btn.addEventListener('click', function() {
        if (chartDiv.style.display === 'none') {
            chartDiv.style.display = '';
            btn.textContent = 'Hide Footprint Chart';
        } else {
            chartDiv.style.display = 'none';
            btn.textContent = 'Show Footprint Chart';
        }
    });
}

// Render a real footprint (volume profile) chart for selected symbol
async function renderFootprintChart(symbol = 'BTCUSDT') {
    const ctx = document.getElementById('footprintChart');
    if (!ctx) return;
    // Defensive: If chartDiv is hidden or not found, do not render
    const chartDiv = document.getElementById('footprint-placeholder');
    if (!chartDiv || chartDiv.style.display === 'none') return;

    // Remove previous chart instance if exists
    if (window.footprintChartInstance) {
        window.footprintChartInstance.destroy();
    }

    let candles = [];
    let chartTitle = '';
    let priceDecimals = 0;
    let volumeUnit = '';
    try {
        if (symbol === 'BTCUSDT') {
            // Binance API for crypto
            const resp = await fetch('https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1m&limit=500');
            if (!resp.ok) throw new Error('Failed to fetch data');
            candles = await resp.json();
            chartTitle = 'Footprint / Volume Profile (BTCUSDT, 1m, last 500)';
            priceDecimals = 0;
            volumeUnit = 'BTC';
        } else {
            // Finnhub demo API for Forex/Gold (limited, for demo)
            let finnhubSymbol = '';
            if (symbol === 'CHFJPY') finnhubSymbol = 'OANDA:CHF_JPY';
            if (symbol === 'USDJPY') finnhubSymbol = 'OANDA:USD_JPY';
            if (symbol === 'XAUUSD') finnhubSymbol = 'OANDA:XAU_USD';
            const url = `https://finnhub.io/api/v1/forex/candle?symbol=${finnhubSymbol}&resolution=1&count=200&token=demo`;
            const resp = await fetch(url);
            if (!resp.ok) throw new Error('Failed to fetch data');
            const data = await resp.json();
            if (data && data.c && data.c.length > 0) {
                candles = data.c.map((close, i) => [
                    data.t[i],
                    data.o[i],
                    data.h[i],
                    data.l[i],
                    data.c[i],
                    data.v[i]
                ]);
            }
            chartTitle = `Footprint / Volume Profile (${symbol}, 1m, last ${candles.length})`;
            priceDecimals = symbol === 'XAUUSD' ? 2 : 3;
            volumeUnit = 'Lots';
        }
    } catch (e) {
        // Hide chart if data fails to load
        if (chartDiv) chartDiv.style.display = 'none';
        const btn = document.getElementById('toggle-footprint-btn');
        if (btn) btn.textContent = 'Show Footprint Chart';
        return;
    }

    // Aggregate volume by price (round to nearest pip or $1 for gold)
    const priceVolume = {};
    const buyVolume = {};
    const sellVolume = {};
    candles.forEach(c => {
        const open = parseFloat(c[1]);
        const close = parseFloat(c[4]);
        const high = parseFloat(c[2]);
        const low = parseFloat(c[3]);
        const vol = parseFloat(c[5]);
        let binSize = 0.01;
        if (symbol === 'BTCUSDT') binSize = 10;
        if (symbol === 'XAUUSD') binSize = 1;
        const avg = Math.round(((open + close + high + low) / 4) / binSize) * binSize;
        priceVolume[avg] = (priceVolume[avg] || 0) + vol;
        if (close > open) {
            buyVolume[avg] = (buyVolume[avg] || 0) + vol;
        } else {
            sellVolume[avg] = (sellVolume[avg] || 0) + vol;
        }
    });
    // Limit to top 20 price levels by total volume
    let priceLevels = Object.keys(priceVolume).map(Number);
    priceLevels.sort((a, b) => priceVolume[b] - priceVolume[a]);
    priceLevels = priceLevels.slice(0, 20);
    priceLevels.sort((a, b) => b - a); // Show from high to low
    const buyVolumes = priceLevels.map(p => buyVolume[p] || 0);
    const sellVolumes = priceLevels.map(p => sellVolume[p] || 0);

    window.footprintChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: priceLevels.map(p => p.toFixed(priceDecimals)),
            datasets: [
                {
                    label: 'Buy Volume',
                    data: buyVolumes,
                    backgroundColor: 'rgba(16,185,129,0.7)',
                    borderColor: 'rgba(16,185,129,1)',
                    borderWidth: 1,
                    borderRadius: 6,
                    barPercentage: 0.8,
                    categoryPercentage: 0.9
                },
                {
                    label: 'Sell Volume',
                    data: sellVolumes,
                    backgroundColor: 'rgba(37,99,235,0.7)',
                    borderColor: 'rgba(37,99,235,1)',
                    borderWidth: 1,
                    borderRadius: 6,
                    barPercentage: 0.8,
                    categoryPercentage: 0.9
                }
            ]
        },
        options: {
            indexAxis: 'y',
            plugins: {
                legend: { display: true },
                title: {
                    display: true,
                    text: chartTitle,
                    color: '#2563eb',
                    font: { size: 16, weight: 'bold' }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.dataset.label || '';
                            return `${label}: ${context.parsed.x.toLocaleString()} ${volumeUnit}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: { color: '#e5e7eb' },
                    ticks: { color: '#2563eb' }
                },
                y: {
                    grid: { color: '#e5e7eb' },
                    ticks: { color: '#2563eb' }
                }
            },
            responsive: true,
            maintainAspectRatio: false
        }
    });
}
// Dark mode toggle logic
function setDarkMode(enabled) {
    document.body.classList.toggle('dark', enabled);
    localStorage.setItem('darkMode', enabled ? '1' : '0');
}

function initDarkModeToggle() {
    const btn = document.getElementById('dark-toggle');
    if (!btn) return;
    // Set initial state from localStorage
    const darkPref = localStorage.getItem('darkMode') === '1';
    setDarkMode(darkPref);
    btn.innerText = darkPref ? '☀️' : '🌙';
    btn.addEventListener('click', function() {
        const isDark = document.body.classList.toggle('dark');
        localStorage.setItem('darkMode', isDark ? '1' : '0');
        btn.innerText = isDark ? '☀️' : '🌙';
    });
}
// Expanded signal explanation logic
function explainSignal(signal) {
    if (signal.includes('Bullish Engulfing')) {
        return "A Bullish Engulfing pattern signals a potential reversal from a downtrend to an uptrend. Buyers have taken control from sellers. Look for confirmation with support or other indicators.";
    }
    if (signal.includes('Bearish Engulfing')) {
        return "A Bearish Engulfing pattern signals a potential reversal from an uptrend to a downtrend. Sellers have overwhelmed buyers. Best used near resistance or after a strong uptrend.";
    }
    if (signal.includes('Doji')) {
        return "A Doji pattern indicates indecision in the market. It often appears at trend tops or bottoms and can signal a possible reversal, especially when combined with other signals.";
    }
    if (signal.includes('Hammer')) {
        return "A Hammer is a bullish reversal pattern, often found at the bottom of a downtrend. It shows sellers pushed price lower, but buyers regained control.";
    }
    if (signal.includes('Shooting Star')) {
        return "A Shooting Star is a bearish reversal pattern, often found at the top of an uptrend. It shows buyers pushed price higher, but sellers took over.";
    }
    if (signal.includes('Harami')) {
        return "A Harami (Inside Bar) pattern signals indecision and possible reversal or continuation. The smaller candle is inside the previous one. Confirm with trend and key levels.";
    }
    if (signal.includes('Tweezers')) {
        return "Tweezers Tops/Bottoms are reversal patterns. Tops signal bearish reversal at uptrend tops, bottoms signal bullish reversal at downtrend bottoms. Confirm with support/resistance.";
    }
    if (signal.includes('Morning Star')) {
        return "The Morning Star is a bullish reversal pattern of three candles, often at the bottom of a downtrend. It shows sellers losing control and buyers taking over.";
    }
    if (signal.includes('Evening Star')) {
        return "The Evening Star is a bearish reversal pattern of three candles, often at the top of an uptrend. It shows buyers losing control and sellers taking over.";
    }
    if (signal.includes('Pin Bar')) {
        return "A Pin Bar (Hammer/Shooting Star) signals rejection and possible reversal. Look for long tails at key levels and trade with the trend for best results.";
    }
    if (signal.includes('Inside Bar')) {
        return "An Inside Bar pattern signals consolidation and possible breakout. Trade breakouts in the direction of the trend or at key support/resistance.";
    }
    // Add more as you learn!
    return "This is a price action signal. For best results, confirm with trend, support/resistance, and other confluence factors.";
}
// Signal & Alert Engine logic
function addSignalAlert(signal) {
    const list = document.getElementById('signal-alert-list');
    const explanation = explainSignal(signal);
    if (list) {
        const p = document.createElement('p');
        p.innerHTML = `<strong>${new Date().toLocaleTimeString()}</strong> — ${signal}<br><span style='font-size:0.95em;color:#444;'>${explanation}</span>`;
        p.style.fontWeight = 'bold';
        p.style.color = signal.includes('BUY') ? 'var(--secondary)' : (signal.includes('SELL') ? 'var(--primary)' : '#f59e42');
        list.prepend(p);
    }
    showNotification(signal, signal.includes('BUY') ? 'success' : (signal.includes('SELL') ? 'danger' : 'info'));
}
    // Signal & Alert Engine button
    const simulateBtn = document.getElementById('simulate-signal-btn');
    if (simulateBtn) {
        simulateBtn.addEventListener('click', function() {
            // Example: alternate between BUY/SELL/ALERT
            const signals = [
                'BUY signal: Bullish Engulfing on EURUSD',
                'SELL signal: Bearish Engulfing on BTCUSD',
                'ALERT: Doji detected on AAPL (possible reversal)'
            ];
            const idx = Math.floor(Math.random() * signals.length);
            addSignalAlert(signals[idx]);
        });
    }
// Show notification in the notification area
function showNotification(message, type = 'info') {
    const area = document.getElementById('notification-area');
    if (area) {
        area.textContent = message;
        area.classList.remove('d-none', 'alert-info', 'alert-success', 'alert-danger');
        area.classList.add('alert-' + type);
        setTimeout(() => {
            area.classList.add('d-none');
        }, 4000);
    }
}
// Handle notification preferences form
function handleNotificationForm() {
    const notifForm = document.getElementById('notification-form');
    if (notifForm) {
        notifForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const prefs = [];
            if (document.getElementById('notifyEmail').checked) prefs.push('Email');
            if (document.getElementById('notifySMS').checked) prefs.push('SMS');
            if (document.getElementById('notifyTelegram').checked) prefs.push('Telegram');
            showNotification('Preferences saved: ' + (prefs.length ? prefs.join(', ') : 'None'), 'success');
        });
    }
}
// Handle strategy creation form
function handleStrategyForm() {
    const strategyForm = document.getElementById('strategy-form');
    if (strategyForm) {
        strategyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('strategy-name').value;
            const type = document.getElementById('strategy-type').value;
            const params = document.getElementById('parameters').value;
            if (name && type) {
                alert(`Strategy "${name}" (${type}) saved!\nParameters: ${params}`);
                strategyForm.reset();
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }
}

// Render a sample analytics chart
function renderAnalyticsChart() {
    const ctx = document.getElementById('performanceChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
                datasets: [{
                    label: 'Portfolio Value',
                    data: [10000, 10250, 10100, 10500, 10750],
                    borderColor: '#222e50',
                    backgroundColor: 'rgba(34,46,80,0.1)',
                    tension: 0.3,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: true }
                },
                scales: {
                    y: { beginAtZero: false }
                }
            }
        });
    }
}
// script.js
// Handles UI interactions and data fetching for the trading dashboard

// Example: Fetch market data (placeholder)
function fetchMarketData() {
    // Replace with real API call
    document.getElementById('market-data').innerText = 'Market data will appear here.';
}


// Place trade with action (buy/sell)
function placeTrade(action) {
    const symbol = document.getElementById('symbol').value;
    const quantity = document.getElementById('quantity').value;
    if (!symbol || !quantity) {
        alert('Please enter both symbol and quantity.');
        return;
    }
    alert(`${action.toUpperCase()} order placed for ${quantity} ${symbol} (simulation)!`);
}

document.addEventListener('DOMContentLoaded', function() {
    // Initialize dark mode toggle
    initDarkModeToggle();
    fetchMarketData();
    document.getElementById('buy-btn').addEventListener('click', function() {
        placeTrade('buy');
    });
    document.getElementById('sell-btn').addEventListener('click', function() {
        placeTrade('sell');
    });

    // Login form handling
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value.trim().toLowerCase();
            const password = document.getElementById('password').value;
            if (!username || !password) {
                alert('Please enter username and password.');
                return;
            }
            if (username !== 'patrick') {
                alert('Access denied. Only Patrick can log in.');
                return;
            }
            alert('Login successful! (simulation)');
            // Hide modal (Bootstrap 5)
            const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
            loginModal.hide();
        });
    }

    // Strategy creation form
    handleStrategyForm();

    // Analytics chart
    renderAnalyticsChart();

    // Notification preferences form
    handleNotificationForm();

    // Render footprint chart for selected symbol only if visible
    const symbolSelect = document.getElementById('footprint-symbol');
    let currentSymbol = symbolSelect ? symbolSelect.value : 'BTCUSDT';
    const chartDiv = document.getElementById('footprint-placeholder');
    function maybeRenderFootprint() {
        if (chartDiv && chartDiv.style.display !== 'none') {
            renderFootprintChart(currentSymbol);
        }
    }
    maybeRenderFootprint();
    if (symbolSelect) {
        symbolSelect.addEventListener('change', function() {
            currentSymbol = this.value;
            maybeRenderFootprint();
        });
    }

    // Initialize show/hide button for footprint chart
    const btn = document.getElementById('toggle-footprint-btn');
    if (btn && chartDiv) {
        btn.addEventListener('click', function() {
            if (chartDiv.style.display === 'none') {
                chartDiv.style.display = '';
                btn.textContent = 'Hide Footprint Chart';
                renderFootprintChart(currentSymbol);
            } else {
                chartDiv.style.display = 'none';
                btn.textContent = 'Show Footprint Chart';
            }
        });
    }
});

