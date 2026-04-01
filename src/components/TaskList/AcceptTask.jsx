import React from 'react'

const AcceptTask = ({data,onComplete,onFail}) => {
  
  
  return (
  <div className="shrink-0 w-[260px] sm:w-[280px] md:w-[300px]
                  h-auto md:h-[260px]
                  flex flex-col
                  p-5 bg-white/5 border border-emerald-600
                  rounded-xl backdrop-blur-xl shadow-lg hover:shadow-emerald-400 hover:shadow-lg transition">

    {/* Top */}
    <div className="flex justify-between items-center">
      <h3 className="bg-red-500 px-3 py-1 text-xs rounded">
        {data.category}
      </h3>
      <h4 className="text-xs text-gray-400">{data.date}</h4>
    </div>

    {/* Content */}
    <div className="mt-4 overflow-hidden">
      <h2 className="text-lg font-semibold leading-snug">
        {data.title}
      </h2>

      <p className="text-sm mt-2 text-gray-300 md:line-clamp-4">
        {data.description}
      </p>
    </div>

    {/* Buttons */}
    <div className="flex  gap-2 mt-auto pt-4">
      <button
        onClick={onComplete}
        className="flex-1 bg-linear-to-r from-emerald-500 to-emerald-600 mt-auto py-2 text-sm rounded-lg
                   active:scale-95 transition"
      >
        Complete
      </button>

      <button
        onClick={onFail}
        className="flex-1 bg-linear-to-r from-rose-400 to-rose-500 mt-auto py-2 text-sm rounded-lg
                   active:scale-95 transition"
      >
        Fail
      </button>
    </div>

  </div>
)
}

export default AcceptTask