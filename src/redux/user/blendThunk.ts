import { InventoryItemType, TemplateType } from '../../Components/types'
import { AppThunk } from '../store'
import data from '../../data.json'
import { getAuthData } from '../../Components/helpers'
import { setBlendResult, setLoading, setMessage, setUnStakedList } from './userSlice'
import { InventoryApi } from '../../api/inventory.api'
import { updateGameBalanceThunk } from './balanceThunk'
import { sendTransaction } from '../../api/transact.api'
import { MessageEnum } from '../types'

export const blendThunk =
  (items: Array<InventoryItemType>, isMembership: boolean): AppThunk =>
    async (dispatch, getState) => {
      try {
        const userData = getState().user.userData
        const oldUnStakedList = getState().user.unStakedList
        const action = {
          'account': 'atomicassets',
          'name': 'transfer',
          authorization: [getAuthData(userData)],
          'data': {
            'from': userData.accountName,
            'to': 'diggersblend',
            'asset_ids': items.map(item => item.id),
            'memo': isMembership ? 'membership' : 'blend'
          }
        }

        dispatch(setLoading(true))

        const transactionHandler = setInterval(async () => {
          const newUnStakedList = await InventoryApi.getUnStakedList(userData.accountName)
          const funcToCall = () => {
            dispatch(setUnStakedList(newUnStakedList))
            dispatch(updateGameBalanceThunk())
            dispatch(setLoading(false))
            clearInterval(transactionHandler)
          }
          if (newUnStakedList.length - (oldUnStakedList.length - items.length) === 0) {
            funcToCall()
            dispatch(setBlendResult({
              code: 'BURN',
              text: 'The dice rolled not on your side. Good luck next time. You were not lucky enough to make the upgrade.',
              item: items[0]
            }))
          }
          if (newUnStakedList.length - (oldUnStakedList.length - items.length) === 1) {
            funcToCall()
            dispatch(setBlendResult({ code: 'UPGRADE', text: 'You got upgraded tool', item: items[0] }))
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
                const errorMessage = 'Blend error. Please reload the page'
                dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
              }
            }
            dispatch(setLoading(false))
            clearInterval(transactionHandler)
          })
      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = 'Blend error. Please reload the page'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }