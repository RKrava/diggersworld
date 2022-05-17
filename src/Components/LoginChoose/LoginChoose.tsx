import './LoginChoose.css'
import React, { FC, useEffect, useState } from 'react'
import { WalletEnum } from '../types'
import { Form } from 'react-bootstrap'
import { chainsData } from './helpers'
import { useDispatch } from 'react-redux'
import { loginThunk } from '../../redux/user/loginThunk'
import { useWindowSize } from '../hooks/useWindowSize'
import exchangeBackgroundImg from '../../img/exchange-background.png'
import exchangeCloseImg from '../../img/exchange-close.png'
import chooseHeaderImg from '../../img/choose_header.png'
import chooseTextImg from '../../img/choose_text.png'
import chooseSecondBgImg from '../../img/choose_backgorund.png'
import waxButtonImg from '../../img/wax_btn.png'
import anchorButtonImg from '../../img/anchor_btn.png'
import { setMessage } from '../../redux/user/userSlice'
import { MessageEnum } from '../../redux/types'

type LoginChoosePropsType = {
  active: boolean,
  setActive: (isActive: boolean) => void,
  changeSelectedChain: any,
  selectedChain: any
}

const LoginChoose: FC<LoginChoosePropsType> = ({ selectedChain, changeSelectedChain, active, setActive }) => {

  const dispatch = useDispatch()
  useEffect(() => {
    return () => {
      changeSelectedChain({}) // This worked for me
    }
  }, [])

  return (
    <div
      className={active ? 'modal-wrapper active' : 'modal-wrapper'}
      onClick={() => setActive(false)}
    >
      <div
        className={active ? 'modal-container-choose active' : 'modal-container-choose'}
        onClick={(e) => e.stopPropagation()}
      >
        <div className='choose-container'>
          <img id='choose-background' src={exchangeBackgroundImg} alt='' />
          <img id='choose-close' onClick={() => setActive(false)} src={exchangeCloseImg} alt='' />
          <img id='choose-header' src={chooseHeaderImg} alt='' />
          <img id='choose-text' src={chooseTextImg} alt='' />
          <img id='choose-second-background' src={chooseSecondBgImg} alt='' />
          <img className='choose-button' id='wax-button' src={waxButtonImg} alt=''
               onClick={() => dispatch(loginThunk(WalletEnum.wax, selectedChain))} />
          <img className='choose-button' id='anchor-button' src={anchorButtonImg} alt=''
               onClick={() => dispatch(loginThunk(WalletEnum.anchor, selectedChain))} />
        </div>
      </div>
    </div>
  )
}

export default React.memo(LoginChoose)
