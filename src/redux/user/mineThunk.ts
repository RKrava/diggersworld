import { AppThunk } from '../store'
import { InventoryItemType, riskyAndDangerousMineType } from '../../Components/types'
import { sendTransaction } from '../../api/transact.api'
import {
  MineEnum,
  setItemForReveal,
  setLoading,
  setMessage,
  setRevealMessage,
  setRiskyDangerousError,
  setRiskyDangerousResult
} from './userSlice'
import { getStakedListThunk } from './inventoryThunk'
import { ErrorRiskyDangerousItem, MessageEnum } from '../types'
import data from '../../data.json'
import { updateGameBalanceThunk } from './balanceThunk'
import { MineApi } from '../../api/mine.api'
import { getAuthData, riskyDangerousEnumDescription, getUserMineResult } from '../../Components/helpers'
import { InventoryApi } from '../../api/inventory.api'
import { checkUserWinnersPrivileges, getAxiosRequestData } from '../helpers'
import { StatisticApi } from '../../api/statistic.api'
import { CheckersApi } from '../../api/checkers.api'

export const safeMineThunk =
  (item: InventoryItemType): AppThunk =>
    async (dispatch, getState) => {
      try {
        const userData = getState().user.userData

        const action = {
          account: data.game_account,
          name: data.safeMineActionName,
          authorization: [getAuthData(userData)],
          data: {
            asset_owner: userData.accountName,
            asset_id: item.id
          }
        }
        dispatch(setLoading(true))
        const transactionHandler = setInterval(async () => {
          const toolsList = await InventoryApi.getToolsTable(userData.accountName)
          const mineAsset = toolsList.data.rows
            .find((row: { asset_id: string; }) => row.asset_id === item.id)
          if (mineAsset.next_mine * 1000 > Date.now()) {
            await StatisticApi.updateUserStatistic(userData.accountName, 'mine_count')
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
                const errorMessage = 'Safe mine error'
                dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
              }
            }
            dispatch(setLoading(false))
            clearInterval(transactionHandler)
          })
      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = 'Safe mine error'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }

export const riskyAndDangerousMineThunk =
  (item: InventoryItemType, type: boolean): AppThunk =>
    async (dispatch, getState) => {
      // type = 1 mean risky if type = 0 is dangerous
      try {
        const userData = getState().user.userData

        const action = {
          account: data.game_account,
          name: data.unsafeMineActionName,
          authorization: [getAuthData(userData)],
          data: {
            asset_owner: userData.accountName,
            asset_id: item.id,
            risky: type,
            signing_value: 0
          }
        }
        dispatch(setLoading(true))

        const axiosData: riskyAndDangerousMineType = getAxiosRequestData(type ? 'risky' : 'dangerous')

        const axiosResultData = {
          code: data.game_account,
          table: 'randommine',
          scope: data.game_account,
          json: true,
          index_position: '1',
          key_type: '',
          encode_type: '',
          lower_bound: item.id,
          upper_bound: item.id,
          limit: 100,
          reverse: false,
          show_payer: false
        }

        const transactionHandler = setInterval(async () => {
          const list = await MineApi.getRiskyAndDangerousMineData(getAxiosRequestData('randommine') as any)
          const mineAsset = list.data.rows
            .find((row: { asset_id: string; }) => row.asset_id === item.id)
          if (mineAsset?.random_number !== -1 && mineAsset) {
            const resultResponse = await MineApi.getRiskyAndDangerousMineData(axiosResultData)
            const response = await MineApi.getRiskyAndDangerousMineData(axiosData)
            const responseData = response.data.rows.find((rd: any) => rd.template_id == item.template_id)
            const enumArray = responseData.actions
            const valuesForEnum = responseData.chances
            const userValue = resultResponse.data.rows.find((row: any) => !!row.risky_m == type)?.random_number

            userValue && dispatch(setRiskyDangerousResult({
              isLoading: false,
              item: item,
              result: await getUserMineResult(enumArray, valuesForEnum, userValue)
            }))
            clearInterval(transactionHandler)
          }
        }, 1000)
        dispatch(setItemForReveal({ item, type: type ? MineEnum.RISKY : MineEnum.DANGEROUS }))
        sendTransaction(userData, action).then(() => {
        }).catch((error: any) => {
          if (error?.json?.error?.name === 'tx_cpu_usage_exceeded' ||
            error?.json?.error?.name === 'tx_ram_usage_exceeded' ||
            error?.json?.error?.name === 'tx_net_usage_exceeded') {
            const message = error.json.error.what
            dispatch(setMessage({ type: MessageEnum.error, text: message }))
          } else {
            if (error.code !== 'E_CANCEL') {
              const message = `${type ? 'Risky' : 'Dangerous'} mine error`
              dispatch(setMessage({ type: MessageEnum.error, text: message }))
            }
          }
          dispatch(setLoading(false))
          clearInterval(transactionHandler)
        })
      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = `${type ? 'Risky' : 'Dangerous'} mine error`
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }

export const submitRiskyDangerousResult = (item: InventoryItemType): AppThunk => async (dispatch, getState) => {
  try {
    const userData = getState().user.userData
    const userResult = getState().user.riskyDangerousData?.result
    const errorItems = getState().user.riskyDangerousData?.errorItems
    const action = {
      account: data.game_account,
      name: 'revealresult',
      authorization: [getAuthData(userData)],
      data: {
        asset_owner: userData.accountName,
        asset_id: item.id
      }
    }

    dispatch(setLoading(true))
    const transactionHandler = setInterval(async () => {
      const toolsList = await InventoryApi.getToolsTable(userData.accountName)
      const mineAsset = toolsList.data.rows
        .find((row: { asset_id: string; }) => row.asset_id === item.id)
      const isBurnOrUpgrade = userResult === riskyDangerousEnumDescription['BURN'] || userResult === riskyDangerousEnumDescription['UPGRADE']
      const isSuccessTime = mineAsset?.next_mine * 1000 > Date.now()

      if (isSuccessTime || isBurnOrUpgrade) {
        const callFunction = () => {
          dispatch(getStakedListThunk())
          dispatch(updateGameBalanceThunk())
          dispatch(setRevealMessage({ text: userResult }))
          dispatch(setRiskyDangerousResult({ isLoading: false, item: null }))
        }
        if (isBurnOrUpgrade) {
          setTimeout(() => {
            callFunction()
          }, 4000)
        } else {
          callFunction()
        }
        if (errorItems) {
          dispatch(setRiskyDangerousError(errorItems?.filter((errorItem: ErrorRiskyDangerousItem) => errorItem.asset_id != item.id)))
        }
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
            const message = 'Reveal error'
            dispatch(setMessage({ type: MessageEnum.error, text: message }))
          }
        }
        dispatch(setLoading(false))
        clearInterval(transactionHandler)
      })
  } catch (error) {
    dispatch(setLoading(false))
    const errorMessage = 'Reveal error'
    dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
  }
}

