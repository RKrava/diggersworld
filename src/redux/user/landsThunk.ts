import { AppThunk, RootState } from '../store'
import {
  changeUserMembership,
  setBlendResult,
  setLandList,
  setLoading,
  setMessage,
  setStakedList,
  setUnStakedList
} from './userSlice'
import { MessageEnum } from '../types'
import { LandsApi } from '../../api/lands.api'
import { getAuthData } from '../../Components/helpers'
import { sendTransaction } from '../../api/transact.api'
import { InventoryApi } from '../../api/inventory.api'
import { updateGameBalanceThunk } from './balanceThunk'
import { InventoryItemType, MembershipData } from '../../Components/types'
import data from '../../data.json'
import { useSelector } from 'react-redux'

export const getLandsThunk =
  (): AppThunk => async (dispatch) => {
    try {
      const lands = await LandsApi.getLands()
      if (lands.length) {
        dispatch(setLandList(lands))
      }
    } catch (error) {
      const errorMessage = 'Failed to load templates. Please reload the page'
      dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
    }
  }

export const joinLandByIdThunk =
  (index: number): AppThunk => async (dispatch, getState) => {
    try {
      const userData = getState().user.userData
      const landList = getState().user.landList

      const action = {
        'account': 'diggerswgame',
        'name': 'jointerr',
        authorization: [getAuthData(userData)],
        data: {
          'player': userData.accountName,
          'index': index
        }
      }

      dispatch(setLoading(true))

      const transactionHandler = setInterval(async () => {
        const newLands = await LandsApi.getLands()
        const newLand = newLands.find((item: any) => item.index === index)
        const oldLand = landList.find((item: any) => item.index === index) as any
        if (newLand?.players_counter > oldLand?.players_counter) {
          clearInterval(transactionHandler)
          dispatch(setLoading(false))
          dispatch(setLandList(newLands))
          dispatch(updateGameBalanceThunk())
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
              const errorMessage = 'Join land error. Please reload the page'
              dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
            }
          }
          dispatch(setLoading(false))
          clearInterval(transactionHandler)
        })
    } catch (error) {
      const errorMessage = 'Failed to join land. Please reload the page'
      dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
    }
  }

export const stakeLandThunk = (unStakedList: Array<InventoryItemType>, index: number): AppThunk =>
  async (dispatch, getState) => {
    try {
      debugger;
      const userData = getState().user.userData

      const landAsset = unStakedList.find(i => i.template_id == data['land-template-id-common']
        || i.template_id == data['land-template-id-rare']
        || i.template_id == data['land-template-id-mythic'])

      const action = {
        account: data.atomicAssetsAccountName,
        name: data.transferActionName,
        authorization: [getAuthData(userData)],
        data: {
          from: userData.accountName,
          to: data.game_account,
          asset_ids: [landAsset?.id],
          memo: index
        }
      }
      dispatch(setLoading(true))

      setTimeout(async () => {
        dispatch(getLandsThunk())
        dispatch(updateGameBalanceThunk())
        dispatch(setLoading(false))
      }, 5000)

      sendTransaction(userData, action)
        .catch((error: any) => {
          if (error?.json?.error?.name === 'tx_cpu_usage_exceeded' ||
            error?.json?.error?.name === 'tx_ram_usage_exceeded' ||
            error?.json?.error?.name === 'tx_net_usage_exceeded') {
            const message = error.json.error.what
            dispatch(setMessage({ type: MessageEnum.error, text: message }))
          } else {
            if (error.message.includes('assertion failure with message')) {
              const message = error.message.replace('assertion failure with message:', '')
              dispatch(setMessage({ type: MessageEnum.error, text: message }))
            } else {
              if (error.code !== 'E_CANCEL') {
                const message = 'Stake land error'
                dispatch(setMessage({ type: MessageEnum.error, text: message }))
              }
            }
          }
          dispatch(setLoading(false))
        })
    } catch (error) {
      dispatch(setLoading(false))
      const errorMessage = 'Stake land error. Please reload the page'
      dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
    }
  }