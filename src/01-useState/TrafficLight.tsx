import { useEffect, useRef, useState } from "react";
import { useTrafficLight, type ColorKey } from "../hook/useTrafficLight";




export const TrafficLight = () => {
    const {countDown,porcentage, handleSelection, handleClick} = useTrafficLight();
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center p-4">
      <div className="flex flex-col items-center space-y-8">
        <h1 className="text-white text-3xl font-thin">
            Semaforo con useEffect
        </h1>
        <p className="text-white font-thin">
            CountDown: {countDown}
        </p>
        <div className='bg-gray-600 rounded-full w-60 h-2'>
            <div className={`bg-blue-700 rounded-full transition-all duration-1000 ease-linear h-2`}
            style={{width: `${porcentage}%`}}>
            </div>
        </div>
        <div className={`w-32 h-32 ${handleSelection('red')} rounded-full`}></div>
        <div className={`w-32 h-32 ${handleSelection('yellow')} rounded-full`}></div>
        <div className={`w-32 h-32 ${handleSelection('green')} rounded-full`}></div>

        {/* Botón para cambiar el estado de la luz */}
        <div className="flex gap-2">
          <button
          onClick={() => handleClick('red')}
            className="bg-red-500 text-white px-4 py-2 rounded-md cursor-pointer">
            Rojo
          </button>
          <button
          onClick={() => handleClick('yellow')}
            className="bg-yellow-500 text-white px-4 py-2 rounded-md cursor-pointer">
            Amarillo
          </button>
          <button
          onClick={() => handleClick('green')}
            className="bg-green-500 text-white px-4 py-2 rounded-md cursor-pointer">
            Verde
          </button>
        </div>
      </div>
    </div>
  );
};