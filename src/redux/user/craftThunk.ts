import { TemplateType } from '../../Components/types'
import { AppThunk } from '../store'
import { sendTransaction } from '../../api/transact.api'
import { setLoading, setMessage, setUnStakedList } from './userSlice'
import { MessageEnum } from '../types'
import data from '../../data.json'
import { updateGameBalanceThunk } from './balanceThunk'
import { InventoryApi } from '../../api/inventory.api'
import { getAuthData } from '../../Components/helpers'
import { CheckersApi } from '../../api/checkers.api'
import { checkUserWinnersPrivileges } from '../helpers'

export const craftThunk =
  (template: TemplateType): AppThunk =>
    async (dispatch, getState) => {
      try {
        const userData = getState().user.userData
        const oldUnStakedList = getState().user.unStakedList
        const discounts = getState().user.discounts

        const action = {
          account: data.game_account,
          name: data.craftActionName,
          authorization: [getAuthData(userData)],
          data: {
            user: userData.accountName,
            template_id: template.template_id,
            item_name: template.template_name
          }
        }

        dispatch(setLoading(true))

        const transactionHandler = setInterval(async () => {
          const newUnStakedList = await InventoryApi.getUnStakedList(userData.accountName)
          if (newUnStakedList.length - oldUnStakedList.length === 1) {
            dispatch(setUnStakedList(newUnStakedList))
            dispatch(updateGameBalanceThunk())
            dispatch(setLoading(false))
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
                const errorMessage = 'Craft error. Please reload the page'
                dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
              }
            }
            dispatch(setLoading(false))
            clearInterval(transactionHandler)
          })
      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = 'Craft error. Please reload the page'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }