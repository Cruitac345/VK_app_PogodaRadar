// VK Bridge initialization
vkBridge.send('VKWebAppInit');

// WeatherAPI.com API Key
const API_KEY = 'cacfd66797d643b8bf6193226220101';
const API_BASE = 'https://api.weatherapi.com/v1';

// Translations
const translations = {
    ru: {
        search_placeholder: 'Поиск города...',
        favorites: 'Избранное',
        high: 'Макс',
        low: 'Мин',
        air_quality: 'Качество воздуха',
        hourly_forecast: 'Почасовой прогноз',
        daily_forecast: 'Прогноз на 3 дня',
        home: 'Главная',
        map: 'Карта',
        settings: 'Настройки',
        appearance: 'Внешний вид',
        theme: 'Тема',
        auto: 'Авто',
        light: 'Светлая',
        dark: 'Тёмная',
        units: 'Единицы измерения',
        temperature: 'Температура',
        wind_speed: 'Скорость ветра',
        pressure_unit: 'Давление',
        ms: 'м/с',
        kmh: 'км/ч',
        mph: 'миль/ч',
        mb: 'мбар',
        mmhg: 'мм рт.ст.',
        inhg: 'inHg',
        language: 'Язык',
        app_language: 'Язык приложения',
        social: 'Поделиться',
        about: 'О приложении',
        version: 'Версия',
        developer: 'Разработчик',
        no_favorites: 'Нет избранных городов',
        pm25: 'PM2.5',
        pm10: 'PM10',
        o3: 'Озон',
        no2: 'NO₂',
        so2: 'SO₂',
        co: 'CO',
        now: 'Сейчас',
        good: 'Хорошее',
        moderate: 'Умеренное',
        poor: 'Плохое',
        mon: 'Пн',
        tue: 'Вт',
        wed: 'Ср',
        thu: 'Чт',
        fri: 'Пт',
        sat: 'Сб',
        sun: 'Вс'
    },
    en: {
        search_placeholder: 'Search city...',
        favorites: 'Favorites',
        high: 'High',
        low: 'Low',
        air_quality: 'Air Quality',
        hourly_forecast: 'Hourly Forecast',
        daily_forecast: '3-Day Forecast',
        home: 'Home',
        map: 'Map',
        settings: 'Settings',
        appearance: 'Appearance',
        theme: 'Theme',
        auto: 'Auto',
        light: 'Light',
        dark: 'Dark',
        units: 'Units',
        temperature: 'Temperature',
        wind_speed: 'Wind Speed',
        pressure_unit: 'Pressure',
        ms: 'm/s',
        kmh: 'km/h',
        mph: 'mph',
        mb: 'mbar',
        mmhg: 'mmHg',
        inhg: 'inHg',
        language: 'Language',
        app_language: 'App Language',
        social: 'Share',
        about: 'About',
        version: 'Version',
        developer: 'Developer',
        no_favorites: 'No favorite cities',
        pm25: 'PM2.5',
        pm10: 'PM10',
        o3: 'Ozone',
        no2: 'NO₂',
        so2: 'SO₂',
        co: 'CO',
        now: 'Now',
        good: 'Good',
        moderate: 'Moderate',
        poor: 'Poor',
        mon: 'Mon',
        tue: 'Tue',
        wed: 'Wed',
        thu: 'Thu',
        fri: 'Fri',
        sat: 'Sat',
        sun: 'Sun'
    },
    es: {
        search_placeholder: 'Buscar ciudad...',
        favorites: 'Favoritos',
        high: 'Máx',
        low: 'Mín',
        air_quality: 'Calidad del aire',
        hourly_forecast: 'Pronóstico por horas',
        daily_forecast: 'Pronóstico de 3 días',
        home: 'Inicio',
        map: 'Mapa',
        settings: 'Ajustes',
        appearance: 'Apariencia',
        theme: 'Tema',
        auto: 'Auto',
        light: 'Claro',
        dark: 'Oscuro',
        units: 'Unidades',
        temperature: 'Temperatura',
        wind_speed: 'Velocidad del viento',
        pressure_unit: 'Presión',
        ms: 'm/s',
        kmh: 'km/h',
        mph: 'mph',
        mb: 'mbar',
        mmhg: 'mmHg',
        inhg: 'inHg',
        language: 'Idioma',
        app_language: 'Idioma de la aplicación',
        social: 'Compartir',
        about: 'Acerca de',
        version: 'Versión',
        developer: 'Desarrollador',
        no_favorites: 'No hay ciudades favoritas',
        pm25: 'PM2.5',
        pm10: 'PM10',
        o3: 'Ozono',
        no2: 'NO₂',
        so2: 'SO₂',
        co: 'CO',
        now: 'Ahora',
        good: 'Bueno',
        moderate: 'Moderado',
        poor: 'Malo',
        mon: 'Lun',
        tue: 'Mar',
        wed: 'Mié',
        thu: 'Jue',
        fri: 'Vie',
        sat: 'Sáb',
        sun: 'Dom'
    }
};

