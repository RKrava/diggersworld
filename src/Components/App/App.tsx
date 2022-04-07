import React, { useEffect, useState } from 'react'

import Login from '../Login/Login'
import Main from '../Main/Main'
import Waiting from '../Waiting/Waiting'

import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { getTemplatesThunk } from '../../redux/user/templateThunk'
import { toast, ToastContainer } from 'react-toastify'
import { MessageEnum } from '../../redux/types'
import 'react-toastify/dist/ReactToastify.css'
import { setMessage } from '../../redux/user/userSlice'

const App = () => {
  const dispatch = useDispatch()
  const [isWaiting] = useState(false)
  const isLoggedIn = useSelector((state: RootState) => state.user.isLoggedIn)
  const message = useSelector((state: RootState) => state.user.message)

  useEffect(() => {
    dispatch(getTemplatesThunk())
  }, [])

  useEffect(() => {
    if (message.type !== MessageEnum.noType) {
      toast['dark'](message.text, {
        position: 'top-center',
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        type: message.type as 'info'
      })

      setTimeout(() => {
        dispatch(setMessage({ type: MessageEnum.noType, text: null }))
      }, 5000)
    }

  }, [message])

  return (
    <>
      <Waiting active={isWaiting} />
      <Login
        show={!isLoggedIn}
      />
      {isLoggedIn && <Main />}
      <ToastContainer />
    </>
  )
}

export default App
