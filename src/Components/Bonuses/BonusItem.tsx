import React, { FC } from 'react'

import './bonuses.css'
import { InventoryItemType } from '../types'
import { getBonusesImages } from '../helpers'

type BlendItemPropsType = {
  item: InventoryItemType
  setSelected: (id: number) => void
  selectedItem: InventoryItemType | null
}

const BonusItem: FC<BlendItemPropsType> = ({ item, setSelected, selectedItem }) => {
  return (

    <div
      className={
        selectedItem?.id === item.id ? 'bonus-item selected' : 'bonus-item'
      }
      onClick={() => {
        setSelected(+item.id)
      }}
    >
      <img className='bonus-item-img' src={getBonusesImages(item)} />
    </div>
  )
}

export default BonusItem