// Weather condition translations
const weatherConditions = {
    ru: {
        'Sunny': 'Ясно',
        'Clear': 'Ясно',
        'Partly cloudy': 'Переменная облачность',
        'Cloudy': 'Облачно',
        'Overcast': 'Пасмурно',
        'Mist': 'Дымка',
        'Patchy rain possible': 'Возможен дождь',
        'Patchy snow possible': 'Возможен снег',
        'Patchy sleet possible': 'Возможен мокрый снег',
        'Patchy freezing drizzle possible': 'Возможна ледяная морось',
        'Thundery outbreaks possible': 'Возможна гроза',
        'Blowing snow': 'Метель',
        'Blizzard': 'Буран',
        'Fog': 'Туман',
        'Freezing fog': 'Ледяной туман',
        'Patchy light drizzle': 'Местами небольшая морось',
        'Light drizzle': 'Небольшая морось',
        'Freezing drizzle': 'Ледяная морось',
        'Heavy freezing drizzle': 'Сильная ледяная морось',
        'Patchy light rain': 'Местами небольшой дождь',
        'Light rain': 'Небольшой дождь',
        'Moderate rain at times': 'Временами умеренный дождь',
        'Moderate rain': 'Умеренный дождь',
        'Heavy rain at times': 'Временами сильный дождь',
        'Heavy rain': 'Сильный дождь',
        'Light freezing rain': 'Небольшой ледяной дождь',
        'Moderate or heavy freezing rain': 'Умеренный или сильный ледяной дождь',
        'Light sleet': 'Небольшой мокрый снег',
        'Moderate or heavy sleet': 'Умеренный или сильный мокрый снег',
        'Patchy light snow': 'Местами небольшой снег',
        'Light snow': 'Небольшой снег',
        'Patchy moderate snow': 'Местами умеренный снег',
        'Moderate snow': 'Умеренный снег',
        'Patchy heavy snow': 'Местами сильный снег',
        'Heavy snow': 'Сильный снег',
        'Ice pellets': 'Ледяная крупа',
        'Light rain shower': 'Небольшой ливень',
        'Moderate or heavy rain shower': 'Умеренный или сильный ливень',
        'Torrential rain shower': 'Проливной ливень',
        'Light sleet showers': 'Небольшой ливень с мокрым снегом',
        'Moderate or heavy sleet showers': 'Умеренный или сильный ливень с мокрым снегом',
        'Light snow showers': 'Небольшой снегопад',
        'Moderate or heavy snow showers': 'Умеренный или сильный снегопад',
        'Light showers of ice pellets': 'Небольшой град',
        'Moderate or heavy showers of ice pellets': 'Умеренный или сильный град',
        'Patchy light rain with thunder': 'Местами небольшой дождь с грозой',
        'Moderate or heavy rain with thunder': 'Умеренный или сильный дождь с грозой',
        'Patchy light snow with thunder': 'Местами небольшой снег с грозой',
        'Moderate or heavy snow with thunder': 'Умеренный или сильный снег с грозой'
    },
    en: {},
    es: {}
};

