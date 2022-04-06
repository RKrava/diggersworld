import React, { FC, useState } from 'react'
import LoginChoose from '../LoginChoose/LoginChoose'
import './Login.css'
import mainLogoImg from '../../img/diggersworld-logo.png'
import loginImg from '../../img/login.png'

type LoginPropsType = {
  show: boolean
}

const Login: FC<LoginPropsType> = ({ show }) => {
  const [showLoginChoose, setShowLoginChoose] = useState(false)

  if (!show) {
    return null
  }

  return (
    <>
      <div className='login-container'>
        <div className='login-button-container'>
          <img className='main-logo-img' src={mainLogoImg} alt='diggersworld-logo' />
          <img src={loginImg} className='login-button'
               onClick={() => setShowLoginChoose(!showLoginChoose)} />
        </div>
      </div>
      <LoginChoose
        active={showLoginChoose}
        setActive={setShowLoginChoose}
      />
    </>
  )
}

export default Login
