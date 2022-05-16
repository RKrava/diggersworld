import { AppThunk } from '../store'
import data from '../../data.json'
import { changeUserStatus, setLoading, setMessage, updateRpcEndpoint } from './userSlice'
import { sendTransaction } from '../../api/transact.api'
import { MessageEnum } from '../types'
import { BalanceApi } from '../../api/balance.api'
import { chainsData } from '../../Components/LoginChoose/helpers'

export const confirmReferralThunk =
  (referralInviter: string): AppThunk =>
    async (dispatch, getState) => {
      try {
        const userData = getState().user.userData
        const rpcEndpoint = getState().user.rpcEndpoint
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

        const transactionHandler = setInterval(async () => {
          const response = await BalanceApi.updateGameBalance(userData.accountName, rpcEndpoint)
          if (response.data.rows.length) {
            dispatch(setMessage({ type: MessageEnum.success, text: 'Referral account connected!' }))
            dispatch(changeUserStatus({ isNew: false, referralInviter: null }))
            dispatch(setLoading(false))
            clearInterval(transactionHandler)
          }
        }, 2000)

        sendTransaction(userData, action)
          .catch((error: any) => {
            const index = Math.floor(Math.random() * chainsData.length)
            dispatch(updateRpcEndpoint({ link: chainsData[index].nodeUrl }))

            if (error.code !== 'E_CANCEL') {
              const errorMessage = 'Could not connect referral account. Please reload the page'
              dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
            }
            dispatch(setLoading(false))
            clearInterval(transactionHandler)
          })
      } catch (error) {
        const index = Math.floor(Math.random() * chainsData.length)
        dispatch(updateRpcEndpoint({ link: chainsData[index].nodeUrl }))
        dispatch(setLoading(false))
        const errorMessage = 'Could not connect referral account. Please reload the page'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }