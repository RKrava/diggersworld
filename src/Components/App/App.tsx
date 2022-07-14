import React, { useEffect } from 'react'

import Login from '../Login/Login'
import Main from '../Main/Main'
import Loader from '../Loader/Loader'

import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { getTemplatesThunk } from '../../redux/user/templateThunk'
import RiskyDangerousResult from '../RiskyDangerousResult/RiskyDangerousResult'
import RiskyDangerousError from '../RiskyDangerousError/RiskyDangerousError'
import { useLocation, useNavigate } from 'react-router-dom'
import Toaster from '../Toaster/Toaster'
import RevealScreen from '../RevealScreen/RevealScreen'
import RotateScreen from '../RotateScreen/RotateScreen'
import { useWindowSize } from '../hooks/useWindowSize'
import axios, { AxiosRequestConfig } from 'axios'
import BlendRevealScreen from '../Blend/BlendRevealScreen'
import { getLandsThunk } from '../../redux/user/landsThunk'

const App = () => {
  const dispatch = useDispatch()
  const isLoggedIn = useSelector((state: RootState) => state.user.isLoggedIn)
  const isLoading = useSelector((state: RootState) => state.user.isLoading)
  const location = useLocation()
  const navigate = useNavigate()
  const [width, height] = useWindowSize()

  useEffect(() => {
    if (location.pathname !== '/') navigate('/', { replace: true })
  }, [location])

  useEffect(() => {
    dispatch(getTemplatesThunk())
    dispatch(getLandsThunk())
  }, [])

  return (
    <>
      <Loader isLoading={isLoading} />
      <Login
        show={!isLoggedIn}
      />
      {isLoggedIn && <Main />}
      <Toaster />
      <RevealScreen />
      <BlendRevealScreen />
      <RotateScreen isActive={width < height} />
      <RiskyDangerousError />
      <RiskyDangerousResult />
    </>
  )
}

export const httpClient = axios.create({
  baseURL: 'https://diggersworldback-rkrava.vercel.app'
})

const setUpInterceptors = () => {
  httpClient.interceptors.request.use((config: AxiosRequestConfig) => ({
    ...config
  }))
}

setUpInterceptors()

export default App
