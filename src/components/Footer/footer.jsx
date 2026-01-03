import React from 'react'
import './footer.css'
import youtube_icon from '../../assets/assets/youtube_icon.png'
// import twitter_icon from '../../assets/assets/twitter_icon .png'
import instagram_icon from '../../assets/assets/instagram_icon.png'
import facebook_icon from '../../assets/assets/facebook_icon.png'

function Footer() {
  return (
    <div className='footer'>
      <div className="footer-icon">
        <img src={youtube_icon}alt="" />
        <img src={facebook_icon}alt="" />
        <img src={instagram_icon}alt="" />
      </div>
      <ul>
        <li>Audio Description</li>
        <li>Help Centre</li>
        <li>Gift Cards</li>
        <li>Media Centre</li>
        <li>Contact Us</li>
      </ul>
      <p className='copyRight'>
        ©1997-2023 Netflix inc,
      </p>
    </div>
  )
}

export default Footer
