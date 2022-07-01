import data from '../../data.json'
import { InventoryItemType } from '../types'

export const isUserCanUse = (discounts: any, item: InventoryItemType) => {
  switch (String(item?.template_id)) {
    case data.bonusesBurning: {
      return !discounts.burnProtect
    }
    case data.bonusesCraft5: {
      return discounts.craft <= 0.06
    }
    case data.bonusesCraft15: {
      return discounts.craft < 0.06
    }
    case data.bonusesCraft25: {
      return discounts.craft < 0.06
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