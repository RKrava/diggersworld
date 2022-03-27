export type BalanceType = {
  [key in BalanceEnum]: number
}

export enum BalanceEnum {
  iron = 'iron',
  sulf = 'sulf',
  oil = 'oil'
}

export enum ExchangeTypeEnum {
  deposit = 'deposit',
  withdraw = 'withdraw'
}

export enum MessageEnum {
  error = 'error',
  warning = 'warn',
  info = 'info',
  success = 'success',
  noType = 'no-type'
}