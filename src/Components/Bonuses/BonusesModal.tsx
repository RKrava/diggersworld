import React, { FC, useState } from 'react'
import './bonuses.css'
import bonusesBgImg from '../../img/bonuses/bonuses-bg.png'
import exchangeCloseImg from '../../img/exchange-close.png'
import bonusesTitleImg from '../../img/bonuses/bonuses-title.png'
import useBtnImg from '../../img/bonuses/use-btn.png'
import useBtnDisabledImg from '../../img/bonuses/use-btn-notactive.png'
import inventoryItemsBackground from '../../img/inventory_items_bg.png'
import availableTextImg from '../../img/text_available.png'
import { InventoryItemType } from '../types'
import BonusItemsList from './BonusItemsList'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { getBonusesImages } from '../helpers'
import { bonusUseThunk } from '../../redux/user/bonusesThunk'
import { isUserCanUse } from './helpers'

type BonusesModalPropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}

const BonusesModal: FC<BonusesModalPropsType> = ({ active, setActive }) => {
  const unStakedList = useSelector((state: RootState) => state.user.unStakedList)
  const { accountName } = useSelector((state: RootState) => state.user.userData)
  const discounts = useSelector((state: RootState) => state.user.discounts)
  const [selectedBonus, changeSelectedBonus] = useState<InventoryItemType | null>(null)
  const dispatch = useDispatch()

  const onChangeHandler = (id: number) => {
    if (+(selectedBonus?.id || 0) === id) {
      return changeSelectedBonus(null)
    }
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
            style={{ ...(!isUserCanUse(discounts, selectedBonus as InventoryItemType, accountName) && { pointerEvents: 'none' }) }}
            onClick={() => {
              dispatch(bonusUseThunk(selectedBonus as InventoryItemType))
              changeSelectedBonus(null)
            }}
            className='controls-container-button'
            id='bonuses-use-btn'
            src={isUserCanUse(discounts, selectedBonus as InventoryItemType, accountName) ? useBtnImg : useBtnDisabledImg}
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