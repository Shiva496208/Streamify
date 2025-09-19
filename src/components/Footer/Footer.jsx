import React from 'react'
import './Footer.css'
import youtube_icon from '../../assets/youtube_icon.png'
import facebook_icon from '../../assets/facebook_icon.png'
import instagram_icon from '../../assets/instagram_icon.png'
import twitter_icon from '../../assets/twitter_icon.png'



const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-icons">
        <a href="https://www.youtube.com/channel/UCtIlaUgJg2NvlCeURLjqkBA"><img src={youtube_icon} alt="" /></a>
        <a href="https://www.instagram.com/shiva_424_?igsh=MXFycGhpODVsNG1oYw=="><img src={instagram_icon} alt="" /></a>
        <a href=""><img src={twitter_icon} alt="" /></a>
        <a href="#"><img src={facebook_icon} alt="" /></a>
        </div>
  <ul>
    <li><a href="#">FAQ</a></li>
    <li><a href="#">Investor Relations</a></li>
  
    <li><a href="#">Corporate Information</a></li>
    <li><a href="#"> Netflix Originals</a></li>
  
    <li><a href="#">Help Center</a></li>
    <li><a href="#">Jobs</a></li>
    <li><a href="#">Terms of Use</a></li>
    <li><a href="#">Contact Us</a></li>

    <li><a href="#">Account</a></li>
    <li><a href="#">Redeem Gift Cards</a></li>
    <li><a href="#">Privacy</a></li>
    <li><a href="#">Speed Test</a></li>
    <li><a href="#">Media Center</a></li>
    <li><a href="#">Buy Gift Cards</a></li>
    <li><a href="#">Cookie Preferences</a></li>
    <li><a href="#">Legal Notices</a></li>
  </ul>

{/* <p className='cpyright'><img src="" alt="" /></p> */}
    </div>
  )
}

export default Footer
