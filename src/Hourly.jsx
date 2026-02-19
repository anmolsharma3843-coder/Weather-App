import { useEffect, useState } from 'react'
const Hourly = ({ cityname }) => {
  const [hourlyweather, sethourlyweather] = useState([
    { time: "Loading...", temp: "--", condition: "...", icon: "..." },
  ]);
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
      // Function to fetch hourly weather data
  const fetchHourlyData = async (cityname) => {
    try {
      const url = `https://api.openweathermap.org/data/2.5/forecast?q=${cityname}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const response = await fetch(url);
      const data = await response.json();
      // Check if the API response contains the expected data
      if (!data.list) {
        console.error("API Error:", data);
        return;
      }
      // Format the data to extract time, temperature, condition, and icon for the next 10 hours
      const formatted = data.list.slice(0, 10).map((item) => {
        const iconcode = icons[item.weather[0].icon] || clear;
        return {
          time: new Date(item.dt * 1000).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          temp: Math.round(item.main.temp),
          condition: item.weather[0].main,
          icon: iconcode,
        };
      });
      sethourlyweather(formatted);
    } 
    catch (error) {
      console.error("Error fetching hourly data:", error);
    }
  };
  // Use useEffect to fetch hourly data when the cityname changes
  useEffect(() => {
    if (cityname) {
      fetchHourlyData(cityname);
    }
  }, [cityname]);
  return (
    <div className="w-full max-w-5xl mb-6">
      <h3 className="text-lg sm:text-2xl font-bold mb-4 text-left md:text-left w-full">
        Hourly Forecast
      </h3>
      <div className=" flex gap-5 max-sm:gap-2 overflow-x-auto scrollbar-hide px-4 scroll-smooth snap-x snap-mandatory">
        {/* Map through the hourlyweather state to display each hour's forecast */}
        {hourlyweather.map((item, index) => (
          <div key={index} className="p-2 min-w-25 text-center shrink-0 snap-start flex flex-col items-center max-md:p-0 max-md:min-w-20 max-md:text-xs">
            <p className="font-semibold text-sm">{item.time}</p>
            <img src={item.icon} alt={item.condition} className="w-10 h-10 mx-auto my-2 max-md:my-0 max-md:mx-0" loading='lazy' />
            <p className="text-base">{item.temp}°C</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Hourly
