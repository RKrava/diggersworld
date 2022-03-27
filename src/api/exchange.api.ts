import axios from 'axios'

export const ExchangeApi = {
  updateFeePercent: () => {
    const feePercentUrl = `https://testnet.wax.eosdetroit.io/v1/chain/get_table_rows`

    return axios
      .post(feePercentUrl, {
        json: true,
        code: 'gametestdig1',
        table: 'congig',
        scope: 'gametestdig1',
        index_position: '1',
        key_type: '',
        encode_type: '',
        lower_bound: 'gametestdig1',
        upper_bound: 'gametestdig1',
        limit: 1,
        reverse: false,
        show_payer: false
      })
  }
}