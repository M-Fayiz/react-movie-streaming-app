import React from 'react'
import logo from '../../assets/assets/logo.png'
import search from '../../assets/assets/search_icon.svg'
import profile from '../../assets/assets/profile_img.png'
import drop from '../../assets/assets/caret_icon.svg'
import bell_icon from '../../assets/assets/bell_icon.svg'
import './navbar.css'
import {logout} from '../../firebase'
export default function navbar() {
  return (
    <div className='navbar'>
    <div className="navbar-left">
        <img src={logo} alt="" className='icon' />
        <ul>
            <li>Home</li>
            <li>TV Shows</li>
            <li>New & Popular</li>
            <li>My List</li>
            <li>Browse by Languages</li>
        </ul>
    </div>
    <div className="navbar-right">
        <img src={search} alt="" className='icon'/>
        <p>children</p>
        <img src={bell_icon} alt="" className='icon'/>
        <div className="navbar_profile">
            <img src={profile} alt="" className='profile'/>
            <img src={drop} alt="" />
            <div className="dropdown">
                <p onClick={()=>{logout()}}>Sign out</p>
            </div>
        </div>
    </div>
    </div>
  )
}
