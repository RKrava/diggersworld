import React, { FC, useEffect, useState } from 'react'
import './Main.css'
import { useDispatch, useSelector } from 'react-redux'
import Exchange from '../Exchange/Exchange'
import Inventory from '../Inventory/Inventory'
import Craft from '../Craft/Craft'
import { RootState } from '../../redux/store'
import { updateGameBalanceThunk, updateUserBalanceThunk } from '../../redux/user/balanceThunk'
import Mine from '../Mine/Mine'
import mineImg from '../../img/mine.png'
import mineImgText from '../../img/Mine_t.png'
import inventoryImg from '../../img/Inventory.png'
import inventoryImgText from '../../img/Inventory_t.png'
import craftImg from '../../img/craft.png'
import craftImgText from '../../img/Craft_t.png'
import exchangeImg from '../../img/exchange.png'
import exchangeImgText from '../../img/Exchange_t.png'
import { checkRiskyDangerousError } from '../../redux/user/mineThunk'
import { useSearchParams } from 'react-router-dom'
import ReferralUserModal from '../ReferralModal/ReferralUserModal'
import SulfPng from '../../img/sulf.png'
import IronPng from '../../img/iron.png'
import DiamondsPng from '../../img/diamonds.png'
import avatarPng from '../../img/avratar.png'
import addButtonPng from '../../img/add-button.png'
import addRefBtnPng from '../../img/add-referral.png'
import avatarContainerPng from '../../img/avatar-border.png'

type MainPropsType = {}

const Main: FC<MainPropsType> = () => {
  const [exchangeActive, setExchangeActive] = useState(false)
  const [inventoryActive, setInventoryActive] = useState(false)
  const [mineActive, setMineActive] = useState(false)
  const [craftActive, setCraftActive] = useState(false)
  const dispatch = useDispatch()
  const [searchParams, setSearchParams] = useSearchParams()
  const [showCopiedLink, changeCopiedLinkShowed] = useState(false)
  const stakedList = useSelector((state: RootState) => state.user.stakedList)
  const gameBalance = useSelector((state: RootState) => state.user.gameBalance)
  const userData = useSelector((state: RootState) => state.user.userData)

  const exchangeShow = () => {
    dispatch(updateUserBalanceThunk())
    setExchangeActive(true)
  }

  useEffect(() => {
    dispatch(updateUserBalanceThunk())
    dispatch(updateGameBalanceThunk(searchParams.get('ref') as string ?? null))
    dispatch(checkRiskyDangerousError())
  }, [userData])

  return (
    <div className='main-container'>
      <ReferralUserModal />
      <div className='main-header-container'>
        <img id='main-avatar-bg' className='main-block-bg' src={avatarContainerPng} alt='' />
        <img id='main-avatar-img' src={avatarPng} alt='avatar' />
        <span id='main-account-name'>
          {userData.accountName}
        </span>

        <img
          onClick={async () => {
            const refString = window.location.origin + `?ref=${userData.accountName}`
            await navigator.clipboard.writeText(refString)
            changeCopiedLinkShowed(true)
            setTimeout(() => {
              changeCopiedLinkShowed(false)
            }, 1500)
          }}
          id='main-add-ref-btn-img'
          src={addRefBtnPng}
          alt='' />
        {showCopiedLink && (
          <span id='main-link-copied'>
            Link copied to the clipboard
          </span>
        )}


        <img id='main-sulfur-bg' className='main-block-bg' src={avatarContainerPng} alt='' />
        <img id='main-iron-bg' className='main-block-bg' src={avatarContainerPng} alt='' />
        <img id='main-diamonds-bg' className='main-block-bg' src={avatarContainerPng} alt='' />
        <img id='main-plus-token' onClick={() => {
          exchangeShow()
        }} src={addButtonPng} alt='' />
        <img id='main-token-sulfur-img' className='main-token-img' src={SulfPng} alt='sulfur' />
        <img id='main-token-iron-img' className='main-token-img' src={IronPng} alt='sulfur' />
        <img id='main-token-diamonds-img' className='main-token-img' src={DiamondsPng} alt='sulfur' />
        <span id='main-token-sulfur-count' className='main-token-count'>
          {gameBalance.sulf}
        </span>
        <span id='main-token-iron-count' className='main-token-count'>
          {gameBalance.iron}
        </span>
        <span id='main-token-diamonds-count' className='main-token-count'>
          {gameBalance.diamond}
        </span>
      </div>
      {/*<div className='tokens-container'>*/}
      {/*  <div className='token-content' id='token-sulf'>*/}
      {/*    <div className='token-img'>*/}
      {/*      <img src={SulfPng} alt='sulfur' />*/}
      {/*    </div>*/}
      {/*    <div className='token-number'>*/}
      {/*      {gameBalance.sulf}*/}
      {/*    </div>*/}
      {/*  </div>*/}

      {/*  <div className='token-content' id='token-iron'>*/}
      {/*    <div className='token-img'>*/}
      {/*      <img src={IronPng} alt='sulfur' />*/}
      {/*    </div>*/}
      {/*    <div className='token-number'>*/}
      {/*      {gameBalance.iron}*/}
      {/*    </div>*/}
      {/*  </div>*/}

      {/*  <div className='token-content' id='token-diamond'>*/}
      {/*    <div className='token-img'>*/}
      {/*      <img src={DiamondsPng} alt='sulfur' />*/}
      {/*    </div>*/}
      {/*    <div className='token-number'>*/}
      {/*      {gameBalance.diamond}*/}
      {/*    </div>*/}
      {/*  </div>*/}
      {/*  <div className='token-content-plus'>*/}
      {/*    <img onClick={() => {*/}
      {/*      exchangeShow()*/}
      {/*    }} src={addButtonPng} alt='' />*/}
      {/*  </div>*/}
      {/*</div>*/}
      <div className='controls-container'>
        <Exchange active={exchangeActive} setActive={setExchangeActive} />
        <Inventory active={inventoryActive} setActive={setInventoryActive} />
        <Craft active={craftActive} setActive={setCraftActive} />
        <Mine active={mineActive} setActive={setMineActive} />
        <div className='main-control-panel'>
          <div className={`main-control-panel-item ${stakedList.length < 1 && 'disabled-button'}`}>
            <img
              src={mineImg}
              className='control-button control-button-mine'
              onClick={() => setMineActive(true)}
            />
            <img src={mineImgText}
                 className='control-button-text-mine'
                 onClick={() => setMineActive(true)} />
          </div>
          <div>
            <img
              src={inventoryImg}
              className='control-button control-button-inventory'
              onClick={() => setInventoryActive(true)}
            />
            <img src={inventoryImgText}
                 className='control-button-text-inventory'
                 onClick={() => setInventoryActive(true)} />
          </div>
          <div>
            <img
              src={craftImg}
              className='control-button control-button-craft'
              onClick={() => setCraftActive(true)}
            />
            <img src={craftImgText}
                 className='control-button-text-craft'
                 onClick={() => setCraftActive(true)} />
          </div>
          <div>
            <img
              src={exchangeImg}
              className='control-button control-button-exchange'
              onClick={() => exchangeShow()}
            />
            <img src={exchangeImgText}
                 className='control-button-text-exchange'
                 onClick={() => exchangeShow()} />
          </div>
        </div>


      </div>
    </div>
  )
}

export default Main
