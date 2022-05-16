import { AppThunk } from '../store'
import { changeUserStatus, setGameBalance, setMessage, setUserBalance, updateRpcEndpoint } from './userSlice'
import { BalanceApi } from '../../api/balance.api'
import { MessageEnum } from '../types'
import { chainsData } from '../../Components/LoginChoose/helpers'

const parseUserBalance = (response: any) => {
  if (response.data.length === 0) {
    return parseFloat('0')
  }

  return parseFloat(response.data[0].slice(0, 6))
}

export const updateUserBalanceThunk = (): AppThunk => async (dispatch, getState) => {
  try {
    const accountName = getState().user.userData.accountName
    const rpcEndpoint = getState().user.rpcEndpoint
    const isLoggedIn = getState().user.isLoggedIn

    if (!isLoggedIn) {
      return null
    }

    const response = await BalanceApi.updateUserBalance(accountName, rpcEndpoint)

    dispatch(setUserBalance({
      iron: parseUserBalance(response[0]),
      sulf: parseUserBalance(response[1]),
      diamond: parseUserBalance(response[2])
    }))
  } catch (error) {
    const index = Math.floor(Math.random() * chainsData.length)
    dispatch(updateRpcEndpoint({ link: chainsData[index].nodeUrl }))
    const errorMessage = 'Unable to update user balance. Please reload the page'
    dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
  }
}

export const updateGameBalanceThunk = (referralInviter?: string): AppThunk => async (dispatch, getState) => {
  try {
    const accountName = getState().user.userData.accountName
    const rpcEndpoint = getState().user.rpcEndpoint
    const isLoggedIn = getState().user.isLoggedIn

    if (!isLoggedIn) {
      return null
    }

    const response = await BalanceApi.updateGameBalance(accountName, rpcEndpoint)

    const balanceArray = response.data.rows.length === 0
      ? ['0', '0', '0']
      : response.data.rows[0].balance

    if (response.data.rows.length === 0 && referralInviter) {
      dispatch(changeUserStatus({ isNew: true, referralInviter }))
    }

    dispatch(setGameBalance({
      iron: parseFloat(balanceArray[1].slice(0, 6)),
      sulf: parseFloat(balanceArray[2].slice(0, 6)),
      diamond: parseFloat(balanceArray[0].slice(0, 6))
    }))
  } catch (error) {
    const index = Math.floor(Math.random() * chainsData.length)
    dispatch(updateRpcEndpoint({ link: chainsData[index].nodeUrl }))
    const errorMessage = 'Unable to update game balance. Please reload the page'
    dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
  }
}

