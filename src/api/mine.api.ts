import data from '../data.json'
import axios from 'axios'
import { riskyAndDangerousMineType } from '../Components/types'
import { chainsData } from '../Components/LoginChoose/helpers'

export const MineApi = {
  getRiskyAndDangerousMineData: async (inputData: riskyAndDangerousMineType) => {
    const index = Math.floor(Math.random() * chainsData.length)
    const apiUrl = chainsData[index].nodeUrl + data.apiGetTableRowsUrl

    return axios.post(apiUrl, inputData)
  }
}