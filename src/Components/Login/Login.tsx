import React, { FC, useState } from 'react'
import LoginChoose from '../LoginChoose/LoginChoose'
import './Login.css'
import startBack from '../../img/start_background.png'
import loginButtonImg from '../../img/start_login_btn.png'
import welcomeTextImg from '../../img/welcome_text.png'
import rpcTextImg from '../../img/start_rpc_text.png'
import { loginChainsData } from '../LoginChoose/helpers'

type LoginPropsType = {
  show: boolean
}

const Login: FC<LoginPropsType> = ({ show }) => {
  const [showLoginChoose, setShowLoginChoose] = useState(false)
  const chains = loginChainsData
  const [selectedChain, changeSelectedChain] = useState<{ chainId: string, nodeUrl: string } | {}>(chains[0])

  if (!show) {
    return null
  }

  return (
    <>
      <div className='login-container'>
        <div className='login-button-container'>
          <div className='start-container'>
            <img className='main-logo-img' src={startBack} alt='background' />
            <img className='welcome-text' src={welcomeTextImg} alt='Welcome' />
            <img className='login-button' src={loginButtonImg} alt='login'
                 onClick={() => setShowLoginChoose(!showLoginChoose)} />
            <img className='rpc-text' src={rpcTextImg} alt='login' />
            <div className='select-container'>
              <select className='login-select-input' defaultValue={'https://diggersworld-wax-rpc.global.binfra.one'}
                      onChange={(e) => {
                        changeSelectedChain(chains.find(item => item.nodeUrl === e.target.value) as any)
                      }} aria-label='Default select example'>
                {chains.map((chain) => (
                  <option style={{ color: '#000000' }} key={chain.nodeUrl}
                          value={chain.nodeUrl}>{chain.nodeUrl}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
      <LoginChoose
        selectedChain={selectedChain}
        changeSelectedChain={changeSelectedChain}
        active={showLoginChoose}
        setActive={setShowLoginChoose}
      />
    </>
  )
}

export default Login