// Weather gradients
const weatherGradients = {
    clear_day: 'linear-gradient(180deg, #4facfe 0%, #00f2fe 100%)',
    clear_night: 'linear-gradient(180deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
    clouds: 'linear-gradient(180deg, #bdc3c7 0%, #2c3e50 100%)',
    rain: 'linear-gradient(180deg, #536976 0%, #292e49 100%)',
    snow: 'linear-gradient(180deg, #e6dada 0%, #274046 100%)',
    thunderstorm: 'linear-gradient(180deg, #141e30 0%, #243b55 100%)',
    mist: 'linear-gradient(180deg, #757f9a 0%, #d7dde8 100%)'
};

// Map URLs
const mapUrls = {
    yandex: 'https://yandex.ru/map-widget/v1/?ll=37.622504%2C55.753215&z=10&l=map',
    windy: 'https://embed.windy.com/embed2.html?lat=55.753&lon=37.622&detailLat=55.753&detailLon=37.622&width=650&height=450&zoom=5&level=surface&overlay=wind&product=ecmwf&menu=&message=&marker=&calendar=now&pressure=&type=map&location=coordinates&detail=&metricWind=km%2Fh&metricTemp=%C2%B0C&radarRange=-1',
    ventusky: 'https://www.ventusky.com/',
    meteoweb: 'https://www.meteoweb.ru/',
    cugms: 'https://cugms.ru/pogoda-i-klimat/fakticheskaya-pogoda/',
    meteologix: 'https://www.meteologix.com/',
    pivotal: 'https://beta.pivotalweather.com/models/gfs/prateptype_cat-met/',
    blitzortung: 'https://map.blitzortung.org/#4.76/54.8/36.46',
};

// Map service names
const mapServiceNames = {
    yandex: 'Яндекс',
    windy: 'Windy',
    ventusky: 'Ventusky',
    meteoweb: 'Meteoweb',
    cugms: 'CUGMS',
    meteologix: 'Meteologix',
    pivotal: 'Pivotal',
    blitzortung: 'Blitzortung',
};

// App State
const state = {
    currentCity: null,
    currentWeatherData: null,
    favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
    theme: localStorage.getItem('theme') || 'auto',
    language: localStorage.getItem('language') || 'ru',
    tempUnit: localStorage.getItem('tempUnit') || 'C',
    windUnit: localStorage.getItem('windUnit') || 'ms',
    pressureUnit: localStorage.getItem('pressureUnit') || 'mb',
    mapOrder: JSON.parse(localStorage.getItem('mapOrder') || '["yandex","windy","ventusky","meteoweb","cugms","meteologix","pivotal","blitzortung","lightningmaps"]'),
    currentPage: 'home',
    searchTimeout: null,
    weatherAnimation: null,
    searchAnimation: null
};

// Translate weather condition
function translateWeather(text) {
    if (state.language === 'ru' && weatherConditions.ru[text]) {
        return weatherConditions.ru[text];
    }
    return text;
}

// Initialize app
function init() {
    applyTheme();
    applyLanguage();
    setupEventListeners();
    loadDefaultCity();
    checkVKBridgeSupport();
    initWeatherCanvas();
    initSearchCanvas();
    renderMapTabs();
}

// Check VK Bridge support
function checkVKBridgeSupport() {
    vkBridge.send('VKWebAppGetUserInfo')
        .then(user => console.log('VK User:', user))
        .catch(err => console.log('VK Bridge not available:', err));
}

// Apply theme
function applyTheme() {
    const theme = state.theme;
    if (theme === 'auto') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.body.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    } else {
        document.body.setAttribute('data-theme', theme);
    }
    document.getElementById('theme-select').value = theme;
}

// Apply language
function applyLanguage() {
    const lang = state.language;
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang][key]) {
            if (el.tagName === 'INPUT') {
                el.placeholder = translations[lang][key];
            } else {
                el.textContent = translations[lang][key];
            }
        }
    });
    document.getElementById('language-select').value = lang;
}

// Render map tabs
function renderMapTabs() {
    const tabsContainer = document.getElementById('map-tabs');
    if (!tabsContainer) return;
    
    tabsContainer.innerHTML = state.mapOrder.map(service => `
        <button class="map-tab ${service === state.currentMapService ? 'active' : ''}" 
                data-service="${service}"
                onclick="switchMapService('${service}')">
            ${mapServiceNames[service]}
        </button>
    `).join('');
}

