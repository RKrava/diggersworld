import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import errorBackgroundImg from '../../img/error/error-bg.png'
import confirmButtonImg from '../../img/reveal-screens/confirm.png'
import resultTitleImg from '../../img/reveal-screens/result-title.png'
import { setRevealMessage } from '../../redux/user/userSlice'
import './RevealScreen.css'

const RevealScreen = () => {
  const dispatch = useDispatch()
  const revealMessage = useSelector((state: RootState) => state.user.revealMessage)

  return (
    <div className={revealMessage?.text ? 'modal-wrapper active' : 'modal-wrapper'}>
      <div
        className={revealMessage?.text ? 'modal-container-exchange active' : 'modal-container-exchange'}
        onClick={(e) => e.stopPropagation()}
      >
        <div className='reveal-container'>
          <img className='error-background' src={errorBackgroundImg} alt='' />
          <img id='reveal-screen-header-img' src={resultTitleImg} alt='' />
          <span id='reveal-screen-result-message'>
            {revealMessage.text}
          </span>
          <img
            onClick={() => dispatch(setRevealMessage({ text: null }))}
            id='reveal-screen-submit-btn'
            src={confirmButtonImg} alt=''
          />
        </div>
      </div>
    </div>
  )
}

export default RevealScreen