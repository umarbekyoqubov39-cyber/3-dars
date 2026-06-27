import React from 'react'
import './aboute.css'
import Button from './Button'
function Aboute() {
  return (
    <>
     <section className='AB'>
        <div className='aboute continer'>
          <div className='aboute-img'>
           <img className='about-image' src="/Imag2.svg" alt="" />
          </div>
          <div className='aboute-info'>
            <h2 className='about-us'>About us</h2>
            <h1 className='about-title'>Platform Dedicated To Promoting   </h1>
            <p className='about-text'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras vestibulum sagittis ultrices  consectetur adipiscing elit. fringilla quisque pulvinar..</p>
            <Button text='What we do it'/>
          </div>
        </div>
        </section> 
    </>
  )

}

export default Aboute
