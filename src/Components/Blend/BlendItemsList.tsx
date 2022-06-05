import React, { FC } from 'react'
import { InventoryItemType } from '../types'
import BlendItem from './BlendItem'
import BlendItemSocket from './BlendItemSocket'
import './blend.css'

type BlendItemsListPropsType = {
  items: Array<InventoryItemType>
  setSelected: (id: string) => void
  selectedItems: Array<InventoryItemType>
}

const BlendItemsList: FC<BlendItemsListPropsType> = ({ items, setSelected, selectedItems }) => {
  let sockets = []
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
        'blend-container-list blend-unstaked-list'
      }
    >
      {
        items.map((item: any) => {
          return (
            <BlendItem
              item={item}
              selectedItems={selectedItems}
              key={item.id}
              setSelected={setSelected}
            />
          )
        })
      }
      {
        sockets.map((item: any) => {
          return (
            <BlendItemSocket key={item} />
          )
        })
      }
    </div>
  )
}

export default BlendItemsList
