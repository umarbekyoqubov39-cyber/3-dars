import React from 'react'
import './hiro.css'
import Button from './Button'
function Hiro() {
  return (
    <>
      <section>
        <div className='continer  hiro'>

          <div className='hiro-info'>
           <h2 className='smart'>Smart Business</h2>
           <h1 className='info-title'>Connecting people is our <span>business</span></h1>
           <p className='info-text'>As a rule the organization settles on the inventive and media choices. Regularly it supplies supporting statistical.</p>
          <div className='info-btn'>
            <button className='btn-g'><Button text='Get stared'/></button>
            <button className='btn-p'><img src="/play-icon.svg" alt="" /><span>play vido</span></button>
          </div>
          </div>
          <div className='hiro-img'>
            <img className='hiro-image' src="/Image.svg" alt="" />
          </div>

        </div>
      </section>
    </>
  )
}

export default Hiro
