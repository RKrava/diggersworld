import axios from 'axios';
import {BalanceType} from "../../redux/types";
import {UserDataType} from "../types";

export const updateFeePercent = (setFeePercent: (fee: number) => void) => {
  const feePercentUrl = `https://testnet.wax.eosdetroit.io/v1/chain/get_table_rows`;

  axios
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
      show_payer: false,
    })
    .then((response) => {
      setFeePercent(response.data.rows[0].fee);
    });
};

export const getTokenQuantities = (tokens: { sulf: number, iron: number, oil: number }) => {
  const quantities = [];

  if (tokens.sulf > 0) {
    quantities.push(tokens.sulf.toFixed(4).toString() + ' SULF');
  }
  if (tokens.iron > 0) {
    quantities.push(tokens.iron.toFixed(4).toString() + ' IRON');
  }
  if (tokens.oil > 0) {
    quantities.push(tokens.oil.toFixed(4).toString() + ' OIL');
  }
  return quantities;
};

export const moneyDepositWithdrawWrapper = (action: any, tokens: BalanceType, userData: UserDataType) => {
  const quantities = getTokenQuantities(tokens);

  if (quantities.length === 0) {
    return null;
  }
  action.data.quantities = quantities;

  //TODO: Create method sendTransaction for wax and anchor logic
    userData.anchorSession.transact({ action }).then(({ transaction }: { transaction: { id: string } }) => {
    console.log(`Transaction broadcast! Id: ${transaction.id}`);
  });
};