import axios from 'axios'
import data from '../data.json'

export const BalanceApi = {
  updateUserBalance: async (accountName: string, rpcEndpoint: string) => {
    const userBalanceUrl = rpcEndpoint + data.userBalanceUrl
    console.log(userBalanceUrl)
    const code = data.token_address

    return axios.all([
      axios.post(userBalanceUrl, {
        code: code,
        account: accountName,
        symbol: 'DWI'
      }),
      axios.post(userBalanceUrl, {
        code: code,
        account: accountName,
        symbol: 'DWS'
      }),
      axios.post(userBalanceUrl, {
        code: code,
        account: accountName,
        symbol: 'DWD'
      })
    ])
  },
  updateGameBalance: async (accountName: string, rpcEndpoint: string) => {
    const gameBalanceUrl = rpcEndpoint + data.apiGetTableRowsUrl

    return axios.post(gameBalanceUrl, {
      code: data.game_account,
      table: data.balanceGameTable,
      scope: data.game_account,
      json: true,
      index_position: '1',
      key_type: '',
      encode_type: '',
      lower_bound: accountName,
      upper_bound: accountName,
      limit: 10,
      reverse: false,
      show_payer: false
    })
  }
}
