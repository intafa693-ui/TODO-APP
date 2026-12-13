import React, {  useContext, useState } from 'react'
import Input from '../UI/Input'
import Button from '../UI/Button'
import BackToHome from '../UI/BackToHome'
import { userData } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'

const Login = ({text='login'}) => {
   const [users, setUsers] = useState({email:'', password:''})

   const {data,setData}= useContext(userData)
   const navigate= useNavigate()
  const inputHandle= (e)=>{
   
   const {name,value} = e.target
    
     setUsers((prev)=>({...prev, [name]:value}))
     
  }

   const formHandle= (e)=>{
    e.preventDefault()

    if(users.email==='' || users.password ===''){
      return alert('somthing is wrong')
    }

     setData(users)
     navigate('/')
   }


  return (
    <div className='flex justify-center items-center h-screen flex-col '>
      <div className=' w-1/4 bg-gray-100 py-3 px-3 rounded'>
      <h1 className='py1.5 text-2xl font-bold'>Login to Your Account  </h1>
      <h1 className='py-2'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Veritatis, obcaecati.</h1>

      <form onSubmit={formHandle} >
      <Input inputHandle={inputHandle} />
      <Button text={text}  />
      <BackToHome/>
      </form>

       
       
    </div>
    </div>
  )
}

export default Login
