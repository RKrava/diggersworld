import { BalanceEnum, BalanceType } from '../../redux/types'

const TOKEN_SYMBOLS: Array<[BalanceEnum, string]> = [
  [BalanceEnum.sulf, 'DWS'],
  [BalanceEnum.iron, 'DWI'],
  [BalanceEnum.diamond, 'DWD'],
  [BalanceEnum.emerald, 'DWE'],
  [BalanceEnum.ruby, 'DWR'],
  [BalanceEnum.sapphire, 'DWSP']
]

export const getTokenQuantities = (tokens: BalanceType): Array<string> => TOKEN_SYMBOLS
  .filter(([token]) => tokens[token] > 0)
  .map(([token, symbol]) => `${tokens[token].toFixed(4)} ${symbol}`)
