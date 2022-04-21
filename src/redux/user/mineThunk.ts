import { AppThunk } from '../store'
import { InventoryItemType, riskyAndDangerousMineType } from '../../Components/types'
import { sendTransaction } from '../../api/transact.api'
import {
  setLoading,
  setMessage,
  setRiskyDangerousError,
  setRiskyDangerousResult
} from './userSlice'
import { getStakedListThunk } from './inventoryThunk'
import { ErrorRiskyDangerousItem, MessageEnum } from '../types'
import data from '../../data.json'
import { updateGameBalanceThunk } from './balanceThunk'
import { MineApi } from '../../api/mine.api'
import { getUserMineResult } from '../../Components/helpers'
import { InventoryApi } from '../../api/inventory.api'
import { getAxiosRequestData } from '../helpers'

export const safeMineThunk =
  (item: InventoryItemType): AppThunk =>
    async (dispatch, getState) => {
      try {
        const userData = getState().user.userData

        const action = {
          account: data.game_account,
          name: data.safeMineActionName,
          authorization: [userData.anchorSession.auth],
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
            dispatch(getStakedListThunk())
            dispatch(updateGameBalanceThunk())
            dispatch(setMessage({ type: MessageEnum.success, text: 'Transaction is successful!' }))
            dispatch(setLoading(false))
            clearInterval(transactionHandler)
          }
        }, 2000)

        sendTransaction(userData, action)
          .catch(() => {
            dispatch(setLoading(false))
            const errorMessage = 'Error when riskyMineThunk!'
            clearInterval(transactionHandler)
            dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
          })
      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = 'Error when safeMineThunk!'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }

export const riskyAndDangerousMineThunk =
  (item: InventoryItemType, type: boolean): AppThunk =>
    async (dispatch, getState) => {
      try {
        const userData = getState().user.userData

        const action = {
          account: data.game_account,
          name: data.unsafeMineActionName,
          authorization: [userData.anchorSession.auth],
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
          if (mineAsset?.random_number !== -1) {
            const resultResponse = await MineApi.getRiskyAndDangerousMineData(axiosResultData)
            const response = await MineApi.getRiskyAndDangerousMineData(axiosData)
            const responseData = response.data.rows.find((rd: any) => rd.template_id == item.template_id)
            const enumArray = responseData.actions
            const valuesForEnum = responseData.chances
            const userValue = resultResponse.data.rows.find((row: any) => !!row.risky_m == type).random_number
            dispatch(setMessage({ type: MessageEnum.success, text: 'Transaction is successful!' }))
            dispatch(setRiskyDangerousResult({
              isLoading: false,
              item: item,
              result: getUserMineResult(enumArray, valuesForEnum, userValue)
            }))
            clearInterval(transactionHandler)
          }
        }, 2000)

        sendTransaction(userData, action).then(() => {
        }).catch(() => {
          dispatch(setLoading(false))
          const errorMessage = 'Error when riskyMineThunk!'
          clearInterval(transactionHandler)
          dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
        })
      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = 'Error when riskyMineThunk!'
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
      authorization: [userData.anchorSession.auth],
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
        dispatch(getStakedListThunk())
        dispatch(updateGameBalanceThunk())
        dispatch(setMessage({ type: MessageEnum.success, text: userResult }))
        dispatch(setRiskyDangerousResult({ isLoading: false, item: null }))
        if (errorItems) {
          dispatch(setRiskyDangerousError(errorItems?.filter((errorItem: ErrorRiskyDangerousItem) => errorItem.asset_id != item.id)))
        }
        clearInterval(transactionHandler)
      }
    }, 2000)

    sendTransaction(userData, action)
      .catch(() => {
        dispatch(setLoading(false))
        const errorMessage = 'Error when riskyMineThunk!'
        clearInterval(transactionHandler)
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      })
  } catch (error) {
    dispatch(setLoading(false))
    const errorMessage = 'Error when safeMineThunk!'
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
          result: getUserMineResult(enumArray, valuesForEnum, item.random_number)
        }))

      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = 'Error when riskyMineThunk!'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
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
        newList.length && dispatch(setMessage({
          type: MessageEnum.warning,
          text: 'You have uncompleted transactions!'
        }))
        dispatch(setRiskyDangerousError(newList))
      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = 'Error when checkRiskyDangerousError!'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }

export const repairThunk = (item: InventoryItemType): AppThunk => async (dispatch, getState) => {
  try {
    const userData = getState().user.userData

    const action = {
      account: data.game_account,
      name: data.repairActionName,
      authorization: [userData.anchorSession.auth],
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
        dispatch(getStakedListThunk())
        dispatch(updateGameBalanceThunk())
        dispatch(setMessage({ type: MessageEnum.success, text: 'Transaction is successful!' }))
        dispatch(setLoading(false))
        clearInterval(transactionHandler)
      }
    }, 2000)

    sendTransaction(userData, action)
      .catch(() => {
        dispatch(setLoading(false))
        const errorMessage = 'Error when repairThunk!'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      })
  } catch (error) {
    dispatch(setLoading(false))
    const errorMessage = 'Error when repairThunk!'
    dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
  }
}
