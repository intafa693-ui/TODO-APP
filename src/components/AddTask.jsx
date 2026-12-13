import React, { useEffect, useState } from 'react'
import Task from './Task'
import Navbar from './Navbar'
import { useContext } from 'react'
import { todoContext } from '../context/TaskContext'
import { useNavigate } from 'react-router-dom'
const AddTask = () => {
  const [title, setTitle] = useState({title:'',description:'',status:'',priority:''})
    const {task,setTask}= useContext(todoContext)
   const navigate=  useNavigate()
      
    

    const TitleHandle= (e)=>{
        const {name,value,}= e.target
        setTitle((prev)=>({...prev, [name]:value }))
       
    }

    const formHandle= (e)=>{
      e.preventDefault()

      if(title.title.trim()=='' || title.description.trim()=='' || title.status=='' || title.priority==''){
          
        return   alert('somthin is wrong')
      }

       setTask((prev)=>([...prev, title]))
       
        

       navigate('/task')
    }
      
       localStorage.setItem('Data', JSON.stringify(task))
     
  return (
    <div>
      <Navbar/>

        <div className="w-full max-w-xl mx-auto p-4">

      <form onSubmit={formHandle} className="flex flex-col gap-5">

        {/* Title */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-gray-800">
            Title
          </label>
          <input
            onChange={TitleHandle}
            type="text"
            name='title'
            value={title.title}
            placeholder="Task Title"
            className="w-full border border-gray-300 rounded-md px-3 py-3 outline-none focus:border-blue-500"
          />
        </div>

        {/* Description */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-gray-800">
            Description
          </label>
          <input
            onChange={TitleHandle}
            name='description'
            value={title.description}
            type="text"
            placeholder="Task description"
            className="w-full border border-gray-300 rounded-md px-3 py-3 outline-none focus:border-blue-500"
          />
        </div>

        {/* Task Status */}
        <div>
          <select
            name='status'
            defaultValue=""
            className="w-full border border-gray-300 rounded-md px-2 py-2 outline-none cursor-pointer"
            onChange={TitleHandle}
          >
            <option value="" disabled>Task Status</option>
            <option value="ToDo">ToDo</option>
            <option value="Inprogress">In Progress</option>
            <option value="Done">Done</option>
          </select>
        </div>

        {/* Task Priority */}
        <div>
          <select
            onChange={TitleHandle}
            name='priority'
            defaultValue=""
            className="w-full border border-gray-300 rounded-md px-2 py-2 outline-none cursor-pointer"
          >
            <option value="" disabled>Task Priority</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        {/* Button */}
        
        
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-md cursor-pointer"
        >
          Add Task
        </button>
       

      </form>
    </div>
     
    </div>
  )
}

export default AddTask
