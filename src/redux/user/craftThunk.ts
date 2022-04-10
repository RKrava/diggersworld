import { TemplateType } from '../../Components/types'
import { AppThunk } from '../store'
import { sendTransaction } from '../../api/transact.api'
import { getUnStakedListThunk } from './inventoryThunk'
import { setLoading, setMessage } from './userSlice'
import { MessageEnum } from '../types'
import data from '../../data.json'
import { updateGameBalanceThunk } from './balanceThunk'

export const craftThunk =
  (template: TemplateType): AppThunk =>
    async (dispatch, getState) => {
      try {
        const userData = getState().user.userData

        const action = {
          account: data.game_account,
          name: data.craftActionName,
          authorization: [userData.anchorSession.auth],
          data: {
            user: userData.accountName,
            template_id: template.template_id,
            item_name: template.template_name
          }
        }

        dispatch(setLoading(true))
        sendTransaction(userData, action).then(({ transaction }: any) => {
          console.log(`Transaction broadcast! Id: ${transaction.id}`)

          setTimeout(() => {
            dispatch(getUnStakedListThunk())
            dispatch(updateGameBalanceThunk())
            dispatch(setMessage({ type: MessageEnum.success, text: 'Transaction is successful!' }))
            dispatch(setLoading(false))
          }, 5000)
        })
          .catch(() => {
            dispatch(setLoading(false))
            const errorMessage = 'Error when riskyMineThunk!'
            dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
          })
      } catch (error) {
        dispatch(setLoading(false))
        const errorMessage = 'Error when safeMineThunk!'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }