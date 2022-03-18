import React, { FC, useEffect, useState } from 'react';
import { Button, FormControl, InputGroup } from 'react-bootstrap';
import axios from 'axios';

import './Exchange.css';

type ExchangePropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
  userBalance: any
  gameBalance: any
  wax: any
  userAccount: any
  updateGameBalance: () => void
  updateUserBalance: () => void
}

const Exchange: FC<ExchangePropsType> = ({
                                           active,
                                           setActive,
                                           gameBalance,
                                           updateGameBalance,
                                           updateUserBalance,
                                           userBalance,
                                           userAccount,
                                         }) => {
  const feePercentUrl = `https://testnet.wax.eosdetroit.io/v1/chain/get_table_rows`;

  const [feePercent, setFeePercent] = useState(0);

  const [tokens, setTokens] = useState({
    sulf: 0,
    iron: 0,
    oil: 0,
  });

  const [exchangeType, setExchangeType] = useState('deposit');

  let changeExchangeType = function(type: string) {
    if (exchangeType === type) {
      return null;
    }

    setExchangeType(type);
  };

  let tokenHandleChange = (e: any) => {
    let value = parseFloat(e.currentTarget.value);
    const name = e.currentTarget.name;

    let balance = exchangeType === 'deposit' ? userBalance : gameBalance;

    switch (name) {
      case 'sulf':
        value = value > balance.sulf ? balance.sulf : value;
        break;
      case 'iron':
        value = value > balance.iron ? balance.iron : value;
        break;
      case 'oil':
        value = value > balance.oil ? balance.oil : value;
        break;
    }

    setTokens({ ...tokens, [name]: value });
  };

  let updateFeePercent = function() {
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

  let submitExchange = function() {
    if (exchangeType === 'deposit') {
      deposit();
    } else {
      withdraw();
    }

    setTimeout(() => updateUserBalance(), 3000);
    setTimeout(() => updateGameBalance(), 3000);
  };

  let getTokenQuantities = function() {
    let quantities = [];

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

  let deposit = function() {
    let quantities = getTokenQuantities();

    if (quantities.length === 0) {
      return 0;
    }

    const action = {
      account: 'kirillllllll',
      name: 'transfers',
      authorization: [userAccount.auth],
      data: {
        from: userAccount.auth.toString().split('@')[0],
        to: 'gametestdig1',
        quantities: quantities,
        memo: 'deposit',
      },
    };

    userAccount.transact({ action }).then(({ transaction }: { transaction: { id: string } }) => {
      console.log(`Transaction broadcast! Id: ${transaction.id}`);
    });
  };

  let withdraw = function() {
    let quantities = getTokenQuantities();

    if (quantities.length === 0) {
      return 0;
    }

    const action = {
      account: 'gametestdig1',
      name: 'withdraw',
      authorization: [userAccount.auth],
      data: {
        owner: userAccount.auth.toString().split('@')[0],
        quantities: quantities,
      },
    };

    userAccount.transact({ action }).then(({ transaction }: { transaction: { id: string } }) => {
      console.log(`Transaction broadcast! Id: ${transaction.id}`);
    });
  };

  useEffect(() => {
    updateFeePercent();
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
