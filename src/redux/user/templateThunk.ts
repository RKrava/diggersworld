import { AppThunk } from '../store'
import { setMessage, setTemplates, updateRpcEndpoint } from './userSlice'
import { TemplateApi } from '../../api/template.api'
import { MessageEnum } from '../types'
import { chainsData } from '../../Components/LoginChoose/helpers'

export const getTemplatesThunk =
  (): AppThunk => async (dispatch, getState) => {
    try {
      const rpcEndpoint = 'https://testnet.wax.eosdetroit.io'
      const templates = await TemplateApi.getItems(rpcEndpoint)
      if (templates.length) {
        const rare: any = []
        const common: any = []
        const epic: any = []
        const legendary: any = []
        templates.forEach((template) => {
          switch (template.rarity) {
            case 'rare': {
              rare.push(template)
              break
            }
            case 'common': {
              common.push(template)
              break
            }
            case 'epic': {
              epic.push(template)
              break
            }
            case 'legendary': {
              legendary.push(template)
              break
            }
          }
        })
        const result = [...common, ...rare, ...epic, ...legendary]
        dispatch(setTemplates(result))
      }
    } catch (error) {
      const index = Math.floor(Math.random() * chainsData.length)
      dispatch(updateRpcEndpoint({ link: chainsData[index].nodeUrl }))
      const errorMessage = 'Failed to load templates. Please reload the page'
      dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
    }
  }