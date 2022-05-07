import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { MessageEnum } from '../../redux/types'
import { setMessage } from '../../redux/user/userSlice'
import './Toaster.css'
import exchangeBackgroundImg from '../../img/exchange-background.png'
import exchangeCloseImg from '../../img/exchange-close.png'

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
        className={isModalActive ? 'modal-container-toaster active' : 'modal-container-toaster'}
        onClick={(e) => e.stopPropagation()}
      >
        <img id='modal-toaster-background' src={exchangeBackgroundImg} alt='' />
        <img id='modal-toaster-close' onClick={handleClose} src={exchangeCloseImg} alt='' />
        <div id='modal-container-toaster-content'>
          {message.text}
        </div>
      </div>

    </div>
  )
}

export default Toaster