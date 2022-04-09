import { AppThunk } from '../store'
import { setLoading, setMessage } from 'store/user/userSlice'
import { getStakedListThunk } from './inventoryThunk'
import { updateGameBalanceThunk } from './balanceThunk'

import { sendTransaction } from 'api'

import { InventoryItemType } from 'types'
import { MessageEnum } from 'enums'

import data from '../../data.json'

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

        sendTransaction(userData, action).then(() => {
          setTimeout(() => {
            dispatch(getStakedListThunk())
            dispatch(updateGameBalanceThunk())
            dispatch(setMessage({ type: MessageEnum.success, text: 'Transaction is successful!' }))
            dispatch(setLoading(false))
          }, 3000)
        })
      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = 'Error when safeMineThunk!'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }

export const riskyMineThunk =
  (item: InventoryItemType): AppThunk =>
    async (dispatch, getState) => {
      try {
        const userData = getState().user.userData

        const firstAction = {
          account: data.game_account,
          name: data.unsafeMineActionName,
          authorization: [userData.anchorSession.auth],
          data: {
            asset_owner: data.game_account,
            asset_id: item.id,
            risky: true,
            signing_value: 0
          }
        }
        dispatch(setLoading(true))

        sendTransaction(userData, firstAction).then(() => {
          setTimeout(() => {
            dispatch(getStakedListThunk())
            dispatch(setMessage({ type: MessageEnum.success, text: 'Transaction is successful!' }))
            dispatch(setLoading(false))
          }, 3000)
        })
      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = 'Error when riskyMineThunk!'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }

export const dangerousMineThunk =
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

        sendTransaction(userData, action).then(() => {
          setTimeout(() => {
            dispatch(getStakedListThunk())
            dispatch(setMessage({ type: MessageEnum.success, text: 'Transaction is successful!' }))
            dispatch(setLoading(false))
          }, 3000)
        })
      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = 'Error when dangerousMineThunk!'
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

    sendTransaction(userData, action).then(() => {
      setTimeout(() => {
        dispatch(getStakedListThunk())
        dispatch(updateGameBalanceThunk())
        dispatch(setMessage({ type: MessageEnum.success, text: 'Transaction is successful!' }))
        dispatch(setLoading(false))
      }, 3500)
    })
  } catch (error) {
    dispatch(setLoading(false))
    const errorMessage = 'Error when safeMineThunk!'
    dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
  }
}
