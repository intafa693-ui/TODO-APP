import React, { useContext } from 'react'
import {Link,NavLink} from 'react-router-dom'
import { userData } from '../context/UserContext'
const Navbar = () => {


     const {data, setData}= useContext(userData)
      // console.log(data)

      const removeBtn= ()=>{
        setData(null)
      }
       
  return (
   
    
      <div className='flex justify-between items-center px-2  my-3 py-3  bg-gray-300 rounded-2xl min-w-fit mx-20 '>
       <h1 className='text-3xl font-bold  '>Task Manager</h1>

      
         {data && (
            <div className='flex space-x-16 items-center text-2xl font-bold '>
              <Link><span>Home</span></Link>

              <NavLink
               to='/task'
               className={({isActive})=>
                 isActive ? 'text-blue-500' : 'text-black'
              }>
                
                <span>Task</span>
                </NavLink>

              <NavLink

               to='/addTask'
               className={({isActive})=>
                isActive ? 'text-blue-500' : 'text-black'
               }
               ><span>Add Task</span>
               </NavLink>

              <Link to='/'>
              <button onClick={removeBtn} className='py-2 px-2 bg-blue-500 rounded cursor-pointer'>logout</button>
              </Link>
            </div>
         )
        }


        {!data && (

          <Link to='/login'>
       <button className='text-2xl font-bold bg-blue-500 hover:bg-blue-400 px-3 py-2 rounded cursor-pointer'>login</button>
       </Link>
     
        )
      }

       
       
      </div>
      
  )
}

export default Navbar
