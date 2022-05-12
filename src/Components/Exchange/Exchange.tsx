import React, { FC, useEffect, useState } from 'react'
import { FormControl, InputGroup } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import submitImg from '../../img/submit.png'
import depositImg from '../../img/deposit.png'
import withdrawImg from '../../img/withdraw.png'

import { RootState } from '../../redux/store'
import { BalanceEnum, BalanceType, ExchangeTypeEnum } from '../../redux/types'
import { moneyDepositWithdrawThunk, setFeePercentThunk } from '../../redux/user/exchangeThunk'
import './Exchange.css'
import SulfPng from '../../img/sulf.png'
import IronPng from '../../img/iron.png'
import DiamondsPng from '../../img/diamonds.png'
import { useWindowSize } from '../hooks/useWindowSize'
import exchangeBackgroundImg from '../../img/exchange-background.png'
import exchangeSecondBackgroundImg from '../../img/exchange-second-background.png'
import exchangeImg from '../../img/exchange-title.png'
import exchangeCloseImg from '../../img/exchange-close.png'
import depositIconImg from '../../img/deposit-icon.png'
import withdrawIconImg from '../../img/withdroaw-icon.png'
import availableTextImg from '../../img/available-text.png'
import exchangeSubmitImg from '../../img/exchange-submit.png'
import exchangeBackForTokenImg from '../../img/exchange-back-for-token.png'
import withdrawPercentImg from '../../img/percent-bg.png'

type ExchangePropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}

