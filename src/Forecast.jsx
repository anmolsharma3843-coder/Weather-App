import { useEffect, useState } from 'react'
const Forecast = ({ cityname }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const [forecast, setforecast] = useState([
    { low: "Loading...", high: "--", condition: "...", icon: "...", rain: "--", wind: "--", day: "..." },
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
  // fetch forecast data
  const fetchforecastData = async (cityname) => {
    try {
      const url = `https://api.openweathermap.org/data/2.5/forecast?q=${cityname}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const response = await fetch(url);
      const data = await response.json();
      if (!data.list) {                               // Check if the 'list' property exists in the response
        console.error("API Error:", data);
        return;
      }
      // Filter the data to get one entry per day (e.g., at 12:00 PM)
      const dailyData = data.list.filter(item =>
        item.dt_txt.includes("12:00:00")
      ).slice(0, 5);
      // Format the data for the next 5 days
      const formatted = dailyData.map((item) => {
        const iconcode = icons[item.weather[0].icon] || clear;
        return {
          low: Math.round(item.main.temp_min),
          high: Math.round(item.main.temp_max),
          day: new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
          rain: item.rain ? item.rain["3h"] : 0,
          wind: Math.round(item.wind.speed * 3.6),
          temp: Math.round(item.main.temp),
          condition: item.weather[0].main,
          icon: iconcode,
        };
      });
      setforecast(formatted);
    }
    catch (error) {
      console.error("Error fetching hourly data:", error);
    }
  };
  // fetch hourly data
  useEffect(() => {
    if (cityname) {
      fetchforecastData(cityname);
    }
  }, [cityname]);
  // Toggle the visibility of the additional details for the selected day
  const handleClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <div className="w-full max-w-5xl flex flex-col items-center">
      <h3 className="text-lg sm:text-2xl font-bold mb-6 text-left w-full">Next 5 Days</h3>
      <div className="flex flex-col gap-6 w-full">
        {/* Desktop View */}
        {forecast.map((f, index) => (
          <div key={index} className="bg-white/20 shadow-md rounded-xl p-4 max-sm:hidden flex flex-wrap sm:flex-nowrap items-center justify-around w-full">
            <p className="font-semibold  text-lg max-md:text-sm w-20 max-md:w-15">{f.day}</p>
            <img src={f.icon} alt="Weather Icon" className="w-10 h-10 mt-2" loading="lazy" />
            <span className="text-center text-lg max-md:text-sm">{f.high}°C
              <p className="text-sm">High</p>
            </span>
            <span className="text-center text-lg max-md:text-sm">{f.low}°C
              <p className="text-sm">Low</p>
            </span>
            <span className="text-center text-lg max-md:text-sm">{f.rain}%
              <p className="text-sm">Rain</p>
            </span>
            <span className="text-center text-lg max-md:text-sm">{f.wind} km/h
              <p className="text-sm">Wind</p>
            </span>
          </div>

        ))}
        {/* Mobile View */}
        {forecast.map((d, index) => (
          <div key={index} className="bg-white/20 shadow-md rounded-xl p-4 max-sm:visible sm:hidden flex flex-wrap sm:flex-nowrap items-center justify-around w-full" onClick={() => handleClick(index)}
          >
            <p className="font-semibold text-sm sm:text-lg w-10">{d.day}</p>
            <img src={d.icon} alt="Weather Icon" className="w-auto h-10" loading='lazy'/>
            <span className="font-semibold text-center text-sm w-14">{d.condition}</span>
            <span className="font-semibold text-center text-sm">{d.high}/{d.low}°C</span>
            <div
              className={`transition-all duration-500 ease-in-out overflow-hidden ${openIndex === index ? "max-h-40 opacity-100 mt-4 w-full" : "max-h-0 opacity-0 w-full"
                }`}
            >
              <div className="grid grid-cols-2 gap-6 text-center">
                <span className="px-2 py-1 bg-white/10 rounded-lg flex justify-center items-center gap-0.5">
                  <img src="/Icons/low.webp" alt="Low Icon" className="w-8 h-8 inline-block" loading='lazy'/>
                  <span className="leading-4.5">{d.low}°C
                    <p>Low</p>
                  </span>
                </span>
                <span className="px-2 py-1 bg-white/10 rounded-lg flex justify-center items-center gap-0.5">
                  <img src="/Icons/high.webp" alt="High Icon" className="w-8 h-8 inline-block" loading='lazy'/>
                  <span className="leading-4.5">{d.high}°C
                    <p>High</p>
                  </span>
                </span>
                <span className="px-2 py-1 bg-white/10 rounded-lg flex justify-center items-center gap-0.5">
                  <img src="/Icons/wind1.webp" alt="Wind Icon" className="w-8 h-8 inline-block" loading='lazy'/>
                  <span className="leading-4.5">{d.wind} km/h
                    <p>Wind</p>
                  </span>
                </span>
                <span className="px-2 py-1 bg-white/10 rounded-lg flex justify-center items-center gap-0.5">
                  <img src="/Icons/rain1.webp" alt="Rain Icon" className="w-8 h-8 inline-block" loading='lazy'/>
                  <span className="leading-4.5 ">{d.rain}%
                    <p>Rain</p>
                  </span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Forecast
