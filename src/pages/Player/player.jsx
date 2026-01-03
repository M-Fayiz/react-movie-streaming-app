import React, { useEffect, useState } from 'react'
import './player.css'
import back_arrow_icon from '../../assets/assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'
function player() {

  const {id}=useParams()
  const navigate=useNavigate()
  const [video,setVideo]=useState({
    name:'',
    key:'',
    published_at:'',
    typeof:''

  })
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0Mjg2M2JlNWQ5NzU0ODc4ZTI0NzAyZDg3NjZmMzc5NiIsIm5iZiI6MTc0MDk4ODQzMi43ODksInN1YiI6IjY3YzU2MDEwYTMyNzdhYjRhMWU3NjJmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.uyHnys-LYrpKisi-BlI0txEwJpuZL_SS_-ifii_i4sE'
    }
  };
  
  useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
    .then(res => res.json())
    .then(res => setVideo(res.results[0]))
    .catch(err => console.error(err));


  },[])
  

  return (
    <div className='player'>
      <img src={back_arrow_icon} alt="" onClick={()=>{navigate(-2)}}/>
      <iframe 
  width="90%" 
  height="90%" 
  src={`https://www.youtube.com/embed/${video.key}`}
  title="YouTube video player" 
  frameBorder="0" 
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
  allowFullScreen>
   </iframe>
      <div className="player-info">
        <p>{video.published_at.slice(0,10)}</p>
        <p>{video.name}</p>
        <p>{video.typeof}</p>
      </div>
    </div>
  )
}

export default player
