import React from 'react'
import './work.css'
function Work() {
  return (
    <>
      <section className='WK'>
         <div className='work-div continer'>
          <h1 className='How'> How We Work</h1>
          <div className='work-boxs'>
            <div className='box'>
              <img className='box-img'  src="/racet.svg" alt="" />
              <h2 className='box-title'>Start Design </h2>
              <p className='box-text'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra suscipit adipiscing elit.</p>
            </div>
             <div className='box'>
              <img className='box-img' src="/icon.svg" alt="" />
              <h2 className='box-title'>Go to Code </h2>
              <p className='box-text'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra suscipit adipiscing elit.</p>
            </div>
             <div className='box'>
              <img className='box-img' src="/final.svg" alt="" />
              <h2 className='box-title'>Final Deliverd </h2>
              <p className='box-text'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.  Viverra  suscipit adipiscing elit.</p>
            </div>

          </div>
         </div>
      </section>
      
    </>
  )
}

export default Work
