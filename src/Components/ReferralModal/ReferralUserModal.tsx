import React, { FC } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import revealImg from '../../img/reveal.png'
import { submitRiskyDangerousResult } from '../../redux/user/mineThunk'
import { changeUserStatus, setMessage } from '../../redux/user/userSlice'
import { confirmReferralThunk } from '../../redux/user/referralThunk'
import { MessageEnum } from '../../redux/types'

const ReferralUserModal: FC = () => {
  const isNewUser = useSelector((state: RootState) => state.user.isNewUser)
  const dispatch = useDispatch()

  return (
    <div className={isNewUser?.isNew ? 'modal-wrapper active' : 'modal-wrapper'}>
      <div
        className={isNewUser?.isNew ? 'modal-container active' : 'modal-container'}
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          You have been invited by {isNewUser.referralInviter}!
        </div>
        <button onClick={() => {
          dispatch(confirmReferralThunk(isNewUser.referralInviter as string))
        }}>Accept
        </button>
        <button onClick={() => {
          dispatch(setMessage({ type: MessageEnum.warning, text: 'Referral account declined!' }))
          dispatch(changeUserStatus({ isNew: false, referralInviter: null }))
        }}>Decline
        </button>
      </div>
    </div>
  )
}

export default ReferralUserModal
