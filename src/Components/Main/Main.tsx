import React, { FC, useEffect, useState } from 'react';
import './Main.css';
import { Button } from 'react-bootstrap';
import Exchange from '../Exchange/Exchange';
import Inventory from '../Inventory/Inventory';
import Craft from '../Craft/Craft';
import { updateGameBalance, updateUserBalance } from './helpers';

type MainPropsType = {
  wax: any
  loginInfo: any
  setWaitingActive: (isWaiting: boolean) => void
}

const Main: FC<MainPropsType> = ({ wax, loginInfo }) => {

  const [accountName, setAccountName] = useState('');
  const [exchangeActive, setExchangeActive] = useState(false);
  const [inventoryActive, setInventoryActive] = useState(false);
  const [craftActive, setCraftActive] = useState(false);
  const [userBalance, setUserBalance] = useState({ iron: 0, sulf: 0, oil: 0 });
  const [gameBalance, setGameBalance] = useState({ iron: 0, sulf: 0, oil: 0 });

  const mine = () => {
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

  const exchangeShow = () => {
    updateUserBalance(loginInfo, setUserBalance);
    setExchangeActive(true);
  };

  useEffect(() => {
    setAccountName(
      loginInfo.loginType === 'anchor'
        ? loginInfo.userAccount.auth.toString()
        : loginInfo.userAccount,
    );
    updateUserBalance(loginInfo, setUserBalance);
    updateGameBalance(loginInfo, setGameBalance);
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
          setUserBalance={setUserBalance}
          setGameBalance={setGameBalance}
          loginInfo={loginInfo}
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
