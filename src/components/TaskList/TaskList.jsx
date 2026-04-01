import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import FailedTask from './FailedTask'
import CompleteTask from './CompleteTask'

export const TaskList = ({data, onAccept, onComplete, onFail}) => {
  
  
  return (
  <div 
    id="tasklist"
    className="mt-10 flex gap-5 overflow-x-auto pb-4"
  >
    {data.tasks.map((elem, idx) => {
      if (elem.active) {
        return (
          <AcceptTask
            key={idx}
            data={elem}
            onComplete={() => onComplete(idx)}
            onFail={() => onFail(idx)}
          />
        )
      }
      if (elem.newTask) {
        return (
          <NewTask
            key={idx}
            data={elem}
            onAccept={() => onAccept(idx)}
          />
        )
      }
      if (elem.completed) {
        return <CompleteTask key={idx} data={elem} />
      }
      if (elem.failed) {
        return <FailedTask key={idx} data={elem} />
      }
      return null
    })}
  </div>
)
}
