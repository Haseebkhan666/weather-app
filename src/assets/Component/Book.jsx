import React from 'react'

function Bookcover() {
  return (
    <div
       className="bg-cover bg-center w-xl mt-8 
        bg-[url('https://i.pinimg.com/236x/1a/f9/ec/1af9ec59f14b4f5ce754e69566c1c247.jpg')]">
      <div className="flex items-center justify-center flex-col ">
        <h1 className="text-[73px] font-serif hover:text-blue-500">
          IMRAN KHAN
        </h1>

        <h1 className="text-[95px]  text-amber-800 font-serif  hover:text-blue-500">
          PAKISTAN
        </h1>

        <h2 className="text-[40px]  font-serif  hover:text-blue-500  ">
          A PERSONAL HISTORY
        </h2>

        <img
          src="https://i.pinimg.com/474x/b1/4b/09/b14b09beeb1ebdf93b238e49b7fd4048.jpg"
          alt="ik image"
          className="w-80 h-[400px] shadow-2xl  rounded-[150px] border-r-8 hover:scale-80"
        />

        <p className="text-xl text-white font-bold   hover:text-blue-500">
          'An intelligently written mix of Pakistan's
          <br />
          history and his own autobiography'Independent
        </p>
      </div>
    </div>
  )
}

export default Bookcover