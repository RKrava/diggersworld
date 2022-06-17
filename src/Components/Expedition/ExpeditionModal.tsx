import React, { FC, useEffect, useState } from 'react'
import './expedition.css'
import exchangeCloseImg from '../../img/exchange-close.png'
import expeditionModalBg from '../../img/expedition/bg.png'
import expeditionHeaderBg from '../../img/expedition/title.png'
import expeditionMinerBg from '../../img/expedition/miner-bg.png'
import expeditionRightCrop from '../../img/expedition/right-crop.png'
import expeditionSection from '../../img/expedition/section.png'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { getSectionNumberImage } from './helpers'
import { useTimer } from 'react-timer-hook'
import Journey from './Journey'
import BuildTimer from './BuildTimer'
import StartJourney from './StartJourney'
import BuildingProcess from './BuildingProcess'
import ExpeditionProcess from './ExpeditionProcess'
import ExpeditionResult from './ExpeditionResult'

type ExpeditionModalPropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}

const ExpeditionModal: FC<ExpeditionModalPropsType> = ({ active, setActive }) => {
  const expedition = useSelector((state: RootState) => state.user.expedition)
  const expeditionClaim = useSelector((state: RootState) => state.user.expeditionClaim)
  const [buildCounterToUse, changeBuildCounter] = useState(0)
  const [showJourney, changeShowJourney] = useState(false)

  const {
    minutes,
    hours,
    seconds,
    restart
  } = useTimer({
    expiryTimestamp: (new Date((expedition?.next_action_time || 0) * 1000) || new Date()) as Date
  })

  useEffect(() => {
    if (expedition?.next_action_time) {
      restart((expedition?.next_action_time * 1000) as any)
    }
  }, [expedition])

  useEffect(() => {
    if (hours == 0 && minutes == 0 && seconds == 0) {
      changeBuildCounter(expedition.build_counter)
    } else {
      if (!(!!expedition.push_counter)) {
        changeBuildCounter(expedition.build_counter - 1 <= 0 ? 0 : expedition.build_counter - 1)
      }
    }
  }, [minutes, seconds, expedition])

  return (
    <div
      className={active ? 'modal-wrapper active' : 'modal-wrapper'}
      onClick={() => setActive(false)}
    >
      <Journey active={showJourney} setActive={changeShowJourney} />
      <ExpeditionResult expeditionClaim={expeditionClaim} />
      <div
        className={active ? 'modal-container-exchange active' : 'modal-container-exchange'}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ position: 'relative' }}>
          <img className='expedition-background' src={expeditionModalBg} alt='' />
          <img id='blend-header' src={expeditionHeaderBg} alt='' />
          <img className='expedition-close-btn' onClick={() => setActive(false)} src={exchangeCloseImg} alt='' />

          <img id='expedition-rail-1' src={expeditionRightCrop} alt='' />
          <img id='expedition-rail-2' src={expeditionRightCrop} alt='' />

          <img id='expedition-section' src={expeditionSection} alt='' />

          {buildCounterToUse < 10 ? (
            <BuildingProcess
              buildCounterToUse={buildCounterToUse}
              hours={hours}
              minutes={minutes}
              seconds={seconds}
            />
          ) : expedition.journey_type !== '' ? (
            <ExpeditionProcess expedition={expedition} />
          ) : <StartJourney
            buildCounterToUse={buildCounterToUse}
            changeShowJourney={changeShowJourney}
          />}

          {(expedition && !(!!expedition.push_counter) && Date.now() < ((expedition?.next_action_time || 0) * 1000)) && (
            <BuildTimer hours={hours} minutes={minutes} />
          )}

        </div>
      </div>
    </div>
  )
}

export default ExpeditionModal