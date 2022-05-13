import { TemplateType } from '../../Components/types'
import { AppThunk } from '../store'
import { sendTransaction } from '../../api/transact.api'
import { setLoading, setMessage, setUnStakedList } from './userSlice'
import { MessageEnum } from '../types'
import data from '../../data.json'
import { updateGameBalanceThunk } from './balanceThunk'
import { InventoryApi } from '../../api/inventory.api'

export const craftThunk =
  (template: TemplateType): AppThunk =>
    async (dispatch, getState) => {
      try {
        const userData = getState().user.userData
        const oldUnStakedList = getState().user.unStakedList
        const action = {
          account: data.game_account,
          name: data.craftActionName,
          authorization: [userData.anchorSession.auth],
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
            dispatch(setMessage({ type: MessageEnum.success, text: 'Craft successful' }))
            dispatch(setLoading(false))
            clearInterval(transactionHandler)
          }
        }, 2000)

        sendTransaction(userData, action)
          .catch((error: any) => {
            if (error.code !== 'E_CANCEL') {
              const errorMessage = 'Craft error. Please reload the page'
              dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
            }
            dispatch(setLoading(false))
            clearInterval(transactionHandler)
          })
      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = 'Craft error. Please reload the page. Please reload the page'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }