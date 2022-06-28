import { BalanceType } from '../../redux/types'
import SulfPng from '../../img/sulf.png'
import IronPng from '../../img/iron.png'
import DiamondsPng from '../../img/diamonds.png'
import React from 'react'
import { InventoryItemType } from '../types'

export const createStringWithImg = (balance: BalanceType | undefined) => {
  if (balance) {
    let currentRow = 0
    return Object.entries(balance).map(entry => {
      if (entry[1] != 0) {
        currentRow += 1
        return (
          <React.Fragment key={entry.toLocaleString()}>
            <img
              id={`mine-repair-cost-token-${currentRow}`}
              src={entry[0] === 'sulf' ? SulfPng :
                entry[0] === 'iron' ? IronPng : DiamondsPng}
              alt='' />
            <span
              id={`mine-repair-cost-token-count-${currentRow}`}>
              {entry[1]}
             </span>
          </React.Fragment>
        )
      }
      return null
    })
  }
  return null
}

export const getHoursCount = (item: InventoryItemType, userCount: number) => {
  const itemTime = new Date(item?.nextMine).getTime()
  const currentTime = Date.now()
  const timeToReturn = (currentTime - itemTime) / 3600000
  if (Math.floor(timeToReturn) < 0) return 0
  if (timeToReturn > 0 && timeToReturn < 1) return 1
  if (Math.ceil(timeToReturn) > userCount) return userCount
  return Math.ceil(timeToReturn)
}

export const allAreNull = (arr: any) => {
  return arr.every((element: any) => element === null)
}