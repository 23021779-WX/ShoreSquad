/**
 * ShoreSquad - Beach Cleanup Web App
 * Interactive JavaScript with Geolocation, Weather, Crew Management, and Storage
 */

// ====================================
// UTILITY FUNCTIONS
// ====================================

/**
 * Show toast notifications
 * @param {string} message - Message to display
 * @param {string} type - 'success', 'error', or 'warning'
 * @param {number} duration - Display duration in ms
 */
function showToast(message, type = 'success', duration = 3000) {
    const toastContainer = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.setAttribute('role', 'alert');
    toast.textContent = message;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, duration);
}

/**
 * Format number for display
 */
function formatNumber(num) {
    return new Intl.NumberFormat().format(num);
}

/**
 * Save data to localStorage
 */
function saveToStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error('Storage error:', error);
    }
}

/**
 * Retrieve data from localStorage
 */
function getFromStorage(key, defaultValue = null) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        console.error('Storage error:', error);
        return defaultValue;
    }
}

// ====================================
// GEOLOCATION & WEATHER
// ====================================

class WeatherManager {
    constructor() {
        this.apiKey = 'demo'; // Replace with your OpenWeatherMap API key
        this.weatherWidget = document.getElementById('weatherWidget');
    }

    /**
     * Get user's location
     */
    getUserLocation() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Geolocation not supported'));
                return;
            }

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    resolve({
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude
                    });
                },
                (error) => {
                    console.warn('Location access denied:', error);
                    reject(error);
                },
                {
                    enableHighAccuracy: false,
                    timeout: 5000,
                    maximumAge: 3600000
                }
            );
        });
    }

    /**
     * Fetch weather data (using OpenWeatherMap API)
     */
    async fetchWeather(latitude, longitude) {
        try {
            // Demo implementation - replace with actual API call
            const weatherData = {
                temp: Math.round(Math.random() * 30 + 10),
                humidity: Math.round(Math.random() * 40 + 50),
                windSpeed: Math.round(Math.random() * 20 + 5),
                condition: ['Sunny', 'Cloudy', 'Partly Cloudy'][Math.floor(Math.random() * 3)],
                icon: ['☀️', '☁️', '⛅'][Math.floor(Math.random() * 3)]
            };

            return weatherData;
        } catch (error) {
            console.error('Weather fetch error:', error);
            throw error;
        }
    }

    /**
     * Render weather widget
     */
    renderWeather(weather) {
        const html = `
            <div class="weather-content">
                <div style="font-size: 4rem; margin-bottom: 1rem;">${weather.icon}</div>
                <p style="font-size: 1.5rem; margin-bottom: 0.5rem; font-weight: bold;">${weather.condition}</p>
                <p style="font-size: 3rem; margin-bottom: 1rem; color: #0066CC;">${weather.temp}°C</p>
                <div style="display: flex; gap: 2rem; justify-content: center; font-size: 1.1rem;">
                    <div>
                        <span style="display: block; font-size: 0.9rem; color: #666;">Humidity</span>
                        <span style="font-weight: bold;">${weather.humidity}%</span>
                    </div>
                    <div>
                        <span style="display: block; font-size: 0.9rem; color: #666;">Wind Speed</span>
                        <span style="font-weight: bold;">${weather.windSpeed} km/h</span>
                    </div>
                </div>
            </div>
        `;
        this.weatherWidget.innerHTML = html;
    }

    /**
     * Initialize weather
     */
    async init() {
        try {
            const location = await this.getUserLocation();
            const weather = await this.fetchWeather(location.latitude, location.longitude);
            this.renderWeather(weather);
            showToast('📍 Location detected!', 'success');
        } catch (error) {
            // Fallback: show demo weather
            const demoWeather = {
                temp: 22,
                humidity: 65,
                windSpeed: 12,
                condition: 'Partly Cloudy',
                icon: '⛅'
            };
            this.renderWeather(demoWeather);
            showToast('Using demo weather data', 'warning');
        }
    }
}

// ====================================
// CREW MANAGEMENT
// ====================================

