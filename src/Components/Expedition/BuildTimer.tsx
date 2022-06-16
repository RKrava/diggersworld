import React, { FC } from 'react'
import expeditionUncomplete from '../../img/expedition/uncomplete.png'
import { formatTime } from '../helpers'

const BuildTimer: FC<{ hours: number, minutes: number }> = ({ hours, minutes }) => {

  return (
    <React.Fragment>
      <img id='expedition-section-uncomplete' src={expeditionUncomplete} alt='' />
      <span id='expedition-section-times-left'>times left</span>
      <span id='expedition-section-times-left-count'>{formatTime(hours)}h {formatTime(minutes)}m</span>
    </React.Fragment>
  )
}

export default BuildTimer