// Switch map service
function switchMapService(service) {
    state.currentMapService = service;
    localStorage.setItem('currentMapService', service);
    
    // Update active tab
    document.querySelectorAll('.map-tab').forEach(tab => {
        tab.classList.toggle('active', tab.getAttribute('data-service') === service);
    });
    
    // Load map URL
    const iframe = document.getElementById('map-frame');
    if (iframe && mapUrls[service]) {
        iframe.src = mapUrls[service];
    }
}

// Setup event listeners
function setupEventListeners() {
    document.getElementById('open-search').addEventListener('click', () => {
        document.getElementById('search-page').classList.add('active');
        document.getElementById('search-input').focus();
        animateSearchBackground();
    });

    document.getElementById('close-search').addEventListener('click', () => {
        document.getElementById('search-page').classList.remove('active');
        document.getElementById('search-input').value = '';
        document.getElementById('search-results').innerHTML = '';
        if (state.searchAnimation) {
            cancelAnimationFrame(state.searchAnimation);
        }
    });

    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', (e) => {
        const value = e.target.value;
        document.getElementById('clear-search').style.display = value ? 'flex' : 'none';
        
        clearTimeout(state.searchTimeout);
        state.searchTimeout = setTimeout(() => {
            if (value.length >= 2) searchCities(value);
            else document.getElementById('search-results').innerHTML = '';
        }, 300);
    });

    document.getElementById('clear-search').addEventListener('click', () => {
        searchInput.value = '';
        document.getElementById('clear-search').style.display = 'none';
        document.getElementById('search-results').innerHTML = '';
        searchInput.focus();
    });

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => navigateToPage(btn.getAttribute('data-page')));
    });

    document.getElementById('favorite-btn').addEventListener('click', toggleFavorite);

    // Sort maps
    document.getElementById('sort-maps-btn').addEventListener('click', () => {
        const newOrder = prompt('Введите порядок карт (через запятую):\nyandex, windy, ventusky, meteoweb, cugms, meteologix, pivotal, blitzortung, lightningmaps', state.mapOrder.join(', '));
        if (newOrder) {
            state.mapOrder = newOrder.split(',').map(s => s.trim());
            localStorage.setItem('mapOrder', JSON.stringify(state.mapOrder));
            renderMapTabs();
        }
    });

    document.getElementById('theme-select').addEventListener('change', (e) => {
        state.theme = e.target.value;
        localStorage.setItem('theme', state.theme);
        applyTheme();
    });

    document.getElementById('language-select').addEventListener('change', (e) => {
        state.language = e.target.value;
        localStorage.setItem('language', state.language);
        applyLanguage();
        if (state.currentCity) loadWeather(state.currentCity);
    });

    document.getElementById('temp-unit').addEventListener('change', (e) => {
        state.tempUnit = e.target.value;
        localStorage.setItem('tempUnit', state.tempUnit);
        if (state.currentCity) loadWeather(state.currentCity);
    });

    document.getElementById('wind-unit').addEventListener('change', (e) => {
        state.windUnit = e.target.value;
        localStorage.setItem('windUnit', state.windUnit);
        if (state.currentCity) loadWeather(state.currentCity);
    });

    document.getElementById('pressure-unit').addEventListener('change', (e) => {
        state.pressureUnit = e.target.value;
        localStorage.setItem('pressureUnit', state.pressureUnit);
        if (state.currentCity) loadWeather(state.currentCity);
    });
}

// Initialize weather canvas
function initWeatherCanvas() {
    const canvas = document.getElementById('weather-canvas');
    const ctx = canvas.getContext('2d');
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = document.body.scrollHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
}

// Initialize search canvas
function initSearchCanvas() {
    const canvas = document.getElementById('search-canvas');
    const ctx = canvas.getContext('2d');
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
}

// Animate search background - единый фон
function animateSearchBackground() {
    const canvas = document.getElementById('search-canvas');
    const ctx = canvas.getContext('2d');
    
    // Copy current weather gradient
    const currentGradient = state.currentWeatherData ? 
        weatherGradients[getWeatherType(state.currentWeatherData.current.condition.code, state.currentWeatherData.current.is_day)] :
        weatherGradients.clear_day;
    
    document.getElementById('search-gradient').style.background = currentGradient;
    
    const particles = Array.from({ length: 50 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 2,
        speedY: (Math.random() - 0.5) * 2
    }));
    
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        
        particles.forEach(particle => {
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fill();
            
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;
        });
        
        state.searchAnimation = requestAnimationFrame(draw);
    }
    
    draw();
}

