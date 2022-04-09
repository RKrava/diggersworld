import { BalanceEnum } from 'enums/balance.enum'

export type BalanceType = {
  [key in BalanceEnum]: number
}
