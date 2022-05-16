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
  setRiskyDangerousResult, updateRpcEndpoint
} from './userSlice'
import { getStakedListThunk } from './inventoryThunk'
import { ErrorRiskyDangerousItem, MessageEnum } from '../types'
import data from '../../data.json'
import { updateGameBalanceThunk } from './balanceThunk'
import { MineApi } from '../../api/mine.api'
import { getUserMineResult, riskyDangerousEnumDescription } from '../../Components/helpers'
import { InventoryApi } from '../../api/inventory.api'
import { getAxiosRequestData } from '../helpers'
import { chainsData } from '../../Components/LoginChoose/helpers'

export const safeMineThunk =
  (item: InventoryItemType): AppThunk =>
    async (dispatch, getState) => {
      try {
        const userData = getState().user.userData
        const rpcEndpoint = getState().user.rpcEndpoint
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
          const toolsList = await InventoryApi.getToolsTable(userData.accountName, rpcEndpoint)
          const mineAsset = toolsList.data.rows
            .find((row: { asset_id: string; }) => row.asset_id === item.id)
          if (mineAsset.next_mine * 1000 > Date.now()) {
            dispatch(getStakedListThunk())
            dispatch(updateGameBalanceThunk())
            dispatch(setLoading(false))
            clearInterval(transactionHandler)
          }
        }, 2000)

        sendTransaction(userData, action)
          .catch((error: any) => {
            const index = Math.floor(Math.random() * chainsData.length)
            dispatch(updateRpcEndpoint({ link: chainsData[index].nodeUrl }))
            if (error.code !== 'E_CANCEL') {
              const errorMessage = 'Safe mine error'
              dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
            }
            dispatch(setLoading(false))
            clearInterval(transactionHandler)
          })
      } catch (error) {
        const index = Math.floor(Math.random() * chainsData.length)
        dispatch(updateRpcEndpoint({ link: chainsData[index].nodeUrl }))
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
        const rpcEndpoint = getState().user.rpcEndpoint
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
          const list = await MineApi.getRiskyAndDangerousMineData(getAxiosRequestData('randommine') as any, rpcEndpoint)
          const mineAsset = list.data.rows
            .find((row: { asset_id: string; }) => row.asset_id === item.id)
          if (mineAsset?.random_number !== -1 && mineAsset) {
            const resultResponse = await MineApi.getRiskyAndDangerousMineData(axiosResultData, rpcEndpoint)
            const response = await MineApi.getRiskyAndDangerousMineData(axiosData, rpcEndpoint)
            const responseData = response.data.rows.find((rd: any) => rd.template_id == item.template_id)
            const enumArray = responseData.actions
            const valuesForEnum = responseData.chances
            const userValue = resultResponse.data.rows.find((row: any) => !!row.risky_m == type)?.random_number

            userValue && dispatch(setRiskyDangerousResult({
              isLoading: false,
              item: item,
              result: getUserMineResult(enumArray, valuesForEnum, userValue)
            }))
            clearInterval(transactionHandler)
          }
        }, 2000)
        dispatch(setItemForReveal({ item, type: type ? MineEnum.RISKY : MineEnum.DANGEROUS }))
        sendTransaction(userData, action).then(() => {
        }).catch((error: any) => {
          const index = Math.floor(Math.random() * chainsData.length)
          dispatch(updateRpcEndpoint({ link: chainsData[index].nodeUrl }))
          if (error.code !== 'E_CANCEL') {
            const message = `${type ? 'Risky' : 'Dangerous'} mine error`
            dispatch(setMessage({ type: MessageEnum.error, text: message }))
          }
          dispatch(setLoading(false))
          clearInterval(transactionHandler)
        })
      } catch (error) {
        const index = Math.floor(Math.random() * chainsData.length)
        dispatch(updateRpcEndpoint({ link: chainsData[index].nodeUrl }))
        dispatch(setLoading(false))
        const errorMessage = `${type ? 'Risky' : 'Dangerous'} mine error`
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }

