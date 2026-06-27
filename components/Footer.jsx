import React from 'react'
import './footer.css'
function Footer() {
  return (
   <footer>
    <div className='foot continer'>
      <h4>© 2021 DigitalAnalyst.org. A 50 non-profit organization. EIN: -3410655</h4>
      <div className='foot-img'>
        <img src="Facebook.svg" alt="" />
        <img src="Vector.svg" alt="" />
        <img src="youtube.svg" alt="" />
        <img src="Instagram.svg" alt="" />
         <button className='foot-btn'>Sign up</button>
      </div>
     
    </div>
   </footer>
  )
}

export default Footer
