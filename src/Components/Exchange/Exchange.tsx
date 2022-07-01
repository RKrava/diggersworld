import React, { FC, useEffect, useState } from 'react'
import { FormControl, InputGroup } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'

import { RootState } from '../../redux/store'
import { BalanceEnum, BalanceType, ExchangeTypeEnum } from '../../redux/types'
import { moneyDepositWithdrawThunk, setFeePercentThunk } from '../../redux/user/exchangeThunk'
import './Exchange.css'
import SulfPng from '../../img/sulf.png'
import IronPng from '../../img/iron.png'
import DiamondsPng from '../../img/diamonds.png'
import exchangeBackgroundImg from '../../img/exchange-background.png'
import exchangeSecondBackgroundImg from '../../img/exchange-second-background.png'
import exchangeImg from '../../img/exchange-title.png'
import exchangeCloseImg from '../../img/exchange-close.png'
import depositIconImg from '../../img/deposit-icon.png'
import withdrawIconImg from '../../img/withdroaw-icon.png'
import availableTextImg from '../../img/available-text.png'
import exchangeSubmitImg from '../../img/exchange-submit.png'
import exchangeBackForTokenImg from '../../img/exchange-back-for-token.png'
import feeBgImg from '../../img/exchange/fee-bg.png'
import feeTextImg from '../../img/exchange/fee.png'
import ropeImg from '../../img/exchange/rope.png'
import data from '../../data.json'
import EmeraldsPng from '../../img/esme.png'
import RubiesPng from '../../img/rub.png'
import SapphiresPng from '../../img/sap.png'

type ExchangePropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}

