import { useState, useEffect } from 'react';
import { fetchWeather } from '../api/weather';

export const useWeather = (initialCity = 'Tiruvannamalai') => {
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [city, setCity] = useState(initialCity);

    useEffect(() => {
        const getWeather = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await fetchWeather(city);
                setWeatherData(data);
            } catch (err) {
                setError(err.message || 'Failed to fetch weather data');
            } finally {
                setLoading(false);
            }
        };

        if (city) {
            getWeather();
        }
    }, [city]);

    return { weatherData, loading, error, setCity };
};