// Animate weather effects
function animateWeather(type) {
    const canvas = document.getElementById('weather-canvas');
    const ctx = canvas.getContext('2d');
    
    if (state.weatherAnimation) {
        cancelAnimationFrame(state.weatherAnimation);
    }
    
    if (type === 'rain') {
        const raindrops = Array.from({ length: 150 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            speed: 8 + Math.random() * 7,
            length: 15 + Math.random() * 15
        }));
        
        function drawRain() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
            ctx.lineWidth = 1.5;
            
            raindrops.forEach(drop => {
                ctx.beginPath();
                ctx.moveTo(drop.x, drop.y);
                ctx.lineTo(drop.x, drop.y + drop.length);
                ctx.stroke();
                
                drop.y += drop.speed;
                if (drop.y > canvas.height) {
                    drop.y = -drop.length;
                    drop.x = Math.random() * canvas.width;
                }
            });
            
            state.weatherAnimation = requestAnimationFrame(drawRain);
        }
        
        drawRain();
    } else if (type === 'snow') {
        const snowflakes = Array.from({ length: 80 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: 1.5 + Math.random() * 3,
            speed: 1 + Math.random() * 2,
            drift: Math.random() * 2 - 1
        }));
        
        function drawSnow() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
            
            snowflakes.forEach(flake => {
                ctx.beginPath();
                ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
                ctx.fill();
                
                flake.y += flake.speed;
                flake.x += flake.drift;
                
                if (flake.y > canvas.height) {
                    flake.y = -flake.radius;
                    flake.x = Math.random() * canvas.width;
                }
            });
            
            state.weatherAnimation = requestAnimationFrame(drawSnow);
        }
        
        drawSnow();
    } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}

// Get weather type
function getWeatherType(code, isDay) {
    let bgType = isDay ? 'clear_day' : 'clear_night';
    
    if (code >= 1063 && code <= 1201) bgType = 'rain';
    else if (code >= 1210 && code <= 1282) bgType = 'snow';
    else if (code >= 1003 && code <= 1009) bgType = 'clouds';
    else if (code >= 1030 && code <= 1147) bgType = 'mist';
    else if (code >= 1273 && code <= 1282) bgType = 'thunderstorm';
    
    return bgType;
}

// Set weather background
function setWeatherBackground(code, isDay) {
    const bgType = getWeatherType(code, isDay);
    let animationType = 'none';
    
    if (code >= 1063 && code <= 1201) animationType = 'rain';
    else if (code >= 1210 && code <= 1282) animationType = 'snow';
    
    document.getElementById('weather-gradient').style.background = weatherGradients[bgType];
    animateWeather(animationType);
}

// Search cities
async function searchCities(query) {
    try {
        const response = await fetch(`${API_BASE}/search.json?key=${API_KEY}&q=${query}&lang=ru`);
        const data = await response.json();
        
        const resultsHtml = data.map(city => `
            <div class="search-result-item" onclick="selectCityFromSearch('${city.name}', '${city.country}')">
                <div class="city-info">
                    <div class="city-name">${city.name}</div>
                    <div class="city-country">${city.region}, ${city.country}</div>
                </div>
            </div>
        `).join('');
        
        document.getElementById('search-results').innerHTML = resultsHtml || '<div class="loading">Ничего не найдено</div>';
    } catch (error) {
        console.error('Search error:', error);
    }
}

// Select city from search
function selectCityFromSearch(name, country) {
    state.currentCity = { name, country };
    loadWeather(state.currentCity);
    document.getElementById('search-page').classList.remove('active');
    document.getElementById('search-input').value = '';
    document.getElementById('search-results').innerHTML = '';
}

