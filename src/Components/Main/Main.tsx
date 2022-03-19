import React, { FC, useEffect, useState } from 'react';
import './Main.css';
import { Button } from 'react-bootstrap';
import Exchange from '../Exchange/Exchange';
import Inventory from '../Inventory/Inventory';
import Craft from '../Craft/Craft';
import axios from 'axios';

type MainPropsType = {
  wax: any
  loginInfo: any
  setWaitingActive: (isWaiting: boolean) => void
}

const Main: FC<MainPropsType> = ({ wax, loginInfo }) => {
  const userBalanceUrl =
    'https://testnet.wax.eosdetroit.io/v1/chain/get_currency_balance';
  const gameBalanceUrl =
    'https://testnet.wax.eosdetroit.io/v1/chain/get_table_rows';

  const [accountName, setAccountName] = useState('');
  const [exchangeActive, setExchangeActive] = useState(false);
  const [inventoryActive, setInventoryActive] = useState(false);
  const [craftActive, setCraftActive] = useState(false);
  const [userBalance, setUserBalance] = useState({ iron: 0, sulf: 0, oil: 0 });
  const [gameBalance, setGameBalance] = useState({ iron: 0, sulf: 0, oil: 0 });

  const exchangeShow = function() {
    updateUserBalance();
    setExchangeActive(true);
  };

  let mine = () => {
    const action = {
      account: 'gametestdig1',
      name: 'claim',
      authorization: [loginInfo.userAccount.auth],
      data: {
        asset_owner: [loginInfo.userAccount.auth],
        //asset_id: ,
      },
    };

    loginInfo.userAccount.transact({ action }).then(({ transaction }: any) => {
      console.log(`Transaction broadcast! Id: ${transaction.id}`);
    });
  };

  let getUserName = function() {
    return loginInfo.loginType === 'wax'
      ? loginInfo.userAccount
      : loginInfo.userAccount.auth.toString().split('@')[0];
  };

  let updateUserBalance = function() {
    if (!loginInfo.userAccount) {
      return null;
    }

    axios
      .all([
        axios.post(userBalanceUrl, {
          code: 'kirillllllll',
          account: getUserName(),
          symbol: 'IRON',
        }),
        axios.post(userBalanceUrl, {
          code: 'kirillllllll',
          account: getUserName(),
          symbol: 'SULF',
        }),
        axios.post(userBalanceUrl, {
          code: 'kirillllllll',
          account: getUserName(),
          symbol: 'OIL',
        }),
      ])
      .then((response) => {
        setUserBalance({
          iron: parseFloat(response[0].data[0].slice(0, 6)),
          sulf: parseFloat(response[1].data[0].slice(0, 6)),
          oil: parseFloat(response[2].data[0].slice(0, 6)),
        });
      });
  };

  let updateGameBalance = () => {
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
        lower_bound: getUserName(),
        upper_bound: getUserName(),
        limit: 10,
        reverse: false,
        show_payer: false,
      })
      .then((response) => {
        let balanceArray = response.data.rows[0].balance;
        setGameBalance({
          iron: parseFloat(balanceArray[1].slice(0, 6)),
          sulf: parseFloat(balanceArray[2].slice(0, 6)),
          oil: parseFloat(balanceArray[0].slice(0, 6)),
        });
      });
  };

  useEffect(() => {
    setAccountName(
      loginInfo.loginType === 'anchor'
        ? loginInfo.userAccount.auth.toString()
        : loginInfo.userAccount,
    );
    updateUserBalance();
    updateGameBalance();
  }, [loginInfo]);

  return (
    <div className='main-container'>
      <div className='avatar-container'>
        <h4>{accountName}</h4>
      </div>
      <div className='tokens-container'>
        <div className='token-content' id='token-sulf'>
          <p className='token-number'>Sulfur: {gameBalance.sulf}</p>
        </div>
        <div className='token-content' id='token-iron'>
          <p className='token-number'>Iron: {gameBalance.iron}</p>
        </div>
        <div className='token-content' id='token-oil'>
          <p className='token-number'>Oil: {gameBalance.oil}</p>
        </div>
      </div>
      <div className='controls-container'>
        <Exchange
          active={exchangeActive}
          setActive={setExchangeActive}
          userBalance={userBalance}
          gameBalance={gameBalance}
          wax={wax}
          userAccount={loginInfo.userAccount}
          updateGameBalance={updateGameBalance}
          updateUserBalance={updateUserBalance}
        />
        <Inventory
          userAccount={loginInfo.userAccount}
          active={inventoryActive}
          setActive={setInventoryActive}
        />
        <Craft active={craftActive} setActive={setCraftActive} />
        <Button
          className='control-button'
          onClick={() => setInventoryActive(true)}
          variant='primary'
        >
          Inventory
        </Button>
        <Button
          className='control-button'
          onClick={() => setCraftActive(true)}
          variant='primary'
        >
          Craft
        </Button>
        <Button
          className='control-button'
          onClick={() => exchangeShow()}
          variant='primary'
        >
          Exchange
        </Button>
      </div>
    </div>
  );
};

export default Main;
