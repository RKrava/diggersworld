import { AppThunk } from '../store'
import { InventoryItemType, riskyAndDangerousMineEnum, riskyAndDangerousMineType } from '../../Components/types'
import { sendTransaction } from '../../api/transact.api'
import { setLoading, setMessage } from './userSlice'
import { getStakedListThunk } from './inventoryThunk'
import { MessageEnum } from '../types'
import data from '../../data.json'
import { updateGameBalanceThunk } from './balanceThunk'
import { MineApi } from '../../api/mine.api'
import { getUserMineResult } from '../../Components/helpers'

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
  (item: InventoryItemType, type: boolean): AppThunk =>
    async (dispatch, getState) => {
      try {
        const userData = getState().user.userData

        const action = {
          account: data.game_account,
          name: data.unsafeMineActionName,
          authorization: [userData.anchorSession.auth],
          data: {
            asset_owner: data.game_account,
            asset_id: item.id,
            risky: type,
            signing_value: 0
          }
        }
        dispatch(setLoading(true))

        const axiosData: riskyAndDangerousMineType = {
          'code': data.game_account,
          'table': type ? 'risky' : 'dangerous',
          'scope': data.game_account,
          'json': true,
          'index_position': '1',
          'key_type': '',
          'encode_type': '',
          'lower_bound': '',
          'upper_bound': '',
          'limit': 100,
          'reverse': false,
          'show_payer': false
        }

        // eslint-disable-next-line @typescript-eslint/no-shadow
        sendTransaction(userData, action).then((data: any) => {
          console.log(data)
          setTimeout(async () => {
            // dispatch(getStakedListThunk())
            // dispatch(setMessage({ type: MessageEnum.success, text: 'Transaction is successful!' }))
            // dispatch(setLoading(false))
            const response = await MineApi.riskyAndDangerousMine(axiosData)
            console.log(response)
            debugger
            const enumArray = [7, 5, 4, 3, 8, 2]
            const valuesForEnum = [200, 600, 1500, 5000, 2000, 700]
            const userValue = 3728
            console.log(getUserMineResult(enumArray, valuesForEnum, userValue)) // should return BREAK_RECEIVE
          }, 5000)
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
