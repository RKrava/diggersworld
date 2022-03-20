import axios from 'axios';
import { getUserName } from '../helpers';
import { setGameBalance, setUserBalance } from '../../redux/user/userSlice';

export const updateUserBalance = (loginInfo: any, dispatch: any) => {
  const userBalanceUrl =
    'https://testnet.wax.eosdetroit.io/v1/chain/get_currency_balance';

  if (!loginInfo.userAccount) {
    return null;
  }

  axios
    .all([
      axios.post(userBalanceUrl, {
        code: 'kirillllllll',
        account: getUserName(loginInfo),
        symbol: 'IRON',
      }),
      axios.post(userBalanceUrl, {
        code: 'kirillllllll',
        account: getUserName(loginInfo),
        symbol: 'SULF',
      }),
      axios.post(userBalanceUrl, {
        code: 'kirillllllll',
        account: getUserName(loginInfo),
        symbol: 'OIL',
      }),
    ])
    .then((response) => {
      dispatch(setUserBalance({
        iron: parseFloat(response[0].data[0].slice(0, 6)),
        sulf: parseFloat(response[1].data[0].slice(0, 6)),
        oil: parseFloat(response[2].data[0].slice(0, 6)),
      }));
    });
};

export const updateGameBalance = (loginInfo: any, dispatch: any) => {
  const gameBalanceUrl =
    'https://testnet.wax.eosdetroit.io/v1/chain/get_table_rows';
  if (!loginInfo.userAccount) {
    return null;
  }

  axios
    .post(gameBalanceUrl, {
      code: 'gametestdig1',
      table: 'userbalance',
      scope: 'gametestdig1',
      json: true,
      index_position: '1',
      key_type: '',
      encode_type: '',
      lower_bound: getUserName(loginInfo),
      upper_bound: getUserName(loginInfo),
      limit: 10,
      reverse: false,
      show_payer: false,
    })
    .then((response) => {
      const balanceArray = response.data.rows[0].balance;
      dispatch(setGameBalance({
        iron: parseFloat(balanceArray[1].slice(0, 6)),
        sulf: parseFloat(balanceArray[2].slice(0, 6)),
        oil: parseFloat(balanceArray[0].slice(0, 6)),
      }));
    });
};
