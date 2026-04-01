import React, { useContext, useState } from 'react'
import { getLocalStorage } from '../../utills/localStorage'
import { AuthContext } from '../../context/AuthProvider'

export const CreateTask = () => {
  const [userData,setUserData]= useContext(AuthContext)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState('')
  const [assignTo, setAssignTo] = useState('')
  const [category, setCategory] = useState('')

  const submitHandler = (e) => {
  e.preventDefault()

  const taskToAdd = {
    title,
    description,
    date,
    category,
    active: false,
    newTask: true,
    failed: false,
    completed: false
  }

  const updatedUsers = userData.map((emp) => {
    if (assignTo === emp.firstname) {
      return {
        ...emp,
        tasks: [...emp.tasks, taskToAdd],
      }
    }
    return emp
  })

  setUserData(updatedUsers)

  setTitle('')
  setDescription('')
  setDate('')
  setAssignTo('')
  setCategory('')
}

 return (
  <div className="backdrop-blur-xl bg-white/2 border border-white/10 p-8 rounded-2xl shadow-xl mt-7">
    <form
      onSubmit={(e) => submitHandler(e)}
      className="flex flex-col lg:flex-row w-full gap-6 lg:gap-8"
    >
      <div className="w-full lg:w-1/2 space-y-4">

        {/* Title */}
        <div>
          <h3 className="text-sm text-gray-400 mb-1">Title</h3>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 
                       outline-none focus:ring-2 focus:ring-sky-500/40 
                       transition"
            type="text"
            placeholder="Give the task"
          />
        </div>

        {/* Date */}
        <div>
          <h3 className="text-sm text-gray-400 mb-1">Date</h3>
          <input
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 
                       outline-none focus:ring-2 focus:ring-purple-500/40"
            type="date"
          />
        </div>

        {/* Assign */}
        <div>
          <h3 className="text-sm text-gray-400 mb-1">Assign To</h3>
          <input
            value={assignTo}
            onChange={(e) => setAssignTo(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 
                       outline-none focus:ring-2 focus:ring-sky-500/40"
            type="text"
          />
        </div>

        {/* Category */}
        <div>
          <h3 className="text-sm text-gray-400 mb-1">Category</h3>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 
                       outline-none focus:ring-2 focus:ring-purple-500/40"
            type="text"
            placeholder="e.g., design, dev"
          />
        </div>
      </div>

      {/* Description */}
      <div className="w-full lg:w-1/2 flex flex-col">
        <h3 className="text-sm text-gray-400 mb-1">Description</h3>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full h-44 bg-white/5 border border-white/10 rounded-lg px-4 py-3 
                     outline-none focus:ring-2 focus:ring-sky-500/40"
          placeholder="Enter task details..."
        ></textarea>

        <button
          className="mt-5 bg-linear-to-r from-emerald-500 to-teal-600 
                     hover:from-emerald-600 hover:to-teal-700
                     py-3 rounded-xl font-medium
                     shadow-lg hover:shadow-emerald-500/30
                     transition-all duration-300 active:scale-95"
        >
          Create Task
        </button>
      </div>
    </form>
  </div>
)
}
