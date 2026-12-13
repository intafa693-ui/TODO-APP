import React, { useContext } from 'react'
import Navbar from './Navbar'
import { todoContext } from '../context/TaskContext'
const Task = () => {
   const {task,setTask} = useContext(todoContext)
    


    const removeBtn=(index)=>{
        
       const filterData= task.filter((val,idx)=>idx !== index)
       setTask(filterData)

    }

  return (
    <div>
       <Navbar/>

       <section className='flex ml-20 mt-10 gap-5 flex-wrap'>
       {task.map((val,idx)=>

   
        <div key={idx} className="w-80 shrink-0 bg-white rounded-xl shadow-md border border-gray-200 p-5 hover:shadow-xl transition">

      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-bold text-gray-800">
          Task
        </h2>

        <span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full font-semibold">
          My Task
        </span>
      </div>

      <div className="mb-4">
        <p className="text-xs font-semibold text-gray-400 uppercase mb-1">
          Title
        </p>
        <h3 className="text-lg font-bold text-gray-800">
          {val?.title}
        </h3>
      </div>

      <div className="mb-5">
        <p className="text-xs font-semibold text-gray-400 uppercase mb-1">
          Description
        </p>
        <p className="text-sm text-gray-600 leading-6">
          {val?.description}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">

        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-400 font-semibold mb-2">
            Task Status
          </p>
          <span className="text-xs font-bold bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">
            {val?.status}
          </span>
        </div>

        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-400 font-semibold mb-2">
            Task Priority
          </p>
          <span className="text-xs font-bold bg-red-100 text-red-600 px-2 py-1 rounded-full">
            {val?.priority}
          </span>
        </div>
         
         <div>
            <button onClick={()=>removeBtn(idx)} className='py-2 px-2 bg-blue-500 rounded text-xl font-semibold text-white cursor-pointer hover:text-gray-200 hover:bg-blue-400'>Delete</button>
         </div>

      </div>

    </div>
    
         
       )} 
    </section>
    </div>
    
  )
}

export default Task
