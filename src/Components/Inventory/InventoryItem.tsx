import './Inventory.css'
import React, { FC } from 'react'
import { InventoryItemType } from '../types'
import { getInventoryImg } from '../helpers'

type InventoryItemPropsType = {
  item: InventoryItemType
  type: string
  setSelected: (id: string, type: string) => void
  selectedItem: InventoryItemType | null
}

const InventoryItem: FC<InventoryItemPropsType> = ({ item, setSelected, type, selectedItem }) => {
  return (

    <div
      key={`inventory ${item.id}`}
      className={
        item.id === selectedItem?.id ? 'inventory-item selected' : 'inventory-item'
      }
      onClick={() => {
        setSelected(item.id, type)
      }}
    >
      <img className='inventory-item-img' src={getInventoryImg(item)} />
    </div>
  )
}

export default InventoryItem
