import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider';

const NewTask = ({data,onAccept}) => {
  console.log(data); 
  
  
  return (
  <div className="shrink-0 w-[280px] sm:w-[300px] h-auto md:h-[260px]
                  flex flex-col
                  p-5 bg-white/5 border-2 border-yellow-500
                  rounded-xl backdrop-blur-xl shadow-xl hover:shadow-lg hover:shadow-amber-300">

    {/* Top */}
    <div className="flex justify-between items-center">
      <h3 className="bg-red-500 px-3 py-1 text-sm rounded">
        {data.category}
      </h3>
      <h4 className="text-sm">{data.date}</h4>
    </div>

    {/* Middle */}
    <div className="flex-1 mt-5 overflow-hidden">
      <h2 className="text-xl font-semibold">{data.title}</h2>
      <p className="text-sm mt-3 line-clamp-4">
        {data.description}
      </p>
    </div>

    {/* Bottom */}
    <div className="mt-4 flex ">
      <button
        onClick={onAccept}
        className="w-full  py-2 mt-auto bg-blue-500 rounded-lg active:scale-95 transition"
      >
        Accept Task
      </button>
    </div>

  </div>
)
}

export default NewTask