import React, { FC, useEffect, useState } from 'react'
import { Button, FormControl, InputGroup } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'

import { RootState } from '../../redux/store'
import { BalanceEnum, BalanceType, ExchangeTypeEnum } from '../../redux/types'
import {
  moneyDepositWithdrawThunk,
  setFeePercentThunk
} from '../../redux/user/exchangeThunk'
import './Exchange.css'

type ExchangePropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}

const Exchange: FC<ExchangePropsType> = ({ active, setActive }) => {
  const [tokens, setTokens] = useState({
    sulf: 0,
    iron: 0,
    oil: 0
  })
  const [exchangeType, setExchangeType] = useState('deposit')
  const dispatch = useDispatch()

  const userBalance = useSelector((state: RootState) => state.user.userBalance)
  const gameBalance = useSelector((state: RootState) => state.user.gameBalance)
  const feePercent = useSelector((state: RootState) => state.user.feePercent)

  const changeExchangeType = (type: string) => {
    if (exchangeType !== type) {
      setExchangeType(type)
      setTokens({
        sulf: 0,
        iron: 0,
        oil: 0,
      })
    }
  }

  const isExchangeType = (type: string) => exchangeType === type

  const tokenHandleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.currentTarget.value)
    const { name } = e.currentTarget

    const balance: BalanceType =
      exchangeType === 'deposit' ? userBalance : gameBalance

    const updatedValue = value > balance[name as BalanceEnum] ?? value

    setTokens({ ...tokens, [name]: updatedValue })
  }

  const submitExchange = () => {
    isExchangeType('deposit') ? deposit() : withdraw()
  }

  const exchangeFormToken = (
    exchangeTypeForBalance: ExchangeTypeEnum,
    balanceType: BalanceEnum
  ) => {
    const balanceToUse = isExchangeType(exchangeTypeForBalance)
      ? userBalance[balanceType]
      : gameBalance[balanceType].toString()

    return `Available: ${balanceToUse}`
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
        <div className="exchange-header">
          <div className="exchange-navbar">
            <div
              onClick={() => changeExchangeType('deposit')}
              className={
                isExchangeType('deposit')
                  ? 'exchange-navbar--item deposit selected'
                  : 'exchange-navbar--item deposit'
              }
            >
              Deposit
            </div>
            <div
              onClick={() => changeExchangeType('withdraw')}
              className={
                isExchangeType('withdraw')
                  ? 'exchange-navbar--item selected'
                  : 'exchange-navbar--item'
              }
            >
              Withdraw
            </div>
          </div>
        </div>
        <div className="exchange-form-container">
          <div className="tokens-form">
            <InputGroup className="mb-3">
              <InputGroup.Text className="exchange-form-token-number">
                Sulfur
              </InputGroup.Text>
              <FormControl
                name={BalanceEnum.sulf}
                onChange={tokenHandleChange}
                value={tokens.sulf}
                type="number"
                aria-label="Sulfur amount"
              />
              <InputGroup.Text className="exchange-form-token-available">
                {exchangeFormToken(ExchangeTypeEnum.deposit, BalanceEnum.sulf)}
              </InputGroup.Text>
            </InputGroup>

            <InputGroup className="mb-3">
              <InputGroup.Text className="exchange-form-token-number">
                Iron
              </InputGroup.Text>
              <FormControl
                name={BalanceEnum.iron}
                onChange={tokenHandleChange}
                value={tokens.iron}
                type="number"
                aria-label="Iron amount"
              />
              <InputGroup.Text className="exchange-form-token-available">
                {exchangeFormToken(ExchangeTypeEnum.deposit, BalanceEnum.iron)}
              </InputGroup.Text>
            </InputGroup>

            <InputGroup className="mb-3">
              <InputGroup.Text className="exchange-form-token-number">
                Oil
              </InputGroup.Text>
              <FormControl
                name={BalanceEnum.oil}
                onChange={tokenHandleChange}
                value={tokens.oil}
                type="number"
                aria-label="Oil amount"
              />
              <InputGroup.Text className="exchange-form-token-available">
                {exchangeFormToken(ExchangeTypeEnum.deposit, BalanceEnum.oil)}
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
            Percent:
            {feePercent}
          </p>
          <div className="exchange-buttons-container">
            <Button
              onClick={() => submitExchange()}
              className="exchange-button"
              variant="primary"
            >
              Submit
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Exchange
