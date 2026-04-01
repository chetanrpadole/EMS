import React from 'react'
import { Header } from '../others/Header'
import { CreateTask } from '../others/CreateTask'
import AllTask from '../others/AllTask'

export const AdminDashboard = (props) => {
  return (
  <div className="relative min-h-screen w-full bg-[#0f0f0f] text-white px-4 sm:px-6 md:px-10 py-6 overflow-hidden">

    <div className="absolute w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-sky-500/20 rounded-full blur-[120px] top-[-150px] left-[-150px]" />
    <div className="absolute w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] rounded-full blur-[120px] bottom-[-100px] right-[-100px]" />

    <div className='relative z-10 space-y-6 sm:space-y-8'>
      <Header changeUser={props.changeUser}/>
      <CreateTask />
      <AllTask />
    </div>
  </div>
)
}
