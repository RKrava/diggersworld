import React, { FC } from 'react'
import './bonuses.css'
import bonusesBgImg from '../../img/bonuses/bonuses-bg.png'
import exchangeCloseImg from '../../img/exchange-close.png'
import bonusesTitleImg from '../../img/bonuses/bonuses-title.png'
import useBtnImg from '../../img/bonuses/use-btn.png'
import inventoryItemsBackground from '../../img/inventory_items_bg.png'
import availableTextImg from '../../img/text_available.png'

type BonusesModalPropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}

const BonusesModal: FC<BonusesModalPropsType> = ({ active, setActive }) => {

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
          <span id='bonuses-info-text-2'>
            Info about bonus
          </span>

          <img id='bonuses-available-icon' src={availableTextImg} alt='' />
          <img id='bonuses-items-unstacked-background' src={inventoryItemsBackground} alt='' />
        </div>
      </div>
    </div>
  )
}

export default BonusesModal