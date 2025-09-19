import React, { useEffect, useRef } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import search_icon from '../../assets/search_icon.svg'
import bell_icon from '../../assets/bell_icon.svg'
import profile_img from '../../assets/profile_img.png'
import caret_icon from '../../assets/caret_icon.svg'
import { logout } from '../../firebase'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'

const Navbar = ({showpage,searchv,setsearch}) => {
  const navref=useRef();
  const navigate=useNavigate();
  useEffect(()=>{
    window.addEventListener('scroll',()=>{
      if(window.scrollY>=80){
        navref.current.classList.add("nav-dark");
      }else{
        navref.current.classList.remove("nav-dark");
      }
    })
  },[])
  return (
    <div ref={navref} className='navbar'>
      <div className="navbarleft">
        <img src={logo} alt="" />
        
      
        <Link to={"/"}>Home</Link>
        <Link to={"/tvshows"}>tv shows</Link>
         <Link to={"/trending"}>Trending</Link>
        <li>my list</li>
        <li>browse by language</li>
      
      </div>
      
      <div className="navbarright">
         {showpage?
         <input type="text" value={searchv} onChange={(event)=>{
          setsearch(event.target.value)
         }} />:<></>}
        <Link to={'/searchpage'}><img src={search_icon} alt="" className='icons'/></Link>
       <img src={bell_icon} alt="" className='icons'/>
        <div className="navbarprofile">
          <img src={profile_img}alt="" className='profile'/>
          <img src={caret_icon}alt=""/ >
          <div className="dropdown">
            <p onClick={()=>{
              
              logout();
              navigate('/login')}}>log out</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
