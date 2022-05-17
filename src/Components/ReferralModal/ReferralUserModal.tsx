import React, { FC } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { changeUserStatus } from '../../redux/user/userSlice'
import { confirmReferralThunk } from '../../redux/user/referralThunk'
import './ReferralUserModal.css'
import errorBackgroundImg from '../../img/error/error-bg.png'
import refHeaderImg from '../../img/referral/referral-title.png'
import acceptImg from '../../img/referral/accept.png'
import declineImg from '../../img/referral/decline.png'
import { useLocation, useNavigate } from 'react-router-dom'

const ReferralUserModal: FC = () => {
  const isNewUser = useSelector((state: RootState) => state.user.isNewUser)
  const dispatch = useDispatch()
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <div className={isNewUser?.isNew ? 'modal-wrapper active' : 'modal-wrapper'}>
      <div
        className={isNewUser?.isNew ? 'modal-container-exchange active' : 'modal-container-exchange'}
        onClick={(e) => e.stopPropagation()}
      >
        <div className='error-container'>
          <img className='error-background' src={errorBackgroundImg} alt='' />
          <img id='ref-header-img' src={refHeaderImg} alt='' />
          <span id='ref-default-text'>
            You have been invited by
            <span style={{ color: '#FFED7D' }}>
              &nbsp;{isNewUser.referralInviter}!
            </span>
          </span>
          <img
            onClick={() => {
              dispatch(confirmReferralThunk(isNewUser.referralInviter as string))
            }}
            id='ref-accept'
            src={acceptImg}
            alt='' />
          <img
            onClick={() => {
              const queryParams = new URLSearchParams(location.search)
              queryParams.delete('ref')
              navigate('/', { replace: true })
              dispatch(changeUserStatus({ isNew: false, referralInviter: null }))
            }}
            id='ref-decline'
            src={declineImg}
            alt='' />
        </div>
      </div>
    </div>
  )
}

export default ReferralUserModal