const Exchange: FC<ExchangePropsType> = ({ active, setActive }) => {
  const [tokens, setTokens] = useState({
    sulf: 0,
    iron: 0,
    diamond: 0
  })
  const [exchangeType, setExchangeType] = useState('deposit')
  const dispatch = useDispatch()

  const userBalance = useSelector((state: RootState) => state.user.userBalance)
  const gameBalance = useSelector((state: RootState) => state.user.gameBalance)
  const feePercent = useSelector((state: RootState) => state.user.feePercent)
  const [width] = useWindowSize()
  const WIDTH_BREAKPOINT = 1300

  useEffect(() => {
    if (!active) {
      setExchangeType('deposit')
    }
  }, [active])

  const changeExchangeType = (type: string) => {
    if (exchangeType !== type) {
      setExchangeType(type)
      setTokens({
        sulf: 0,
        iron: 0,
        diamond: 0
      })
    }
  }

  const isExchangeType = (type: string) => exchangeType === type

  const tokenHandleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.currentTarget.value)
    const { name } = e.currentTarget

    const balance: BalanceType =
      exchangeType === 'deposit' ? userBalance : gameBalance

    const updatedValue = value > balance[name as BalanceEnum] ? balance[name as BalanceEnum] : value

    setTokens({ ...tokens, [name]: updatedValue < 0 ? 0 : updatedValue })
  }

  const submitExchange = () => {
    isExchangeType('deposit') ? deposit() : withdraw()
    setTokens({
      sulf: 0,
      iron: 0,
      diamond: 0
    })
  }

  const exchangeFormToken = (
    exchangeTypeForBalance: ExchangeTypeEnum,
    balanceType: BalanceEnum
  ) => {
    const balanceToUse = isExchangeType(exchangeTypeForBalance)
      ? userBalance[balanceType]
      : gameBalance[balanceType].toString()

    return balanceToUse
  }

  const deposit = () => {
    dispatch(moneyDepositWithdrawThunk(tokens, ExchangeTypeEnum.deposit))
  }

  const withdraw = () => {
    dispatch(moneyDepositWithdrawThunk(tokens, ExchangeTypeEnum.withdraw))
  }

  useEffect(() => {
    dispatch(setFeePercentThunk())
  }, [])

  return (
    <div
      className={active ? 'modal-wrapper active' : 'modal-wrapper'}
      onClick={() => setActive(false)}
    >
      <div
        className={active ? 'modal-container-exchange active' : 'modal-container-exchange'}
        onClick={(e) => e.stopPropagation()}
      >
        <div className='exchange-header'>
          <img className='exchange-background' src={exchangeBackgroundImg} alt='' />
          <img id='exchange-header' src={exchangeImg} alt='' />
          <img className='exchange-close' onClick={() => setActive(false)} src={exchangeCloseImg} alt='' />
          <img id='exchange-second-background' src={exchangeSecondBackgroundImg} alt='' />
          <img id='exchange-deposit-icon' src={depositIconImg} alt=''
               onClick={() => changeExchangeType('deposit')}
               className={
                 isExchangeType('deposit')
                   ? 'selected'
                   : ''
               } />
          <img id='exchange-withdraw-icon' src={withdrawIconImg} alt=''
               onClick={() => changeExchangeType('withdraw')}
               className={
                 isExchangeType('withdraw')
                   ? 'selected'
                   : ''
               } />
          <img id='available-text' src={availableTextImg} alt='' />
          <img id='sulfur-background-icon' src={exchangeBackForTokenImg} alt='' />
          <div id='sulfur-block'>
            <div className='exchange-image-block'>
              <img src={SulfPng} alt='' />
            </div>
            <div className='exchange-token-name-block'>
              Sulfur:
            </div>
            <div className='exchange-token-count-block'>
              {exchangeFormToken(ExchangeTypeEnum.deposit, BalanceEnum.sulf)}
            </div>
            <div className='exchange-token-input-block'>
              <input
                type='number'
                name={BalanceEnum.sulf}
                value={tokens.sulf}
                onChange={tokenHandleChange}
              />
            </div>
          </div>

          <img id='iron-background-icon' src={exchangeBackForTokenImg} alt='' />
          <div id='iron-block'>
            <div className='exchange-image-block'>
              <img src={IronPng} alt='' />
            </div>
            <div className='exchange-token-name-block'>
              Iron:
            </div>
            <div className='exchange-token-count-block'>
              {exchangeFormToken(ExchangeTypeEnum.deposit, BalanceEnum.iron)}
            </div>
            <div className='exchange-token-input-block'>
              <input
                type='number'
                name={BalanceEnum.iron}
                value={tokens.iron}
                onChange={tokenHandleChange}
              />
            </div>
          </div>

          <img id='diamonds-background-icon' src={exchangeBackForTokenImg} alt='' />
          <div id='diamonds-block'>
            <div className='exchange-image-block'>
              <img src={DiamondsPng} alt='' />
            </div>
            <div className='exchange-token-name-block'>
              Diamonds:
            </div>
            <div className='exchange-token-count-block'>
              {exchangeFormToken(ExchangeTypeEnum.deposit, BalanceEnum.diamond)}
            </div>
            <div className='exchange-token-input-block'>
              <input
                type='number'
                name={BalanceEnum.diamond}
                value={tokens.diamond}
                onChange={tokenHandleChange}
              />
            </div>
          </div>
          <img
            id='exchange-submit'
            src={exchangeSubmitImg}
            alt=''
            onClick={() => submitExchange()}
          />
        </div>
        <div>
        </div>
        {/*<div className='exchange-header'>*/}
        {/*  <div className='exchange-navbar'>*/}
        {/*    <div*/}
        {/*      onClick={() => changeExchangeType('deposit')}*/}
        {/*      className={*/}
        {/*        isExchangeType('deposit')*/}
        {/*          ? 'exchange-navbar--item deposit selected'*/}
        {/*          : 'exchange-navbar--item deposit'*/}
        {/*      }*/}
        {/*    >*/}
        {/*      <img src={depositImg} className='deposit-img' />*/}
        {/*    </div>*/}
        {/*    <div*/}
        {/*      onClick={() => changeExchangeType('withdraw')}*/}
        {/*      className={*/}
        {/*        isExchangeType('withdraw')*/}
        {/*          ? 'exchange-navbar--item selected'*/}
        {/*          : 'exchange-navbar--item'*/}
        {/*      }*/}
        {/*    >*/}
        {/*      <img src={withdrawImg} className='withdraw-img' />*/}
        {/*    </div>*/}
        {/*  </div>*/}
        {/*</div>*/}
        {/*<div className='exchange-form-container'>*/}
        {/*  <div className='tokens-form'>*/}
        {/*    <InputGroup className='mb-3'>*/}
        {/*      <InputGroup.Text className='exchange-form-token-number'>*/}
        {/*        <img className='token-exchange-img' src={SulfPng} alt='sulfur' />*/}
        {/*      </InputGroup.Text>*/}
        {/*      <FormControl*/}
        {/*        name={BalanceEnum.sulf}*/}
        {/*        onChange={tokenHandleChange}*/}
        {/*        value={tokens.sulf}*/}
        {/*        type='number'*/}
        {/*        aria-label='Sulfur amount'*/}
        {/*      />*/}
        {/*      <InputGroup.Text className='exchange-form-token-available'>*/}
        {/*        {exchangeFormToken(ExchangeTypeEnum.deposit, BalanceEnum.sulf)}*/}
        {/*      </InputGroup.Text>*/}
        {/*    </InputGroup>*/}

        {/*    <InputGroup className='mb-3'>*/}
        {/*      <InputGroup.Text className='exchange-form-token-number'>*/}
        {/*        <img className='token-exchange-img' src={IronPng} alt='sulfur' />*/}
        {/*      </InputGroup.Text>*/}
        {/*      <FormControl*/}
        {/*        name={BalanceEnum.iron}*/}
        {/*        onChange={tokenHandleChange}*/}
        {/*        value={tokens.iron}*/}
        {/*        type='number'*/}
        {/*        aria-label='Iron amount'*/}
        {/*      />*/}
        {/*      <InputGroup.Text className='exchange-form-token-available'>*/}
        {/*        {exchangeFormToken(ExchangeTypeEnum.deposit, BalanceEnum.iron)}*/}
        {/*      </InputGroup.Text>*/}
        {/*    </InputGroup>*/}

        {/*    <InputGroup className='mb-3'>*/}
        {/*      <InputGroup.Text className='exchange-form-token-number'>*/}
        {/*        <img className='token-exchange-img' src={DiamondsPng} alt='sulfur' />*/}
        {/*      </InputGroup.Text>*/}
        {/*      <FormControl*/}
        {/*        name={BalanceEnum.diamond}*/}
        {/*        onChange={tokenHandleChange}*/}
        {/*        value={tokens.diamond}*/}
        {/*        type='number'*/}
        {/*        aria-label='Diamond amount'*/}
        {/*      />*/}
        {/*      <InputGroup.Text className='exchange-form-token-available'>*/}
        {/*        {exchangeFormToken(ExchangeTypeEnum.deposit, BalanceEnum.diamond)}*/}
        {/*      </InputGroup.Text>*/}
        {/*    </InputGroup>*/}
        {/*  </div>*/}
        {/*  <p*/}
        {/*    className={*/}
        {/*      isExchangeType('withdraw')*/}
        {/*        ? 'echange-fee-percent'*/}
        {/*        : 'echange-fee-percent hide'*/}
        {/*    }*/}
        {/*  >*/}
        {/*    Fee:*/}
        {/*    {feePercent}*/}
        {/*  </p>*/}
        {/*  <div className='exchange-buttons-container'>*/}
        {/*    <img*/}
        {/*      src={submitImg}*/}
        {/*      onClick={() => submitExchange()}*/}
        {/*      className='exchange-button'*/}
        {/*    />*/}
        {/*  </div>*/}
        {/*</div>*/}
      </div>
    </div>
  )
}

export default Exchange
