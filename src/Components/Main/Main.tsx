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

type MainPropsType = {}

const Main: FC<MainPropsType> = () => {
  const [exchangeActive, setExchangeActive] = useState(false)
  const [inventoryActive, setInventoryActive] = useState(false)
  const [mineActive, setMineActive] = useState(false)
  const [craftActive, setCraftActive] = useState(false)
  const dispatch = useDispatch()
  const [searchParams, setSearchParams] = useSearchParams()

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
      <div className='avatar-container'>
        <div className='avatar'>
          <img src={avatarPng} alt='avatar' />
        </div>
        <div style={{ marginLeft: '10px', marginTop: '5px' }}>{userData.accountName}</div>
      </div>
      <div className='tokens-container'>
        <div className='token-content' id='token-sulf'>
          <div className='token-img'>
            <img src={SulfPng} alt='sulfur' />
          </div>
          <div className='token-number'>
            {gameBalance.sulf}
          </div>
        </div>

        <div className='token-content' id='token-iron'>
          <div className='token-img'>
            <img src={IronPng} alt='sulfur' />
          </div>
          <div className='token-number'>
            {gameBalance.iron}
          </div>
        </div>

        <div className='token-content' id='token-diamond'>
          <div className='token-img'>
            <img src={DiamondsPng} alt='sulfur' />
          </div>
          <div className='token-number'>
            {gameBalance.diamond}
          </div>
        </div>
        <div className='token-content-plus'>
          <img onClick={() => {
            exchangeShow()
          }} src={addButtonPng} alt='' />
        </div>
      </div>
      <div className='controls-container'>
        <Exchange active={exchangeActive} setActive={setExchangeActive} />
        <Inventory active={inventoryActive} setActive={setInventoryActive} />
        <Craft active={craftActive} setActive={setCraftActive} />
        <Mine active={mineActive} setActive={setMineActive} />
        <div className='main-control-panel'>
          {stakedList.length >= 1 && (
            <div className='main-control-panel-item'>
              <img
                src={mineImg}
                className='control-button control-button-mine'
                onClick={() => setMineActive(true)}
              />
              <img src={mineImgText}
                   className='control-button-text-mine'
                   onClick={() => setMineActive(true)} />
            </div>)}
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
