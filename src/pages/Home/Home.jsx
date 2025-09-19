import React from 'react'
import './Home.css'
import Footer from '../../components/Footer/Footer'
import Navbar from '../../components/Navbar/Navbar'
import hero_banner from '../../assets/hero_banner2.jpg'
import hero_title from '../../assets/hero_title.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import Titlecards from '../../components/Titlecards/Titlecards'

import { Link } from 'react-router-dom'
const Home = () => {
  return (
    <div className='home'>
     <Navbar showpage={false}/>
     <div className="herosection">
      <img src={hero_banner} alt="" className='banner'/>
     
     <div className="herocaption">
      <img src={hero_title} alt="" className='caption-img' />
      <p>
     discovering his ties to a secret ancient order  
     a young man living in morderen istanbul embarks  
    on a quest to save the city from an immortal enemy
</p>
<div className="herobtn">
  <Link to={"/player/movie/863519"}><button className='btn'><img src={play_icon} alt="" /> play</button></Link>
  <button className='btn darkbtn'><img src={info_icon} alt="" /> info</button>
</div>
<Titlecards category={"/movie/now_playing"}type={"movie"}isquery={false} />
</div>
     </div>
     <div className="morecards">
    <Titlecards title={"Block buster movies"} category={"/movie/top_rated"} type={"movie"}isquery={false}/>
    <Titlecards title={"Only on netflix"}category={"/trending/movie/day"} type={"movie"} isquery={false} />
  <Titlecards title={"upcoming"}category={"/movie/upcoming"} type={"movie"}isquery={false} />
  <Titlecards title={"top pics for you"}category={ "/discover/movie?with_genres=28"} type={"movie"}isquery={false}/>
 
</div>
<Footer/>
    </div>
  )
}

export default Home
