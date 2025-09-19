import React, { useState } from 'react'
import './Login.css'
import logo from '../../assets/logo.png'
import {login,logout,signup}from '../../firebase'
import netflix_spinner from '../../assets/netflix_spinner.gif';
const Login = () => {
  const[signstate,setsignstate]=useState("sign in");
  const [name,setname]=useState("");
  const [email,setemail]=useState("");
  const [password,setpasword]=useState("");
  const[loading,setloading]=useState(false);
  const [showpass,setshowpass]=useState(false);
  const user_auth=async(event)=>{
    setloading(true);
    event.preventDefault();
    if(signstate==="sign in"){
      await login(email,password);
    }else{
      await signup(name,email,password);
    }
    setloading(false);
  }
  return (
    loading?<div className="loadingspinner">
      <img src={netflix_spinner} alt="" />
    </div>:
    <div className='login'>
      <img src={logo} alt=""  className="login-logo"/>
      <div className="login-form">
        <form >
          <h1>{signstate}</h1>
          {signstate==="sign up"?<input type="text" placeholder ="your name " value={name} onChange={(e)=>{
            setname(e.target.value);
          }}/>:<></>}
          
          <input type="email" placeholder ='email' value={email} onChange={(e)=>{setemail(e.target.value);}} />
          <input className="passinput"type={showpass?"text":"password"}placeholder ='password' value={password}
           onChange={(e)=>{setpasword(e.target.value);}}
            />
            <button
    type="button"
    className="toggle-btn"
    onClick={() => setshowpass(!showpass)}
  >
    {showpass ? "🙈" : "👁"}
  </button>
          <button className="sub"onClick={
            user_auth} type='submit'>{signstate}</button>
          <div className="formhelp">
            <div className="remember">
              <input type="checkbox" />
              <label htmlFor="">remember me</label>
            </div>
            <p>need help?</p>
          </div>
        </form>
        <div className="formswitch">
          {signstate==="sign up"?
          <p>alrady have account ?<span onClick={()=>{
           setsignstate("sign in")
          }}>sign in now</span></p>:
          <p>new to netflix ?<span onClick={()=>{
            setsignstate("sign up");
          }}>sign up now</span></p>}
        </div>
      </div>
    </div>
  )
}

export default Login
