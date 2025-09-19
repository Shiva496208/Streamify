import React, { useEffect } from 'react'
import Home from './pages/Home/Home'
import { Route,Routes, useNavigate } from 'react-router-dom'
import Login from './pages/Login/Login'
import Player from './pages/Player/Player'
import Searchcard from './components/Searchcard/Searchcard'
import { onAuthStateChanged } from 'firebase/auth'
import {auth} from './firebase'
// import React from 'react';
import { ToastContainer, toast } from 'react-toastify';
import Searchpage from './pages/Searchpage/Searchpage'
import Movies from './pages/movies/Movies'
import Tvshows from './pages/Tvshows/Tvshows'
import Trending from './pages/Trending/Trending'
const App = () => {
  const navigate=useNavigate();
  useEffect(()=>{
    onAuthStateChanged(auth,async(user)=>{
      if(user){
        navigate('/');
      }else{
        console.log("logged out");
      }
    })
  },[])
  return (
    <div>
      <ToastContainer theme='dark'/>
      <Routes>
        <Route path='/'element={<Home/>}/>
        <Route path= '/login' element = {<Login/>} />
        <Route path= '/player/:type/:id' element={<Player/>}/>
        <Route path='/searchpage'element={<Searchpage/>}/>
        <Route path='/movies'element={<Movies/>}/>
        <Route path='/tvshows'element={<Tvshows/>}/>
        <Route path='/trending'element={<Trending/>}/>
      </Routes>
    </div>
  )
}

export default App
