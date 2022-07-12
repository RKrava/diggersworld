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
import SapphiresPng from '../../img/sap.png'
import RubiesPng from '../../img/rub.png'
import EmeraldsPng from '../../img/esme.png'
import avatarPng from '../../img/avratar.png'
import addButtonPng from '../../img/add-button.png'
import addRefBtnPng from '../../img/add-referral.png'
import avatarContainerPng from '../../img/avatar-border.png'
import menuBgPng from '../../img/menu-border.png'
import blendIconPng from '../../img/main/BlendIcon.png'
import expIconPng from '../../img/main/ExpIcom.png'
import newsIconPng from '../../img/main/NewsIcon.png'
import contactIconPng from '../../img/main/ContactIcon.png'
import blendTextPng from '../../img/main/BlendText.png'
import expTextPng from '../../img/main/ExpText.png'
import newsTextPng from '../../img/main/NewsText.png'
import contactTextPng from '../../img/main/ContactText.png'
import shopPng from '../../img/main/Shop.png'
import shopTextPng from '../../img/main/Shop-text.png'
import bonusesIconPng from '../../img/main/BonusesIcon.png'
import bonusesTextPng from '../../img/main/Bonuses-Text.png'
import burnDiscountPng from '../../img/main/burn.png'
import Shop from '../Shop/Shop'
import BlendModal from '../Blend/BlendModal'
import BonusesModal from '../Bonuses/BonusesModal'
import { getMainPageDiscountsImg } from './heplers'
import ExpeditionModal from '../Expedition/ExpeditionModal'
import data from '../../data.json'
import LandsModal from '../Lands/LandsModal'

type MainPropsType = {}

