import React, { FC, useState } from 'react'
import './bonuses.css'
import bonusesBgImg from '../../img/bonuses/bonuses-bg.png'
import exchangeCloseImg from '../../img/exchange-close.png'
import bonusesTitleImg from '../../img/bonuses/bonuses-title.png'
import useBtnImg from '../../img/bonuses/use-btn.png'
import burningImg from '../../img/bonuses/burning.png'
import craft5Img from '../../img/bonuses/craft-5.png'
import craft15Img from '../../img/bonuses/craft-15.png'
import craft25Img from '../../img/bonuses/craft-25.png'
import mine3Img from '../../img/bonuses/mine-3day.png'
import mine7Img from '../../img/bonuses/mine-7days.png'
import slot1Img from '../../img/bonuses/slot_1.png'
import inventoryItemsBackground from '../../img/inventory_items_bg.png'
import availableTextImg from '../../img/text_available.png'
import { InventoryItemType } from '../types'
import BonusItemsList from './BonusItemsList'

type BonusesModalPropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}

const testArray = [
  {
    id: 1,
    img: burningImg
  },
  {
    id: 2,
    img: craft5Img
  },
  {
    id: 3,
    img: craft15Img
  },
  {
    id: 4,
    img: craft25Img
  },
  {
    id: 5,
    img: mine3Img
  },
  {
    id: 6,
    img: mine7Img
  },
  {
    id: 7,
    img: slot1Img
  }
]

const BonusesModal: FC<BonusesModalPropsType> = ({ active, setActive }) => {
  const [selectedBonus, changeSelectedBonus] = useState(testArray[0])

  const onChangeHandler = (id: number) => {
    changeSelectedBonus(testArray.find(item => item.id === id) as any)
  }

  return (
    <div
      className={active ? 'modal-wrapper active' : 'modal-wrapper'}
      onClick={() => setActive(false)}
    >
      <div
        className={active ? 'modal-container-exchange active' : 'modal-container-exchange'}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ position: 'relative' }}>
          <img id='bonuses-bg-img' src={bonusesBgImg} alt='' />
          <img id='blend-header' src={bonusesTitleImg} alt='' />
          <img className='bonuses-close-btn' onClick={() => setActive(false)} src={exchangeCloseImg} alt='' />
          <img className='controls-container-button' id='bonuses-use-btn' src={useBtnImg} alt='' />

          <span id='bonuses-info-text-1'>
            Info about bonus
          </span>
          <img id='bonuses-selected-bonus' src={selectedBonus.img} alt='' />
          <span id='bonuses-info-text-2'>
            Info about bonus
          </span>

          <img id='bonuses-available-icon' src={availableTextImg} alt='' />
          <img id='bonuses-items-unstacked-background' src={inventoryItemsBackground} alt='' />
          <BonusItemsList
            items={testArray}
            selectedItem={selectedBonus}
            setSelected={onChangeHandler}
          />
        </div>
      </div>
    </div>
  )
}

export default BonusesModal