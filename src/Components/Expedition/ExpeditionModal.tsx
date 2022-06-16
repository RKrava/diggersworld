import React, { FC, useEffect, useState } from 'react'
import './expedition.css'
import exchangeCloseImg from '../../img/exchange-close.png'
import expeditionModalBg from '../../img/expedition/bg.png'
import expeditionHeaderBg from '../../img/expedition/title.png'
import expeditionMinerBg from '../../img/expedition/miner-bg.png'
import expeditionBuildSectionText from '../../img/expedition/build-section-text.png'
import expeditionResourceBg from '../../img/expedition/resource-bg.png'
import expeditionBuildBtn from '../../img/expedition/build-btn.png'
import expeditionRightCrop from '../../img/expedition/right-crop.png'
import expeditionSection from '../../img/expedition/section.png'
import expeditionUncomplete from '../../img/expedition/uncomplete.png'
import expeditionT from '../../img/expedition/t1.png'
import expeditionRailwayTitle from '../../img/expedition/railway-title.png'
import expeditionRailwayTitleSmall from '../../img/expedition/railway-title-small.png'
import expeditionStartExpTitle from '../../img/expedition/start-exp-ttile.png'
import expeditionStartExpTitleBig from '../../img/expedition/start-exp-title-big.png'
import expeditionBuildDisBtn from '../../img/expedition/build-dis-btn.png'
import expeditionStartBtn from '../../img/expedition/startt-btn.png'
import expeditionTelegaImg from '../../img/expedition/telega.png'
import expeditionExit from '../../img/expedition/exit.png'
import expeditionStartText from '../../img/expedition/start-text.png'
import expeditionBigBg from '../../img/expedition/big_info_bg.png'
import expeditionCoalText from '../../img/expedition/add_t.png'
import expeditionTestBorder from '../../img/expedition/bag_border.png'
import expeditionPlus from '../../img/expedition/add.png'
import expeditionLuckText from '../../img/expedition/luck_select.png'
import expeditionInfoBg from '../../img/expedition/info_bg.png'
import expeditionLuckInfo from '../../img/expedition/luck.png'
import expeditionPush from '../../img/expedition/push_btn.png'
import expeditionLuck from '../../img/expedition/luck_btn.png'
import expeditionLost from '../../img/expedition/lost.png'
import expeditionCompass from '../../img/expedition/compass.png'
import expeditionCalendar from '../../img/expedition/calendar.png'
import expeditionShortText from '../../img/expedition/short_text.png'
import expeditionLongText from '../../img/expedition/long_text.png'
import DiamondsPng from '../../img/diamonds.png'
import IronPng from '../../img/iron.png'
import SulfPng from '../../img/sulf.png'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { getSectionNumberImage } from './helpers'
import { expeditionBuildThunk } from '../../redux/user/expeditionThunk'
import { useTimer } from 'react-timer-hook'
import { formatTime } from '../helpers'
import { BalanceEnum, BalanceType } from '../../redux/types'
import Journey from './Journey'

type ExpeditionModalPropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}

