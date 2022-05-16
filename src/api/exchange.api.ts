import axios from 'axios'
import data from '../data.json'

export const ExchangeApi = {
  updateFeePercent: (rpcEndpoint: string) => {

    return axios
      .post(rpcEndpoint + data.apiGetTableRowsUrl, {
        json: true,
        code: data.game_account,
        table: data.exchangeFeeTable,
        scope: data.game_account,
        index_position: '1',
        key_type: '',
        encode_type: '',
        lower_bound: data.game_account,
        upper_bound: data.game_account,
        limit: 1,
        reverse: false,
        show_payer: false
      })
  }
}