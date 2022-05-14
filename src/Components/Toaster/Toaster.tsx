import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { MessageEnum } from '../../redux/types'
import { setMessage } from '../../redux/user/userSlice'
import './Toaster.css'
import errorBackgroundImg from '../../img/error/error-bg.png'
import errorHeaderImg from '../../img/error/error-header.png'
import errorMainImg from '../../img/error/error-img.png'
import okImg from '../../img/error/ok.png'

const Toaster = () => {
  const message = useSelector((state: RootState) => state.user.message)
  const dispatch = useDispatch()
  const isModalActive = message.type !== MessageEnum.noType

  const handleClose = () => dispatch(setMessage({ type: MessageEnum.noType, text: null }))
  return (
    <div
      className={isModalActive ? 'modal-wrapper active' : 'modal-wrapper'}
      onClick={handleClose}
    >
      <div
        className={isModalActive ? 'modal-container-exchange active' : 'modal-container-exchange'}
        onClick={(e) => e.stopPropagation()}
      >
        <div className='error-container'>
          <img className='error-background' src={errorBackgroundImg} alt='' />
          <img id='error-header-img' src={errorHeaderImg} alt='' />
          <img id='error-img' src={errorMainImg} alt='' />
          <span id='error-default-message'>
            Asserting failure with message:
          </span>
          <span id='error-message'>
            {message.text}
          </span>
          <img onClick={handleClose} id='error-submit-btn' src={okImg} alt='' />
        </div>
      </div>

    </div>
  )
}

export default Toaster