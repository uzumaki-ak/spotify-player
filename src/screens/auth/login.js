import React from 'react'
import { LoginEndpoint } from '../../spotify'
import './login.css'

function Login() {
  return (
    <div className='login-page'>
      
      <a href={LoginEndpoint}><div className='login-btn '>LogIn</div></a>
    </div>
  )
}

export default Login
