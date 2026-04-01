import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const TaskListNumber = ({data}) => {
    
  const newTaskCount = data.tasks.filter(t => t.newTask).length
  const activeCount = data.tasks.filter(t => t.active).length
  const completedCount = data.tasks.filter(t => t.completed).length
  const failedCount = data.tasks.filter(t => t.failed).length
    
  console.log("TaskListNumber Data:", data)
  return (
  <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
    
    <div className="rounded-xl py-6 px-6 bg-amber-400">
      <h2 className="text-2xl sm:text-3xl font-semibold">{newTaskCount}</h2>
      <h3 className="text-lg sm:text-xl font-medium">New Task</h3>
    </div>

    <div className="rounded-xl py-6 px-6 bg-blue-400">
      <h2 className="text-2xl sm:text-3xl font-semibold">{completedCount}</h2>
      <h3 className="text-lg sm:text-xl font-medium">Completed Task</h3>
    </div>

    <div className="rounded-xl py-6 px-6 bg-green-400">
      <h2 className="text-2xl sm:text-3xl font-semibold">{activeCount}</h2>
      <h3 className="text-lg sm:text-xl font-medium">Accepted Task</h3>
    </div>

    <div className="rounded-xl py-6 px-6 bg-red-400">
      <h2 className="text-2xl sm:text-3xl font-semibold">{failedCount}</h2>
      <h3 className="text-lg sm:text-xl font-medium">Failed Task</h3>
    </div>

  </div>
)
}

export default TaskListNumber