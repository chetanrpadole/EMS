import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {

  const [userData,setUserData]= useContext(AuthContext)

  
  

 return (
  <div className="backdrop-blur-xl bg-white/5 border border-white/10 p-4 sm:p-8 rounded-2xl shadow-xl mt-7 overflow-x-auto">

  <div className="min-w-[600px]">

    {/* Header */}
    <div className="bg-linear-to-r from-sky-500/20 to-sky-500/20 
                    border border-white/10 mb-4 py-3 px-6 flex justify-between rounded-xl text-sm sm:text-base">
      <h2 className="w-1/5">Employee</h2>
      <h2 className="w-1/5">New</h2>
      <h2 className="w-1/5">Active</h2>
      <h2 className="w-1/5">Completed</h2>
      <h2 className="w-1/5">Failed</h2>
    </div>

    <div className="space-y-3">
      {userData.map((elem, idx) => (
        <div
          key={idx}
          className="bg-white/5 border border-white/10 
                     hover:border-sky-500/40
                     py-3 px-6 flex justify-between rounded-xl
                     transition duration-300 text-sm sm:text-base"
        >
          <h2 className="w-1/5">{elem.firstname}</h2>
          <h2 className="w-1/5">{elem.taskCount.newTask}</h2>
          <h2 className="w-1/5">{elem.taskCount.active}</h2>
          <h2 className="w-1/5">{elem.taskCount.completed}</h2>
          <h2 className="w-1/5">{elem.taskCount.failed}</h2>
        </div>
      ))}
    </div>

  </div>
</div>
)
}

export default AllTask