const ExpeditionModal: FC<ExpeditionModalPropsType> = ({ active, setActive }) => {
  const expedition = useSelector((state: RootState) => state.user.expedition)
  const gameBalance = useSelector((state: RootState) => state.user.gameBalance)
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

  const buildCost = {
    diamond: 75,
    iron: 50,
    sulf: 50
  }

  useEffect(() => {
    if (expedition?.next_action_time) {
      restart((expedition?.next_action_time * 1000) as any)
    }
  }, [expedition])

  useEffect(() => {
    if (hours == 0 && minutes == 0 && seconds == 0) {
      changeBuildCounter(expedition.build_counter)
    } else {
      changeBuildCounter(expedition.build_counter - 1 <= 0 ? 0 : expedition.build_counter - 1)
    }
  }, [minutes, seconds, expedition])

  const isUserHaveTokens = (balance: BalanceType) => {
    let counter = 0
    Object.keys(balance).forEach((key) => {
      if ((gameBalance[key as BalanceEnum] >= balance[key as BalanceEnum]) && balance[key as BalanceEnum]) {
        counter += 1
      }
    })
    return counter === 3 && hours == 0 && minutes == 0 && seconds == 0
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

          {expedition.journey_type == "" ? (
            <>
              <img id='expedition-miner-bg' src={expeditionMinerBg} alt='' />
              {buildCounterToUse && (
                <img id='expedition-section-count' src={getSectionNumberImage(buildCounterToUse)} alt='' />
              )})
            </>
          ) : (
            <>

            </>
          )
          }


          <img id='expedition-rail-1' src={expeditionRightCrop} alt='' />
          <img id='expedition-rail-2' src={expeditionRightCrop} alt='' />

          <img id='expedition-section' src={expeditionSection} alt='' />
          <img id='expedition-section-t' src={expeditionT} alt='' />
          <span id='expedition-section-t-count'>{buildCounterToUse}</span>

          {buildCounterToUse < 10 ? (
            <React.Fragment>
              <img className='selected' id='expedition-railway-title' src={expeditionRailwayTitle} alt='' />
              <img id='expedition-start-exp-title' src={expeditionStartExpTitle} alt='' />
              <img id='expedition-build-section-text' src={expeditionBuildSectionText} alt='' />
              <img id='expedition-resource-bg' src={expeditionResourceBg} alt='' />
              <img id='expedition-resources-1' src={DiamondsPng} alt='' />
              <img id='expedition-resources-2' src={IronPng} alt='' />
              <img id='expedition-resources-3' src={SulfPng} alt='' />
              <span id='expedition-resources-text-1'>{buildCost.diamond}</span>
              <span id='expedition-resources-text-2'>{buildCost.iron}</span>
              <span id='expedition-resources-text-3'>{buildCost.sulf}</span>
              <img
                style={{ ...(!isUserHaveTokens(buildCost) && { pointerEvents: 'none' }) }}
                onClick={() => {
                  dispatch(expeditionBuildThunk())
                }}
                className='controls-container-button'
                id='expedition-build-btn'
                src={isUserHaveTokens(buildCost) ? expeditionBuildBtn : expeditionBuildDisBtn}
                alt=''
              />
            </React.Fragment>
          ) :
            expedition.journey_type !== "" ? (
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
                <img id='expedition-push-btn' src={expeditionPush} alt='' />
                <img id='expedition-luck-btn' src={expeditionLuck} alt='' />
                <img id='expedition-luck-info' src={expeditionLuckInfo} alt='' />
                <img id='expedition-lost-text' src={expeditionLost} alt='' />
                {/*<img id='expedition-compass' src={expeditionCompass} alt='' />*/}
                {/*<img id='expedition-calendar' src={expeditionCalendar} alt='' />*/}
                {expedition.journey_type === "long" ?
                  (<><img id='expedition-long-text' src={expeditionLongText} alt='' /></>)
                  : (<><img id='expedition-short-text' src={expeditionShortText} alt='' /></>)}

              </React.Fragment>
              ) :
            (
            <React.Fragment>
              <img id='expedition-start-text' src={expeditionStartText} alt='' />
              <img id='expedition-railway-title' src={expeditionRailwayTitleSmall} alt='' />
              <img className='selected' id='expedition-start-exp-title' src={expeditionStartExpTitleBig} alt='' />
              <img id='expedition-section-1' src={expeditionSection} alt='' />
              <img id='expedition-section-2' src={expeditionSection} alt='' />
              <img id='expedition-exit' src={expeditionExit} alt='' />
              <img id='expedition-telega' src={expeditionTelegaImg} alt='' />
              <img
                onClick={() => {
                  changeShowJourney(true)
                  // dispatch(expeditionBuildThunk())
                }}
                className='controls-container-button'
                id='expedition-start-btn'
                src={expeditionStartBtn}
                alt=''
              />
            </React.Fragment>
          )}

          {(expedition && Date.now() < ((expedition?.next_action_time || 0) * 1000)) && (
            <React.Fragment>
              <img id='expedition-section-uncomplete' src={expeditionUncomplete} alt='' />
              <span id='expedition-section-times-left'>times left</span>
              <span id='expedition-section-times-left-count'>{formatTime(hours)}h {formatTime(minutes)}m</span>
            </React.Fragment>
          )}

        </div>
      </div>
    </div>
  )
}

export default ExpeditionModal