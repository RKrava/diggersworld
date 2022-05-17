import { AppThunk } from '../store'
import data from '../../data.json'
import { changeUserStatus, setLoading, setMessage } from './userSlice'
import { sendTransaction } from '../../api/transact.api'
import { MessageEnum } from '../types'
import { BalanceApi } from '../../api/balance.api'
import { getAuthData } from '../../Components/helpers'

export const confirmReferralThunk =
  (referralInviter: string): AppThunk =>
    async (dispatch, getState) => {
      try {
        const userData = getState().user.userData

        const action = {
          account: data.game_account,
          name: 'setreferal',
          authorization: [getAuthData(userData)],
          data: {
            player: userData.accountName,
            referral_inviter: referralInviter
          }
        }
        dispatch(setLoading(true))

        const transactionHandler = setInterval(async () => {
          const response = await BalanceApi.updateGameBalance(userData.accountName)
          if (response.data.rows.length) {
            dispatch(setMessage({ type: MessageEnum.success, text: 'Referral account connected!' }))
            dispatch(changeUserStatus({ isNew: false, referralInviter: null }))
            dispatch(setLoading(false))
            clearInterval(transactionHandler)
          }
        }, 2000)

        sendTransaction(userData, action)
          .catch((error: any) => {
            if (error?.json?.error?.name === 'tx_cpu_usage_exceeded' ||
              error?.json?.error?.name === 'tx_ram_usage_exceeded' ||
              error?.json?.error?.name === 'tx_net_usage_exceeded') {
              const message = error.json.error.what
              dispatch(setMessage({ type: MessageEnum.error, text: message }))
            } else {
            if (error.code !== 'E_CANCEL') {
              const errorMessage = 'Could not connect referral account. Please reload the page'
              dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
            }
          }
            dispatch(setLoading(false))
            clearInterval(transactionHandler)
          })
      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = 'Could not connect referral account. Please reload the page'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }