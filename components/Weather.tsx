
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { getWeatherReport } from '../services/geminiService';
import type { WeatherData } from '../types';
import { SunIcon, CloudIcon, DropletIcon, WindIcon, MapPinIcon, ArrowPathIcon, CloudRainIcon } from './icons';

const Weather: React.FC = () => {
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [error, setError] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const { language, t } = useLanguage();

    useEffect(() => {
        if (!navigator.geolocation) {
            setError(t('geolocation_not_supported'));
            setIsLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const data = await getWeatherReport(position.coords.latitude, position.coords.longitude, language);
                    setWeather(data);
                } catch (err) {
                    setError(t('weather_fetch_error'));
                } finally {
                    setIsLoading(false);
                }
            },
            () => {
                setError(t('location_permission_denied'));
                setIsLoading(false);
            }
        );

    }, [language, t]);

    const getWeatherIcon = (condition: string) => {
        const lowerCaseCondition = condition.toLowerCase();
        if (lowerCaseCondition.includes('sun') || lowerCaseCondition.includes('clear')) {
            return <SunIcon className="w-12 h-12 text-yellow-500" />;
        }
        if (lowerCaseCondition.includes('rain') || lowerCaseCondition.includes('shower') || lowerCaseCondition.includes('drizzle')) {
            return <CloudRainIcon className="w-12 h-12 text-blue-500" />;
        }
        if (lowerCaseCondition.includes('cloud') || lowerCaseCondition.includes('overcast') || lowerCaseCondition.includes('haze') || lowerCaseCondition.includes('mist')) {
            return <CloudIcon className="w-12 h-12 text-gray-500" />;
        }
        return <SunIcon className="w-12 h-12 text-yellow-500" />; // Default to sunny
    };

    if (isLoading) {
        return (
            <div className="bg-white rounded-lg p-4 shadow-md text-center">
                <div className="flex justify-center items-center text-gray-600">
                    <ArrowPathIcon className="w-5 h-5 animate-spin mr-2" />
                    <p>{t('fetching_weather')}</p>
                </div>
            </div>
        );
    }
    
    if (error) {
        return (
            <div className="bg-yellow-100 rounded-lg p-4 shadow-md text-center text-yellow-800">
                <p>{error}</p>
            </div>
        );
    }

    if (!weather) return null;

    return (
        <div className="bg-white rounded-lg p-4 shadow-md">
            <h3 className="text-lg font-semibold text-brand-green mb-3 flex items-center">
                <MapPinIcon className="w-5 h-5 mr-2" />
                {t('weather_report_for')} {weather.location}
            </h3>
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    {getWeatherIcon(weather.condition)}
                    <div>
                        <p className="text-4xl font-bold text-gray-800">{Math.round(weather.temperature)}°C</p>
                        <p className="text-gray-600 capitalize">{weather.condition}</p>
                    </div>
                </div>
                <div className="space-y-2 text-sm text-gray-700">
                     <div className="flex items-center justify-end">
                        <DropletIcon className="w-4 h-4 mr-1 text-blue-400" />
                        <span className="font-medium">{t('humidity')}:</span>
                        <span className="ml-1">{weather.humidity}%</span>
                    </div>
                    <div className="flex items-center justify-end">
                        <WindIcon className="w-4 h-4 mr-1 text-gray-500" />
                        <span className="font-medium">{t('wind')}:</span>
                        <span className="ml-1">{weather.windSpeed} km/h</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Weather;
