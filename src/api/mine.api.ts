import data from '../data.json'
import axios from 'axios'
import { riskyAndDangerousMineType } from '../Components/types'

export const MineApi = {
  getRiskyAndDangerousMineData: async (inputData: riskyAndDangerousMineType, rpcEndpoint: string) => {
    const apiUrl = rpcEndpoint + data.apiGetTableRowsUrl

    return axios.post(apiUrl, inputData)
  }
}