import React, { FC } from 'react'
import expeditionRailwayTitle from '../../img/expedition/railway-title.png'
import expeditionStartExpTitle from '../../img/expedition/start-exp-ttile.png'
import expeditionBuildSectionText from '../../img/expedition/build-section-text.png'
import expeditionResourceBg from '../../img/expedition/resource-bg.png'
import DiamondsPng from '../../img/diamonds.png'
import IronPng from '../../img/iron.png'
import SulfPng from '../../img/sulf.png'
import { expeditionBuildThunk } from '../../redux/user/expeditionThunk'
import expeditionBuildBtn from '../../img/expedition/build-btn.png'
import expeditionBuildDisBtn from '../../img/expedition/build-dis-btn.png'
import { useDispatch, useSelector } from 'react-redux'
import { BalanceEnum, BalanceType } from '../../redux/types'
import { RootState } from '../../redux/store'
import expeditionT from '../../img/expedition/t1.png'
import expeditionMinerBg from '../../img/expedition/miner-bg.png'
import { getSectionNumberImage } from './helpers'

const BuildingProcess: FC<{ hours: number, minutes: number, seconds: number, buildCounterToUse: number }> = ({
                                                                                                               buildCounterToUse,
                                                                                                               hours,
                                                                                                               minutes,
                                                                                                               seconds
                                                                                                             }) => {
  const dispatch = useDispatch()
  const gameBalance = useSelector((state: RootState) => state.user.gameBalance)

  const buildCost = {
    diamond: 75,
    iron: 50,
    sulf: 50,
    emerald: 0,
    ruby: 0,
    sapphire: 0
  }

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
      <img id='expedition-section-t' src={expeditionT} alt='' />
      <span id='expedition-section-t-count'>{buildCounterToUse}</span>

      <>
        <img id='expedition-miner-bg' src={expeditionMinerBg} alt='' />
        {buildCounterToUse && (
          <img id='expedition-section-count' src={getSectionNumberImage(buildCounterToUse)} alt='' />
        )})
      </>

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
  )
}

export default BuildingProcess