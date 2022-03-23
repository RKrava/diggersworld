import { AppThunk } from '../store'
import { InventoryItemType } from '../../Components/types'
import { sendTransaction } from '../../api/transact.api'
import { setError } from './userSlice'
import { getStakedListThunk } from './inventoryThunk'

export const safeMineThunk = (): AppThunk => async (dispatch, getState) => {
    try {
        const stakedList = getState().user.stakedList
        const userData = getState().user.userData

        const item = stakedList.filter((item: InventoryItemType) => item.selected)[0]

        const action = {
            account: 'gametestdig1',
            name: 'safemine',
            authorization: [userData.anchorSession.auth],
            data: {
                asset_owner: userData.accountName,
                asset_id: item.id,
            },
        }

        sendTransaction(userData, action).then(({ transaction }: any) => {
            console.log(`Transaction broadcast! Id: ${transaction.id}`)
            setTimeout(() => {
                dispatch(getStakedListThunk())
            }, 10000)
        })
    } catch (error) {
        console.log(error)
        const errorMessage = 'Error when safeMineThunk!'
        dispatch(setError({ isError: true, errorMessage }))
    }
}

export const repairThunk = (): AppThunk => async (dispatch, getState) => {
    try {
        const stakedList = getState().user.stakedList
        const userData = getState().user.userData

        const item = stakedList.filter((item: InventoryItemType) => item.selected)[0]

        const action = {
            account: 'gametestdig1',
            name: 'trepair',
            authorization: [userData.anchorSession.auth],
            data: {
                asset_owner: userData.accountName,
                asset_id: item.id,
            },
        }

        sendTransaction(userData, action).then(({ transaction }: any) => {
            console.log(`Transaction broadcast! Id: ${transaction.id}`)
            setTimeout(() => {
                dispatch(getStakedListThunk())
            }, 10000)
        })
    } catch (error) {
        console.log(error)
        const errorMessage = 'Error when safeMineThunk!'
        dispatch(setError({ isError: true, errorMessage }))
    }
}