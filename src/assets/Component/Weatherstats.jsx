import React from "react";
import { WiDegrees } from "react-icons/wi";

function Weatherstats({ weather }) {
  if (!weather) return null;

  const FeelsLike = Math.round(weather.main.feels_like);
  const Humidity = weather.main.humidity;
  const Wind = Math.round(weather.wind.speed);
  const Precipitation = weather.rain ? weather.rain["1h"] || 0 : 0;

  const State = [
    { label: "Feels Like", value: `${FeelsLike} °` },
    { label: "Humidity", value: `${Humidity} %` },
    { label: "Wind", value: `${Wind} km/hr` },
    { label: "Precipitation", value: `${Precipitation} mm` },
  ];

  return (
    <div className="flex justify-center gap-6 mt-6 flex-wrap text-2xl">
      {State.map((item, index) => (
        <div
          key={index}
          className="bg-gray-800 text-white w-[195px] h-32 rounded-lg p-4 flex flex-col  justify-center"
        >
          <p className=" text-white">{item.label}</p>
          <p className="text-white">{item.value}</p>
        </div>
      ))}
    </div>
  );
}

export default Weatherstats;
