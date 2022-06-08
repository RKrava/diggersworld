import React, { FC } from 'react'
import './bonuses.css'
import bonusesBgImg from '../../img/bonuses/bonuses-bg.png'
import exchangeCloseImg from '../../img/exchange-close.png'
import bonusesTitleImg from '../../img/bonuses/bonuses-title.png'
import useBtnImg from '../../img/bonuses/use-btn.png'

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

        </div>
      </div>
    </div>
  )
}

export default BonusesModal