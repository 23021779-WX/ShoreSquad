/**
 * ShoreSquad - API Integration Guide
 * Examples for integrating real APIs with the application
 */

// ====================================
// 1. OPENWEATHERMAP API INTEGRATION
// ====================================

/**
 * Integrated Weather Service with Real API
 * Sign up at: https://openweathermap.org/api
 */
const WeatherAPI = {
    apiKey: 'YOUR_API_KEY_HERE', // Replace with your key
    baseUrl: 'https://api.openweathermap.org/data/2.5',

    /**
     * Fetch real weather data
     */
    async getWeather(latitude, longitude) {
        try {
            const response = await fetch(
                `${this.baseUrl}/weather?lat=${latitude}&lon=${longitude}&appid=${this.apiKey}&units=metric`
            );
            
            if (!response.ok) throw new Error('Weather API error');
            
            const data = await response.json();
            
            return {
                temp: Math.round(data.main.temp),
                humidity: data.main.humidity,
                windSpeed: Math.round(data.wind.speed),
                condition: data.weather[0].main,
                icon: this.getWeatherEmoji(data.weather[0].main)
            };
        } catch (error) {
            console.error('Weather API Error:', error);
            throw error;
        }
    },

    /**
     * Convert weather condition to emoji
     */
    getWeatherEmoji(condition) {
        const conditions = {
            'Clear': '☀️',
            'Clouds': '☁️',
            'Rainy': '🌧️',
            'Drizzle': '🌦️',
            'Thunderstorm': '⛈️',
            'Snow': '❄️',
            'Mist': '🌫️'
        };
        return conditions[condition] || '🌤️';
    },

    /**
     * Get forecast for 5 days
     */
    async getForecast(latitude, longitude) {
        try {
            const response = await fetch(
                `${this.baseUrl}/forecast?lat=${latitude}&lon=${longitude}&appid=${this.apiKey}&units=metric`
            );
            
            if (!response.ok) throw new Error('Forecast API error');
            
            const data = await response.json();
            
            // Process 5-day forecast
            return data.list.filter((item, index) => index % 8 === 0).map(item => ({
                date: new Date(item.dt * 1000).toLocaleDateString(),
                temp: Math.round(item.main.temp),
                condition: item.weather[0].main,
                icon: this.getWeatherEmoji(item.weather[0].main)
            }));
        } catch (error) {
            console.error('Forecast API Error:', error);
            throw error;
        }
    }
};

// ====================================
// 2. MAPBOX / LEAFLET MAP INTEGRATION
// ====================================

/**
 * Leaflet Map Implementation
 * Library: https://leafletjs.com
 * 
 * Add to index.html:
 * <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
 * <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"><\/script>
 */
const MapManager = {
    map: null,
    markers: [],

    /**
     * Initialize map
     */
    init(containerId, latitude, longitude) {
        // Create map centered on user location
        this.map = L.map(containerId).setView([latitude, longitude], 13);

        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(this.map);

        // Add user location marker
        L.circleMarker([latitude, longitude], {
            radius: 10,
            fillColor: '#0066CC',
            color: '#1a2332',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
        }).addTo(this.map).bindPopup('📍 Your Location');

        return this.map;
    },

    /**
     * Add cleanup event markers
     */
    addCleanupMarker(latitude, longitude, event) {
        const marker = L.marker([latitude, longitude], {
            icon: L.icon({
                iconUrl: '🌊', // Use emoji or custom icon
                iconSize: [32, 32]
            })
        }).addTo(this.map);

        const popup = `
            <strong>${event.name}</strong><br>
            📅 ${event.date}<br>
            👥 ${event.participants} people<br>
            <button onclick="joinCleanup('${event.id}')">Join Event</button>
        `;

        marker.bindPopup(popup);
        this.markers.push(marker);

        return marker;
    },

    /**
     * Draw beach boundaries/zones
     */
    addBeachZone(coordinates, beachName) {
        const polygon = L.polygon(coordinates, {
            color: '#00D4AA',
            weight: 2,
            opacity: 0.7,
            fillOpacity: 0.2
        }).addTo(this.map);

        polygon.bindPopup(`🏖️ ${beachName}`);
        return polygon;
    },

    /**
     * Clear all markers
     */
    clearMarkers() {
        this.markers.forEach(marker => this.map.removeLayer(marker));
        this.markers = [];
    }
};

// ====================================
// 3. BACKEND API INTEGRATION
// ====================================

/**
 * Backend Service - Connect to Node/Express API
 */
