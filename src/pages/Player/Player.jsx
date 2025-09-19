import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'
import Titlecards from '../../components/Titlecards/Titlecards'
// import facebook_icon from '../../assets/facebook_icon.png'
const Player = () => {
  const navigate=useNavigate();
  const {type,id}=useParams();
  const [apidata,setapidata]=useState({
    name:"",
    key:"",
    published_at:"",
    type:" "


  });
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1YTNmMjAzZmY3NWJkYjNlZmE5Y2U2MjQ5MTk3OTU0MSIsIm5iZiI6MTc1NTI1MTQxNS44NDYwMDAyLCJzdWIiOiI2ODlmMDJkNzAwOTM4YTBjYTY1ZDI5YjgiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.KEVjDQxZAKMmq4SGW-ZiDGMvGBkyiZM4mWWOxHTay6o'
  }
};

useEffect(()=>{
fetch(`https://api.themoviedb.org/3/${type}/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setapidata(res.results[0]))
  .catch(err => console.error(err));
},[])


  return (
    <div className='player'>
      <img src={back_arrow} alt=""  onClick={()=>{
        console.log("clicked");
        navigate(-2);
      }}/>
      <iframe 
      src={`https://www.youtube.com/embed/${apidata.key}`} title ="trailer"frameBorder="0" allowFullScreen></iframe>
      <div className="playerinfo">
        <p>{apidata.published_at.slice(0,10)}</p>
        <p>{apidata.name}</p>
        <p>teaser</p>
      </div>  
    </div>
   
  )
}

export default Player
