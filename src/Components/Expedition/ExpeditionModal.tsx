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
import DiamondsPng from '../../img/diamonds.png'
import IronPng from '../../img/iron.png'
import SulfPng from '../../img/sulf.png'

type ExpeditionModalPropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}


const ExpeditionModal: FC<ExpeditionModalPropsType> = ({ active, setActive }) => {

  const buildCost = {
    diamond: 75,
    iron: 50,
    sulf: 50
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

          <img id='expedition-resources-1' src={DiamondsPng} alt='' />
          <img id='expedition-resources-2' src={IronPng} alt='' />
          <img id='expedition-resources-3' src={SulfPng} alt='' />

          <span id='expedition-resources-text-1'>{buildCost.diamond}</span>
          <span id='expedition-resources-text-2'>{buildCost.iron}</span>
          <span id='expedition-resources-text-3'>{buildCost.sulf}</span>

          <img id='expedition-rail-1' src={expeditionRightCrop} alt='' />
          <img id='expedition-rail-2' src={expeditionRightCrop} alt='' />

          <img id='expedition-section' src={expeditionSection} alt='' />

          <img
            className='controls-container-button'
            id='expedition-build-btn'
            src={expeditionBuildBtn}
            alt=''
          />
        </div>
      </div>
    </div>
  )
}

export default ExpeditionModal