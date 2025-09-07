// Configuration file for Weather Forecast App
const CONFIG = {
    // OpenWeatherMap API Configuration
    API: {
        KEY: 'a5c0c35e49c534e170be06608f31fcdb', // Replace with your actual API key
        BASE_URL: 'https://api.openweathermap.org/data/2.5',
        ENDPOINTS: {
            CURRENT_WEATHER: '/weather',
            FORECAST: '/forecast',
            ONECALL: '/onecall' // For more detailed data if needed
        },
        UNITS: 'metric', // metric, imperial, or standard
        LANG: 'en' // Language code
    },

    // App Settings
    SETTINGS: {
        DEFAULT_CITY: 'London',
        REFRESH_INTERVAL: 300000, // 5 minutes in milliseconds
        MAX_RECENT_SEARCHES: 5,
        THEME: 'auto' // auto, light, dark
    },

    // Weather Icons Mapping
    WEATHER_ICONS: {
        '01d': '☀️', // Clear sky (day)
        '01n': '🌙', // Clear sky (night)
        '02d': '⛅', // Few clouds (day)
        '02n': '⛅', // Few clouds (night)
        '03d': '☁️', // Scattered clouds
        '03n': '☁️', // Scattered clouds
        '04d': '☁️', // Broken clouds
        '04n': '☁️', // Broken clouds
        '09d': '🌧️', // Shower rain
        '09n': '🌧️', // Shower rain
        '10d': '🌦️', // Rain (day)
        '10n': '🌦️', // Rain (night)
        '11d': '⛈️', // Thunderstorm (day)
        '11n': '⛈️', // Thunderstorm (night)
        '13d': '❄️', // Snow
        '13n': '❄️', // Snow
        '50d': '🌫️', // Mist
        '50n': '🌫️'  // Mist
    },

    // Temperature Ranges for Color Coding (optional)
    TEMPERATURE_RANGES: {
        FREEZING: { min: -50, max: 0, color: '#74b9ff' },
        COLD: { min: 0, max: 10, color: '#a29bfe' },
        COOL: { min: 10, max: 20, color: '#55efc4' },
        WARM: { min: 20, max: 30, color: '#fdcb6e' },
        HOT: { min: 30, max: 40, color: '#e17055' },
        VERY_HOT: { min: 40, max: 50, color: '#d63031' }
    },

    // Wind Speed Descriptions
    WIND_SPEED_DESCRIPTIONS: {
        0.3: 'Calm',
        1.6: 'Light air',
        3.4: 'Light breeze',
        5.5: 'Gentle breeze',
        8.0: 'Moderate breeze',
        10.8: 'Fresh breeze',
        13.9: 'Strong breeze',
        17.2: 'Near gale',
        20.8: 'Gale',
        24.5: 'Strong gale',
        28.5: 'Storm',
        32.7: 'Violent storm'
    }
};

// Export for use in other files (if using modules)
// Note: This is a global config, so we'll access it directly
