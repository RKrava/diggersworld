import './LoginChoose.css'
import React, { FC, useEffect, useState } from 'react'
import Loader from '../Loader/Loader'
import AnchorLink from 'anchor-link'
import waxImg from '../../img/wax-primary-logo.png'
import anchorImg from '../../img/anchor.png'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import AnchorLinkBrowserTransport from 'anchor-link-browser-transport'
import { setUserData } from '../../redux/user/userSlice'
import { WalletEnum } from '../types'
import { Form } from 'react-bootstrap'
import { chainsData } from './helpers'

type LoginChoosePropsType = {
  active: boolean,
  setActive: (isActive: boolean) => void
}

const LoginChoose: FC<LoginChoosePropsType> = ({ active, setActive }) => {
  const [isFetching, changeIsFetching] = useState(false)
  const userData = useSelector((state: RootState) => state.user.userData)
  const chains = chainsData

  const [selectedChain, changeSelectedChain] = useState<{ chainId: string, nodeUrl: string } | {}>(chains[0])
  const dispatch = useDispatch()

  useEffect(() => {
    return () => {
      changeSelectedChain({}) // This worked for me
    }
  }, [])

  const transport = new AnchorLinkBrowserTransport()

  const login = async (type: WalletEnum) => {
    setTimeout(() => {
      changeIsFetching(false)
    }, 40000)

    let newUserData = {
      loginType: userData.loginType,
      accountName: userData.accountName,
      anchorSession: userData.anchorSession,
      waxSession: userData.waxSession
    }

    newUserData.loginType = type

    if (type === 'wax') {
      changeIsFetching(true)
      newUserData.accountName = await newUserData.waxSession.login()
    } else {
      changeIsFetching(true)
      const anchorLink = new AnchorLink({
        transport,
        chains: [selectedChain as any]
      })
      const identity = await anchorLink.login('diggersworld')
      const { session } = identity
      newUserData.anchorSession = session
      newUserData.accountName = session.auth.toString().split('@')[0]
    }

    dispatch(setUserData(newUserData))
    changeIsFetching(false)
  }

  if (isFetching) {
    return <Loader isLoading={isFetching} />
  }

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
        <Form.Select defaultValue={chains[0].chainId} onChange={(e) => {
          changeSelectedChain(chains.find(item => item.chainId === e.target.value) as any)
        }} aria-label='Default select example'>
          {chains.map((chain) => (
            <option key={chain.chainId} value={chain.chainId}>{chain.nodeUrl}</option>
          ))}
        </Form.Select>
        <button className='login-choose-button' onClick={() => login(WalletEnum.wax)}>
          <img
            className='login-button--img'
            src={waxImg}
            alt='wax-cloud-wallet'
          />
          <p className='login-button--text'>Wax Wallet</p>
        </button>
        <button className='login-choose-button' onClick={() => login(WalletEnum.anchor)}>
          <img
            className='login-button--img'
            id='login-img-anchor'
            src={anchorImg}
            alt='anchor'
          />
          <p className='login-button--text'>Anchor</p>
        </button>
      </div>
    </div>
  )
}

export default React.memo(LoginChoose)
