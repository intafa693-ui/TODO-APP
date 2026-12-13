import React from 'react'
import { Link } from 'react-router-dom'
const BackToHome = () => {
  return (
    <div className='py-2 ml-[36%]'>
       <Link to='/'>
          <span className='text-shadow-md text-blue-500 underline '>Back to home</span>
       </Link>
    </div>
  )
}

export default BackToHome
