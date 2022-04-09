import React, { useEffect, useState } from 'react'

import Login from '../Login/Login'
import Main from '../Main/Main'
import Waiting from '../Waiting/Waiting'

import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { getTemplatesThunk } from '../../redux/user/templateThunk'

import './App.css'

const App = () => {
    const dispatch = useDispatch()
    const [isWaiting] = useState(false)
    const isLoggedIn = useSelector((state: RootState) => state.user.isLoggedIn)
    useEffect(() => {
        dispatch(getTemplatesThunk())
    }, [])

    return (
        <>
            <Waiting active={isWaiting} />
            <Login
                show={!isLoggedIn}
            />
            <Main />
        </>
    )
}

export default App
