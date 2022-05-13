import './Inventory.css'
import React, { FC } from 'react'
import leftSocket from '../../img/inventory_soket_left.png'
import rightSocket from '../../img/inventory_soket_right.png'

type InventoryItemSocketPropsType = {
  left: boolean
}

const InventoryItemSocket: FC<InventoryItemSocketPropsType> = ({ left }) => {
  return (
    <div
      className={'inventory-item'}
    >
  <img className='inventory-item-img' src={left ? leftSocket : rightSocket} />
  </div>
)
}

export default InventoryItemSocket
