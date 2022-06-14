import { InventoryItemType } from '../../Components/types'
import { AppThunk } from '../store'
import { getAuthData } from '../../Components/helpers'
import { setBlendResult, setLoading, setMessage, setUnStakedList } from './userSlice'
import { sendTransaction } from '../../api/transact.api'
import { MessageEnum } from '../types'
import { InventoryApi } from '../../api/inventory.api'
import { updateGameBalanceThunk } from './balanceThunk'
import { CheckersApi } from '../../api/checkers.api'
import { checkUserWinnersPrivileges } from '../helpers'

export const bonusUseThunk =
  (item: InventoryItemType): AppThunk =>
    async (dispatch, getState) => {
      try {
        const userData = getState().user.userData
        const oldUnStakedList = getState().user.unStakedList
        const discounts = getState().user.discounts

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

        const transactionHandler = setInterval(async () => {
          const newUnStakedList = await InventoryApi.getUnStakedList(userData.accountName)

          if (oldUnStakedList.length - newUnStakedList.length === 1) {
            dispatch(setUnStakedList(newUnStakedList))
            dispatch(updateGameBalanceThunk())
            const winnersArray = await CheckersApi.checkWinners()
            checkUserWinnersPrivileges(winnersArray, userData.accountName, dispatch, discounts)
            dispatch(setLoading(false))
            clearInterval(transactionHandler)
          }
        }, 1000)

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
            clearInterval(transactionHandler)
          })
      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = 'Bonus use error. Please reload the page'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }

export const checkUserWins = (): AppThunk =>
  async (dispatch, getState) => {
    try {
      const discounts = getState().user.discounts
      const userData = getState().user.userData

      const winnersArray = await CheckersApi.checkWinners()
      checkUserWinnersPrivileges(winnersArray, userData.accountName, dispatch, discounts)

    } catch (error) {

    }
  }