export const continueRiskyDangerousProcess =
  (item: InventoryItemType & ErrorRiskyDangerousItem, type: boolean): AppThunk =>
    async (dispatch) => {
      try {
        dispatch(setLoading(true))

        const axiosData: riskyAndDangerousMineType = getAxiosRequestData(type ? 'risky' : 'dangerous')
        const response = await MineApi.getRiskyAndDangerousMineData(axiosData)
        const responseData = response.data.rows.find((rd: any) => rd.template_id == item.template_id)
        const enumArray = responseData.actions
        const valuesForEnum = responseData.chances

        dispatch(setRiskyDangerousResult({
          isLoading: false,
          item: item,
          result: await getUserMineResult(enumArray, valuesForEnum, item.random_number)
        }))

      } catch (error) {
        dispatch(setLoading(false))
      }
    }


export const checkRiskyDangerousError =
  (): AppThunk =>
    async (dispatch, getState) => {
      try {
        const axiosData = getAxiosRequestData('randommine')
        const response = await MineApi.getRiskyAndDangerousMineData(axiosData as any)

        const accountName = getState().user.userData.accountName

        const stakedList = await InventoryApi.getStakedList(accountName)
        const newList: Array<InventoryItemType & ErrorRiskyDangerousItem> = []
        stakedList?.forEach(item => {
          const foundedErrorItem = response?.data.rows
            ?.find((errorItem: ErrorRiskyDangerousItem) => errorItem.asset_id == item.id)
          if (foundedErrorItem) {
            newList.push({ ...item, ...foundedErrorItem })
          }
        })
        if (newList.length) {
          dispatch(setItemForReveal({
            item: newList[0],
            type: !!newList[0]?.risky_m ? MineEnum.RISKY : MineEnum.DANGEROUS
          }))
          dispatch(continueRiskyDangerousProcess(newList[0] as InventoryItemType & ErrorRiskyDangerousItem, !!newList[0]?.risky_m))
        }

      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = 'Failed to check uncompleted unsafe mines'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }

export const repairThunk = (item: InventoryItemType): AppThunk => async (dispatch, getState) => {
  try {
    const userData = getState().user.userData

    const action = {
      account: data.game_account,
      name: data.repairActionName,
      authorization: [getAuthData(userData)],
      data: {
        asset_owner: userData.accountName,
        asset_id: item.id
      }
    }

    dispatch(setLoading(true))

    const transactionHandler = setInterval(async () => {
      const toolsList = await InventoryApi.getToolsTable(userData.accountName)
      const mineAsset = toolsList.data.rows
        .find((row: { asset_id: string; }) => row.asset_id === item.id)
      if (mineAsset.durability > item.durability) {
        await StatisticApi.updateUserStatistic(userData.accountName, 'repair_count')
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
            const errorMessage = 'Repair error'
            dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
          }
        }
        dispatch(setLoading(false))
      })
  } catch (error) {
    dispatch(setLoading(false))
    const errorMessage = 'Repair error'
    dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
  }
}
