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
  setActive: (isActive: boolean) => void
}

const LoginChoose: FC<LoginChoosePropsType> = ({ active, setActive }) => {
  const chains = chainsData
  const [selectedChain, changeSelectedChain] = useState<{ chainId: string, nodeUrl: string } | {}>(chains[0])
  const dispatch = useDispatch()
  const [width] = useWindowSize()

  const WIDTH_BREAKPOINT = 1050;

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
          <img className='choose-button' id='wax-button' src={waxButtonImg} alt='' onClick={() => dispatch(
            dispatch(setMessage({ type: MessageEnum.error, text: 'Wax wallet is not available on test net' })))} />
          <img className='choose-button' id='anchor-button' src={anchorButtonImg} alt='' onClick={() => dispatch(loginThunk(WalletEnum.anchor, selectedChain))} />
        </div>
        {/*<p className='login-choose-header'>Select wallet</p>*/}
        {/*<button className='login-choose-button' onClick={() => dispatch(loginThunk(WalletEnum.wax, selectedChain))}>*/}
        {/*  <img*/}
        {/*    style={{ margin: width < WIDTH_BREAKPOINT ? '0 auto' : '0 2.4rem', width: '4.5rem' }}*/}
        {/*    className='login-button--img'*/}
        {/*    src={waxImg}*/}
        {/*    alt='wax-cloud-wallet'*/}
        {/*  />*/}
        {/*  {width > WIDTH_BREAKPOINT && (*/}
        {/*    <p className='login-button--text'>Wax Wallet</p>*/}
        {/*  )}*/}
        {/*</button>*/}
        {/*<button className='login-choose-button' onClick={() => dispatch(loginThunk(WalletEnum.anchor, selectedChain))}>*/}
        {/*  <img*/}
        {/*    style={{ margin: width < WIDTH_BREAKPOINT ? '0 auto' : '0 2.4rem' }}*/}
        {/*    className='login-button--img'*/}
        {/*    id='login-img-anchor'*/}
        {/*    src={anchorImg}*/}
        {/*    alt='anchor'*/}
        {/*  />*/}
        {/*  {width > WIDTH_BREAKPOINT && (*/}
        {/*    <p className='login-button--text'>Anchor</p>*/}
        {/*  )}*/}
        {/*</button>*/}

      </div>
    </div>
  )
}

export default React.memo(LoginChoose)
