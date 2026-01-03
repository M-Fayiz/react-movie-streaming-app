import React,{useEffect, useRef, useState} from 'react'
import './titleCards.css'
import { Link } from 'react-router-dom'

function TitleCards({title,category}) {
    const [ApiData,setData]=useState([])
    const cardRef=useRef()

    const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0Mjg2M2JlNWQ5NzU0ODc4ZTI0NzAyZDg3NjZmMzc5NiIsIm5iZiI6MTc0MDk4ODQzMi43ODksInN1YiI6IjY3YzU2MDEwYTMyNzdhYjRhMWU3NjJmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.uyHnys-LYrpKisi-BlI0txEwJpuZL_SS_-ifii_i4sE'
        }
      };
      

    const handleWheel=(e)=>{
        e.preventDefault()
        cardRef.current.scrollLeft+=e.deltaY;
      }
    useEffect(()=>{

        
          fetch(`https://api.themoviedb.org/3/movie/${category?category:'now_playing'}?language=en-US&page=1`, options)
            .then(res => res.json())
            .then(res => setData(res.results))
            .catch(err => console.error(err));
    

        cardRef.current.addEventListener('wheel',handleWheel)
    },[])

    
  return (
    <div className='titleCards'>
      <h2>{title?title:'Popular'}</h2>
      <div className="card-list" ref={cardRef}>
       {ApiData.map((data,id) => {
        return (
          <Link to={`/player/${data.id}`} className="card" key={id}> 
            <img src={`https://image.tmdb.org/t/p/w500`+data.backdrop_path} alt={`Image of ${data.name}`} />
            <p>{data.original_title}</p>
          </Link>
        )
       })}
      </div>
    </div>
  )
}

export default TitleCards
