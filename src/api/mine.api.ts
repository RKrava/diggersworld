import data from '../data.json'
import axios from 'axios'
import { riskyAndDangerousMineType } from '../Components/types'

export const MineApi = {
  riskyAndDangerousMine: async (inputData: riskyAndDangerousMineType) => {
    const apiUrl = data.apiGetTableRowsUrl

    return axios.post(apiUrl, inputData)
  }
}