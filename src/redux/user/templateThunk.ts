import { AppThunk } from '../store'
import { setMessage, setTemplates } from './userSlice'
import { TemplateApi } from '../../api/template.api'
import { MessageEnum } from '../types'

export const getTemplatesThunk =
  (): AppThunk => async (dispatch) => {
    try {
      const templates = await TemplateApi.getItems()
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
      const errorMessage = 'Failed to load templates. Please reload the page'
      dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
    }
  }