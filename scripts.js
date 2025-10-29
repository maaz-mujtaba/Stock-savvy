// Stock Savvy - Main JavaScript File
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }));
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Form validation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#ef4444';
                } else {
                    field.style.borderColor = '#e5e7eb';
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                alert('Please fill in all required fields');
            }
        });
    });
    
    // Price update simulation (for demo purposes)
    function updatePrices() {
        const priceElements = document.querySelectorAll('.stock-price, .current-price');
        priceElements.forEach(element => {
            if (element.textContent.includes('₹')) {
                const currentPrice = parseFloat(element.textContent.replace('₹', '').replace(',', ''));
                const change = (Math.random() - 0.5) * 0.02; // Random change up to 2%
                const newPrice = currentPrice * (1 + change);
                element.textContent = `₹${newPrice.toFixed(0)}`;
            }
        });
        
        // Update change percentages
        const changeElements = document.querySelectorAll('.stock-change');
        changeElements.forEach(element => {
            if (element.textContent.includes('%')) {
                const change = (Math.random() - 0.5) * 6; // Random change up to 6%
                const isPositive = change > 0;
                element.className = `stock-change ${isPositive ? 'positive' : 'negative'}`;
                element.textContent = `${isPositive ? '+' : ''}${change.toFixed(1)}%`;
            }
        });
    }
    
    // Update prices every 5 seconds (demo only)
    setInterval(updatePrices, 5000);
    
    // Search functionality
    const searchInput = document.getElementById('stockSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const stockCards = document.querySelectorAll('.stock-card, .stock-tile');
            
            stockCards.forEach(card => {
                const stockName = card.querySelector('h3, h4').textContent.toLowerCase();
                if (stockName.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
    
    // Modal functionality
    window.showModal = function(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'block';
        }
    };
    
    window.hideModal = function(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'none';
        }
    };
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    });
    
    // Notification system
    window.showNotification = function(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 2rem;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            transition: all 0.3s ease;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
        
        switch(type) {
            case 'success':
                notification.style.backgroundColor = '#10b981';
                break;
            case 'error':
                notification.style.backgroundColor = '#ef4444';
                break;
            case 'warning':
                notification.style.backgroundColor = '#f59e0b';
                break;
            default:
                notification.style.backgroundColor = '#3b82f6';
        }
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    };
    
    // Local storage for user preferences
    const userPreferences = {
        save: function(key, value) {
            localStorage.setItem(`stocksavvy_${key}`, JSON.stringify(value));
        },
        
        load: function(key, defaultValue = null) {
            const stored = localStorage.getItem(`stocksavvy_${key}`);
            return stored ? JSON.parse(stored) : defaultValue;
        },
        
        remove: function(key) {
            localStorage.removeItem(`stocksavvy_${key}`);
        }
    };
    
    // Apply saved theme preference
    const savedTheme = userPreferences.load('theme', 'light');
    document.body.classList.add(`theme-${savedTheme}`);
    
    // Portfolio simulation data
    const portfolioData = {
        stocks: userPreferences.load('portfolio', [
            { symbol: 'RELIANCE', quantity: 10, avgPrice: 2400, currentPrice: 2450 },
            { symbol: 'TCS', quantity: 5, avgPrice: 3150, currentPrice: 3200 },
            { symbol: 'HDFCBANK', quantity: 8, avgPrice: 1720, currentPrice: 1680 }
        ]),
        
        addStock: function(symbol, quantity, price) {
            this.stocks.push({ symbol, quantity, avgPrice: price, currentPrice: price });
            userPreferences.save('portfolio', this.stocks);
            this.updateDisplay();
        },
        
        removeStock: function(symbol) {
            this.stocks = this.stocks.filter(stock => stock.symbol !== symbol);
            userPreferences.save('portfolio', this.stocks);
            this.updateDisplay();
        },
        
        updateDisplay: function() {
            // Update portfolio display if we're on the portfolio page
            const portfolioTable = document.querySelector('.holdings-table');
            if (portfolioTable) {
                // Rebuild table with current data
                location.reload(); // Simple approach for demo
            }
        }
    };
    
    // Expose portfolio functions globally
    window.portfolioData = portfolioData;
    
    // AI prediction simulation
    const aiPredictions = {
        generatePrediction: function(symbol) {
            const confidence = Math.floor(Math.random() * 30) + 70; // 70-100%
            const changePercent = (Math.random() - 0.5) * 20; // -10% to +10%
            const signal = changePercent > 5 ? 'BUY' : changePercent < -5 ? 'SELL' : 'HOLD';
            
            return {
                symbol,
                confidence,
                changePercent,
                signal,
                reasons: this.getReasons(signal)
            };
        },
        
        getReasons: function(signal) {
            const reasons = {
                'BUY': [
                    'Strong quarterly earnings growth',
                    'Positive market sentiment',
                    'Technical indicators show upward trend',
                    'Institutional buying interest'
                ],
                'SELL': [
                    'Declining revenue trends',
                    'Regulatory concerns',
                    'Technical indicators show downtrend',
                    'Market volatility risks'
                ],
                'HOLD': [
                    'Stable fundamentals',
                    'Mixed market signals',
                    'Waiting for clearer direction',
                    'Good dividend yield'
                ]
            };
            
            return reasons[signal] || reasons['HOLD'];
        }
    };
    
    // Initialize page-specific functionality
    const currentPage = window.location.pathname.split('/').pop().replace('.html', '') || 'index';
    
    switch(currentPage) {
        case 'dashboard':
            initializeDashboard();
            break;
        case 'portfolio':
            initializePortfolio();
            break;
        case 'smartstart':
            initializeSmartStart();
            break;
        case 'predictions':
            initializePredictions();
            break;
    }
    
    function initializeDashboard() {
        // Dashboard-specific initialization
        console.log('Dashboard initialized');
    }
    
    function initializePortfolio() {
        // Portfolio-specific initialization
        const addStockButtons = document.querySelectorAll('[data-action="add-stock"]');
        addStockButtons.forEach(button => {
            button.addEventListener('click', function() {
                const symbol = this.getAttribute('data-symbol');
                showModal('addStockModal');
            });
        });
    }
    
    function initializeSmartStart() {
        // Smart Start specific initialization
        console.log('Smart Start initialized');
    }
    
    function initializePredictions() {
        // Predictions specific initialization
        console.log('Predictions initialized');
    }
    
    // Error handling
    window.addEventListener('error', function(event) {
        console.error('Stock Savvy Error:', event.error);
        showNotification('An error occurred. Please refresh the page.', 'error');
    });
    
    // Performance monitoring (simple)
    if ('performance' in window) {
        window.addEventListener('load', function() {
            const loadTime = performance.now();
            console.log(`Stock Savvy loaded in ${loadTime.toFixed(2)}ms`);
        });
    }
});

// Utility functions
const utils = {
    formatCurrency: function(amount, currency = '₹') {
        return `${currency}${amount.toLocaleString('en-IN')}`;
    },
    
    formatPercentage: function(percent, decimals = 1) {
        const sign = percent >= 0 ? '+' : '';
        return `${sign}${percent.toFixed(decimals)}%`;
    },
    
    calculateReturns: function(currentPrice, buyPrice) {
        return ((currentPrice - buyPrice) / buyPrice) * 100;
    },
    
    debounce: function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};

// Export for use in other files
window.StockSavvyUtils = utils;