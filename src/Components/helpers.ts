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
import craftEmeraldC from '../img/craft/common_emerald.png'
import craftEmeraldR from '../img/craft/rare_emerald.png'
import craftEmeraldE from '../img/craft/epic_emerald.png'
import craftRubyC from '../img/craft/common_ruby.png'
import craftRubyR from '../img/craft/rare_ruby.png'
import craftRubyE from '../img/craft/epic_ruby.png'
import craftSapphireC from '../img/craft/common_sapphire.png'
import craftSapphireR from '../img/craft/rare_sapphire.png'
import craftSapphireE from '../img/craft/epic_sapphire.png'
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
import inventoryTrolley from '../img/inventory/trolley.png'
import inventoryEmeraldC from '../img/inventory/common_emerald.png'
import inventoryRubyC from '../img/inventory/common_ruby.png'
import inventorySapphireC from '../img/inventory/common_sapphire.png'
import inventoryEmeraldR from '../img/inventory/rare_emerald.png'
import inventoryRubyR from '../img/inventory/rare_ruby.png'
import inventorySapphireR from '../img/inventory/rare_sapphire.png'
import inventoryEmeraldE from '../img/inventory/epic_emerald.png'
import inventoryRubyE from '../img/inventory/epic_ruby.png'
import inventorySapphireE from '../img/inventory/epic_sapphire.png'
import passImg from '../img/inventory/pass.png'
import membershipStone from '../img/member_stone.png'
import membershipGold from '../img/member_gold.png'
import membershipRuby from '../img/member_ruby.png'
import membershipEmerald from '../img/member_emerald.png'
import membershipDiamond from '../img/member_diamond.png'
import data from '../data.json'
import { calculateRepairCost, isUserHaveTokens } from './Mine/Mine'
import axios from 'axios'
import { chainsData } from './LoginChoose/helpers'
import burningImg from '../img/bonuses/burning.png'
import craft5Img from '../img/bonuses/craft-5.png'
import craft15Img from '../img/bonuses/craft-15.png'
import craft25Img from '../img/bonuses/craft-25.png'
import mine3Img from '../img/bonuses/mine-3day.png'
import mine7Img from '../img/bonuses/mine-7days.png'
import slot1Img from '../img/bonuses/slot_1.png'
import slotWoodImg from '../img/bonuses/slot-wood.png'
import SulfPng from '../img/sulf.png'
import IronPng from '../img/iron.png'
import EmeraldsPng from '../img/esme.png'
import RubiesPng from '../img/rub.png'
import SapphiresPng from '../img/sap.png'
import DiamondsPng from '../img/diamonds.png'
import LandCommonPng from '../img/lands/land-common.png'
import LandRarePng from '../img/lands/land-rare.png'
import LandMythicPng from '../img/lands/land-mythic.png'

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
  'MEMBERSHIP3': 'Receive ruby membership',
  'BOUNTY_WAX': 'Congratulation, you\'re the winner!'
}

