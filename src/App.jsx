import { useEffect } from 'react'
import './index.css'
import Home from './pages/Home/home'
import Login from './pages/Login/login'
import Player from './pages/Player/player'
import { Routes,Route, useNavigate } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import {auth} from './firebase'


function App() {
  const navigate=useNavigate()
  useEffect(()=>{
    onAuthStateChanged(auth,async(user)=>{
      if(user){
      
        navigate('/')
      }else{
       
        navigate('/login')
      }
    })
  },[])

  return (
    <>
      <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/player/:id' element={<Player/>} />

      </Routes>
      
     
    </>
  )
}

export default App
