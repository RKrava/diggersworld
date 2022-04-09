import 'react-toastify/dist/ReactToastify.css'
import './App.css'

import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast, ToastContainer } from 'react-toastify'

import Login from 'Components/Login/Login'
import Main from 'Components/Main/Main'
import Loader from 'Components/Loader/Loader'

import { setMessage } from 'store/user/userSlice'
import { RootState } from 'store/store'
import { getTemplatesThunk } from 'store/user/templateThunk'

import { MessageEnum } from 'enums'


const App = () => {
  const dispatch = useDispatch()
  const isLoggedIn = useSelector((state: RootState) => state.user.isLoggedIn)
  const isLoading = useSelector((state: RootState) => state.user.isLoading)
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
      <Loader isLoading={isLoading} />
      <Login
        show={!isLoggedIn}
      />
      {isLoggedIn && <Main />}
      <ToastContainer />
    </>
  )
}

export default App
