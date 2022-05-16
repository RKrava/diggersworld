import React, { FC, useEffect, useState } from 'react'
import './RiskyDangerousResult.css'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { submitRiskyDangerousResult } from '../../redux/user/mineThunk'
import revealBtnImg from '../../img/reveal/reveal-btn-with-shadow.png'
import revealBorderImg from '../../img/reveal/reveal-border.png'

const RiskyDangerousResult: FC = () => {
  const riskyDangerousData = useSelector((state: RootState) => state.user.riskyDangerousData)

  const dispatch = useDispatch()
  return (
    <div className={riskyDangerousData?.resultItem ? 'modal-wrapper active' : 'modal-wrapper'}>
      <div
        className={riskyDangerousData?.resultItem ? 'modal-container-reveal active' : 'modal-container-reveal'}
        onClick={(e) => e.stopPropagation()}
      >
        <img style={{
          width: '55%',
          position: 'absolute'
        }} src={require('../../img/reveal/reveal-gif.gif')} alt='' />
        <img style={{
          width: '45%',
          position: 'absolute'
        }} src={revealBorderImg} alt='' />
        <img src={revealBtnImg}
             style={{ width: '26%', position: 'absolute', margin: '0' }}
             className={'mine-control-button'}
             onClick={() => {
               dispatch(submitRiskyDangerousResult(riskyDangerousData.resultItem))
             }}
        />
      </div>
    </div>
  )
}

export default RiskyDangerousResult