class CrewManager {
    constructor() {
        this.crew = getFromStorage('shoreSquadCrew', []);
        this.crewList = document.getElementById('crewList');
        this.crewNameInput = document.getElementById('crewNameInput');
        this.addCrewBtn = document.getElementById('addCrewBtn');

        this.addCrewBtn.addEventListener('click', () => this.addCrewMember());
        this.crewNameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addCrewMember();
        });

        this.render();
    }

    /**
     * Add crew member
     */
    addCrewMember() {
        const name = this.crewNameInput.value.trim();
        
        if (!name) {
            showToast('Please enter a crew member name', 'warning');
            return;
        }

        if (name.length > 50) {
            showToast('Name too long (max 50 characters)', 'warning');
            return;
        }

        const member = {
            id: Date.now(),
            name: name,
            joinDate: new Date().toLocaleDateString(),
            cleanups: 0
        };

        this.crew.push(member);
        saveToStorage('shoreSquadCrew', this.crew);
        this.crewNameInput.value = '';
        this.render();
        showToast(`👥 ${name} joined the crew!`, 'success');
    }

    /**
     * Remove crew member
     */
    removeCrewMember(id) {
        const member = this.crew.find(m => m.id === id);
        this.crew = this.crew.filter(m => m.id !== id);
        saveToStorage('shoreSquadCrew', this.crew);
        this.render();
        showToast(`${member.name} removed from crew`, 'success');
    }

    /**
     * Render crew list
     */
    render() {
        if (this.crew.length === 0) {
            this.crewList.innerHTML = '<div class="empty-state"><p>👥 No crew members yet. Start by adding friends!</p></div>';
            return;
        }

        this.crewList.innerHTML = this.crew.map(member => `
            <div class="crew-item" role="listitem">
                <div>
                    <div class="crew-item-name">${this.escapeHtml(member.name)}</div>
                    <small style="color: #999;">Joined ${member.joinDate}</small>
                </div>
                <button 
                    class="btn-remove" 
                    onclick="crewManager.removeCrewMember(${member.id})"
                    aria-label="Remove ${this.escapeHtml(member.name)} from crew"
                >
                    Remove
                </button>
            </div>
        `).join('');
    }

    /**
     * Escape HTML to prevent XSS
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// ====================================
// IMPACT TRACKING
// ====================================

class ImpactTracker {
    constructor() {
        this.stats = getFromStorage('shoreSquadStats', {
            cleanups: 0,
            participants: 0,
            trash: 0,
            beaches: 0
        });
        this.updateDisplay();
    }

    /**
     * Record a cleanup event
     */
    recordCleanup(data = {}) {
        this.stats.cleanups += data.cleanups || 1;
        this.stats.participants += data.participants || 1;
        this.stats.trash += data.trash || 0;
        this.stats.beaches += data.beaches || 1;

        saveToStorage('shoreSquadStats', this.stats);
        this.updateDisplay();
        showToast('🎉 Cleanup recorded! Amazing impact!', 'success');
    }

    /**
     * Update impact display
     */
    updateDisplay() {
        document.getElementById('totalCleanups').textContent = formatNumber(this.stats.cleanups);
        document.getElementById('totalParticipants').textContent = formatNumber(this.stats.participants);
        document.getElementById('totalTrash').textContent = formatNumber(this.stats.trash);
        document.getElementById('totalBeaches').textContent = formatNumber(this.stats.beaches);
    }

    /**
     * Get stats summary
     */
    getStats() {
        return this.stats;
    }
}

// ====================================
// NAVIGATION
// ====================================

class NavigationManager {
    constructor() {
        this.navToggle = document.getElementById('navToggle');
        this.navMenu = document.getElementById('navMenu');
        this.navLinks = document.querySelectorAll('.nav-link');

        this.navToggle.addEventListener('click', () => this.toggleMenu());
        
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar')) {
                this.closeMenu();
            }
        });
    }

    toggleMenu() {
        this.navMenu.classList.toggle('active');
    }

    closeMenu() {
        this.navMenu.classList.remove('active');
    }
}

// ====================================
// MAIN APP INITIALIZATION
// ====================================

class ShoreSquadApp {
    constructor() {
        this.weatherManager = null;
        this.crewManager = null;
        this.impactTracker = null;
        this.navigationManager = null;
    }

    /**
     * Initialize the app
     */
    async init() {
        console.log('🌊 ShoreSquad App Initializing...');

        // Initialize managers
        this.navigationManager = new NavigationManager();
        this.crewManager = new CrewManager();
        this.impactTracker = new ImpactTracker();
        this.weatherManager = new WeatherManager();

        // Initialize weather
        await this.weatherManager.init();

        // Set up event listeners
        this.setupEventListeners();

        console.log('✅ ShoreSquad App Ready!');
    }

    /**
     * Setup additional event listeners
     */
    setupEventListeners() {
        // Join button
        const joinBtn = document.getElementById('joinBtn');
        joinBtn.addEventListener('click', () => {
            showToast('🎉 Check out nearby cleanups below!', 'success');
            document.getElementById('map').scrollIntoView({ behavior: 'smooth' });
        });

        // Demo: Add sample cleanup data on page load
        if (this.impactTracker.stats.cleanups === 0) {
            setTimeout(() => {
                this.impactTracker.recordCleanup({
                    cleanups: 5,
                    participants: 42,
                    trash: 150,
                    beaches: 3
                });
            }, 500);
        }
    }
}

// ====================================
// GLOBAL INSTANCES
// ====================================

// Make managers globally accessible for inline onclick handlers
let crewManager;
let app;

/**
 * DOM Content Loaded - Initialize App
 */
document.addEventListener('DOMContentLoaded', async () => {
    app = new ShoreSquadApp();
    crewManager = app.crewManager; // Global reference for crew management
    await app.init();
});

/**
 * Handle page visibility (resume app when tab becomes active)
 */
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        console.log('🌊 ShoreSquad App Resumed');
    }
});

/**
 * Handle offline/online status
 */
window.addEventListener('online', () => {
    showToast('📡 Back online!', 'success');
});

window.addEventListener('offline', () => {
    showToast('📴 You are offline', 'warning');
});

/**
 * Service Worker Registration (for offline support)
 */
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {
        // Service worker not available (expected for demo)
    });
}

// ====================================
// PERFORMANCE: Lazy Loading Images
// ====================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ====================================
// ACCESSIBILITY: Keyboard Navigation
// ====================================

document.addEventListener('keydown', (e) => {
    // Skip to main content with Ctrl+1
    if (e.ctrlKey && e.key === '1') {
        document.querySelector('main').focus();
    }
});

// ====================================
// DARK MODE SUPPORT
// ====================================

if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.body.classList.add('dark-mode');
}

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (e.matches) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
});
