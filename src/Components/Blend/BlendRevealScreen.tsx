import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import errorBackgroundImg from '../../img/error/error-bg.png'
import confirmButtonImg from '../../img/reveal-screens/confirm.png'
import resultTitleImg from '../../img/reveal-screens/result-title.png'
import { setBlendResult, setRevealMessage } from '../../redux/user/userSlice'
import BlendUpgrade from './screens/BlendUpgrade'
import BlendBurn from './screens/BlendBurn'

const BlendRevealScreen = () => {
  const dispatch = useDispatch()
  const blendResult = useSelector((state: RootState) => state.user.blendResult)

  let componentToShow = <></>

  switch (blendResult.code) {
    case 'BURN': {
      componentToShow = <BlendBurn />
      break
    }
    case 'UPGRADE': {
      componentToShow = <BlendUpgrade />
      break
    }
  }
  
  return (
    <div className={blendResult.text ? 'modal-wrapper active' : 'modal-wrapper'}>
      <div
        className={blendResult.text ? 'modal-container-exchange active' : 'modal-container-exchange'}
        onClick={(e) => e.stopPropagation()}
      >
        <div className='reveal-container'>
          <img className='error-background' src={errorBackgroundImg} alt='' />
          <img id='reveal-screen-header-img' src={resultTitleImg} alt='' />
          <span id='reveal-screen-result-message'>
            {blendResult.text}
          </span>
          {componentToShow}
          <img
            onClick={() => {
              dispatch(setBlendResult({ text: '', code: '' }))
            }}
            id='reveal-screen-submit-btn'
            src={confirmButtonImg} alt=''
          />
        </div>
      </div>
    </div>
  )
}

export default BlendRevealScreen