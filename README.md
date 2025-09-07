# Weather Forecast Website

A responsive and modern weather forecasting website that displays real-time weather data and 5-day forecasts using the OpenWeatherMap API.

## Features

- **Current Weather**: Displays current temperature, weather conditions, and "feels like" temperature
- **5-Day Forecast**: Shows weather forecast for the next 5 days with average temperatures
- **Weather Details**: Includes humidity, wind speed, pressure, and visibility information
- **Location Search**: Search for weather by city name
- **Geolocation**: Get weather for your current location
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean and attractive interface with smooth animations

## Setup Instructions

### 1. Get OpenWeatherMap API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to the API Keys section
4. Generate a new API key (it may take a few hours to activate)

### 2. Configure the API Key

Open `script.js` and replace `'your_api_key_here'` with your actual API key:

```javascript
const API_KEY = 'your_actual_api_key_here';
```

### 3. Run the Website

Simply open `index.html` in your web browser, or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000` in your browser.

## File Structure

```
weather-forecast/
├── index.html          # Main HTML file
├── style.css           # CSS styles
├── script.js           # JavaScript functionality
├── README.md           # This file
└── weather.api         # API configuration placeholder
```

## API Usage

This website uses the OpenWeatherMap API:
- Current Weather API: `/weather`
- 5-Day Forecast API: `/forecast`

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Geolocation Note

The geolocation feature requires HTTPS in production. For local development, most modern browsers allow geolocation on localhost.

## Customization

You can customize:
- Colors in `style.css`
- Weather icons in the `getWeatherIcon()` function
- Additional weather metrics
- Styling and layout

## Error Handling

The website includes error handling for:
- Invalid city names
- API rate limits
- Geolocation permission denial
- Network connectivity issues

## License

This project is open source and available under the MIT License.