const BackendAPI = {
    baseUrl: 'http://localhost:3000/api', // Replace with your backend URL
    token: localStorage.getItem('auth_token'),

    /**
     * Get all cleanup events
     */
    async getCleanups(filters = {}) {
        try {
            const query = new URLSearchParams(filters).toString();
            const response = await fetch(
                `${this.baseUrl}/cleanups?${query}`,
                {
                    headers: {
                        'Authorization': `Bearer ${this.token}`
                    }
                }
            );

            if (!response.ok) throw new Error('Failed to fetch cleanups');
            return await response.json();
        } catch (error) {
            console.error('Cleanup fetch error:', error);
            throw error;
        }
    },

    /**
     * Create new cleanup event
     */
    async createCleanup(cleanupData) {
        try {
            const response = await fetch(
                `${this.baseUrl}/cleanups`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${this.token}`
                    },
                    body: JSON.stringify(cleanupData)
                }
            );

            if (!response.ok) throw new Error('Failed to create cleanup');
            return await response.json();
        } catch (error) {
            console.error('Cleanup creation error:', error);
            throw error;
        }
    },

    /**
     * Join a cleanup event
     */
    async joinCleanup(cleanupId, userId) {
        try {
            const response = await fetch(
                `${this.baseUrl}/cleanups/${cleanupId}/join`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${this.token}`
                    },
                    body: JSON.stringify({ userId })
                }
            );

            if (!response.ok) throw new Error('Failed to join cleanup');
            return await response.json();
        } catch (error) {
            console.error('Join cleanup error:', error);
            throw error;
        }
    },

    /**
     * Get user profile
     */
    async getUserProfile(userId) {
        try {
            const response = await fetch(
                `${this.baseUrl}/users/${userId}`,
                {
                    headers: {
                        'Authorization': `Bearer ${this.token}`
                    }
                }
            );

            if (!response.ok) throw new Error('Failed to fetch profile');
            return await response.json();
        } catch (error) {
            console.error('Profile fetch error:', error);
            throw error;
        }
    },

    /**
     * Login user
     */
    async login(email, password) {
        try {
            const response = await fetch(
                `${this.baseUrl}/auth/login`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email, password })
                }
            );

            if (!response.ok) throw new Error('Login failed');
            
            const data = await response.json();
            localStorage.setItem('auth_token', data.token);
            this.token = data.token;
            
            return data;
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        }
    }
};

// ====================================
// 4. GOOGLE MAPS ALTERNATIVE
// ====================================

/**
 * Google Maps Integration
 * Add to index.html:
 * <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY"><\/script>
 */
const GoogleMapManager = {
    map: null,
    infoWindows: [],

    /**
     * Initialize Google Map
     */
    init(containerId, latitude, longitude) {
        const mapOptions = {
            zoom: 13,
            center: { lat: latitude, lng: longitude },
            styles: [
                {
                    featureType: 'water',
                    elementType: 'geometry',
                    stylers: [{ color: '#00D4AA' }]
                },
                {
                    featureType: 'land',
                    elementType: 'geometry',
                    stylers: [{ color: '#F5F3E8' }]
                }
            ]
        };

        this.map = new google.maps.Map(
            document.getElementById(containerId),
            mapOptions
        );

        // Add user location marker
        new google.maps.Marker({
            position: { lat: latitude, lng: longitude },
            map: this.map,
            title: 'Your Location',
            icon: '🌊'
        });
    },

    /**
     * Add cleanup marker
     */
    addCleanupMarker(latitude, longitude, event) {
        const marker = new google.maps.Marker({
            position: { lat: latitude, lng: longitude },
            map: this.map,
            title: event.name
        });

        const infoWindow = new google.maps.InfoWindow({
            content: `
                <div style="padding: 10px;">
                    <h3>${event.name}</h3>
                    <p>📅 ${event.date}</p>
                    <p>👥 ${event.participants} participants</p>
                    <button onclick="joinCleanup('${event.id}')">Join</button>
                </div>
            `
        });

        marker.addListener('click', () => {
            this.infoWindows.forEach(iw => iw.close());
            infoWindow.open(this.map, marker);
        });

        this.infoWindows.push(infoWindow);
    }
};

// ====================================
// 5. INTEGRATION EXAMPLES
// ====================================

/**
 * Example: Initialize app with real APIs
 */
async function initializeWithRealAPIs() {
    try {
        // 1. Get user location
        const position = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject);
        });

        const { latitude, longitude } = position.coords;

        // 2. Fetch real weather
        const weather = await WeatherAPI.getWeather(latitude, longitude);
        console.log('Weather:', weather);

        // 3. Initialize map
        MapManager.init('mapContainer', latitude, longitude);

        // 4. Fetch cleanup events from backend
        const cleanups = await BackendAPI.getCleanups({
            radius: 10,
            sort: 'distance'
        });

        // 5. Add cleanup markers to map
        cleanups.forEach(cleanup => {
            MapManager.addCleanupMarker(
                cleanup.latitude,
                cleanup.longitude,
                cleanup
            );
        });

        showToast('✅ Map loaded with nearby cleanups!', 'success');
    } catch (error) {
        console.error('Initialization error:', error);
        showToast('❌ Failed to load data', 'error');
    }
}

/**
 * Example: Join a cleanup event
 */
async function joinCleanup(cleanupId) {
    try {
        const userId = localStorage.getItem('user_id');
        const result = await BackendAPI.joinCleanup(cleanupId, userId);
        showToast('🎉 Successfully joined cleanup!', 'success');
        return result;
    } catch (error) {
        console.error('Join error:', error);
        showToast('❌ Failed to join cleanup', 'error');
    }
}

// ====================================
// EXPORT FOR USE IN PRODUCTION
// ====================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        WeatherAPI,
        MapManager,
        GoogleMapManager,
        BackendAPI,
        initializeWithRealAPIs,
        joinCleanup
    };
}
