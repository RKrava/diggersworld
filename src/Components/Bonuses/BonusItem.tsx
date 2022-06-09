import React, { FC } from 'react'
import { InventoryItemType } from '../types'
import { getInventoryImg } from '../helpers'
import './bonuses.css'

type BlendItemPropsType = {
  item: any
  setSelected: any
  selectedItem: any
}

const BonusItem: FC<BlendItemPropsType> = ({ item, setSelected, selectedItem }) => {
  return (

    <div
      className={
        selectedItem.id === item.id ? 'bonus-item selected' : 'bonus-item'
      }
      onClick={() => {
        setSelected(item.id)
      }}
    >
      <img className='bonus-item-img' src={item.img} />
    </div>
  )
}

export default BonusItem
