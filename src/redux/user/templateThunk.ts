import { AppThunk } from '../store'
import { setMessage, setTemplates } from './userSlice'
import { TemplateApi } from '../../api/template.api'
import { MessageEnum } from '../types'

export const getTemplatesThunk =
  (): AppThunk => async (dispatch) => {
    try {
      const templates = await TemplateApi.getItems()
      dispatch(setTemplates(templates))
    } catch (error) {
      const errorMessage = 'Error when getTemplatesThunk!'
      dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
    }
  }