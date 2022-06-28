import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import errorBackgroundImg from '../../img/error/error-bg.png'
import confirmButtonImg from '../../img/reveal-screens/confirm.png'
import resultTitleImg from '../../img/reveal-screens/result-title.png'
import { setRevealMessage } from '../../redux/user/userSlice'
import './RevealScreen.css'
import { riskyDangerousEnumDescription } from '../helpers'
import Break from './Break'
import Burn from './Burn'
import Membership, { MembershipEnum } from './Membership'
import Promote from './Promote'
import Nothing from './Nothing'
import Receive from './Receive'
import ReceiveBreak from './ReceiveBreak'
import BountyRewards from './Bounty'
import { checkUserWins } from '../../redux/user/bonusesThunk'

const RevealScreen = () => {
  const dispatch = useDispatch()
  const revealMessage = useSelector((state: RootState) => state.user.revealMessage)
  const riskyDangerousData = useSelector((state: RootState) => state.user.riskyDangerousData)
  const [myResultText, changeResultText] = useState('')
  useEffect(() => {
    if (riskyDangerousData.result) {
      changeResultText(riskyDangerousData.result)
    }
  }, [riskyDangerousData.result])
  const discounts = useSelector((state: RootState) => state.user.discounts)

  let resultKey = Object.keys(riskyDangerousEnumDescription).find(key => riskyDangerousEnumDescription[key] === myResultText) || 'UPGRADE'
  let componentToShow = <></>

  switch (resultKey) {
    case 'BURN': {
      componentToShow = <Burn />
      break
    }
    case 'BREAK': {
      componentToShow = <Break />
      break
    }
    case 'MEMBERSHIP1': {
      componentToShow = <Membership type={MembershipEnum.STONE} />
      break
    }
    case 'MEMBERSHIP2': {
      componentToShow = <Membership type={MembershipEnum.GOLD} />
      break
    }
    case 'MEMBERSHIP3': {
      componentToShow = <Membership type={MembershipEnum.RUBY} />
      break
    }
    case 'UPGRADE': {
      componentToShow = <Promote />
      break
    }
    case 'Nothing': {
      componentToShow = <Nothing />
      break
    }
    case 'BOUNTY_WAX': {
      componentToShow = <BountyRewards />
      break
    }
    case 'RECEIVE_M': {
      componentToShow = <Receive multiplier={1} />
      break
    }
    case 'RECEIVE_2M': {
      componentToShow = <Receive multiplier={2} />
      break
    }
    case 'RECEIVE_FD': {
      componentToShow = <Receive />
      break
    }
    case 'BREAK_RECEIVE': {
      componentToShow = <ReceiveBreak />
      break
    }
  }

  return revealMessage?.text ? (
    <div className={revealMessage?.text || resultKey ? 'modal-wrapper active' : 'modal-wrapper'}>
      <div
        className={revealMessage?.text || resultKey ? 'modal-container-exchange active' : 'modal-container-exchange'}
        onClick={(e) => e.stopPropagation()}
      >
        <div className='reveal-container'>
          <img className='error-background' src={errorBackgroundImg} alt='' />
          <img id='reveal-screen-header-img' src={resultTitleImg} alt='' />
          <span id='reveal-screen-result-message'>
            {discounts.burnProtect && resultKey === 'BURN' ? 'Your tool protected from burn' : revealMessage.text}
          </span>
          {componentToShow}
          <img
            onClick={() => {
              dispatch(setRevealMessage({ text: null }))
              dispatch(checkUserWins())
            }}
            id='reveal-screen-submit-btn'
            src={confirmButtonImg} alt=''
          />
        </div>
      </div>
    </div>
  ) : null
}

export default RevealScreen