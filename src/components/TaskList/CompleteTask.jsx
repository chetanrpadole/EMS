import React from 'react'

const CompleteTask = ({data}) => {
  return (
  <div className="shrink-0 w-[280px] sm:w-[300px] h-auto md:h-[260px]
                  flex flex-col
                  p-5 bg-white/5 border-2 border-blue-500
                  rounded-xl backdrop-blur-xl shadow-xl hover:shadow-lg hover:shadow-blue-500 transition">

    <div className="flex justify-between items-center">
      <h3 className="bg-red-500 px-3 py-1 text-sm rounded">
        {data.category}
      </h3>
      <h4 className="text-sm">{data.date}</h4>
    </div>

    <div className="flex-1 mt-5">
      <h2 className="text-xl font-semibold">{data.title}</h2>
      <p className="text-sm mt-3 line-clamp-4">
        {data.description}
      </p>
    </div>

    <div className="mt-4">
      <button className="w-full mt-auto py-2 bg-linear-to-r from-sky-400 to-blue-500 rounded-lg">
        Completed
      </button>
    </div>

  </div>
)
}

export default CompleteTask