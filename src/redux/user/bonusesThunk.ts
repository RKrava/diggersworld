import { InventoryItemType } from '../../Components/types'
import { AppThunk } from '../store'
import { getAuthData } from '../../Components/helpers'
import { setLoading, setMessage } from './userSlice'
import { sendTransaction } from '../../api/transact.api'
import { MessageEnum } from '../types'

export const bonusUseThunk =
  (item: InventoryItemType): AppThunk =>
    async (dispatch, getState) => {
      try {
        const userData = getState().user.userData

        const action = {
          'account': 'atomicassets',
          'name': 'transfer',
          authorization: [getAuthData(userData)],
          'data': {
            'from': userData.accountName,
            'to': 'diggerswgame',
            'asset_ids': [item.id],
            'memo': 'scroll'
          }
        }

        dispatch(setLoading(true))

        sendTransaction(userData, action)
          .catch((error: any) => {
            if (error?.json?.error?.name === 'tx_cpu_usage_exceeded' ||
              error?.json?.error?.name === 'tx_ram_usage_exceeded' ||
              error?.json?.error?.name === 'tx_net_usage_exceeded') {
              const message = error.json.error.what
              dispatch(setMessage({ type: MessageEnum.error, text: message }))
            } else {
              if (error.code !== 'E_CANCEL') {
                const errorMessage = 'Bonus use error. Please reload the page'
                dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
              }
            }
            dispatch(setLoading(false))
          })
        setTimeout(() => {
          dispatch(setLoading(false))
        }, 4000)
      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = 'Bonus use error. Please reload the page'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }