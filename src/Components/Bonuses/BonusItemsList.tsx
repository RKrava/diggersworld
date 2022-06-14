import React, { FC } from 'react'
import { InventoryItemType } from '../types'
import BonusItem from './BonusItem'
import BonusItemSocket from './BonusItemSocket'
import './bonuses.css'

type BonusItemsListPropsType = {
  items: Array<InventoryItemType>
  setSelected: (id: number) => void
  selectedItem: InventoryItemType | null
}

const BonusItemsList: FC<BonusItemsListPropsType> = ({ items, setSelected, selectedItem }) => {
  const sockets = []
  let socketsNumber = items.length % 3 === 0 ? 0 : 3 - (items.length % 3)

  if (items.length + socketsNumber < 9) {
    socketsNumber = 9 - items.length
  }

  for (let i = 0; i < socketsNumber; i++) {
    sockets.push(i)
  }

  return (
    <div
      className={
        'bonus-container-list bonus-unstaked-list'
      }
    >
      {
        items.map((item: any) => {
          return (
            <BonusItem
              item={item}
              selectedItem={selectedItem}
              key={item.id}
              setSelected={setSelected}
            />
          )
        })
      }
      {
        sockets.map((item: any) => {
          return (
            <BonusItemSocket key={item} />
          )
        })
      }
    </div>
  )
}

export default BonusItemsList
