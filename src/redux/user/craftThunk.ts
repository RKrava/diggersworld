import { TemplateType } from '../../Components/types'
import { AppThunk } from '../store'
import { sendTransaction } from '../../api/transact.api'
import { getUnStakedListThunk } from './inventoryThunk'
import { setMessage } from './userSlice'
import { MessageEnum } from '../types'

export const craftThunk =
  (template: TemplateType): AppThunk =>
    async (dispatch, getState) => {
      try {
        const userData = getState().user.userData

        const action = {
          account: 'gametestdig1',
          name: 'craft',
          authorization: [userData.anchorSession.auth],
          data: {
            user: userData.accountName,
            template_id: template.template_id,
            item_name: template.template_name
          }
        }

        sendTransaction(userData, action).then(({ transaction }: any) => {
          console.log(`Transaction broadcast! Id: ${transaction.id}`)
          setTimeout(() => {
            dispatch(getUnStakedListThunk())
            dispatch(setMessage({ type: MessageEnum.success, text: 'Transaction is successful!' }))

          }, 5000)
        })
      } catch (error) {
        const errorMessage = 'Error when safeMineThunk!'
        dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
      }
    }