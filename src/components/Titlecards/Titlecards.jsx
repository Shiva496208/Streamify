import React, { useEffect, useInsertionEffect, useRef, useState } from 'react'
import './Titlecards.css'
import { data, Link } from 'react-router-dom';

const Titlecards = ({title,category,isquery,search,type}) => {
  const cardsref=useRef();
  const[movie,setMovies]=useState([]);
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer Your Api'
  }
};

function handlevent(event){
  // console.log("called");
  event.preventDefault();
  cardsref.current.scrollLeft +=event.deltaY;
}
useEffect(()=>{
  cardsref.current.addEventListener('wheel',handlevent);
}
,[])
useEffect(() => {
  const url = isquery
    ? `https://api.themoviedb.org/3/search/${category}?query=${search}&include_adult=false&language=en-US&page=1`
    : `https://api.themoviedb.org/3/${category}?language=en-US&page=1`

  fetch(url, options)
    .then(res => res.json())
    .then(data => {
      setMovies(data.results )
    })
    .catch(err => console.error(err))
}, [category, isquery, search])

  return (
    <div className='titlecards'>
      <h2>{title?title:"popular on netflix"}</h2><></>
      <div className="card-list" ref={cardsref}>
        {movie.map((person,indx)=>{
          return  <Link 
      to={`/player/${person.media_type ? person.media_type : type}/${person.id}`} 
      className="card" 
      key={indx}
    >
      <img 
        src={`https://image.tmdb.org/t/p/w500${person.backdrop_path||person.poster_path}`} 
        alt={person.title || person.name || person.original_title || person.original_name} 
      />
      <p>{person.title || person.name || person.original_title || person.original_name}</p>
    </Link>
        })}
      </div>
    </div>
  )
}

export default Titlecards
