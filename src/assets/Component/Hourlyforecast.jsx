import React from "react";
import { FaCloud } from "react-icons/fa";
import { WiDayCloudy } from "react-icons/wi";
import { MdSunny } from "react-icons/md";
import { IoRainySharp } from "react-icons/io5";
import { MdKeyboardArrowDown } from "react-icons/md";

function Hourlyforecast ({Forecast=[] }){

  const icon=(main) =>{
    main =main.toLowerCase();
    if (main ==="clear") return <MdSunny />;
    if (main ==="clouds") return <WiDayCloudy />;
    if (main ==="rain") return  <IoRainySharp />; return <FaCloud />;
  };

  

  if (Forecast.length=== 0)

    return(<div className=" text-red-500 font-bold text-2xl">No Data Available</div>) 

    

  return (
    <div
      className="flex justify-center items-center flex-col gap-4 
    mt-8 bg-gray-800 text-white w-[400px] h-[680px] rounded-lg"
    >
      <p className="flex justify-between items-center w-full px-7 ">
        Hourly Forecast
        <button className="flex items-center">
          Tuesday <MdKeyboardArrowDown />
        </button>
      </p>

      {Forecast.filter((_,index)=>index < 7).map((item, index) => (
        <div
          key={index}
          className=" flex gap-10 bg-gray-700  p-8
          w-[350px] h-[60px] rounded-lg  items-center justify-between"
        >
          <span className="text-xl flex items-center gap-4 ">
            {icon(item.weather[0].main.toLowerCase())}

            {new Date(item.dt  * 1000).getHours()}:00
          </span>
          <span className="font-semibold">{Math.round (item.main.temp)} °</span>
        </div>
      ))}
    </div>
  );
}

export default Hourlyforecast;
