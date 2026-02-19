import React from 'react'
import { useEffect, useRef, useState } from 'react'
import search from './assets/search.webp'
const Hourly = React.lazy(() => import('./Hourly'));
const Forecast = React.lazy(() => import('./Forecast'));
const Weather = () => {
    const city_name = useRef()
    const [city, setCity] = useState("London");
    const [theme, settheme] = useState("light")
    const [weather, setWeather] = useState({
        day: "Loading...",
        date: "Loading...",
        low: "--",
        high: "--",
        temperature: "--",
        location: "Loading...",
        wind: "--",
        rain: "--",
        sunrise: "--",
        sunset: "--",
        condition: "...",
        icon: "/Icons/clear.webp"
    });

    const [icons, setIcons] = useState({
        '01d': '/Icons/clear.webp',
        '02d': '/Icons/cloud1.webp',
        '03d': '/Icons/cloud1.webp',
        '04d': '/Icons/brokencloud.webp',
        '09d': '/Icons/Shower.webp',
        '10d': '/Icons/rain1.webp',
        '11d': '/Icons/Thunderstorm.webp',
        '13d': '/Icons/snow.webp',
        '50d': '/Icons/wind1.webp',
        '01n': '/Icons/clearnight1.webp',
        '02n': '/Icons/cloud1.webp',
        '03n': '/Icons/cloud1.webp',
        '04n': '/Icons/brokencloud.webp',
        '09n': '/Icons/Shower.webp',
        '10n': '/Icons/rain1.webp',
        '11n': '/Icons/Thunderstorm.webp',
        '13n': '/Icons/snow.webp',
        '50n': '/Icons/wind1.webp',
    })
    // Function to fetch weather data based on city name

    const searchCity = async (city) => {
        try {
            const controller = new AbortController();
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
            const response = await fetch(url, { signal: controller.signal });
            const data = await response.json();

            if (city !== data.name) {
                alert("City not found. Please enter a valid city name.");
                return;
            }
            const iconCode = icons[data.weather[0].icon] || clear;
            // Update state with fetched weather data
            setWeather({
                date: new Date(data.dt * 1000).toLocaleDateString([], { month: 'short', day: 'numeric' }),
                day: new Date(data.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
                low: Math.floor(data.main.temp_min),
                high: Math.floor(data.main.temp_max),
                temperature: Math.floor(data.main.temp),
                location: data.name,
                wind: Math.floor(data.wind.speed * 3.6),
                rain: data.rain ? data.rain["1h"] : 0,
                sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                icon: iconCode,
                condition: data.weather[0].main,

            });
            return () => controller.abort();
        } catch (error) {
            console.error("Error fetching weather data:", error);
        }
    }


    // Fetch initial weather data for default city on component mount
    useEffect(() => {
        searchCity(city);
    }, [])
    // Function to handle search on Enter key press
    const searchcity = (e) => {
        if (e.key === 'Enter') {
            if (city_name.current.value === '') {
                alert("Please enter a city name");
                return;
            }
            const formattedCity = city_name.current.value.trim().charAt(0).toUpperCase() + city_name.current.value.trim().slice(1);
            searchCity(formattedCity)
            setCity(formattedCity)

        }
    }
    const searchclick = () => {   // Function to handle search on button click
        if (city_name.current.value === '') {
            alert("Please enter a city name");
            return;
        }
        const formattedCity = city_name.current.value.trim().charAt(0).toUpperCase() + city_name.current.value.trim().slice(1);
        searchCity(formattedCity)
        setCity(formattedCity)

    }
    // Effect to update theme based on weather condition and time of day
    useEffect(() => {
        let newTheme = "light";
        if (weather.condition === "Rain" || weather.condition === "Thunderstorm" || weather.condition === "Shower" || weather.condition === "Clouds") {
            newTheme = "dark";
        } else if (weather.condition === "Snow") {
            newTheme = "light";
        } else if (weather.condition === "Clear") {
            newTheme = "light";
        }
        // Check if it's nighttime based on the weather icon code
        if (weather.icon) {
            const iconKey = Object.keys(icons).find(key => icons[key] === weather.icon);
            if (iconKey && iconKey.endsWith("n")) {
                newTheme = "dark";
            }
        }
        settheme(newTheme);
    }, [weather.condition, weather.icon]);
    return (
        <div className={`min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 md:p-12 transition-colors duration-500 
      ${theme === "light"
                ? "bg-linear-to-b from-blue-300  via-blue-400 to-blue-500 text-gray-900"
                : "bg-linear-to-b from-gray-800 to-gray-700 text-gray-100"}`}>

            {/* Header */}
            <div className="w-full max-w-5xl">
                <div className='w-full flex justify-end max-md:absolute top-1 right-0'>
                    <img src="/Icons/logo1.webp" alt="Weather Logo"  width={125} className='h-auto w-25 md:h-auto md:w-30 ' />
                </div>
                <div className="flex flex-col md:flex-row justify-between md:items-center items-start gap-6">
                    <div className=" text-left">
                        <h1 className="text-3xl sm:text-3xl md:text-4xl font-bold ">{weather.location}</h1>
                        <p className="text-md sm:text-base md:text-md">{weather.date}, {weather.day}</p>
                    </div>

                    <div className="flex flex-row gap-4 w-full md:w-auto sm:mt-4 md:mt-0">
                        <input
                            ref={city_name}
                            type="text"
                            className={`bg-white/20 rounded-lg w-4/5 sm:w-full md:w-80 p-2  placeholder-gray-300  focus:ring-2 focus:ring-white focus:outline-none
            ${theme === "light" ? "bg-white/10 text-gray-900" : "bg-white/20 text-white"}`}
                            placeholder="Enter city..."
                            onKeyDown={searchcity}
                        />
                        <img src={search} className="bg-white/20  object-contain rounded p-1 px-4 cursor-pointer" onClick={searchclick} alt="Search" loading='lazy' decoding='async' height={50} width={60} />
                    </div>
                </div>
            </div>
            {/* Main Weather Display */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center my-6 flex flex-row max-md:flex-col gap-10 md:gap-20 w-full max-w-5xl justify-center items-center">
                {/* Left Section */}
                <div className="flex flex-row  items-center justify-center md:border-r-2  md:pr-8 gap-6  w-full max-md:border-b max-md:pb-8">
                    <img src={weather.icon} alt="Weather Icon" width={160}  className="w-20 h-auto md:w-28 md:h-auto"
                    />
                    <div className='leading-6'>
                        <h2 className="text-6xl md:text-8xl font-bold">{weather.temperature}°C</h2>
                        <p className="text-xl sm:text-lg md:text-xl text-gray-100">{weather.condition}</p>
                        <p className="text-sm sm:text-base md:text-lg">{weather.date}, {weather.day}</p>
                    </div>
                </div>

                {/* Right Section */}
                <div className="flex flex-col sm:flex-row justify-center items-center sm:items-start md:gap-6 max-md:gap-10 w-full">
                    {/*  Weather Details */}
                    <div className="grid grid-cols-2 md:gap-6 text-sm sm:text-base max-md:gap-10">
                        <span className="p-2 bg-white/10 rounded-lg flex justify-center items-center gap-0.5">
                            <img src="/Icons/low.webp" alt="Low Icon" className="w-8 h-8 inline-block" loading='lazy' decoding='async' />
                            <span className="leading-4.5">{weather.low}°C
                                <p>Low</p>
                            </span>
                        </span>
                        <span className="p-2 bg-white/10 rounded-lg flex justify-center items-center gap-0.5">
                            <img src="/Icons/high.webp" alt="High Icon" className="w-8 h-8 inline-block" loading='lazy' decoding='async' />
                            <span className="leading-4.5">{weather.high}°C
                                <p>High</p>
                            </span>
                        </span>
                        <span className="p-2 bg-white/10 rounded-lg flex justify-center items-center gap-0.5">
                            <img src="/Icons/wind1.webp" alt="Wind Icon" className="w-8 h-8 inline-block" loading='lazy' decoding='async' />
                            <span className="leading-4.5">{weather.wind} km/h
                                <p>Wind</p>
                            </span>
                        </span>
                        <span className="p-2 bg-white/10 rounded-lg flex justify-center items-center gap-0.5">
                            <img src="/Icons/rain1.webp" alt="Rain Icon" className="w-8 h-8 inline-block" loading='lazy' decoding='async' />
                            <span className="leading-4.5">{weather.rain}%
                                <p>Rain</p>
                            </span>
                        </span>
                    </div>

                    {/* Sunrise and Sunset */}
                    <div className="flex flex-col max-sm:flex-row md:gap-6 text-sm sm:text-base max-md:gap-10">
                        <span className="p-2 bg-white/10 rounded-lg flex justify-center items-center gap-0.5">
                            <img src="/Icons/sunrise.webp" alt="Sunrise Icon" className="w-8 h-8 inline-block" decoding='async' />
                            <span className="leading-4.5">{weather.sunrise}
                                <p>Sunrise</p>
                            </span>
                        </span>
                        <span className="p-2 bg-white/10 rounded-lg flex justify-center items-center gap-0.5">
                            <img src="/Icons/sunset.webp" alt="Sunset Icon" className="w-8 h-8 inline-block" decoding='async' />
                            <span className="leading-4.5">{weather.sunset}
                                <p>Sunset</p>
                            </span>
                        </span>
                    </div>
                </div>
            </div>
            <Hourly cityname={city} /> {/* Hourly Forecast */}
            <Forecast cityname={city} />   {/* 5-Day Forecast */}
        </div>


    );
}

export default Weather
