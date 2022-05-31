import React, { FC } from 'react'
import { InventoryItemType } from '../types'
import { getInventoryImg } from '../helpers'
import './blend.css'

type BlendItemPropsType = {
  item: InventoryItemType
  setSelected: (id: string) => void
  selectedItems: Array<InventoryItemType>
}

const BlendItem: FC<BlendItemPropsType> = ({ item, setSelected, selectedItems }) => {
  return (

    <div
      className={
        !!selectedItems.find(selectedItem => selectedItem.id === item.id) ? 'blend-item selected' : 'blend-item'
      }
      onClick={() => {
        setSelected(item.id)
      }}
    >
      <img className='blend-item-img' src={getInventoryImg(item)} />
    </div>
  )
}

export default BlendItem
