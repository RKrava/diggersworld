import React, { FC, useEffect, useState } from 'react';
import { Button, FormControl, InputGroup } from 'react-bootstrap';

import './Exchange.css';
import { moneyDepositWithdrawWrapper, updateFeePercent } from './helpers';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { setGameBalance, setUserBalance } from '../../redux/user/userSlice';
import { BalanceEnum, BalanceType } from '../../redux/types';

type ExchangePropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
  updateGameBalance: (loginInfo: any, setGameBalance: any) => void
  updateUserBalance: (loginInfo: any, setUserBalance: any) => void
}

const Exchange: FC<ExchangePropsType> = ({
                                           active,
                                           setActive,
                                           updateGameBalance,
                                           updateUserBalance,
                                         }) => {
  const [feePercent, setFeePercent] = useState<number>(0);
  const [tokens, setTokens] = useState({
    sulf: 0,
    iron: 0,
    oil: 0,
  });
  const [exchangeType, setExchangeType] = useState('deposit');
  const dispatch = useDispatch();

  const userBalance = useSelector((state: RootState) => state.user.userBalance);
  const gameBalance = useSelector((state: RootState) => state.user.gameBalance);
  const loginInfo = useSelector((state: RootState) => state.user.loginInfo);

  const changeExchangeType = (type: string) => {
    exchangeType != type && setExchangeType(type);
  };

  const tokenHandleChange = (e: any) => {
    const value = parseFloat(e.currentTarget.value);
    const name: BalanceEnum = e.currentTarget.name;

    const balance: BalanceType = exchangeType === 'deposit' ? userBalance : gameBalance;

    const updatedValue = value > balance[name] ? balance[name] : value;

    setTokens({ ...tokens, [name]: updatedValue });
  };

  const submitExchange = () => {
    exchangeType === 'deposit' ? deposit() : withdraw();

    setTimeout(() => updateUserBalance(loginInfo, dispatch(setUserBalance)), 3000);
    setTimeout(() => updateGameBalance(loginInfo, dispatch(setGameBalance)), 3000);
  };

  const deposit = () => {
    const action = {
      account: 'kirillllllll',
      name: 'transfers',
      authorization: [loginInfo.userAccount.auth],
      data: {
        from: loginInfo.userAccount.auth.toString().split('@')[0],
        to: 'gametestdig1',
        memo: 'deposit',
      },
    };
    moneyDepositWithdrawWrapper(action, tokens, loginInfo.userAccount);
  };

  const withdraw = () => {
    const action = {
      account: 'gametestdig1',
      name: 'withdraw',
      authorization: [loginInfo.userAccount.auth],
      data: {
        owner: loginInfo.userAccount.auth.toString().split('@')[0],
      },
    };
    moneyDepositWithdrawWrapper(action, tokens, loginInfo.userAccount);
  };

  useEffect(() => {
    updateFeePercent(setFeePercent);
  }, []);

  return (
    <div
      className={active ? 'modal-wrapper active' : 'modal-wrapper'}
      onClick={() => setActive(false)}
    >
      <div
        className={active ? 'modal-container active' : 'modal-container'}
        onClick={(e) => e.stopPropagation()}
      >
        <div className='exchange-header'>
          <div className='exchange-navbar'>
            <div
              onClick={() => changeExchangeType('deposit')}
              className={
                exchangeType === 'deposit'
                  ? 'exchange-navbar--item deposit selected'
                  : 'exchange-navbar--item deposit'
              }
            >
              Deposit
            </div>
            <div
              onClick={() => changeExchangeType('withdraw')}
              className={
                exchangeType === 'withdraw'
                  ? 'exchange-navbar--item selected'
                  : 'exchange-navbar--item'
              }
            >
              Withdraw
            </div>
          </div>
        </div>
        <div className='exchange-form-container'>
          <div className='tokens-form'>
            <InputGroup className='mb-3'>
              <InputGroup.Text className='exchange-form-token-number'>Sulfur</InputGroup.Text>
              <FormControl
                name='sulf'
                onChange={tokenHandleChange}
                value={tokens.sulf}
                type='number'
                aria-label='Sulfur amount'
              />
              <InputGroup.Text className='exchange-form-token-available'>
                Available:{' '}
                {exchangeType === 'deposit'
                  ? userBalance.sulf
                  : gameBalance.sulf.toString()}
              </InputGroup.Text>
            </InputGroup>

            <InputGroup className='mb-3'>
              <InputGroup.Text className='exchange-form-token-number'>Iron</InputGroup.Text>
              <FormControl
                name='iron'
                onChange={tokenHandleChange}
                value={tokens.iron}
                type='number'
                aria-label='Iron amount'
              />
              <InputGroup.Text className='exchange-form-token-available'>
                Available:{' '}
                {exchangeType === 'deposit'
                  ? userBalance.iron
                  : gameBalance.iron.toString()}
              </InputGroup.Text>
            </InputGroup>

            <InputGroup className='mb-3'>
              <InputGroup.Text className='exchange-form-token-number'>Oil</InputGroup.Text>
              <FormControl
                name='oil'
                onChange={tokenHandleChange}
                value={tokens.oil}
                type='number'
                aria-label='Oil amount'
              />
              <InputGroup.Text className='exchange-form-token-available'>
                Available:{' '}
                {exchangeType === 'deposit'
                  ? userBalance.oil
                  : gameBalance.oil.toString()}
              </InputGroup.Text>
            </InputGroup>
          </div>
          <p
            className={
              exchangeType === 'withdraw' ? 'echange-fee-percent' : 'echange-fee-percent hide'
            }
          >
            Percent: {feePercent}
          </p>
          <div className='exchange-buttons-container'>
            <Button onClick={() => submitExchange()} className='exchange-button' variant='primary'>
              Submit
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Exchange;
