import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { MessageEnum } from '../../redux/types'
import { setMessage } from '../../redux/user/userSlice'
import './Toaster.css'

const Toaster = () => {
  const message = useSelector((state: RootState) => state.user.message)
  const dispatch = useDispatch()
  const isModalActive = message.type !== MessageEnum.noType
  return (
    <div
      className={isModalActive ? 'modal-wrapper active' : 'modal-wrapper'}
      onClick={() => dispatch(setMessage({ type: MessageEnum.noType, text: null }))}
    >
      <div
        className={isModalActive ? 'modal-container-toaster active' : 'modal-container-toaster'}
        onClick={(e) => e.stopPropagation()}
      >
        <div id='modal-container-toaster-content'>
          {message.text}
        </div>
      </div>
    </div>
  )
}

export default Toaster