const Main: FC<MainPropsType> = () => {
  const [exchangeActive, setExchangeActive] = useState(false)
  const [inventoryActive, setInventoryActive] = useState(false)
  const [mineActive, setMineActive] = useState(false)
  const [craftActive, setCraftActive] = useState(false)
  const [shopActive, setShopActive] = useState(false)
  const [blendActive, setBlendActive] = useState(false)
  const [bonusesActive, setBonusesActive] = useState(false)
  const [expeditionActive, setExpeditionActive] = useState(false)
  const [landsActive, setLandsActive] = useState(false)
  const dispatch = useDispatch()
  const [searchParams, setSearchParams] = useSearchParams()
  const [showCopiedLink, changeCopiedLinkShowed] = useState(false)
  const stakedList = useSelector((state: RootState) => state.user.stakedList)
  const discounts = useSelector((state: RootState) => state.user.discounts)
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

  let discountIndex = 0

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
        {showCopiedLink ? (
          <span id='main-link-copied'>
            Link copied to the clipboard
          </span>
        ) : null}

        <img id='main-sulfur-bg' className='main-block-bg' src={avatarContainerPng} alt='' />
        <img id='main-iron-bg' className='main-block-bg' src={avatarContainerPng} alt='' />
        <img id='main-diamonds-bg' className='main-block-bg' src={avatarContainerPng} alt='' />
        <img id='main-emeralds-bg' className='main-block-bg' src={avatarContainerPng} alt='' />
        <img id='main-ruby-bg' className='main-block-bg' src={avatarContainerPng} alt='' />
        <img id='main-sapphire-bg' className='main-block-bg' src={avatarContainerPng} alt='' />

        <img id='main-plus-token' onClick={() => {
          setLandsActive(true)
        }} src={addButtonPng} alt='' />
        <img id='main-token-sulfur-img' className='main-token-img' src={SulfPng} alt='sulfur' />
        <img id='main-token-iron-img' className='main-token-img' src={IronPng} alt='sulfur' />
        <img id='main-token-diamonds-img' className='main-token-img' src={DiamondsPng} alt='sulfur' />
        <img id='main-token-emeralds-img' className='main-token-img' src={EmeraldsPng} alt='sulfur' />
        <img id='main-token-ruby-img' className='main-token-img' src={RubiesPng} alt='sulfur' />
        <img id='main-token-sapphire-img' className='main-token-img' src={SapphiresPng} alt='sulfur' />

        <span id='main-token-sulfur-count' className='main-token-count'>
          {gameBalance.sulf}
        </span>
        <span id='main-token-iron-count' className='main-token-count'>
          {gameBalance.iron}
        </span>
        <span id='main-token-diamonds-count' className='main-token-count'>
          {gameBalance.diamond}
        </span>
        <span id='main-token-emeralds-count' className='main-token-count'>
          {gameBalance.emerald}
        </span>
        <span id='main-token-ruby-count' className='main-token-count'>
          {gameBalance.ruby}
        </span>
        <span id='main-token-sapphire-count' className='main-token-count'>
          {gameBalance.sapphire}
        </span>

        {Object.keys(discounts).map((discountKey) => {
          if (!(discounts as any)[discountKey]) return null
          discountIndex += 1

          return (
            <img
              key={discountKey}
              id={`main-discount-${discountIndex}`}
              src={getMainPageDiscountsImg(discountKey, discounts)}
              alt=''
            />
          )
        })}
      </div>

      <div className='main-controls-container'>
        <Exchange active={exchangeActive} setActive={setExchangeActive} />
        <Inventory active={inventoryActive} setActive={setInventoryActive} />
        <Craft active={craftActive} setActive={setCraftActive} />
        <Mine active={mineActive} setActive={setMineActive} />
        <Shop active={shopActive} setActive={setShopActive} />
        <BlendModal active={blendActive} setActive={setBlendActive} />
        <ExpeditionModal active={expeditionActive} setActive={setExpeditionActive} />
        <BonusesModal active={bonusesActive} setActive={setBonusesActive} />
        <LandsModal active={landsActive} setActive={setLandsActive} />
        <img id='controls-container' src={menuBgPng} alt='' />
        <img
          className='controls-container-button'
          onClick={() => setShopActive(true)}
          id='controls-container-button-shop'
          src={shopPng}
          alt=''
        />
        <img
          onClick={() => setShopActive(true)}
          id='controls-container-button-text-shop'
          src={shopTextPng}
          alt=''
        />
        <img
          style={{
            ...((!stakedList.filter(item => item.mineable === true).length) && {
              pointerEvents: 'none',
              opacity: '0.7'
            })
          }}
          src={mineImg}
          className='controls-container-button'
          id='controls-container-button-mine'
          alt=''
          onClick={() => setMineActive(true)}
        />
        <img src={mineImgText}
             id='controls-container-button-text-mine'
             alt=''
             onClick={() => setMineActive(true)} />
        <img
          src={inventoryImg}
          className='controls-container-button'
          id='controls-container-button-inventory'
          alt=''
          onClick={() => setInventoryActive(true)}
        />
        <img src={inventoryImgText}
             id='controls-container-button-text-inventory'
             alt=''
             onClick={() => setInventoryActive(true)} />
        <img
          src={craftImg}
          className='controls-container-button'
          id='controls-container-button-craft'
          alt=''
          onClick={() => setCraftActive(true)}
        />
        <img src={craftImgText}
             id='controls-container-button-text-craft'
             alt=''
             onClick={() => setCraftActive(true)} />
        <img
          src={exchangeImg}
          className='controls-container-button'
          id='controls-container-button-exchange'
          alt=''
          onClick={() => exchangeShow()}
        />
        <img src={exchangeImgText}
             alt=''
             id='controls-container-button-text-exchange'
             onClick={() => exchangeShow()} />
        <img
          className='controls-container-button'
          alt=''
          onClick={() => {
            setBlendActive(true)
          }}
          src={blendIconPng}
          id='controls-container-button-blend'
        />
        <img
          src={blendTextPng}
          id='controls-container-button-text-blend'
          alt='' />
        <img
          alt=''
          className='controls-container-button'
          onClick={() => {
            setExpeditionActive(true)
          }}
          style={{
            ...(!stakedList.find(item => item.template_id === data.inventoryTrolley) && {
              pointerEvents: 'none',
              opacity: '0.7'
            })
          }}
          src={expIconPng}
          id='controls-container-button-expedition'
        />
        <img
          src={expTextPng}
          id='controls-container-button-text-expedition'
          alt='' />
        <img
          style={{ pointerEvents: 'none', opacity: '0.7' }}
          src={newsIconPng}
          alt=''
          id='controls-container-button-news'
        />
        <img
          src={newsTextPng}
          id='controls-container-button-text-news'
          alt='' />

        <img
          className='controls-container-button'
          id='controls-container-button-bonuses'
          onClick={() => setBonusesActive(true)}
          src={bonusesIconPng}
          alt=''
        />
        <img
          id='controls-container-button-text-bonuses'
          src={bonusesTextPng}
          alt=''
        />

        <a target='_blank' href='https://discord.gg/8wcPMU6rQN' rel='noreferrer'>
          <img id='main-contact-img'
               className='controls-container-button' src={contactIconPng} alt='' />
          <img id='main-contact-text-img' src={contactTextPng} alt='' />
        </a>

      </div>
    </div>
  )
}

export default Main
