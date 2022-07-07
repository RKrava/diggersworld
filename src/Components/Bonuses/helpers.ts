import data from '../../data.json'
import { InventoryItemType } from '../types'
import { CheckersApi } from '../../api/checkers.api'

export const isUserCanUse = (discounts: any, item: InventoryItemType, accountName: string) => {
  switch (String(item?.template_id)) {
    case data.bonusesBurning: {
      return !discounts.burnProtect
    }
    case data.bonusesCraft5: {
      return CheckersApi.checkWinners().then((winnersArray) => {
        const winner = winnersArray.find((itemWinner: any) => itemWinner.account == accountName) || {}
        let craft = winner?.craft_reduction ? (winner?.craft_reduction / 100) : 0

        return discounts.craft <= 0.06 + craft
      })
    }
    case data.bonusesCraft15: {
      return CheckersApi.checkWinners().then((winnersArray) => {
        const winner = winnersArray.find((itemWinner: any) => itemWinner.account == accountName) || {}
        let craft = winner?.craft_reduction ? (winner?.craft_reduction / 100) : 0

        return discounts.craft < 0.11 + craft
      })
    }
    case data.bonusesCraft25: {
      return CheckersApi.checkWinners().then((winnersArray) => {
        const winner = winnersArray.find((itemWinner: any) => itemWinner.account == accountName) || {}
        let craft = winner?.craft_reduction ? (winner?.craft_reduction / 100) : 0

        return discounts.craft < 0.11 + craft
      })
    }
    case data.bonusesMining3: {
      return !(!!discounts.mineType)
    }
    case data.bonusesMining7: {
      return !(!!discounts.mineType)
    }
    case data.bonusesAdditionalSlot: {
      // return !discounts.bonusSlot
      return true
    }
    default:
      return false
  }
}