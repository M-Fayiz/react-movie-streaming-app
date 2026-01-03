import React, { useState } from 'react'
import './login.css'
import logo from '../../assets/assets/logo.png'
import {login,signUp} from '../../firebase'
const Login = () => {
   const[sign,setSign]=useState('Sign In')
   const [name,setName]=useState('')
   const [email,setEmail]=useState('')
   const [password,setPassword]=useState('')

   const user_auth=async (event)=>{
    event.preventDefault()
    if(sign==='Sign In'){
      await login(email,password)
    }else{
      await signUp(name,email,password)
    }
   }

  return (
    <div className='login'>
    <img src={logo} alt="" className='login-logo' />
    <div className='login-form'>
     <h2>{sign}</h2>
     <form >
          {sign==='Sign Up'?( <input type="text" placeholder='Name ' name="" id="" value={name} onChange={(e)=>{setName(e.target.value)}}  />):<></>}
      
        <input type="email" placeholder='Email ' name="" id="" value={email} onChange={(e)=>{setEmail(e.target.value)}} />
        <input type="password" placeholder='Password ' name="" id="" value={password} onChange={(e)=>{setPassword(e.target.value)}}/>
        <button type='submit' onClick={user_auth}>{sign}</button>
        <div className="form-help">
          <div className="remember">
            <input type="checkbox" />
            <label htmlFor="">Remember me</label>
          </div>
          <p>Need Help</p>
        </div>
     </form>
     <div className="form-witch">
      {sign==='Sign Up'?
      <p>Already have account? <span onClick={()=>setSign('Sign In')}>Sign In now</span></p>
      :<p>New to Netflix? <span onClick={()=>setSign('Sign Up')}>Sign Up Now</span></p>}
      
      
     </div>
    </div>
    </div>
  )
}

export default Login
