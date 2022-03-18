import './Inventory.css';
import React, { FC } from 'react';

type InventoryItemPropsType = {
  item: any
  type: string
  setSelected: (id: number, type: string) => void
}

const InventoryItem: FC<InventoryItemPropsType> = ({ item, setSelected, type }) => {
  return (
    <div
      className={
        item.selected ? 'inventory-item selected' : 'inventory-item'
      }
      onClick={() => {
        setSelected(item.id, type);
      }}
    >
      <img className='inventory-item-img' src={item.imgLink} />
    </div>
  );
};

export default InventoryItem;
