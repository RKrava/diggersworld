import React, { FC, useEffect, useState } from 'react'
import './expedition.css'
import exchangeCloseImg from '../../img/exchange-close.png'
import expeditionModalBg from '../../img/expedition/bg.png'
import expeditionHeaderBg from '../../img/expedition/title.png'
import expeditionMinerBg from '../../img/expedition/miner-bg.png'
import expeditionRightCrop from '../../img/expedition/right-crop.png'
import expeditionSection from '../../img/expedition/section.png'
import expeditionT from '../../img/expedition/t1.png'
import expeditionTelegaImg from '../../img/expedition/telega.png'
import expeditionBigBg from '../../img/expedition/big_info_bg.png'
import expeditionCoalText from '../../img/expedition/add_t.png'
import expeditionTestBorder from '../../img/expedition/bag_border.png'
import expeditionPlus from '../../img/expedition/add.png'
import expeditionLuckText from '../../img/expedition/luck_select.png'
import expeditionInfoBg from '../../img/expedition/info_bg.png'
import expeditionLuckInfo from '../../img/expedition/luck.png'
import expeditionPush from '../../img/expedition/push_btn.png'
import expeditionPushDis from '../../img/expedition/push-dis-btn.png'
import expeditionLuck from '../../img/expedition/luck_btn.png'
import expeditionLuckDis from '../../img/expedition/luck-dis-btn.png'
import expeditionLost from '../../img/expedition/lost.png'
import expeditionShortText from '../../img/expedition/short_text.png'
import expeditionLongText from '../../img/expedition/long_text.png'
import expeditionCloverPng from '../../img/expedition/clover.png'
import expeditionScullPng from '../../img/expedition/scull.png'
import expeditionCompassSmall from '../../img/expedition/compass-small.png'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { getSectionNumberImage } from './helpers'
import { useTimer } from 'react-timer-hook'
import Journey from './Journey'
import BuildTimer from './BuildTimer'
import StartJourney from './StartJourney'
import BuildingProcess from './BuildingProcess'
import { expeditionLuckThunk, expeditionPushThunk } from '../../redux/user/expeditionThunk'
import data from '../../data.json'

type ExpeditionModalPropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}

const expectedTemplateId = data['buy-template-id-small-bag']

const ExpeditionModal: FC<ExpeditionModalPropsType> = ({ active, setActive }) => {
  const expedition = useSelector((state: RootState) => state.user.expedition)
  const unStakedList = useSelector((state: RootState) => state.user.unStakedList)
  const [buildCounterToUse, changeBuildCounter] = useState(0)
  const [showJourney, changeShowJourney] = useState(false)
  const dispatch = useDispatch()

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

  const pushConstCount: { [key: string]: number } = {
    'long': 60,
    'short': 24
  }

  const isPushAvailable = () => {
    return !!unStakedList.find(item => item.template_id == expectedTemplateId) && Date.now() > ((expedition.next_action_time || 0) * 1000)
  }

  return (
    <div
      className={active ? 'modal-wrapper active' : 'modal-wrapper'}
      onClick={() => setActive(false)}
    >
      <Journey active={showJourney} setActive={changeShowJourney} />

      <div
        className={active ? 'modal-container-exchange active' : 'modal-container-exchange'}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ position: 'relative' }}>
          <img className='expedition-background' src={expeditionModalBg} alt='' />
          <img id='blend-header' src={expeditionHeaderBg} alt='' />
          <img className='expedition-close-btn' onClick={() => setActive(false)} src={exchangeCloseImg} alt='' />

          {expedition.journey_type == '' ? (
            <>
              <img id='expedition-miner-bg' src={expeditionMinerBg} alt='' />
              {buildCounterToUse && (
                <img id='expedition-section-count' src={getSectionNumberImage(buildCounterToUse)} alt='' />
              )})
            </>
          ) : (
            <></>
          )}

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
            ) :
            expedition.journey_type !== '' ? (
              <React.Fragment>
                <img id='expedition-coal-text' src={expeditionCoalText} alt='' />
                <img id='expedition-big-bg' src={expeditionBigBg} alt='' />
                <img id='expedition-section-1' src={expeditionSection} alt='' />
                <img id='expedition-section-2' src={expeditionSection} alt='' />
                <img id='expedition-telega' src={expeditionTelegaImg} alt='' />
                <img id='expedition-bag-border' src={expeditionTestBorder} alt='' />
                <img id='expedition-add' src={expeditionPlus} alt='' />
                <img id='expedition-luck-text' src={expeditionLuckText} alt='' />
                <img id='expedition-info-bg' src={expeditionInfoBg} alt='' />
                <img
                  style={{ ...(!isPushAvailable() && { pointerEvents: 'none' }) }}
                  onClick={() => {
                    dispatch(expeditionPushThunk())
                  }}
                  className='controls-container-button'
                  id='expedition-push-btn'
                  src={isPushAvailable() ? expeditionPush : expeditionPushDis}
                  alt=''
                />

                <img
                  style={{ ...(expedition.push_counter < 2 && { pointerEvents: 'none' }) }}
                  onClick={() => {
                    dispatch(expeditionLuckThunk())
                  }}
                  className='controls-container-button'
                  id='expedition-luck-btn'
                  src={expedition.push_counter >= 2 ? expeditionLuck : expeditionLuckDis}
                  alt=''
                />

                <img id='expedition-luck-info' src={expeditionLuckInfo} alt='' />
                <img id='expedition-clover' src={expeditionCloverPng} alt='' />
                <span id='expedition-luck-percent'>40%</span>

                <img id='expedition-lost-text' src={expeditionLost} alt='' />
                <img id='expedition-scull' src={expeditionScullPng} alt='' />
                <span id='expedition-lost-percent'>60%</span>

                {/*<img id='expedition-compass' src={expeditionCompass} alt='' />*/}
                {/*<img id='expedition-calendar' src={expeditionCalendar} alt='' />*/}
                {expedition.journey_type === 'long' ? (
                  <img
                    id='expedition-long-text'
                    src={expeditionLongText}
                    alt=''
                  />
                ) : (
                  <img
                    id='expedition-short-text'
                    src={expeditionShortText}
                    alt=''
                  />
                )}
                <img id='expedition-compass-small' src={expeditionCompassSmall} alt='' />
                <span id='expedition-expedition-progress-text'>Expedition progress</span>
                <span
                  id='expedition-expedition-progress-count'>
                  {expedition.push_counter} / {pushConstCount[expedition.journey_type]}
                </span>
              </React.Fragment>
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