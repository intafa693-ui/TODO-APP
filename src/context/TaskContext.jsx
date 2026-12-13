import React, { createContext, useState } from 'react'
 export const todoContext= createContext()

  
   

const TaskContext = ({children}) => {
  
  const [task, setTask] = useState(()=>{
    const localData= localStorage.getItem('Data')

    if(!localData) return [];
    return JSON.parse(localData)
    
  })
    

    

  return (
    <todoContext.Provider value={{task,setTask}}>
      {children}
    </todoContext.Provider>
  )
}

export default TaskContext
