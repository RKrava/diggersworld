import React from 'react'
import burnImg from '../../img/reveal-screens/burn.png'
import burnProtectedImg from '../../img/reveal-screens/scroll-burning.png'

import './RevealScreen.css'
import { useSelector } from 'react-redux'
import { RootState } from '../../redux/store'

const Burn = () => {
  const discounts = useSelector((state: RootState) => state.user.discounts)

  return (
    <>
      {discounts.burnProtect ? (
        <img id='reveal-screen-burn-protected-img' src={burnProtectedImg} alt='' />
      ) : (
        <img id='reveal-screen-burn-img' src={burnImg} alt='' />
      )}
    </>
  )
}

export default Burn