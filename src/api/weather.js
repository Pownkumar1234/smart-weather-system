import axios from 'axios';

const API_KEY = '070babc87244877aab6f891d69104e45';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Mock Data for fallback
const MOCK_DATA = {
    current: {
        coord: { lon: 79.07, lat: 12.23 },
        weather: [{ id: 800, main: "Clear", description: "clear sky", icon: "01d" }],
        base: "stations",
        main: {
            temp: 28.5,
            feels_like: 30.2,
            temp_min: 28.5,
            temp_max: 28.5,
            pressure: 1012,
            humidity: 65,
            sea_level: 1012,
            grnd_level: 998
        },
        visibility: 10000,
        wind: { speed: 4.12, deg: 120 },
        clouds: { all: 0 },
        dt: 1678945200,
        sys: { country: "IN", sunrise: 1678927000, sunset: 1678970000 },
        timezone: 19800,
        id: 1259229,
        name: "Tiruvannamalai",
        cod: 200
    },
    forecast: {
        list: Array(40).fill(null).map((_, i) => ({
            dt: 1678945200 + i * 10800, // +3 hours each
            main: {
                temp: 28 - Math.sin(i) * 5, // Simulated temp variation
                feels_like: 30,
                temp_min: 24,
                temp_max: 32,
                pressure: 1010,
                humidity: 60 + (i % 5) * 5,
            },
            weather: [{
                id: 800 + (i % 3 === 0 ? 1 : 0), // Mix of clear and clouds
                main: i % 3 === 0 ? "Clouds" : "Clear",
                description: i % 3 === 0 ? "few clouds" : "clear sky",
                icon: i % 3 === 0 ? "02d" : "01d"
            }],
            clouds: { all: i % 3 === 0 ? 20 : 0 },
            wind: { speed: 3 + Math.random() * 2, deg: 120 },
            dt_txt: new Date(Date.now() + i * 10800 * 1000).toISOString().replace('T', ' ').substring(0, 19)
        })),
        city: { name: "Tiruvannamalai", country: "IN" }
    },
    airQuality: {
        main: { aqi: 2 },
        components: { co: 250, no: 0.5, no2: 5, o3: 60, so2: 5, pm2_5: 15, pm10: 25, nh3: 1 }
    }
};

/**
 * Fetch current weather and forecast for a city
 * @param {string} city 
 * @returns {Promise<Object>} Weather data
 */
export const fetchWeather = async (city = 'Tiruvannamalai') => {
    try {
        const [currentRes, forecastRes] = await Promise.all([
            axios.get(`${BASE_URL}/weather`, {
                params: { q: city, appid: API_KEY, units: 'metric' },
            }),
            axios.get(`${BASE_URL}/forecast`, {
                params: { q: city, appid: API_KEY, units: 'metric' },
            }),
        ]);

        // Also get air pollution data
        const { lat, lon } = currentRes.data.coord;
        const pollutionRes = await axios.get(`${BASE_URL}/air_pollution`, {
            params: { lat, lon, appid: API_KEY }
        });

        return {
            current: currentRes.data,
            forecast: forecastRes.data,
            airQuality: pollutionRes.data.list[0]
        };
    } catch (error) {
        // FALLBACK FOR DEMO if API fails (e.g. invalid key 401)
        if (error.response && (error.response.status === 401 || error.response.status === 404)) {
            console.warn("API Request failed (likely invalid key). Using MOCK data for demo.");
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 800));
            return MOCK_DATA;
        }

        console.error('Error fetching weather data:', error);
        throw error;
    }
};
