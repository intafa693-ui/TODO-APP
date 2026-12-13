import React from 'react'
import Navbar from './components/Navbar'
import Login from './components/Login'
import AddTask from './components/AddTask'
import Task from './components/Task'
import {Routes,Route} from 'react-router-dom'
const App = () => {
  return (
    <div className=''>
      
      <Routes>
        <Route path='/' element={<Navbar/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/addTask' element={<AddTask/>}/>
        <Route path='/task' element={<Task/>}/>
      </Routes>
    </div>
  )
}

export default App
