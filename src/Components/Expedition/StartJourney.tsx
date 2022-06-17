import React, { FC } from 'react'
import expeditionStartText from '../../img/expedition/start-text.png'
import expeditionRailwayTitleSmall from '../../img/expedition/railway-title-small.png'
import expeditionStartExpTitleBig from '../../img/expedition/start-exp-title-big.png'
import expeditionSection from '../../img/expedition/section.png'
import expeditionExit from '../../img/expedition/exit.png'
import expeditionTelegaImg from '../../img/expedition/telega.png'
import expeditionStartBtn from '../../img/expedition/startt-btn.png'
import expeditionT from '../../img/expedition/t1.png'
import expeditionMinerBg from '../../img/expedition/miner-bg.png'
import { getSectionNumberImage } from './helpers'

const StartJourney: FC<{ changeShowJourney: (flag: boolean) => void, buildCounterToUse: number }> = ({
                                                                                                       buildCounterToUse,
                                                                                                       changeShowJourney
                                                                                                     }) => {

  return (
    <React.Fragment>
      <img id='expedition-start-text' src={expeditionStartText} alt='' />
      <img id='expedition-railway-title' src={expeditionRailwayTitleSmall} alt='' />
      <img className='selected' id='expedition-start-exp-title' src={expeditionStartExpTitleBig} alt='' />
      <img id='expedition-section-1' src={expeditionSection} alt='' />
      <img id='expedition-section-2' src={expeditionSection} alt='' />
      <img id='expedition-exit' src={expeditionExit} alt='' />
      <img id='expedition-telega' src={expeditionTelegaImg} alt='' />

      <>
        <img id='expedition-miner-bg' src={expeditionMinerBg} alt='' />
        {buildCounterToUse && (
          <img id='expedition-section-count' src={getSectionNumberImage(buildCounterToUse)} alt='' />
        )})
      </>

      <img id='expedition-section-t' src={expeditionT} alt='' />
      <span id='expedition-section-t-count'>{buildCounterToUse}</span>
      <img
        onClick={() => {
          changeShowJourney(true)
        }}
        className='controls-container-button'
        id='expedition-start-btn'
        src={expeditionStartBtn}
        alt=''
      />
    </React.Fragment>
  )
}

export default StartJourney