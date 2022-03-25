import { AppThunk } from '../store'
import { setError, setTemplates } from './userSlice'
import { TemplateApi } from '../../api/template.api'

export const getTemplatesThunk =
    (): AppThunk => async (dispatch) => {
        try {
            const templates = await TemplateApi.getItems()
            dispatch(setTemplates(templates))
        } catch (error) {
            console.log(error)
            const errorMessage = 'Error when getTemplatesThunk!'
            dispatch(setError({ isError: true, errorMessage }))
        }
    }