const Exchange: FC<ExchangePropsType> = ({ active, setActive }) => {
  const [tokens, setTokens] = useState({
    sulf: 0,
    iron: 0,
    diamond: 0,
    emerald: 0,
    ruby: 0,
    sapphire: 0
  })
  const [exchangeType, setExchangeType] = useState('deposit')
  const dispatch = useDispatch()

  const userBalance = useSelector((state: RootState) => state.user.userBalance)
  const membership = useSelector((state: RootState) => state.user.membership)
  const gameBalance = useSelector((state: RootState) => state.user.gameBalance)
  const feePercent = useSelector((state: RootState) => state.user.feePercent)
  const userMemberships = {
    [data.membershipStone]: 0.5,
    [data.membershipGold]: 1,
    [data.membershipRuby]: 2,
    [data.membershipEmerald]: 4,
    [data.membershipDiamond]: 10,
    'none': 0
  }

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
        diamond: 0,
        emerald: 0,
        ruby: 0,
        sapphire: 0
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
      diamond: 0,
      emerald: 0,
      ruby: 0,
      sapphire: 0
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

          <div>
            <img id='sulfur-background-icon' src={exchangeBackForTokenImg} alt='' />

            <div id='sulfur-block'>
              <a target='_blank' href='https://wax.alcor.exchange/trade/DWS-diggerstoken_WAX-eosio.token'
                 rel='noreferrer'>
                <img id='sulfur-image' className='exchange-token-img' src={SulfPng} alt='' />
                <span id='sulfur-name' className='exchange-token-name'>
              Sulfur:
            </span>
              </a>

              <span id='sulfur-token-count' className='exchange-token-count'>
              {exchangeFormToken(ExchangeTypeEnum.deposit, BalanceEnum.sulf)}
            </span>
              <input
                id='sulfur-token-input'
                className='exchange-token-input'
                type='number'
                name={BalanceEnum.sulf}
                value={tokens.sulf}
                onChange={tokenHandleChange}
              />
            </div>

            <img id='iron-background-icon' src={exchangeBackForTokenImg} alt='' />
            <div>
              <a target='_blank' href='https://wax.alcor.exchange/trade/DWI-diggerstoken_WAX-eosio.token'
                 rel='noreferrer'>
                <img id='iron-image' className='exchange-token-img' src={IronPng} alt='' />
                <span id='iron-name' className='exchange-token-name'>
              Iron:
            </span>
              </a>

              <span id='iron-token-count' className='exchange-token-count'>
              {exchangeFormToken(ExchangeTypeEnum.deposit, BalanceEnum.iron)}
            </span>
              <input
                id='iron-token-input'
                className='exchange-token-input'
                type='number'
                name={BalanceEnum.iron}
                value={tokens.iron}
                onChange={tokenHandleChange}
              />
            </div>

            <img id='diamonds-background-icon' src={exchangeBackForTokenImg} alt='' />
            <div>
              <a target='_blank' href='https://wax.alcor.exchange/trade/DWD-diggerstoken_WAX-eosio.token'
                 rel='noreferrer'>
                <img id='diamonds-image' className='exchange-token-img' src={DiamondsPng} alt='' />
                <span id='diamonds-name' className='exchange-token-name'>
              Diamonds:
            </span>
              </a>

              <span id='diamonds-token-count' className='exchange-token-count'>
              {exchangeFormToken(ExchangeTypeEnum.deposit, BalanceEnum.diamond)}
            </span>
              <input
                id='diamonds-token-input'
                className='exchange-token-input'
                type='number'
                name={BalanceEnum.diamond}
                value={tokens.diamond}
                onChange={tokenHandleChange}
              />
            </div>

            <img id='emeralds-background-icon' src={exchangeBackForTokenImg} alt='' />
            <div>
              <a target='_blank' href='https://wax.alcor.exchange/trade/DWE-diggerstoken_WAX-eosio.token'
                 rel='noreferrer'>
                <img id='emeralds-image' className='exchange-token-img' src={EmeraldsPng} alt='' />
                <span id='emeralds-name' className='exchange-token-name'>
              Emeralds:
            </span>
              </a>

              <span id='emeralds-token-count' className='exchange-token-count'>
              {exchangeFormToken(ExchangeTypeEnum.deposit, BalanceEnum.emerald)}
            </span>
              <input
                id='emeralds-token-input'
                className='exchange-token-input'
                type='number'
                name={BalanceEnum.emerald}
                value={tokens.emerald}
                onChange={tokenHandleChange}
              />
            </div>

            <img id='rubies-background-icon' src={exchangeBackForTokenImg} alt='' />
            <div>
              <a target='_blank' href='https://wax.alcor.exchange/trade/DWR-diggerstoken_WAX-eosio.token'
                 rel='noreferrer'>
                <img id='ruby-image' className='exchange-token-img' src={RubiesPng} alt='' />
                <span id='ruby-name' className='exchange-token-name'>
              Rubies:
            </span>
              </a>

              <span id='ruby-token-count' className='exchange-token-count'>
              {exchangeFormToken(ExchangeTypeEnum.deposit, BalanceEnum.ruby)}
            </span>
              <input
                id='ruby-token-input'
                className='exchange-token-input'
                type='number'
                name={BalanceEnum.ruby}
                value={tokens.ruby}
                onChange={tokenHandleChange}
              />
            </div>

            <img id='sapphires-background-icon' src={exchangeBackForTokenImg} alt='' />
            <div>
              <a target='_blank' href='https://wax.alcor.exchange/trade/DWSP-diggerstoken_WAX-eosio.token'
                 rel='noreferrer'>
                <img id='sapphire-image' className='exchange-token-img' src={SapphiresPng} alt='' />
                <span id='sapphire-name' className='exchange-token-name'>
              Sapphires:
            </span>
              </a>

              <span id='sapphire-token-count' className='exchange-token-count'>
              {exchangeFormToken(ExchangeTypeEnum.deposit, BalanceEnum.sapphire)}
            </span>
              <input
                id='sapphire-token-input'
                className='exchange-token-input'
                type='number'
                name={BalanceEnum.sapphire}
                value={tokens.sapphire}
                onChange={tokenHandleChange}
              />
            </div>

          </div>

          {exchangeType === 'withdraw' && (
            <>
              <img id='exchange-fee-bg' src={feeBgImg} alt='' />
              <img id='exchange-fee-text' src={feeTextImg} alt='' />
              <img id='exchange-withdraw-rope' src={ropeImg} alt='' />
              <span id='exchange-withdraw-fee'>
                {feePercent - +userMemberships[membership?.tempId as string || 'none']}%
              </span>
            </>
          )}
          <img
            id='exchange-submit'
            src={exchangeSubmitImg}
            alt=''
            onClick={() => submitExchange()}
          />
        </div>
      </div>
    </div>
  )
}

export default Exchange
