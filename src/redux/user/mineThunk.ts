import { AppThunk } from '../store'
import { InventoryItemType } from '../../Components/types'
import { sendTransaction } from '../../api/transact.api'
import { setError } from './userSlice'
import { getStakedListThunk } from './inventoryThunk'

export const safeMineThunk =
    (item: InventoryItemType): AppThunk =>
        async (dispatch, getState) => {
            try {
                const userData = getState().user.userData

                const action = {
                    account: 'gametestdig1',
                    name: 'safemine',
                    authorization: [userData.anchorSession.auth],
                    data: {
                        asset_owner: userData.accountName,
                        asset_id: item.id
                    }
                }

                sendTransaction(userData, action).then(({ transaction }: any) => {
                    console.log(`Transaction broadcast! Id: ${transaction.id}`)
                    setTimeout(() => {
                        dispatch(getStakedListThunk())
                    }, 3000)
                })
            } catch (error) {
                console.log(error)
                const errorMessage = 'Error when safeMineThunk!'
                dispatch(setError({ isError: true, errorMessage }))
            }
        }

export const repairThunk = (item: InventoryItemType): AppThunk => async (dispatch, getState) => {
    try {
        const userData = getState().user.userData

        const action = {
            account: 'gametestdig1',
            name: 'trepair',
            authorization: [userData.anchorSession.auth],
            data: {
                asset_owner: userData.accountName,
                asset_id: item.id
            }
        }

        sendTransaction(userData, action).then(({ transaction }: any) => {
            console.log(`Transaction broadcast! Id: ${transaction.id}`)
            setTimeout(() => {
                dispatch(getStakedListThunk())
            }, 3000)
        })
    } catch (error) {
        console.log(error)
        const errorMessage = 'Error when safeMineThunk!'
        dispatch(setError({ isError: true, errorMessage }))
    }
}
