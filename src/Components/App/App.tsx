import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import Login from '../Login/Login'
import Main from '../Main/Main'
import Loader from '../Loader/Loader'

import './App.css'
import { useAppDispatch, useAppSelector } from '../../redux/hooks'
import { getTemplatesThunk } from '../../redux/user/templateThunk'
import RiskyDangerousResult from '../RiskyDangerousResult/RiskyDangerousResult'
import RiskyDangerousError from '../RiskyDangerousError/RiskyDangerousError'
import Toaster from '../Toaster/Toaster'
import RevealScreen from '../RevealScreen/RevealScreen'
import RotateScreen from '../RotateScreen/RotateScreen'
import { useWindowSize } from '../hooks/useWindowSize'
import BlendRevealScreen from '../Blend/BlendRevealScreen'
import { getLandsThunk } from '../../redux/user/landsThunk'

const App = () => {
  const dispatch = useAppDispatch()
  const isLoggedIn = useAppSelector(state => state.user.isLoggedIn)
  const isLoading = useAppSelector(state => state.user.isLoading)
  const location = useLocation()
  const navigate = useNavigate()
  const [width, height] = useWindowSize()

  useEffect(() => {
    if (location.pathname !== '/') navigate('/', { replace: true })
  }, [location.pathname, navigate])

  useEffect(() => {
    dispatch(getTemplatesThunk())
    dispatch(getLandsThunk())
  }, [dispatch])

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

export default App
