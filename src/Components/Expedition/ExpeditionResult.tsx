import React, { FC } from 'react'
import expeditionResultDeco from '../../img/expedition/a-reward/deco.png'
import expeditionResultTitle from '../../img/expedition/a-reward/reward-title.png'
import expeditionResultConfirmBtn from '../../img/expedition/a-reward/confirm-btn.png'
import DiamondsPng from '../../img/diamonds.png'
import expeditionJourneyBg from '../../img/expedition/a-map/bg.png'
import { useDispatch } from 'react-redux'
import { changeExpeditionClaim } from '../../redux/user/userSlice'

const ExpeditionResult: FC<{ expeditionClaim: { type: string | null } }> = ({ expeditionClaim }) => {
  const dispatch = useDispatch()

  const rewardObj: { [hey: string]: string } = {
    'long': '5000',
    'short': '1880'
  }

  return (
    <div
      className={expeditionClaim.type ? 'modal-wrapper active' : 'modal-wrapper'}
    >
      <div
        className={expeditionClaim.type ? 'modal-container-exchange active' : 'modal-container-exchange'}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ position: 'relative' }}>
          <img className='expedition-journey-background' src={expeditionJourneyBg} alt='' />
          <img id='expedition-journey-result-title' src={expeditionResultTitle} alt='' />
          <img id='expedition-journey-deco' src={expeditionResultDeco} alt='' />
          <img
            onClick={() => {
              dispatch(changeExpeditionClaim({ type: null }))
            }}
            className='controls-container-button'
            id='expedition-journey-result-confirm'
            src={expeditionResultConfirmBtn}
            alt=''
          />
          <img id='expedition-journey-diamond' src={DiamondsPng} alt='' />
          <span id='expedition-journey-diamond-count'>{rewardObj[expeditionClaim.type || '']}</span>

        </div>
      </div>
    </div>
  )
}

export default ExpeditionResult