// Load weather
async function loadWeather(city) {
    try {
        const response = await fetch(
            `${API_BASE}/forecast.json?key=${API_KEY}&q=${city.name}&days=3&aqi=yes&lang=ru`
        );
        const data = await response.json();
        state.currentWeatherData = data;
        
        displayCurrentWeather(data);
        displayAirQuality(data.current.air_quality);
        displayHourlyForecast(data.forecast.forecastday);
        displayDailyForecast(data.forecast.forecastday);
        updateFavoriteButton();
        loadFavorites();
    } catch (error) {
        console.error('Weather load error:', error);
        alert('Ошибка загрузки погоды. Проверьте API ключ.');
    }
}

// Display current weather
function displayCurrentWeather(data) {
    const current = data.current;
    const location = data.location;
    const forecast = data.forecast.forecastday[0];
    
    const temp = state.tempUnit === 'F' ? current.temp_f : current.temp_c;
    const feelsLike = state.tempUnit === 'F' ? current.feelslike_f : current.feelslike_c;
    const tempHigh = state.tempUnit === 'F' ? forecast.day.maxtemp_f : forecast.day.maxtemp_c;
    const tempLow = state.tempUnit === 'F' ? forecast.day.mintemp_f : forecast.day.mintemp_c;
    
    let windSpeed = current.wind_kph / 3.6;
    let windUnit = 'м/с';
    if (state.windUnit === 'kmh') {
        windSpeed = current.wind_kph;
        windUnit = 'км/ч';
    } else if (state.windUnit === 'mph') {
        windSpeed = current.wind_mph;
        windUnit = 'миль/ч';
    }
    
    let pressure = current.pressure_mb;
    let pressureText = 'мбар';
    if (state.pressureUnit === 'mmhg') {
        pressure = Math.round(current.pressure_mb * 0.750062);
        pressureText = 'мм';
    } else if (state.pressureUnit === 'inhg') {
        pressure = (current.pressure_in).toFixed(2);
        pressureText = 'inHg';
    }
    
    document.getElementById('current-city').textContent = location.name;
    document.getElementById('current-temp').textContent = Math.round(temp);
    document.getElementById('weather-desc').textContent = translateWeather(current.condition.text);
    document.getElementById('temp-high').textContent = `${Math.round(tempHigh)}°`;
    document.getElementById('temp-low').textContent = `${Math.round(tempLow)}°`;
    document.getElementById('feels-like-mini').textContent = `${Math.round(feelsLike)}°`;
    document.getElementById('humidity-mini').textContent = `${current.humidity}%`;
    document.getElementById('wind-mini').textContent = `${Math.round(windSpeed)} ${windUnit}`;
    document.getElementById('pressure-mini').textContent = `${pressure} ${pressureText}`;
    
    setWeatherBackground(current.condition.code, current.is_day);
}

// Display air quality
function displayAirQuality(aqi) {
    if (!aqi) {
        document.querySelector('.air-quality').style.display = 'none';
        return;
    }
    
    const avgAqi = Math.round((aqi.pm2_5 + aqi.pm10 + aqi.o3) / 3);
    const aqiLevel = avgAqi < 50 ? translations[state.language].good : 
                    avgAqi < 100 ? translations[state.language].moderate : 
                    translations[state.language].poor;
    const aqiColor = avgAqi < 50 ? 'var(--aqi-good)' : 
                     avgAqi < 100 ? 'var(--aqi-moderate)' : 
                     'var(--aqi-poor)';
    
    const badge = document.getElementById('aqi-badge');
    badge.textContent = aqiLevel;
    badge.style.background = aqiColor;
    
    const params = [
        { name: translations[state.language].pm25, value: aqi.pm2_5, max: 250, color: getAQIColor(aqi.pm2_5, 250) },
        { name: translations[state.language].pm10, value: aqi.pm10, max: 430, color: getAQIColor(aqi.pm10, 430) },
        { name: translations[state.language].o3, value: aqi.o3, max: 240, color: getAQIColor(aqi.o3, 240) },
        { name: translations[state.language].no2, value: aqi.no2, max: 400, color: getAQIColor(aqi.no2, 400) },
        { name: translations[state.language].so2, value: aqi.so2, max: 500, color: getAQIColor(aqi.so2, 500) },
        { name: translations[state.language].co, value: Math.round(aqi.co), max: 10000, color: getAQIColor(aqi.co, 10000) }
    ];
    
    const html = params.map(param => `
        <div class="air-param">
            <div class="air-param-name">${param.name}</div>
            <div class="air-param-value">${Math.round(param.value)}</div>
            <div class="air-param-bar">
                <div class="air-param-fill" style="width: ${Math.min((param.value / param.max) * 100, 100)}%; background: ${param.color}"></div>
            </div>
        </div>
    `).join('');
    
    document.getElementById('air-parameters').innerHTML = html;
}

