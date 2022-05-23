import { AppThunk } from '../store'
import data from '../../data.json'
import { getAuthData, getAvailableListToMine, getAvailableToRepair } from '../../Components/helpers'
import { setLoading, setMessage } from './userSlice'
import { InventoryApi } from '../../api/inventory.api'
import { getStakedListThunk } from './inventoryThunk'
import { updateGameBalanceThunk } from './balanceThunk'
import { sendTransaction } from '../../api/transact.api'
import { BalanceType, MessageEnum } from '../types'
import { calculateRepairCost, isUserHaveTokens } from '../../Components/Mine/Mine'
import { StatisticApi } from '../../api/statistic.api'

export const mineAllThunk =
  (): AppThunk =>
    async (dispatch, getState) => {
      try {
        const userData = getState().user.userData
        const stakedList = getState().user.stakedList

        const listAvailableToMine = getAvailableListToMine(stakedList)

        const action = {
          account: data.game_account,
          name: 'mineall',
          authorization: [getAuthData(userData)],
          data: {
            owner: userData.accountName,
            asset_ids: listAvailableToMine
          }
        }
        dispatch(setLoading(true))
        const transactionHandler = setInterval(async () => {
          const toolsList = await InventoryApi.getToolsTable(userData.accountName)
          const mineAssets = toolsList.data.rows
            .filter((row: { asset_id: string; }) => listAvailableToMine.includes(row.asset_id))

          const isAllUpdated = mineAssets.map((item: any) => {
            return item.next_mine * 1000 > Date.now()
          }).every((item: any) => item === true)

          if (isAllUpdated) {
            await StatisticApi.updateUserStatistic(userData.accountName, 'mine_all_count')
            dispatch(getStakedListThunk())
            dispatch(updateGameBalanceThunk())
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
                const errorMessage = 'Mine all error'
                dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
              }
            }
            dispatch(setLoading(false))
            clearInterval(transactionHandler)
          })
      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = 'Mine all error'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }


export const repairAllThunk =
  (): AppThunk => async (dispatch, getState) => {
    try {
      const userData = getState().user.userData
      const templates = getState().user.templates
      const stakedList = getState().user.stakedList
      const gameBalance = getState().user.gameBalance

      const availableToRepair = getAvailableToRepair(stakedList, templates, gameBalance)

      const availableToRepairAssets = availableToRepair.map((item: any) => item.id)

      const action = {
        account: data.game_account,
        name: 'repairall',
        authorization: [getAuthData(userData)],
        data: {
          asset_owner: userData.accountName,
          asset_ids: availableToRepairAssets
        }
      }

      dispatch(setLoading(true))

      const transactionHandler = setInterval(async () => {
        const toolsList = await InventoryApi.getToolsTable(userData.accountName)
        const mineAssets = toolsList.data.rows
          .filter((row: { asset_id: string; }) => availableToRepairAssets.includes(row.asset_id))

        const isAllUpdated = mineAssets.map((item: any) => {
          const curItem = availableToRepair.find(atr => atr.id == item.asset_id)
          return item.durability > (curItem?.durability || 0)
        }).every((item: any) => item === true)

        if (isAllUpdated) {
          await StatisticApi.updateUserStatistic(userData.accountName, 'repair_all_count')
          dispatch(getStakedListThunk())
          dispatch(updateGameBalanceThunk())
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
          }  if (error.message.includes('assertion failure with message')) {
            const message = error.message.replace('assertion failure with message:', '')
            dispatch(setMessage({ type: MessageEnum.error, text: message }))
          } else {
            if (error.code !== 'E_CANCEL') {
              const errorMessage = 'Repair all error'
              dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
            }
          }
          dispatch(setLoading(false))
        })
    } catch (error) {
      dispatch(setLoading(false))
      const errorMessage = 'Repair all error'
      dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
    }
  }
