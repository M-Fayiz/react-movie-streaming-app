import React from 'react'
import './home.css'
import Navbar from '../../components/Navbar/navbar'
import hero_banner from '../../assets/assets/hero_banner.jpg'
import hero_title from '../../assets/assets/hero_title.png'
import playIcon from '../../assets/assets/Play_icon.png' 
import info from '../../assets/assets/info_icon.png' 
import TitleCards from '../../components/Title-cards/TitleCards'
import Footer from '../../components/Footer/footer'

const home = () => {
  return (
    <div className='home'>
      <Navbar/>
      <div className="hero">
        <img src={hero_banner} alt="" className='bannerImage' />
        <div className="hero-caption">
          <img src={hero_title} alt="" className='caption-img'/>
          <p>Discovering his ties tio a secret ancient order,
             a youngg man living in modern Istanbul embarks
              on a quest to save the city from an immortal enemy</p>
              <div className="hero-btns">
                <button className='btn'><img src={playIcon} alt="" /> Play</button>
                <button className='btn dark-btn'><img src={info} alt="" /> More info</button>
              </div>
               <TitleCards/>
        </div>
      </div>
      <div className="more-cards">
      <TitleCards title={'Upcoming'} category={'popular'} />
      <TitleCards title={'Blockbuster Movies'} category={'now_playing'}/>
      <TitleCards title={'Action Triller'} category={'upcoming'} />
      <TitleCards title={'Feel Good'} category={'top_rated'} />
      {/* <TitleCards title={'Documentary'} category={} /> */}
      
      </div>
      <Footer/>
    </div>
  )
}

export default home
