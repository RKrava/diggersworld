import { InventoryItemType, riskyAndDangerousMineEnum } from './types'
import { BalanceType } from '../redux/types'

const riskyDangerousEnumDescription: { [key: string]: string } = {
  'BURN': 'The tool has been burned',
  'UPGRADE': 'The tool has been upgraded',
  'BREAK': 'The tool has lost all durability',
  'BREAK_RECEIVE': 'The tool has lost all durability and you have received tokens for all durability',
  'RECEIVE_M': 'You have received tokens without durability',
  'RECEIVE_2M': 'You have received tokens*2 without durability',
  'RECEIVE_4M': 'You have received tokens*4 without durability',
  'RECEIVE_FD': 'You have received tokens for full durability',
  'Nothing': 'Nothing happened',
  'MEMBERSHIP1': '',
  'MEMBERSHIP2': '',
  'MEMBERSHIP3': ''
}

export const getBalanceTypeFromArray = (tokensNumber: Array<string>): BalanceType => {
  let balance = {
    iron: 0,
    sulf: 0,
    diamond: 0
  }

  tokensNumber.forEach(tn => {
    const tokenType = tn.substring(tn.length - 3, tn.length)
    const tokenQuantity = parseFloat(tn.substring(0, tn.length - 4))
    switch (tokenType) {
      case 'DWD':
        balance.diamond = tokenQuantity
        break
      case 'DWI':
        balance.iron = tokenQuantity
        break
      case 'DWS':
        balance.sulf = tokenQuantity
        break
      default:
        break
    }
  })
  return balance
}


export const helperSetSelected = (list: Array<InventoryItemType>, id: string): Array<InventoryItemType> => {
  return list.map((item: InventoryItemType) => {
    if (item.id === id) {
      return { ...item, selected: !item.selected }
    }
    if (item.selected) {
      return { ...item, selected: false }
    }
    return item
  })
}

export const formatTime = (time: number) => {
  return String(time).padStart(2, '0')
}

export const getUserMineResult = (
  enumArray: Array<number>,
  valuesForEnum: Array<number>,
  userValue: number) => {
  const diapasonArray = [0]
  valuesForEnum.forEach((value, index) => {
    diapasonArray.push(diapasonArray[index] + value)
  })
  const myIndex = diapasonArray.findIndex(indexValue => indexValue === diapasonArray.filter((testss, index) =>
    (testss <= userValue && userValue <= diapasonArray[index + 1])
  )[0])
  const resultEnum = riskyAndDangerousMineEnum[enumArray[myIndex]] as string

  return riskyDangerousEnumDescription[resultEnum]
}
export const getBalanceString = (balance: BalanceType | undefined): string => {
  let resultString = ''
  if (balance?.sulf != 0) {
    resultString = resultString.concat(balance?.sulf.toString() + 'DWS ')
  }
  if (balance?.iron != 0) {
    resultString = resultString.concat(balance?.iron.toString() + 'DWI ')
  }
  if (balance?.diamond != 0) {
    resultString = resultString.concat(balance?.diamond.toString() + 'DWD ')
  }

  return resultString
}

export const getStringFromUpperCase = (message: string) => (message?.slice(0, 1).toUpperCase() as string + message?.slice(1))