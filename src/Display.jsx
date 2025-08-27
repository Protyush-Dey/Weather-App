import React, { useState } from 'react'

const Display = ({data}) => {
  const [url ,seturl]=useState(data)
  // console.log(url , data );
  
    
  return (
    <div className='w-[90%] flex flex-col items-center gap-[20px]'>
        <h1 className='text-[40px]'>{data.name}</h1>
        <div className='flex flex-col items-center '>
          {data.weather==undefined?<p>weather</p>:<img src={`./public/images/${data.weather[0].main}.png`} alt={"weather"}/>}
          <h3 className='text-[30px]'><span>Temp:</span>{data?.main?.temp}°C</h3>
        </div>
        <div className='w-[90%] flex items-center justify-between'>
          <h3><span>Feels Like:</span>{data?.main?.feels_like}°C</h3>
        <h3><span>Min/Max:</span>{data?.main?.temp_min}°/{data?.main?.temp_max}°C</h3>
        </div>
        
        <div className='w-[90%] flex items-center justify-between'>
        <h3 className='flex justify-center items-center gap-[5px]'><span className='flex justify-center items-center gap-[5px]'><img className="invert contrast-150 w-[30px]" src="./public/images/wind.png"  alt="wind" />Wind:</span>{data?.wind?.speed}Km/H</h3>
        <h3 className='flex justify-center items-center gap-[5px]'><span className='flex justify-center items-center gap-[5px]'><img className="invert contrast-150 w-[30px]" src="./public/images/humidity.png"  alt="wind" />Humidity:</span>{data?.main?.humidity}%</h3>

        </div>
        
    </div>
  )
}

export default Display