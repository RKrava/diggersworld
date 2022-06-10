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
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { getBonusesImages } from '../helpers'
import { bonusUseThunk } from '../../redux/user/bonusesThunk'

type BonusesModalPropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}

const BonusesModal: FC<BonusesModalPropsType> = ({ active, setActive }) => {
  const unStakedList = useSelector((state: RootState) => state.user.unStakedList)
  const [selectedBonus, changeSelectedBonus] = useState<InventoryItemType | null>(null)
  const dispatch = useDispatch()

  const onChangeHandler = (id: number) => {
    changeSelectedBonus(unStakedList.find(item => +item.id === id) as any)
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
          <img
            onClick={() => {
              dispatch(bonusUseThunk(selectedBonus as InventoryItemType))
              changeSelectedBonus(null)
            }}
            className='controls-container-button'
            id='bonuses-use-btn'
            src={useBtnImg}
            alt=''
          />

          {/*<span id='bonuses-info-text-1'>*/}
          {/*  Info about bonus*/}
          {/*</span>*/}
          <img id='bonuses-selected-bonus' src={getBonusesImages(selectedBonus)} alt='' />
          {/*<span id='bonuses-info-text-2'>*/}
          {/*  Info about bonus*/}
          {/*</span>*/}

          <img id='bonuses-available-icon' src={availableTextImg} alt='' />
          <img id='bonuses-items-unstacked-background' src={inventoryItemsBackground} alt='' />
          <BonusItemsList
            items={unStakedList.filter(item => item.type === 'scroll')}
            selectedItem={selectedBonus}
            setSelected={onChangeHandler}
          />
        </div>
      </div>
    </div>
  )
}

export default BonusesModal