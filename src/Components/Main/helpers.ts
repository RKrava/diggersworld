import axios from 'axios';
import { setGameBalance, setUserBalance } from '../../redux/user/userSlice';
import {UserDataType} from "../types";

export const updateUserBalance = (userData: UserDataType, dispatch: any) => {
  const userBalanceUrl =
    'https://testnet.wax.eosdetroit.io/v1/chain/get_currency_balance';

  //TODO: Wax session check (Or add isLogged field to userData)
  if (!userData.anchorSession) {
    return null;
  }

  axios
    .all([
      axios.post(userBalanceUrl, {
        code: 'kirillllllll',
        account: userData.accountName,
        symbol: 'IRON',
      }),
      axios.post(userBalanceUrl, {
        code: 'kirillllllll',
        account: userData.accountName,
        symbol: 'SULF',
      }),
      axios.post(userBalanceUrl, {
        code: 'kirillllllll',
        account: userData.accountName,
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

export const updateGameBalance = (userData: UserDataType, dispatch: any) => {
  const gameBalanceUrl =
    'https://testnet.wax.eosdetroit.io/v1/chain/get_table_rows';

    //TODO: Wax session check (Or add isLogged field to userData)
    if (!userData.anchorSession) {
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
      lower_bound: userData.accountName,
      upper_bound: userData.accountName,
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