function getAQIColor(value, max) {
    const percent = (value / max) * 100;
    if (percent < 30) return 'var(--aqi-good)';
    if (percent < 60) return 'var(--aqi-moderate)';
    return 'var(--aqi-poor)';
}

// Display hourly forecast
function displayHourlyForecast(forecastDays) {
    // берём массив почасового прогноза сегодня
    let hoursToday = forecastDays[0].hour;
    const currentHour = new Date().getHours();

    // берём часть завтрашнего прогноза для плавного перехода
    let hoursTomorrow = forecastDays[1] ? forecastDays[1].hour : [];

    // оставляем часы >= текущего для сегодня + пару часов завтрашнего для непрерывности
    const combinedHours = [
        ...hoursToday.filter(hour => new Date(hour.time).getHours() >= currentHour),
        ...hoursTomorrow.slice(0, 6) // например, покажем 0–5 часов завтрашнего дня
    ];

    // формируем HTML
    const html = combinedHours.map((hour, index) => {
        const date = new Date(hour.time);
        const hourTime = date.getHours();
        const isNextDay = date.getDate() !== new Date().getDate();
        const temp = state.tempUnit === 'F' ? hour.temp_f : hour.temp_c;
        const isCurrent = index === 0;

        // если это уже следующий день – добавим маячок
        const timeLabel = isCurrent
            ? translations[state.language].now
            : isNextDay
                ? `${hourTime.toString().padStart(2, '0')} (${translations[state.language].tue ?? 'next'})`
                : hourTime.toString().padStart(2, '0');

        return `
            <div class="hourly-item ${isCurrent ? 'current' : ''}">
                <div class="time">${timeLabel}</div>
                <img src="https:${hour.condition.icon}" alt="${hour.condition.text}">
                <div class="temp">${Math.round(temp)}°</div>
            </div>
        `;
    }).join('');

    document.getElementById('hourly-list').innerHTML = html;

    // прокрутка к текущему часу
    setTimeout(() => {
        const currentItem = document.querySelector('.hourly-item.current');
        if (currentItem) {
            currentItem.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
        }
    }, 100);
}

