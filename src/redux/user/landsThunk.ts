import { AppThunk } from '../store'
import { TemplateApi } from '../../api/template.api'
import { setLandList, setMessage, setTemplates } from './userSlice'
import { MessageEnum } from '../types'
import { LandsApi } from '../../api/lands.api'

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