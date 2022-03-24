import axios from 'axios'

export const BalanceApi = {
  updateUserBalance: async (accountName: string) => {
    const userBalanceUrl =
      'https://testnet.wax.eosdetroit.io/v1/chain/get_currency_balance'

    return axios.all([
      axios.post(userBalanceUrl, {
        code: 'kirillllllll',
        account: accountName,
        symbol: 'IRON'
      }),
      axios.post(userBalanceUrl, {
        code: 'kirillllllll',
        account: accountName,
        symbol: 'SULF'
      }),
      axios.post(userBalanceUrl, {
        code: 'kirillllllll',
        account: accountName,
        symbol: 'OIL'
      })
    ])
  },
  updateGameBalance: async (accountName: string) => {
    const gameBalanceUrl =
      'https://testnet.wax.eosdetroit.io/v1/chain/get_table_rows'

    return axios.post(gameBalanceUrl, {
      code: 'gametestdig1',
      table: 'userbalance',
      scope: 'gametestdig1',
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
