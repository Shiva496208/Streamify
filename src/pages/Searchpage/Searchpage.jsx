import React, { useState } from 'react'
import './Searchpage.css'
import Titlecards from '../../components/Titlecards/Titlecards'
import Navbar from '../../components/Navbar/Navbar'
const Searchpage = () => {
  const [searchv,setsearch]=useState("");
  return (
    <div className='searchpage'>
      <Navbar showpage={true} search={searchv} setsearch={setsearch} className="nav"/>
      <div className="allcards">
    <Titlecards title={"by search"} category={"movie"} isquery={true} type={"movie"}search={searchv === "" ? "s" : searchv} />
    <Titlecards title={"More to watch"}category={"/trending/movie/week"}isquery={false} search={searchv === "" ? "m" : searchv} />
    <Titlecards title={"Animation"} category={"/discover/movie?with_genres=16"} isquery={false} />
    {/* <Titlecards category={"tv"} isquery={true} search={searchv === "" ? "k" : searchv} />
    <Titlecards category={"person"} isquery={true} search={searchv === "" ? "s" : searchv} /> */}
   
     </div>
    </div>
  )
}

export default Searchpage
