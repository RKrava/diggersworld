import { TemplateType } from '../Components/types'
import { chainsData } from '../Components/LoginChoose/helpers'
import axios from 'axios'
import data from '../data.json'
import { getBalanceTypeFromArray } from '../Components/helpers'

export const LandsApi = {
  getLands: async () => {
    const landsList: Array<any> = []
    const index = Math.floor(Math.random() * chainsData.length)
    const response = await axios.post(chainsData[index].nodeUrl + data.apiGetTableRowsUrl, {
      'code': data.game_account,
      'table': 'territories',
      'scope': data.game_account,
      'json': true,
      'index_position': '1',
      'key_type': '',
      'encode_type': '',
      'lower_bound': '',
      'upper_bound': '',
      'limit': 100,
      'reverse': false,
      'show_payer': false
    })
    await Promise.all(
      response.data.rows.map(
        (row: {
          index: number;
          owner: string;
          asset_id: string;
          template_id: string;
          commision: number;
          players_counter: string;
        }) => {
          landsList.push(row)
        }
      )
    )

    return landsList
  }
}