export const submitRiskyDangerousResult = (item: InventoryItemType): AppThunk => async (dispatch, getState) => {
  try {
    const userData = getState().user.userData
    const userResult = getState().user.riskyDangerousData?.result
    const rpcEndpoint = getState().user.rpcEndpoint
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
      const toolsList = await InventoryApi.getToolsTable(userData.accountName, rpcEndpoint)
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
          }, 8000)
        } else {
          callFunction()
        }
        if (errorItems) {
          dispatch(setRiskyDangerousError(errorItems?.filter((errorItem: ErrorRiskyDangerousItem) => errorItem.asset_id != item.id)))
        }
        clearInterval(transactionHandler)
      }
    }, 2000)

    sendTransaction(userData, action)
      .catch((error: any) => {
        const index = Math.floor(Math.random() * chainsData.length)
        dispatch(updateRpcEndpoint({ link: chainsData[index].nodeUrl }))
        if (error.code !== 'E_CANCEL') {
          const message = 'Reveal error'
          dispatch(setMessage({ type: MessageEnum.error, text: message }))
        }
        dispatch(setLoading(false))
        clearInterval(transactionHandler)
      })
  } catch (error) {
    const index = Math.floor(Math.random() * chainsData.length)
    dispatch(updateRpcEndpoint({ link: chainsData[index].nodeUrl }))

    dispatch(setLoading(false))
    const errorMessage = 'Reveal error'
    dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
  }
}

export const continueRiskyDangerousProcess =
  (item: InventoryItemType & ErrorRiskyDangerousItem, type: boolean): AppThunk =>
    async (dispatch, getState) => {
      try {
        dispatch(setLoading(true))
        const rpcEndpoint = getState().user.rpcEndpoint
        const axiosData: riskyAndDangerousMineType = getAxiosRequestData(type ? 'risky' : 'dangerous')
        const response = await MineApi.getRiskyAndDangerousMineData(axiosData, rpcEndpoint)
        const responseData = response.data.rows.find((rd: any) => rd.template_id == item.template_id)
        const enumArray = responseData.actions
        const valuesForEnum = responseData.chances

        dispatch(setRiskyDangerousResult({
          isLoading: false,
          item: item,
          result: getUserMineResult(enumArray, valuesForEnum, item.random_number)
        }))

      } catch (error) {
        const index = Math.floor(Math.random() * chainsData.length)
        dispatch(updateRpcEndpoint({ link: chainsData[index].nodeUrl }))
        dispatch(setLoading(false))
      }
    }


export const checkRiskyDangerousError =
  (): AppThunk =>
    async (dispatch, getState) => {
      try {
        const rpcEndpoint = getState().user.rpcEndpoint
        const axiosData = getAxiosRequestData('randommine')
        const response = await MineApi.getRiskyAndDangerousMineData(axiosData as any, rpcEndpoint)

        const accountName = getState().user.userData.accountName

        const stakedList = await InventoryApi.getStakedList(accountName, rpcEndpoint)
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
          text: 'You have uncompleted unsafe mines'
        }))
        dispatch(setRiskyDangerousError(newList))
      } catch (error) {
        const index = Math.floor(Math.random() * chainsData.length)
        dispatch(updateRpcEndpoint({ link: chainsData[index].nodeUrl }))
        dispatch(setLoading(false))
        const errorMessage = 'Failed to check uncompleted unsafe mines'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }

export const repairThunk = (item: InventoryItemType): AppThunk => async (dispatch, getState) => {
  try {
    const userData = getState().user.userData
    const rpcEndpoint = getState().user.rpcEndpoint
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
      const toolsList = await InventoryApi.getToolsTable(userData.accountName, rpcEndpoint)
      const mineAsset = toolsList.data.rows
        .find((row: { asset_id: string; }) => row.asset_id === item.id)
      if (mineAsset.durability > item.durability) {
        dispatch(getStakedListThunk())
        dispatch(updateGameBalanceThunk())
        dispatch(setLoading(false))
        clearInterval(transactionHandler)
      }
    }, 2000)

    sendTransaction(userData, action)
      .catch((error: any) => {
        const index = Math.floor(Math.random() * chainsData.length)
        dispatch(updateRpcEndpoint({ link: chainsData[index].nodeUrl }))

        if (error.code !== 'E_CANCEL') {
          const errorMessage = 'Repair error'
          dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
        }
        dispatch(setLoading(false))
      })
  } catch (error) {
    const index = Math.floor(Math.random() * chainsData.length)
    dispatch(updateRpcEndpoint({ link: chainsData[index].nodeUrl }))
    dispatch(setLoading(false))
    const errorMessage = 'Repair error'
    dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
  }
}