export const getBalanceTypeFromArray = (tokensNumber: Array<string>): BalanceType => {
  let balance = {
    iron: 0,
    sulf: 0,
    diamond: 0,
    emerald: 0,
    ruby: 0,
    sapphire: 0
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
      case 'DWE':
        balance.emerald = tokenQuantity
        break
      case 'DWR':
        balance.ruby = tokenQuantity
        break
      case 'WSP':
        balance.sapphire = tokenQuantity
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

export const getUserMineResult = async (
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

  if (resultEnum == 'BOUNTY_WAX') {
    return await checkIsUserCanGetBountyWax().then(isUserCanGetBountyWax => {
      if (isUserCanGetBountyWax) {
        return riskyDangerousEnumDescription[resultEnum]
      } else {
        return riskyDangerousEnumDescription['Nothing']
      }
    })
  }
  return riskyDangerousEnumDescription[resultEnum]
}

const checkIsUserCanGetBountyWax = async () => {
  const index = Math.floor(Math.random() * chainsData.length)
  const response = await axios.post(chainsData[index].nodeUrl + data.apiGetTableRowsUrl, {
    'code': 'diggerswgame',
    'table': 'events',
    'scope': 'diggerswgame',
    'json': true,
    'index_position': '1',
    'key_type': 'name',
    'encode_type': '',
    'lower_bound': '',
    'upper_bound': '',
    'limit': 100,
    'reverse': false,
    'show_payer': false
  })
  const checkerData = response.data.rows

  return +checkerData[0]['winners_name'].length < +checkerData[0]['max_numb_win']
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
  switch (String(item.template_id)) {
    case data.inventoryBombC:
      return inventoryBombC
    case data.inventoryTrolley:
      return inventoryTrolley
    case data.inventoryPickC:
      return inventoryPickC
    case data.inventoryHammerR:
      return inventoryHammerR
    case data.inventoryHammerE:
      return inventoryHammerE
    case data.inventoryPickE:
      return inventoryPickE
    case data.inventoryPickR:
      return inventoryPickR
    case data.inventoryBombE:
      return inventoryBombE
    case data.inventoryBombR:
      return inventoryBombR
    case data.inventoryBombL:
      return inventoryBombL
    case data.inventoryHammerL:
      return inventoryHammerL
    case data.inventoryPickL:
      return inventoryPickL
    case data.membershipStone:
      return membershipStone
    case data.membershipGold:
      return membershipGold
    case data.membershipRuby:
      return membershipRuby
    case data.membershipEmerald:
      return membershipEmerald
    case data.membershipDiamond:
      return membershipDiamond
    case data.inventoryEmeraldC:
      return inventoryEmeraldC
    case data.inventoryEmeraldR:
      return inventoryEmeraldR
    case data.inventoryEmeraldE:
      return inventoryEmeraldE
    case data.inventoryRubyC:
      return inventoryRubyC
    case data.inventoryRubyR:
      return inventoryRubyR
    case data.inventoryRubyE:
      return inventoryRubyE
    case data.inventorySapphireC:
      return inventorySapphireC
    case data.inventorySapphireR:
      return inventorySapphireR
    case data.inventorySapphireE:
      return inventorySapphireE
    case data['land-template-id-common']:
      return LandCommonPng
    case data['land-template-id-rare']:
      return LandRarePng
    case data['land-template-id-mythic']:
      return LandMythicPng
    case data.pass:
      return passImg
  }
}

export const getCraftImages = (template: TemplateType) => {

  switch (`${template.template_id}`) {
    case data.craftBombC:
      return craftBombC
    case data.craftPickC:
      return craftPickC
    case data.craftHammerR:
      return craftHammerR
    case data.craftHammerE:
      return craftHammerE
    case data.craftPickE:
      return craftPickE
    case data.craftPickR:
      return craftPickR
    case data.craftBombE:
      return craftBombE
    case data.craftBombR:
      return craftBombR
    case data.craftSapphireC:
      return craftSapphireC
    case data.craftSapphireR:
      return craftSapphireR
    case data.craftSapphireE:
      return craftSapphireE
    case data.craftRubyC:
      return craftRubyC
    case data.craftRubyR:
      return craftRubyR
    case data.craftRubyE:
      return craftRubyE
    case data.craftEmeraldC:
      return craftEmeraldC
    case data.craftEmeraldR:
      return craftEmeraldR
    case data.craftEmeraldE:
      return craftEmeraldE
  }
}

export const getBonusesImages = (item: InventoryItemType | null) => {
  switch (String(item?.template_id)) {
    case data.bonusesBurning:
      return burningImg
    case data.bonusesCraft5:
      return craft5Img
    case data.bonusesCraft15:
      return craft15Img
    case data.bonusesCraft25:
      return craft25Img
    case data.bonusesMining3:
      return mine3Img
    case data.bonusesMining7:
      return mine7Img
    case data.bonusesAdditionalSlot:
      return slot1Img
    default:
      return slotWoodImg
  }
}

export const getAuthData = (userData: UserDataType) => {
  if (userData.loginType === 'wax') {
    return {
      actor: userData.waxSession.userAccount,
      permission: 'active'
    }
  } else {
    return userData.anchorSession.auth
  }
}

export const getAvailableListToMine = (stakedList: any) => {
  return stakedList.filter((item: any) => {
    const itemTime = +item?.nextMine
    const currentTime = Date.now()
    return (currentTime - itemTime) > 0 && item.mineable && item.durability
  }).map((item: any) => item.id)
}

export const getAvailableToRepair = (stakedList: Array<InventoryItemType>,
                                     templates: Array<TemplateType>,
                                     gameBalance: BalanceType) => {
  let userWillSpend = {
    'sulf': 0,
    'iron': 0,
    'diamond': 0
  }

  return stakedList.filter((item: any) => {
    const template = templates.find(temp => temp.template_id == item.template_id)
    const currentItemRepairCost = calculateRepairCost(template, item)
    if (!currentItemRepairCost) return false
    const testGameBalance: BalanceType = {
      ['sulf']: gameBalance.sulf - currentItemRepairCost.sulf,
      ['iron']: gameBalance.iron - currentItemRepairCost.iron,
      ['diamond']: gameBalance.diamond - currentItemRepairCost.diamond,
      ['ruby']: gameBalance.ruby - currentItemRepairCost.ruby,
      ['sapphire']: gameBalance.sapphire - currentItemRepairCost.sapphire,
      ['emerald']: gameBalance.emerald - currentItemRepairCost.emerald
    }
    const isUserHaveEnoughTokens = isUserHaveTokens(currentItemRepairCost, testGameBalance)
    if (isUserHaveEnoughTokens) {
      userWillSpend = {
        ['sulf']: userWillSpend.sulf + currentItemRepairCost.sulf,
        ['iron']: userWillSpend.iron + currentItemRepairCost.iron,
        ['diamond']: userWillSpend.diamond + currentItemRepairCost.diamond
      }
    }
    return item.durability < (template?.init_durability || 0) && isUserHaveEnoughTokens
  })
}

export const getIsShowRepairAll = (stakedList: Array<InventoryItemType>,
                                   templates: Array<TemplateType>,
                                   gameBalance: BalanceType) => {

  return stakedList.filter((item: any) => {
    const template = templates.find(temp => temp.template_id == item.template_id)
    const currentItemRepairCost = calculateRepairCost(template, item)
    if (!currentItemRepairCost) return false

    const isUserHaveEnoughTokens = isUserHaveTokens(currentItemRepairCost, gameBalance)

    return item.durability < (template?.init_durability || 0) && isUserHaveEnoughTokens
  })
}

// type: sulf/iron/emerald/ruby/sapphire
export const getTokenImage = (type: string) => {
  return type === 'sulf' ? SulfPng :
    type === 'iron' ? IronPng :
      type === 'emerald' ? EmeraldsPng :
        type === 'ruby' ? RubiesPng :
          type === 'sapphire' ? SapphiresPng : DiamondsPng
}

export const getTokenName = (type: string) => {
  switch (type) {
    case 'sulf':
      return 'Sulfur'
    case 'iron':
      return 'Sulfur'
    case 'diamond':
      return 'Diamond'
    case 'emerald':
      return 'Emerald'
    case 'ruby':
      return 'Ruby'
    case 'sapphire':
      return 'Sapphire'
    default:
      return 'Unknown'
  }
}