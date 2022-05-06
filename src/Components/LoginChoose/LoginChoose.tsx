import './LoginChoose.css'
import React, { FC, useEffect, useState } from 'react'
import waxImg from '../../img/wax-primary-logo.png'
import anchorImg from '../../img/anchor.png'
import { WalletEnum } from '../types'
import { Form } from 'react-bootstrap'
import { chainsData } from './helpers'
import { useDispatch } from 'react-redux'
import { loginThunk } from '../../redux/user/loginThunk'
import { useWindowSize } from '../hooks/useWindowSize'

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
        className={active ? 'modal-container active' : 'modal-container'}
        onClick={(e) => e.stopPropagation()}
      >
        <p className='login-choose-header'>Select wallet</p>
        <Form.Select className='login-select-input' defaultValue={chains[0].chainId} onChange={(e) => {
          changeSelectedChain(chains.find(item => item.chainId === e.target.value) as any)
        }} aria-label='Default select example'>
          {chains.map((chain) => (
            <option key={chain.chainId} value={chain.chainId}>{chain.nodeUrl}</option>
          ))}
        </Form.Select>
        <button className='login-choose-button' onClick={() => dispatch(loginThunk(WalletEnum.wax, selectedChain))}>
          <img
            style={{ margin: width < WIDTH_BREAKPOINT ? '0 auto' : '0 2.4rem', width: '4.5rem' }}
            className='login-button--img'
            src={waxImg}
            alt='wax-cloud-wallet'
          />
          {width > WIDTH_BREAKPOINT && (
            <p className='login-button--text'>Wax Wallet</p>
          )}
        </button>
        <button className='login-choose-button' onClick={() => dispatch(loginThunk(WalletEnum.anchor, selectedChain))}>
          <img
            style={{ margin: width < WIDTH_BREAKPOINT ? '0 auto' : '0 2.4rem' }}
            className='login-button--img'
            id='login-img-anchor'
            src={anchorImg}
            alt='anchor'
          />
          {width > WIDTH_BREAKPOINT && (
            <p className='login-button--text'>Anchor</p>
          )}
        </button>
      </div>
    </div>
  )
}

export default React.memo(LoginChoose)
