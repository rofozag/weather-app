// API Configuration
const API_KEY = 'a5c0c35e49c534e170be06608f31fcdb'; // You'll need to get this from OpenWeatherMap
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// DOM Elements
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const locationBtn = document.getElementById('location-btn');
const currentWeather = document.getElementById('current-weather');
const forecastCards = document.getElementById('forecast-cards');
const detailsGrid = document.getElementById('details-grid');

// Event Listeners
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeatherData(city);
    }
});

locationBtn.addEventListener('click', getCurrentLocationWeather);

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            getWeatherData(city);
        }
    }
});

// Get weather data for a specific city
async function getWeatherData(city) {
    try {
        showLoading();
        
        // Get current weather
        const currentResponse = await fetch(
            `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        
        if (!currentResponse.ok) {
            throw new Error('City not found');
        }
        
        const currentData = await currentResponse.json();
        
        // Get 5-day forecast
        const forecastResponse = await fetch(
            `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
        );
        
        if (!forecastResponse.ok) {
            throw new Error('Forecast data not available');
        }
        
        const forecastData = await forecastResponse.json();
        
        displayWeatherData(currentData, forecastData);
        
    } catch (error) {
        showError(error.message);
    }
}

// Get weather data for current location
function getCurrentLocationWeather() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    showLoading();
                    
                    const { latitude, longitude } = position.coords;
                    
                    // Get current weather
                    const currentResponse = await fetch(
                        `${BASE_URL}/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
                    );
                    
                    if (!currentResponse.ok) {
                        throw new Error('Location weather data not available');
                    }
                    
                    const currentData = await currentResponse.json();
                    
                    // Get 5-day forecast
                    const forecastResponse = await fetch(
                        `${BASE_URL}/forecast?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
                    );
                    
                    if (!forecastResponse.ok) {
                        throw new Error('Forecast data not available');
                    }
                    
                    const forecastData = await forecastResponse.json();
                    
                    displayWeatherData(currentData, forecastData);
                    
                } catch (error) {
                    showError(error.message);
                }
            },
            (error) => {
                showError('Geolocation permission denied');
            }
        );
    } else {
        showError('Geolocation is not supported by this browser');
    }
}

// Display weather data
function displayWeatherData(currentData, forecastData) {
    displayCurrentWeather(currentData);
    displayForecast(forecastData);
    displayWeatherDetails(currentData);
}

// Display current weather
function displayCurrentWeather(data) {
    const weatherIcon = getWeatherIcon(data.weather[0].icon);
    
    currentWeather.innerHTML = `
        <div class="weather-card">
            <h2 class="city-name">${data.name}, ${data.sys.country}</h2>
            <div class="weather-icon">${weatherIcon}</div>
            <div class="temperature">${Math.round(data.main.temp)}°C</div>
            <div class="weather-description">${data.weather[0].description}</div>
            <div class="feels-like">Feels like: ${Math.round(data.main.feels_like)}°C</div>
        </div>
    `;
}

// Display 5-day forecast
function displayForecast(data) {
    // Group forecast by day
    const dailyForecast = {};
    data.list.forEach(item => {
        const date = new Date(item.dt * 1000);
        const day = date.toDateString();
        
        if (!dailyForecast[day]) {
            dailyForecast[day] = {
                date: date,
                temps: [],
                descriptions: [],
                icons: []
            };
        }
        
        dailyForecast[day].temps.push(item.main.temp);
        dailyForecast[day].descriptions.push(item.weather[0].description);
        dailyForecast[day].icons.push(item.weather[0].icon);
    });
    
    // Get next 5 days (excluding today)
    const forecastDays = Object.keys(dailyForecast)
        .filter(day => day !== new Date().toDateString())
        .slice(0, 5);
    
    forecastCards.innerHTML = forecastDays.map(day => {
        const forecast = dailyForecast[day];
        const avgTemp = Math.round(forecast.temps.reduce((a, b) => a + b) / forecast.temps.length);
        const mainDescription = getMostFrequent(forecast.descriptions);
        const mainIcon = getMostFrequent(forecast.icons);
        const weatherIcon = getWeatherIcon(mainIcon);
        
        return `
            <div class="forecast-card">
                <div class="forecast-date">${forecast.date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</div>
                <div class="forecast-icon">${weatherIcon}</div>
                <div class="forecast-temp">${avgTemp}°C</div>
                <div class="forecast-description">${mainDescription}</div>
            </div>
        `;
    }).join('');
}

// Display weather details
function displayWeatherDetails(data) {
    detailsGrid.innerHTML = `
        <div class="detail-item">
            <div class="detail-label">Humidity</div>
            <div class="detail-value">${data.main.humidity}%</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Wind Speed</div>
            <div class="detail-value">${data.wind.speed} m/s</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Pressure</div>
            <div class="detail-value">${data.main.pressure} hPa</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Visibility</div>
            <div class="detail-value">${(data.visibility / 1000).toFixed(1)} km</div>
        </div>
    `;
}

// Helper function to get most frequent item in array
function getMostFrequent(arr) {
    return arr.sort((a, b) =>
        arr.filter(v => v === a).length - arr.filter(v => v === b).length
    ).pop();
}

// Get weather icon based on OpenWeatherMap icon code
function getWeatherIcon(iconCode) {
    const iconMap = {
        '01d': '☀️', '01n': '🌙',
        '02d': '⛅', '02n': '⛅',
        '03d': '☁️', '03n': '☁️',
        '04d': '☁️', '04n': '☁️',
        '09d': '🌧️', '09n': '🌧️',
        '10d': '🌦️', '10n': '🌦️',
        '11d': '⛈️', '11n': '⛈️',
        '13d': '❄️', '13n': '❄️',
        '50d': '🌫️', '50n': '🌫️'
    };
    
    return iconMap[iconCode] || '🌤️';
}

// Show loading state
function showLoading() {
    currentWeather.innerHTML = '<div class="loading">Loading weather data...</div>';
    forecastCards.innerHTML = '';
    detailsGrid.innerHTML = '';
}

// Show error message
function showError(message) {
    currentWeather.innerHTML = `<div class="error">Error: ${message}</div>`;
    forecastCards.innerHTML = '';
    detailsGrid.innerHTML = '';
}

// Initialize with a default city
getWeatherData('Nigeria');
