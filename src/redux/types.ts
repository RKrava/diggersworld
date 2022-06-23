export type BalanceType = {
  [key in BalanceEnum]: number
}

export type ToolConfig = {
  repair_cost: BalanceType,
  rewards: BalanceType,
  template_name: string,
  type: string
}

export enum BalanceEnum {
  iron = 'iron',
  sulf = 'sulf',
  diamond = 'diamond',
  emerald = 'emerald',
  ruby = 'ruby',
  sapphire = 'sapphire'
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

export type ErrorRiskyDangerousItem = {
  asset_id: string,
  dangerous_m: number,
  random_number: number,
  risky_m: number
}
