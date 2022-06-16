import data from '../data.json'
import { setExpeditionData, setFeePercent, setMessage, updateUserBot, updateUserDiscounts } from './user/userSlice'
import { MessageEnum } from './types'
import { setFeePercentThunk } from './user/exchangeThunk'

export const getAxiosRequestData = (tableName: string) => {
  return {
    'code': data.game_account,
    'table': tableName,
    'scope': data.game_account,
    'json': true,
    'index_position': '1',
    'key_type': '',
    'encode_type': '',
    'lower_bound': '',
    'upper_bound': '',
    'limit': 100,
    'reverse': false,
    'show_payer': false
  }
}

export const checkIsUserBot = (list: Array<{ account: string, withdrawal_fee: string | number }>, accountName: string) => {
  return list.find(item => item.account === accountName)
}

export const mainCheckForUserBot = (botsArray: any, dataToCheck: any, dispatch: any) => {
  const botMessage = 'We detected you as a bot. Your withdrawal fee increase to 50%.'

  const isUserBot = checkIsUserBot(botsArray, dataToCheck)
  if (isUserBot) {
    dispatch(updateUserBot(!!isUserBot))
    dispatch(setFeePercent(+isUserBot.withdrawal_fee))
    dispatch(setMessage({ type: MessageEnum.error, text: botMessage }))
  } else {
    dispatch(setFeePercentThunk())
  }
}

export const checkUserWinnersPrivileges = (winnersArray: any,
                                           accountName: string,
                                           dispatch: any,
                                           previousDiscounts: {
                                             craft: number,
                                             fee: number,
                                             mine: number,
                                             bonusSlot: boolean,
                                             burnProtect: boolean,
                                             mineType: string
                                           }) => {
  const winner = winnersArray.find((item: any) => item.account == accountName) || {}
  if (Object.keys(winner).length) {
    let craft = winner.craft_reduction ? (winner.craft_reduction / 100) : 0

    if (winner.craft_next_discount) {
      craft += (winner.craft_next_discount / 100)
    }

    const additionalSlot = !!winner.bonus_slots
    const burnProtect = !!winner.burn_protect

    let mine = winner.mining_bonus ? (winner.mining_bonus / 100) : previousDiscounts.mine
    let mineType = winner.mining_type ? winner.mining_type : ''

    if (Date.now() > winner.mining_time_end * 1000) {
      mine = 0
      mineType = ''
    }

    dispatch(updateUserDiscounts({
      ...previousDiscounts,
      craft,
      mine,
      bonusSlot: additionalSlot,
      burnProtect,
      mineType
    }))
  }
}

export const checkUserExpedition = (expeditionData: any, accountName: string, dispatch: any) => {
  const user = expeditionData.find((item: any) => item.owner == accountName)
  if (!user) return
  let payload = {
    asset_id: user.asset_id,
    next_action_time: user.next_action_time,
    build_counter: user.build_counter,
    journey_type: user.journey_type,
    push_counter: user.push_counter
  }
  dispatch(setExpeditionData(payload))
}