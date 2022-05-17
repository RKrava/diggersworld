import { InventoryItemType, riskyAndDangerousMineEnum, TemplateType, UserDataType } from './types'
import { BalanceType } from '../redux/types'
import craftBombC from '../img/craft/bomb_common.png'
import craftBombE from '../img/craft/bomb_epic.png'
import craftBombR from '../img/craft/bomb_rare.png'
import craftHammerE from '../img/craft/hammer_epic.png'
import craftHammerR from '../img/craft/hammer_rare.png'
import craftPickC from '../img/craft/pick_common.png'
import craftPickE from '../img/craft/pick_epic.png'
import craftPickR from '../img/craft/pick_rare.png'
import inventoryBombC from '../img/inventory/bomb_common.png'
import inventoryBombR from '../img/inventory/bomb_rare.png'
import inventoryBombE from '../img/inventory/bomb_epic.png'
import inventoryBombL from '../img/inventory/bomb_leg.png'
import inventoryPickC from '../img/inventory/pick_common.png'
import inventoryPickR from '../img/inventory/pick_rare.png'
import inventoryPickE from '../img/inventory/pick_epic.png'
import inventoryPickL from '../img/inventory/pick_leg.png'
import inventoryHammerR from '../img/inventory/hammer_rare.png'
import inventoryHammerE from '../img/inventory/hammer_epic.png'
import inventoryHammerL from '../img/inventory/hammer_leg.png'
import membershipStone from '../img/member_stone.png'
import membershipGold from '../img/member_gold.png'
import membershipRuby from '../img/member_ruby.png'

export const riskyDangerousEnumDescription: { [key: string]: string } = {
  'BURN': 'Something goes wrong, tool is burned.',
  'UPGRADE': 'Hoorah, you tool reach new level!',
  'BREAK': 'Hmmm! Durability lost...',
  'BREAK_RECEIVE': 'Hmmm! Durability lost but you take resources.',
  'RECEIVE_M': 'You received some resources!',
  'RECEIVE_2M': 'You receive some resources!',
  'RECEIVE_4M': 'You have received tokens*4 without durability', // Skip this!!!
  'RECEIVE_FD': 'You received resources for full durability',
  'Nothing': 'Hmmm! Something goes.. goes...',
  'MEMBERSHIP1': 'Receive stone membership',
  'MEMBERSHIP2': 'Receive gold membership',
  'MEMBERSHIP3': 'Receive ruby membership'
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

export const getInventoryImg = (item: InventoryItemType) => {
  if (!item) return ''
  switch (item.template_id) {
    case '513145':
      return inventoryBombC
    case '513150':
      return inventoryPickC
    case '513154':
      return inventoryHammerR
    case '513155':
      return inventoryHammerE
    case '513152':
      return inventoryPickE
    case '513151':
      return inventoryPickR
    case '513147':
      return inventoryBombE
    case '513146':
      return inventoryBombR
    case '513148':
      return inventoryBombL
    case '513156':
      return inventoryHammerL
    case '513153':
      return inventoryPickL
    case '513157':
      return membershipStone
    case '513158':
      return membershipGold
    case '513159':
      return membershipRuby

  }
}

export const getCraftImages = (template: TemplateType) => {

  switch (`${template.template_id}`) {
    case '403093':
      return craftBombC
    case '403095':
      return craftPickC
    case '403096':
      return craftHammerR
    case '403097':
      return craftHammerE
    case '403098':
      return craftPickE
    case '403099':
      return craftPickR
    case '403102':
      return craftBombE
    case '403104':
      return craftBombR
  }
}

export const getAuthData = (userData : UserDataType) => {
  if (userData.loginType === 'wax') {
    return {
      actor: userData.waxSession.userAccount,
      permission: 'active',
    }
  }
  else {
    return userData.anchorSession.auth
  }
}