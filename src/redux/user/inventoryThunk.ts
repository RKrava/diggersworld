import { InventoryApi } from '../../api/inventory.api'
import { AppThunk } from '../store'
import { setError, setStakedList, setUnStakedList } from './userSlice'
import { InventoryItemType } from '../../Components/types'
import { sendTransaction } from '../../api/transact.api'

export const getStakedListThunk = (): AppThunk => async (dispatch, getState) => {
    try {
        const lowerBound = getState().user.userData.accountName

        const stakedList = await InventoryApi.getStakedList(lowerBound)

        dispatch(setStakedList(stakedList))
    } catch (error) {
        console.log(error)
        const errorMessage = 'Error when getStakedListThunk!'
        dispatch(setError({ isError: true, errorMessage }))
    }
}

export const getUnStakedListThunk = (): AppThunk => async (dispatch, getState) => {
    try {
        const owner = getState().user.userData.accountName

        const unStakedList = await InventoryApi.getUnStakedList(owner)

        dispatch(setUnStakedList(unStakedList))
    } catch (error) {
        console.log(error)
        const errorMessage = 'Error when getUnStakedListThunk!'
        dispatch(setError({ isError: true, errorMessage }))
    }
}

export const stakeThunk = (): AppThunk => async (dispatch, getState) => {
    try {
        const unStakedList = getState().user.unStakedList
        const userData = getState().user.userData

        const item = unStakedList.filter((item: InventoryItemType) => item.selected)[0]

        const action = {
            account: 'atomicassets',
            name: 'transfer',
            authorization: [userData.anchorSession.auth],
            data: {
                from: userData.accountName,
                to: 'gametestdig1',
                asset_ids: [item.id],
                memo: 'stake',
            },
        }

        sendTransaction(userData, action).then(({ transaction }: any) => {
            console.log(`Transaction broadcast! Id: ${transaction.id}`)
            setTimeout(() => {
                dispatch(getUnStakedListThunk())
                dispatch(getStakedListThunk())
            }, 20000)
        })
    } catch (error) {
        console.log(error)
        const errorMessage = 'Error when stakeThunk!'
        dispatch(setError({ isError: true, errorMessage }))
    }
}

export const unStakeThunk = (): AppThunk => async (dispatch, getState) => {
    try {
        const stakedList = getState().user.stakedList
        const userData = getState().user.userData

        const item = stakedList.filter((item) => item.selected)[0]

        const action = {
            account: 'gametestdig1',
            name: 'unstake',
            authorization: [userData.anchorSession.auth],
            data: {
                asset_owner: 'romatester11',
                asset_id: item.id,
            },
        }

        sendTransaction(userData, action).then(({ transaction }: any) => {
            console.log(`Transaction broadcast! Id: ${transaction.id}`)
            setTimeout(() => {
                dispatch(getUnStakedListThunk())
                dispatch(getStakedListThunk())
            }, 20000)
        })
    } catch (error) {
        console.log(error)
        const errorMessage = 'Error when unStakeThunk!'
        dispatch(setError({ isError: true, errorMessage }))
    }
}
