import React from 'react'
import './navbar.css'
function Navbar() {
  return (
     
     <nav className='navbar continer'>
        <img src="/LOGO.svg" alt="" />
        <div className='Links'>
         <a href="#">Home</a>
         <a href="#">Aboute</a>
         <a href="#">Service</a>
         <a href="#">Revievs</a>
        </div>
        <button className='bar-btn'>Get Stared</button>
        </nav> 
    
  )
}

export default Navbar
