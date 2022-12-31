import React from 'react'
import Button from './Button'
import './sign.css'
function SignUp() {
  return (
    <section className='continer email'>
      <h1 className='sign-title'>Sign Up to Our Newsletter</h1>
      <h3 className='sign-text'>Yours could be one of them.</h3>
      <form>
        <input type="email" placeholder='Enter your email'/>
        <Button text='Send '/>
      </form>
    </section>
  )
}

export default SignUp
