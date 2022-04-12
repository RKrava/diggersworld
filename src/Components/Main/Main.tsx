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
import inventoryImg from '../../img/Inventory.png'
import craftImg from '../../img/craft.png'
import exchangeImg from '../../img/exchange.png'
import { checkRiskyDangerousError } from '../../redux/user/mineThunk'
import { useParams, useSearchParams } from 'react-router-dom'
import ReferralUserModal from '../ReferralModal/ReferralUserModal'

type MainPropsType = {}

const Main: FC<MainPropsType> = () => {
  const [exchangeActive, setExchangeActive] = useState(false)
  const [inventoryActive, setInventoryActive] = useState(false)
  const [mineActive, setMineActive] = useState(false)
  const [craftActive, setCraftActive] = useState(false)
  const dispatch = useDispatch()
  const [searchParams, setSearchParams] = useSearchParams()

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
        <h4>{userData.accountName}</h4>
      </div>
      <div className='tokens-container'>
        <div className='token-content' id='token-sulf'>
          <p className='token-number'>
            Sulfur:
            {gameBalance.sulf}
          </p>
        </div>
        <div className='token-content' id='token-iron'>
          <p className='token-number'>
            Iron:
            {gameBalance.iron}
          </p>
        </div>
        <div className='token-content' id='token-diamond'>
          <p className='token-number'>
            Diamonds:
            {gameBalance.diamond}
          </p>
        </div>
      </div>
      <div className='controls-container'>
        <Exchange active={exchangeActive} setActive={setExchangeActive} />
        <Inventory active={inventoryActive} setActive={setInventoryActive} />
        <Craft active={craftActive} setActive={setCraftActive} />
        <Mine active={mineActive} setActive={setMineActive} />
        <img
          src={mineImg}
          className='control-button'
          onClick={() => setMineActive(true)}
        />
        <img
          src={inventoryImg}
          className='control-button'
          onClick={() => setInventoryActive(true)}
        />
        <img
          src={craftImg}
          className='control-button'
          onClick={() => setCraftActive(true)}
        />
        <img
          src={exchangeImg}
          className='control-button'
          onClick={() => exchangeShow()}
        />
      </div>
    </div>
  )
}

export default Main
