import React from 'react'
import './button.css'
function Button(props) {
  console.log(props)
  return (
  
       <button className='opshi-btn'>{props.text}</button>
      
 
  )
}

export default Button
