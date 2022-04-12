import React, { useEffect } from 'react'

import Login from '../Login/Login'
import Main from '../Main/Main'
import Loader from '../Loader/Loader'

import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { getTemplatesThunk } from '../../redux/user/templateThunk'
import { toast, ToastContainer } from 'react-toastify'
import { MessageEnum } from '../../redux/types'
import 'react-toastify/dist/ReactToastify.css'
import { setMessage } from '../../redux/user/userSlice'
import RiskyDangerousResult from '../RiskyDangerousResult/RiskyDangerousResult'
import RiskyDangerousError from '../RiskyDangerousError/RiskyDangerousError'
import { useLocation, useNavigate } from 'react-router-dom'

const App = () => {
  const dispatch = useDispatch()
  const isLoggedIn = useSelector((state: RootState) => state.user.isLoggedIn)
  const isLoading = useSelector((state: RootState) => state.user.isLoading)
  const message = useSelector((state: RootState) => state.user.message)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (location.pathname !== '/') navigate("/", { replace: true })
  }, [location])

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
      <RiskyDangerousError />
      <RiskyDangerousResult />
    </>
  )
}

export default App