// Display daily forecast
function displayDailyForecast(days) {
    const dayNamesShort = [
        translations[state.language].sun,
        translations[state.language].mon,
        translations[state.language].tue,
        translations[state.language].wed,
        translations[state.language].thu,
        translations[state.language].fri,
        translations[state.language].sat
    ];
    
    const html = days.map((day, index) => {
        const date = new Date(day.date);
        const dayName = dayNamesShort[date.getDay()];
        
        const min = state.tempUnit === 'F' ? day.day.mintemp_f : day.day.mintemp_c;
        const max = state.tempUnit === 'F' ? day.day.maxtemp_f : day.day.maxtemp_c;
        
        const allTemps = days.flatMap(d => [d.day.mintemp_c, d.day.maxtemp_c]);
        let globalMin = Math.min(...allTemps);
        let globalMax = Math.max(...allTemps);

        // добавляем "рамку" – чтобы графика не была прижата к краям
        const padding = (globalMax - globalMin) * 0.1;
        globalMin -= padding;
        globalMax += padding;
        const totalRange = globalMax - globalMin;
        
        const leftOffset = totalRange > 0 ? ((min - globalMin) / totalRange) * 100 : 0;
        const width = totalRange > 0 ? ((max - min) / totalRange) * 100 : 100;
        
        return `
            <div class="daily-item">
                <div class="day">${dayName}</div>
                <img src="https:${day.day.condition.icon}" alt="${day.day.condition.text}">
                <div class="temps">
                    <div class="temp-range">
                        <div class="temp-labels">
                            <span class="temp-min">${Math.round(min)}°</span>
                            <span class="temp-max">${Math.round(max)}°</span>
                        </div>
                        <div class="temp-bar-container">
                            <div class="temp-bar-fill" style="left: ${leftOffset}%; width: ${width}%"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    document.getElementById('daily-list').innerHTML = html;
}

// Toggle favorite
function toggleFavorite() {
    if (!state.currentCity) return;
    
    const index = state.favorites.findIndex(f => f.name === state.currentCity.name);
    
    if (index > -1) {
        state.favorites.splice(index, 1);
    } else {
        state.favorites.push(state.currentCity);
    }
    
    localStorage.setItem('favorites', JSON.stringify(state.favorites));
    updateFavoriteButton();
    loadFavorites();
}

// Update favorite button
function updateFavoriteButton() {
    const btn = document.getElementById('favorite-btn');
    const isFavorite = state.currentCity && state.favorites.some(f => f.name === state.currentCity.name);
    btn.classList.toggle('active', isFavorite);
}

// Load favorites
async function loadFavorites() {
    const favoritesList = document.getElementById('favorites-list');
    
    if (state.favorites.length === 0) {
        favoritesList.innerHTML = `<p style="color: rgba(255,255,255,0.7); padding: 16px; text-align: center; grid-column: 1/-1;">${translations[state.language].no_favorites}</p>`;
        return;
    }
    
    const cards = await Promise.all(state.favorites.map(async city => {
        try {
            const response = await fetch(`${API_BASE}/current.json?key=${API_KEY}&q=${city.name}&lang=ru`);
            const data = await response.json();
            const temp = state.tempUnit === 'F' ? data.current.temp_f : data.current.temp_c;
            
            return `
                <div class="favorite-card" onclick="selectCityFromSearch('${city.name}', '${city.country}')">
                    <button class="delete-btn" onclick="event.stopPropagation(); removeFavorite('${city.name}')">×</button>
                    <div class="city">${city.name}</div>
                    <div class="temp">${Math.round(temp)}°</div>
                    <div class="weather">
                        <img class="weather-icon-small" src="https:${data.current.condition.icon}">
                        ${translateWeather(data.current.condition.text)}
                    </div>
                </div>
            `;
        } catch {
            return `
                <div class="favorite-card">
                    <button class="delete-btn" onclick="event.stopPropagation(); removeFavorite('${city.name}')">×</button>
                    <div class="city">${city.name}</div>
                    <div class="temp">--°</div>
                </div>
            `;
        }
    }));
    
    favoritesList.innerHTML = cards.join('');
}

// Remove favorite
function removeFavorite(cityName) {
    state.favorites = state.favorites.filter(f => f.name !== cityName);
    localStorage.setItem('favorites', JSON.stringify(state.favorites));
    loadFavorites();
    updateFavoriteButton();
}

// Load default city
function loadDefaultCity() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const response = await fetch(
                        `${API_BASE}/current.json?key=${API_KEY}&q=${position.coords.latitude},${position.coords.longitude}&lang=ru`
                    );
                    const data = await response.json();
                    state.currentCity = { name: data.location.name, country: data.location.country };
                    loadWeather(state.currentCity);
                } catch {
                    loadMoscow();
                }
            },
            () => loadMoscow()
        );
    } else {
        loadMoscow();
    }
}

function loadMoscow() {
    state.currentCity = { name: 'Moscow', country: 'Russia' };
    loadWeather(state.currentCity);
}

// Switch map service
function switchMapService(service) {
    document.querySelectorAll('.map-tab').forEach(tab => {
        tab.classList.toggle('active', tab.getAttribute('data-service') === service);
    });
    document.getElementById('map-frame').src = mapUrls[service];
}

// Navigate to page
function navigateToPage(page) {
    state.currentPage = page;
    
    document.querySelectorAll('.page:not(.page-overlay)').forEach(p => p.classList.remove('active'));
    document.getElementById(`${page}-page`).classList.add('active');
    
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-page') === page);
    });
    
    if (page === 'map') switchMapService(state.mapOrder[0]);
}

// Initialize on load
window.addEventListener('DOMContentLoaded', init);