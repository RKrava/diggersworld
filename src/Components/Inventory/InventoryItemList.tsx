import './Inventory.css';
import React, { FC } from 'react';
import InventoryItem from './InventoryItem';

type InventoryItemListPropsType = {
  type: string
  items: any
  setSelected: (id: number, type: string) => void
}

const InventoryItemList: FC<InventoryItemListPropsType> = ({ type, items, setSelected }) => {
  return (
    <div
      className={
        type === 'staked'
          ? 'inventory-container-list inventory-staked-list'
          : 'inventory-container-list inventory-unstaked-list'
      }
    >
      {items.map((item: any) => {
        return (
          <InventoryItem
            item={item}
            key={item.id}
            setSelected={setSelected}
            type={type}
          />
        );
      })}
    </div>
  );
};

export default InventoryItemList;
