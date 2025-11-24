import React, { useEffect } from "react";
import { FaCloud } from "react-icons/fa";
import { WiDayCloudy } from "react-icons/wi";
import { MdSunny } from "react-icons/md";
import { IoRainySharp } from "react-icons/io5";
import { BiCloudLightRain } from "react-icons/bi";
import { TiWeatherWindy } from "react-icons/ti";
import { TiWeatherShower } from "react-icons/ti";

function Dailyforecast({ daily = [] }) {
   
  const icon = (main) => {
    main = main.toLowerCase();
    if (main === "clear") return <MdSunny />;
    if (main === "clouds") return <WiDayCloudy />;
    if (main === "rain") return <IoRainySharp />;
    if (main === "drizzle") return <BiCloudLightRain />;
    if (main === "thunderstorm") return <TiWeatherShower />;
    if (main === "squall") return <TiWeatherWindy />;
    if (main === "wind") return <TiWeatherWindy />;
    return <FaCloud />;
  };




useEffect(()=>{
  console.log("this daily log",daily)
},[daily])

  return (
    <div className="flex justify-center text-white mt-6 flex-wrap gap-10 text-2xl">
      {daily

        .filter((_, index) => index < 7)

        .map((item, index) => (
          <div key={index}>
            <div
              className="flex flex-col justify-center gap-6 rounded-lg items-center 
          bg-gray-800 w-[87px] h-[170px] p-4 shadow-lg"
            >
              {new Date(item.dt * 1000).toLocaleDateString("en-US", {
                weekday: "short",
              })}
              {icon(item.weather[0].main)}
              {Math.round(item.temp.day)}°
            </div>
          </div>
        ))}
    </div>
  );
}

export default Dailyforecast;
