import { AppThunk } from '../store'
import data from '../../data.json'
import { changeUserStatus, setLoading, setMessage } from './userSlice'
import { sendTransaction } from '../../api/transact.api'
import { MessageEnum } from '../types'

export const confirmReferralThunk =
  (referralInviter: string): AppThunk =>
    async (dispatch, getState) => {
      try {
        const userData = getState().user.userData

        const action = {
          account: data.game_account,
          name: 'setreferal',
          authorization: [userData.anchorSession.auth],
          data: {
            player: userData.accountName,
            referral_inviter: referralInviter
          }
        }
        dispatch(setLoading(true))
        
        sendTransaction(userData, action).then(() => {
          setTimeout(() => {
            dispatch(setMessage({ type: MessageEnum.success, text: 'Referral account connected!' }))
            dispatch(changeUserStatus({ isNew: false, referralInviter: null }))
            dispatch(setLoading(false))
          }, 1500)
        }).catch(() => {
          dispatch(setLoading(false))
          const errorMessage = 'Error when confirmReferralThunk!'
          dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
        })
      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = 'Error when confirmReferralThunk!'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }