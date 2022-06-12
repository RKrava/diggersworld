import React, { FC } from 'react'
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
import expeditionStartExpTitle from '../../img/expedition/start-exp-ttile.png'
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

type ExpeditionModalPropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}

const ExpeditionModal: FC<ExpeditionModalPropsType> = ({ active, setActive }) => {
  const expedition = useSelector((state: RootState) => state.user.expedition)
  const gameBalance = useSelector((state: RootState) => state.user.gameBalance)
  const dispatch = useDispatch()

  const {
    minutes,
    hours
  } = useTimer({
    expiryTimestamp: (expedition?.next_action_time || new Date()) as Date
  })

  const buildCost = {
    diamond: 75,
    iron: 50,
    sulf: 50
  }

  const isUserHaveTokens = (balance: BalanceType) => {
    let counter = 0
    Object.keys(balance).forEach((key) => {
      if ((gameBalance[key as BalanceEnum] >= balance[key as BalanceEnum]) && balance[key as BalanceEnum]) {
        counter += 1
      }
    })
    return counter === 3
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
          <img className='expedition-background' src={expeditionModalBg} alt='' />
          <img id='blend-header' src={expeditionHeaderBg} alt='' />
          <img className='expedition-close-btn' onClick={() => setActive(false)} src={exchangeCloseImg} alt='' />

          <img id='expedition-miner-bg' src={expeditionMinerBg} alt='' />
          <img id='expedition-build-section-text' src={expeditionBuildSectionText} alt='' />
          <img id='expedition-resource-bg' src={expeditionResourceBg} alt='' />
          {expedition.build_counter && (
            <img id='expedition-section-count' src={getSectionNumberImage(expedition.build_counter)} alt='' />
          )}

          <img id='expedition-resources-1' src={DiamondsPng} alt='' />
          <img id='expedition-resources-2' src={IronPng} alt='' />
          <img id='expedition-resources-3' src={SulfPng} alt='' />

          <span id='expedition-resources-text-1'>{buildCost.diamond}</span>
          <span id='expedition-resources-text-2'>{buildCost.iron}</span>
          <span id='expedition-resources-text-3'>{buildCost.sulf}</span>

          <img id='expedition-rail-1' src={expeditionRightCrop} alt='' />
          <img id='expedition-rail-2' src={expeditionRightCrop} alt='' />

          <img id='expedition-railway-title' src={expeditionRailwayTitle} alt='' />
          <img id='expedition-start-exp-title' src={expeditionStartExpTitle} alt='' />

          <img id='expedition-section' src={expeditionSection} alt='' />
          <img id='expedition-section-t' src={expeditionT} alt='' />
          <span id='expedition-section-t-count'>{expedition.build_counter}</span>

          {(expedition && Date.now() < ((expedition?.next_action_time || 0) * 1000)) && (
            <React.Fragment>
              <img id='expedition-section-uncomplete' src={expeditionUncomplete} alt='' />
              <span id='expedition-section-times-left'>times left</span>
              <span id='expedition-section-times-left-count'>{formatTime(hours)}h {formatTime(minutes)}m</span>
            </React.Fragment>
          )}

          {isUserHaveTokens(buildCost) && (
            <img
              onClick={() => {
                dispatch(expeditionBuildThunk())
              }}
              className='controls-container-button'
              id='expedition-build-btn'
              src={expeditionBuildBtn}
              alt=''
            />
          )}

        </div>
      </div>
    </div>
  )
}

export default ExpeditionModal