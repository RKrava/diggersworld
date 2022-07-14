import { AppThunk } from '../store'
import { changeUserStatus, setGameBalance, setLandIndex, setMessage, setUserBalance } from './userSlice'
import { BalanceApi } from '../../api/balance.api'
import { MessageEnum } from '../types'

const parseUserBalance = (response: any) => {
  if (response.data.length === 0) {
    return parseFloat('0')
  }

  return parseFloat(response.data[0].slice(0, 6))
}

export const updateUserBalanceThunk = (): AppThunk => async (dispatch, getState) => {
  try {
    const accountName = getState().user.userData.accountName
    const isLoggedIn = getState().user.isLoggedIn

    if (!isLoggedIn) {
      return null
    }

    const response = await BalanceApi.updateUserBalance(accountName)

    dispatch(setUserBalance({
      iron: parseUserBalance(response[0]),
      sulf: parseUserBalance(response[1]),
      diamond: parseUserBalance(response[2]),
      emerald: parseUserBalance(response[3]),
      sapphire: parseUserBalance(response[4]),
      ruby: parseUserBalance(response[5])
    }))
  } catch (error) {
    const errorMessage = 'Unable to update user balance. Please reload the page'
    dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
  }
}

export const updateGameBalanceThunk = (referralInviter?: string): AppThunk => async (dispatch, getState) => {
  try {
    const accountName = getState().user.userData.accountName
    const isLoggedIn = getState().user.isLoggedIn

    if (!isLoggedIn) {
      return null
    }

    const response = await BalanceApi.updateGameBalance(accountName)

    const balanceArray = response.data.rows.length === 0
      ? ['0', '0', '0']
      : response.data.rows[0].balance

    if (response.data.rows.length === 0 && referralInviter) {
      dispatch(changeUserStatus({ isNew: true, referralInviter }))
    }
    
    dispatch(setGameBalance({
      iron: parseFloat(balanceArray[1].slice(0, 6)),
      sulf: parseFloat(balanceArray[2].slice(0, 6)),
      diamond: parseFloat(balanceArray[0].slice(0, 6)),
      emerald: parseFloat(balanceArray[3].slice(0, 6)),
      sapphire: parseFloat(balanceArray[4].slice(0, 6)),
      ruby: parseFloat(balanceArray[5].slice(0, 6))
    }))

    dispatch(setLandIndex(response.data.rows[0].index))

  } catch (error) {
    const errorMessage = 'Unable to update game balance. Please reload the page'
    dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
  }
}

