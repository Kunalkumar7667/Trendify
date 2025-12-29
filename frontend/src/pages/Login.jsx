import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';
const Login = () => {

  const [CurrentState, setCurrentState] = useState('Login');
  const { setToken, token, navigate, backendUrl} = useContext(ShopContext)

  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')

  const onSubmitHandler = async (event) => {
        event.preventDefault();
        try {
          
              if(CurrentState === 'Sign Up') {

                  const response = await axios.post(backendUrl + '/api/user/register',{ name, email, password })
                  if(response.data.success) {
                    setToken(response.data.token)
                    localStorage.setItem('token', response.data.token)
                    
                  } else {
                    toast.error(response.data.message)
                  }

              }else{

                  const response = await axios.post(backendUrl + '/api/user/login', {email, password})
                  if(response.data.success){
                     setToken(response.data.token)
                    localStorage.setItem('token', response.data.token)
                    
                  }
                  else {
                    toast.error(response.data.message)
                  }
                  

              }

        } catch (error) {
          console.log(error);
          toast.error(error.message)
          
        }
  }

  useEffect(() => {
      if(token) {
        navigate('/')
      }
  }, [token])

  

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
      <div className='inline-flex items-center gap-2 mb-2 mt-10'>
            <p className='outfit text-2xl'>{CurrentState}</p>
            <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
      </div>
      {CurrentState === 'Login' ? '' : <input onChange={(e) => setName(e.target.value)} value={name}  type="text" className='w-full px-3 py-2 border border-gray-800 rounded' placeholder='Username' required />}
      <input onChange={(e) => setEmail(e.target.value)} value={email} type="email" className='w-full px-3 py-2 border border-gray-800 rounded' placeholder='Email' required />
      <input onChange={(e) => setPassword(e.target.value)} value={password} type="password" className='w-full px-3 py-2 border border-gray-800 rounded' placeholder='Password' required />
      <div className='w-full flex justify-between text-sm mt-[-8px] '>
            <p className='cursor-pointer'>Forgot Your Password</p>
            {
              CurrentState === 'Login'
              ? <p onClick={()=> setCurrentState('Sign Up')} className='cursor-pointer mr-3 text-blue-500'>Create Account</p>
              : <p onClick={()=> setCurrentState('Login')} className='cursor-pointer mr-3 text-blue-500'>Login Here</p>
            }
      </div>
      <button className='bg-black text-white w-full rounded font-light px-8 py-2 mt-3 '>{CurrentState === 'Login' ? 'Sign In' : 'Sign Up'}</button>
    </form>
  )
}

export default Login
