import React from 'react'
import  '../Home/home.css'
import tvshow_banner3 from'../../assets/tvshow_banner3.png'
import Titlecards from '../../components/Titlecards/Titlecards'
import Navbar from '../../components/Navbar/Navbar'
import hero_title_tvshows2 from '../../assets/hero_title_tvshows2.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import Footer from '../../components/Footer/Footer'
import { Link } from 'react-router-dom'
const Tvshows = () => {
  return (
    <div className='tvshows'>
        <Navbar/>
         <div className="herosection">
      <img src={tvshow_banner3} alt="" className='banner'/>
     
     <div className="herocaption">
      <img src={hero_title_tvshows2} alt="" className='caption-img' />
      <p id='para'>
      discovering his knack for bending the law a small-time lawyer
       in albuquerque embarks on a journey that will transform 
       him into the criminal attorney feared by the city’s underworld
</p>
<div className="herobtn">
    <Link to={"/player/tv/60059"}><button className='btn'><img src={play_icon} alt="" /> play</button></Link>
  <button className='btn darkbtn'><img src={info_icon} alt="" /> info</button>
</div>
<Titlecards title={"popular on netflix"}category={"/tv/popular"} isquery={false} type={"tv"} />
</div>
        <div className="morecards" id="tvcards">
     <Titlecards title={"top rated"}category={"/tv/top_rated"} isquery={false} type={"tv"} />
     <Titlecards title={"on the air"}category={"/tv/on_the_air"} isquery={false} type={"tv"} />
     </div>
    </div>
    <Footer/>
    </div>
  )
}

export default Tvshows
