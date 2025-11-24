import React from "react";
import { useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";
import { IoMdSunny } from "react-icons/io";
import { SiAccuweather } from "react-icons/si";
import Weatherstats from "./Weatherstats";
import Hourlyforecast from "./Hourlyforecast";
import Dailyforecast from "./Dailyforecast";

function Weatherui() {
  const [location, setLocation] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [forecast, setForecast] = useState([]);
  const [daily, setDaily] = useState([]);
  const [units ,setUnits] =useState ("metric");

  const apiKey = import.meta.env.VITE_OPENWEATHER_KEY;

  const handleSearch = async () => {
    if (location.trim() === "") {
      alert("Please enter a location!");
      return;
    }
    try {
      setError("");
      setWeather(null);
      setLoading(true);
      setForecast([]);
      setDaily([]);
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location)}&units=${units}&appid=${apiKey}`
      );

      if (!res.ok) {
        throw new Error("City Not Found (Check Spelling) ");
      }

      const data = await res.json();
      // console.log("data is : ", data);
      setWeather(data);

      const { lat, lon } = data.coord;

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${units}&appid=${apiKey}`
      );

      if (!forecastRes.ok) {
        throw new Error("Forecast Not Found");
      }
      const forecastData = await forecastRes.json();

      setForecast(forecastData.list);

    

      const dailyRes = await fetch(
        `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&exclude=current,minutely,hourly,alerts&units=${units}&appid=${apiKey}`
      );


      if (!dailyRes.ok) {
        throw new Error("Daily Forecast Not Found");
      }

      const dailyData = await dailyRes.json();
      // console.log("Daily API Response:", dailyData);
      const mappedDaily = dailyData.daily.map((day) => ({
        dt: day.dt,
        temp: { day: day.temp.day },
        weather: [{ main: day.weather[0].main }],
      }));

      setDaily(mappedDaily);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-950 flex flex-col items-center min-h-screen px-4">
      <div className=" flex justify-between  text-2xl w-full max-w-[1320px] font-bold text-white">
        <span className="flex gap-2 items-center">
          <SiAccuweather />
          <h1>Weather now</h1>{" "}
        </span>
     <span  className="text-xl font-bold">Units</span>
     <select
     value={units}
      onChange={(e)=>setUnits(e.target.value)}
     >
      <option value="metric">°C</option>
      <option value="imperial">°F</option>

     </select>
      </div>

      <div>
        <h1
          className=" font-bold text-white text-6xl text-center
         mt-16 "
        >
          How's the sky looking today?
        </h1>
      </div>
      <div className="flex flex-col md:flex-row items-center justify-center mt-16 gap-10 w-full max-w-[750px]">
        <input
          type="text"
          placeholder="Search for a place... "
          className="bg-gray-900 border border-gray-800 rounded-lg 
          placeholder-white text-white w-full md:w-[590px] h-[65px] px-4 capitalize"
          onChange={(e) => setLocation(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />

        <button
          onClick={handleSearch}
          className=" text-white border border-gray-800 bg-blue-500 hover:bg-blue-600 
         active:scale-95 active:bg-blue-700
        rounded-lg w-full md:w-[150px] h-[65px]"
        >
          Search
        </button>
      </div>
      {loading && (
        <p className="text-blue-400 text-xl mt-4 animate-pulse">Loading....</p>
      )}
      {error && <p className="text-red-500 text-xl mt-2">{error}</p>}

      <div className="flex flex-col lg:flex-row gap-10 w-full max-w-[1330px] mt-8">
        <div>
          <div
            className="flex bg-blue-500 rounded-lg
           w-full h-[250px] p-6 mt-8 justify-between items-center text-white gap-10"
          >
            <span>
              <p className="text-2xl font-bold">
                {weather ? weather.name : "City Name"}
              </p>
              <p>{new Date().toDateString()}</p>
            </span>
            <span className="flex items-center gap-6 text-6xl ">
              <IoMdSunny /> {weather ? Math.round(weather.main?.temp) : "--"}
            </span>
          </div>

          <Weatherstats weather={weather} />
          <div>
            <h1 className=" text-white text-2xl mt-8">Daily Forecast</h1>
            <Dailyforecast daily={daily} />
          </div>
        </div>

        <div>
          <Hourlyforecast forecast={forecast} />
        </div>
      </div>
    </div>
  );
}

export default Weatherui;
