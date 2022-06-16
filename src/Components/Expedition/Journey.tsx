import React, { FC } from 'react'

import './expedition.css'
import expeditionJourneyBg from '../../img/expedition/a-map/bg.png'
import expeditionJourneyTitle from '../../img/expedition/a-map/title.png'
import expeditionJourney2Map from '../../img/expedition/a-map/2.png'
import expeditionJourney5Map from '../../img/expedition/a-map/5.png'
import expeditionJourneyCompass from '../../img/expedition/a-map/compass.png'
import expeditionJourneySelectBtn from '../../img/expedition/a-map/select.png'
import exchangeCloseImg from '../../img/exchange-close.png'
import { expeditionChooseThunk } from '../../redux/user/expeditionThunk'
import { useDispatch } from 'react-redux'

type JourneyPropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}


const Journey: FC<JourneyPropsType> = ({ active, setActive }) => {
  const dispatch = useDispatch()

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
          <img className='expedition-journey-background' src={expeditionJourneyBg} alt='' />
          <img id='expedition-journey-title' src={expeditionJourneyTitle} alt='' />
          <img id='expedition-journey-close-btn' onClick={() => setActive(false)} src={exchangeCloseImg} alt='' />
          <img id='expedition-journey-2-map' src={expeditionJourney2Map} alt='' />
          <img id='expedition-journey-5-map' src={expeditionJourney5Map} alt='' />
          <img id='expedition-journey-compass' src={expeditionJourneyCompass} alt='' />
          <img
            className='controls-container-button'
            id='expedition-journey-select-1'
            src={expeditionJourneySelectBtn}
            alt=''
            onClick={() => dispatch(expeditionChooseThunk(true))}
          />
          <img
            className='controls-container-button'
            id='expedition-journey-select-2'
            src={expeditionJourneySelectBtn}
            alt=''
            onClick={() => dispatch(expeditionChooseThunk(false))}
          />
        </div>
      </div>
    </div>
  )
}

export default Journey