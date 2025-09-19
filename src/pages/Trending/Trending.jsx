import React from 'react'
import hero_title from '../../assets/hero_title.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import Titlecards from '../../components/Titlecards/Titlecards'
import trending_banner2 from'../../assets/trending_banner2.png'
// import x from'../../assets/.png'
import trending_title from '../../assets/trending_title.png'
import Footer from '../../components/Footer/Footer'
import { Link } from 'react-router-dom'
import '../Home/Home.css'
import Navbar from '../../components/Navbar/Navbar'

const Trending = () => {
  return (
    <div className='trending'>
        <Navbar/>
         <div className="herosection">
      <img src={trending_banner2} alt="" className='banner' />
     
     <div className="herocaption">
      <img src={trending_title}alt="" className='caption-img'  />
      <p>
     After uncovering mankind’s reckless creation of a genetically 
     enhanced dinosaur, a young man in a futuristic theme park must 
     embark on a perilous mission to save the island from an ancient predator reborn.
</p>
<div className="herobtn">
  <Link to={"/player/movie/1234821"}><button className='btn'><img src={play_icon} alt="" /> play</button></Link>
  <button className='btn darkbtn'><img src={info_icon} alt="" /> info</button>
</div>
<Titlecards title={"Popular on Netflix"} category={"/trending/all/week"} isquery={false} type={"tv"} />
</div>
<div className="morecards">
  <Titlecards title={"Trending Today"} category={"/trending/all/day"} isquery={false} />
  <Titlecards title={"Trending TV Shows This Week"} category={"/trending/tv/week"} isquery={false} type={"tv"} />
  <Titlecards title={"Trending TV Shows Today"} category={"/trending/tv/day"} isquery={false} type={"tv"} />
     </div>
    </div>
    <Footer/>
    </div>
    
  )
}

export default Trending
