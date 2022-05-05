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

    return `${width > WIDTH_BREAKPOINT ? 'Available: ' : ''} ${balanceToUse}`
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
        className={active ? 'modal-container active' : 'modal-container'}
        onClick={(e) => e.stopPropagation()}
      >
        <div className='exchange-header'>
          <div className='exchange-navbar'>
            <div
              onClick={() => changeExchangeType('deposit')}
              className={
                isExchangeType('deposit')
                  ? 'exchange-navbar--item deposit selected'
                  : 'exchange-navbar--item deposit'
              }
            >
              <img src={depositImg} className='deposit-img' />
            </div>
            <div
              onClick={() => changeExchangeType('withdraw')}
              className={
                isExchangeType('withdraw')
                  ? 'exchange-navbar--item selected'
                  : 'exchange-navbar--item'
              }
            >
              <img src={withdrawImg} className='withdraw-img' />
            </div>
          </div>
        </div>
        <div className='exchange-form-container'>
          <div className='tokens-form'>
            <InputGroup className='mb-3'>
              <InputGroup.Text className='exchange-form-token-number'>
                <img className='token-exchange-img' src={SulfPng} alt='sulfur' />
              </InputGroup.Text>
              <FormControl
                name={BalanceEnum.sulf}
                onChange={tokenHandleChange}
                value={tokens.sulf}
                type='number'
                aria-label='Sulfur amount'
              />
              <InputGroup.Text className='exchange-form-token-available'>
                {exchangeFormToken(ExchangeTypeEnum.deposit, BalanceEnum.sulf)}
              </InputGroup.Text>
            </InputGroup>

            <InputGroup className='mb-3'>
              <InputGroup.Text className='exchange-form-token-number'>
                <img className='token-exchange-img' src={IronPng} alt='sulfur' />
              </InputGroup.Text>
              <FormControl
                name={BalanceEnum.iron}
                onChange={tokenHandleChange}
                value={tokens.iron}
                type='number'
                aria-label='Iron amount'
              />
              <InputGroup.Text className='exchange-form-token-available'>
                {exchangeFormToken(ExchangeTypeEnum.deposit, BalanceEnum.iron)}
              </InputGroup.Text>
            </InputGroup>

            <InputGroup className='mb-3'>
              <InputGroup.Text className='exchange-form-token-number'>
                <img className='token-exchange-img' src={DiamondsPng} alt='sulfur' />
              </InputGroup.Text>
              <FormControl
                name={BalanceEnum.diamond}
                onChange={tokenHandleChange}
                value={tokens.diamond}
                type='number'
                aria-label='Diamond amount'
              />
              <InputGroup.Text className='exchange-form-token-available'>
                {exchangeFormToken(ExchangeTypeEnum.deposit, BalanceEnum.diamond)}
              </InputGroup.Text>
            </InputGroup>
          </div>
          <p
            className={
              isExchangeType('withdraw')
                ? 'echange-fee-percent'
                : 'echange-fee-percent hide'
            }
          >
            Fee:
            {feePercent}
          </p>
          <div className='exchange-buttons-container'>
            <img
              src={submitImg}
              onClick={() => submitExchange()}
              className='exchange-button'
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Exchange
