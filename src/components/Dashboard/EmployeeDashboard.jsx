import React, { useState } from 'react'
import { Header } from '../others/Header'
import TaskListNumber from '../others/TaskListNumber'
import { TaskList } from '../TaskList/TaskList'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'


export const EmployeeDashboard = (props) => {

  const [userData,setUserData] = useContext(AuthContext)

  const handleAcceptTask = (taskIndex) => {

    const updatedUsers = userData.map((emp) => {

    // check logged in employee
    if (emp.email === props.data.email) {

      const updatedTasks = emp.tasks.map((task, index) => {
        if (index === taskIndex) {
          return {
            ...task,
            active: true,
            newTask: false
          }
        }
        return task
      })
         // 🔥 RECALCULATE taskCount
      const updatedTaskCount = {
        active: updatedTasks.filter(t => t.active).length,
        newTask: updatedTasks.filter(t => t.newTask).length,
        completed: updatedTasks.filter(t => t.completed).length,
        failed: updatedTasks.filter(t => t.failed).length,
      }

      return { ...emp, tasks: updatedTasks, taskCount: updatedTaskCount }
    }

    return emp
  })

    setUserData(updatedUsers)
   
  }

    // ✅ COMPLETE TASK
  const handleCompleteTask = (taskIndex) => {

    const updatedUsers = userData.map((emp) => {

      if (emp.email === props.data.email) {

        const updatedTasks = emp.tasks.map((task, index) => {
          if (index === taskIndex) {
            return {
              ...task,
              active: false,
              completed: true,
              failed: false,
              newTask: false
            }
          }
          return task
        })

        return { ...emp, tasks: updatedTasks }
      }

      return emp
    })

    setUserData(updatedUsers)
   
  }
    // ✅ FAIL TASK
  const handleFailTask = (taskIndex) => {

    const updatedUsers = userData.map((emp) => {

      if (emp.email === props.data.email) {

        const updatedTasks = emp.tasks.map((task, index) => {
          if (index === taskIndex) {
            return {
              ...task,
              active: false,
              completed: false,
              failed: true,
              newTask: false
            }
          }
          return task
        })

        return { ...emp, tasks: updatedTasks }
      }

      return emp
    })

    setUserData(updatedUsers)
   
  }

  const loggedInEmployee = userData.find(
  (emp) => emp.email === props.data.email
  )

  return (
  <div className="bg-[#1c1c1c] min-h-screen px-4 sm:px-6 md:px-10 py-6 space-y-6 ">
    <Header changeUser={props.changeUser} data={loggedInEmployee} />
    <TaskListNumber data={loggedInEmployee} />
    <TaskList 
      data={loggedInEmployee} 
      onAccept={handleAcceptTask}
      onComplete={handleCompleteTask} 
      onFail={handleFailTask} 
    />
  </div>
)
}
