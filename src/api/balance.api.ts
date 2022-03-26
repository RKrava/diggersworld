import axios from 'axios'
import data from '../../data.json'

export const BalanceApi = {
  updateUserBalance: async (accountName: string) => {
    const userBalanceUrl = data.userBalanceUrl
    const code = data.balanceUserCode

    return axios.all([
      axios.post(userBalanceUrl, {
        code: code,
        account: accountName,
        symbol: 'IRON'
      }),
      axios.post(userBalanceUrl, {
        code: code,
        account: accountName,
        symbol: 'SULF'
      }),
      axios.post(userBalanceUrl, {
        code: code,
        account: accountName,
        symbol: 'OIL'
      })
    ])
  },
  updateGameBalance: async (accountName: string) => {
    const gameBalanceUrl = data.gameBalanceUrl

    return axios.post(gameBalanceUrl, {
      code: data.balanceGameCode,
      table: data.balanceGameTable,
      scope: data.balanceGameScope,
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
