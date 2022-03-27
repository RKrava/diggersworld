import { InventoryApi } from '../../api/inventory.api'
import { AppThunk } from '../store'
import { setMessage, setStakedList, setUnStakedList } from './userSlice'
import { InventoryItemType } from '../../Components/types'
import { sendTransaction } from '../../api/transact.api'
import { MessageEnum } from '../types'

export const getStakedListThunk =
  (): AppThunk => async (dispatch, getState) => {
    try {
      const lowerBound = getState().user.userData.accountName

      const stakedList = await InventoryApi.getStakedList(lowerBound)

      dispatch(setStakedList(stakedList))
    } catch (error) {
      const errorMessage = 'Error when getStakedListThunk!'
      dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
    }
  }

export const getUnStakedListThunk =
  (): AppThunk => async (dispatch, getState) => {
    try {
      const owner = getState().user.userData.accountName

      const unStakedList = await InventoryApi.getUnStakedList(owner)

      dispatch(setUnStakedList(unStakedList))
    } catch (error) {
      const errorMessage = 'Error when getUnStakedListThunk!'
      dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
    }
  }

export const stakeThunk = (inventory: InventoryItemType | null): AppThunk => async (dispatch, getState) => {
  try {
    if (!inventory) throw 'No item selected'

    const unStakedList = getState().user.unStakedList
    const stakedList = getState().user.stakedList
    const userData = getState().user.userData

    const updatedUnStakedList = unStakedList.filter((item: InventoryItemType) => item.id !== inventory.id)
    const updatedStakedList = [...stakedList, inventory]

    updatedStakedList.sort((a, b) => {
      return a.template_id === b.template_id ? 0 :
        a.template_id > b.template_id ? 1 : -1
    })
    updatedUnStakedList.sort((a, b) => {
      return a.template_id === b.template_id ? 0 :
        a.template_id > b.template_id ? 1 : -1
    })

    const action = {
      account: 'atomicassets',
      name: 'transfer',
      authorization: [userData.anchorSession.auth],
      data: {
        from: userData.accountName,
        to: 'gametestdig1',
        asset_ids: [inventory.id],
        memo: 'stake'
      }
    }

    sendTransaction(userData, action).then((response: any) => {
      if (response.processed.receipt.status === 'executed') {
        setTimeout(() => {
          dispatch(setStakedList(updatedStakedList))
          dispatch(setUnStakedList(updatedUnStakedList))
          dispatch(setMessage({ type: MessageEnum.success, text: 'Transaction is successful!' }))
        }, 1500)
      }
    })
  } catch (error) {
    const errorMessage = 'Error when stakeThunk!'
    dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
  }
}

export const unStakeThunk = (inventory: InventoryItemType | null): AppThunk => async (dispatch, getState) => {
  try {
    if (!inventory) throw 'No item selected'

    const unStakedList = getState().user.unStakedList
    const stakedList = getState().user.stakedList
    const userData = getState().user.userData

    const updatedStakedList = stakedList.filter((item: InventoryItemType) => item.id !== inventory.id)
    const updatedUnStakedList = [...unStakedList, inventory]

    updatedStakedList.sort((a, b) => {
      return a.template_id === b.template_id ? 0 :
        a.template_id > b.template_id ? 1 : -1
    })
    updatedUnStakedList.sort((a, b) => {
      return a.template_id === b.template_id ? 0 :
        a.template_id > b.template_id ? 1 : -1
    })

    const action = {
      account: 'gametestdig1',
      name: 'unstake',
      authorization: [userData.anchorSession.auth],
      data: {
        asset_owner: 'romatester11',
        asset_id: inventory.id
      }
    }

    sendTransaction(userData, action).then((response: any) => {
      if (response.processed.receipt.status === 'executed') {
        setTimeout(() => {
          dispatch(setStakedList(updatedStakedList))
          dispatch(setUnStakedList(updatedUnStakedList))
          dispatch(setMessage({ type: MessageEnum.success, text: 'Transaction is successful!' }))
        }, 1500)
      }
    })
  } catch (error) {
    const errorMessage = 'Error when unStakeThunk!'
    dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
  }
}
