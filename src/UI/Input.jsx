import React from 'react'

const Input = ({inputHandle,email,password}) => {


   

  return (

    <div>
      <div>
        <label className='font-semibold text-2xl'>Email </label><br />
      <input onChange={inputHandle} value={email} name='email' className='px-3 py-3  my-2 w-1/1 text-md font-semibold outline-none bg-gray-300 rounded focus:border h-13 ' type='text' placeholder='Enter your Email' />

      <label className='font-semibold text-2xl'>Pasword </label><br />
      <input onChange={inputHandle} value={password} name='password' className='px-3 py-3  my-2 w-1/1 text-md font-semibold outline-none bg-gray-300 rounded focus:border h-13 ' type='password' placeholder='Enter your Pasword' />
    </div>
    </div>
  )
}

export default Input
