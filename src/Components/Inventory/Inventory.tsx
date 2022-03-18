import './Inventory.css';
import React, { FC, useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';
import InventoryItemList from './InventoryItemList';
import { getStaked, getUnstaked, stake, unstake } from './helpers';

type InventoryPropsType = {
  active: boolean,
  setActive: (isActive: boolean) => void
  userAccount: any
}

const Inventory: FC<InventoryPropsType> = ({ userAccount, active, setActive }) => {
  const [staked, setStaked] = useState([]);
  const [unstaked, setUnstaked] = useState([]);

  const updateInventory = async () => {
    setUnstaked(await getUnstaked());
    setStaked(await getStaked());
  };

  const helperSetSelected = (list: Array<{ selected: boolean, id: number }>, id: number): any => {
    return list.map((item: { selected: boolean, id: number }) => {
      if (item.id === id) {
        return { ...item, selected: !item.selected };
      }
      if (item.selected) {
        return { ...item, selected: false };
      }
      return item;
    });
  };

  const setSelected = function(id: number, type: any) {
    if (type === 'staked') {
      setStaked(helperSetSelected(staked, id));
    } else {
      setUnstaked(helperSetSelected(unstaked, id));
    }
  };

  useEffect(() => {
    updateInventory();
  }, []);

  return (
    <div
      className={active ? 'modal-wrapper active' : 'modal-wrapper'}
      onClick={() => setActive(false)}
    >
      <div
        className={
          active
            ? 'modal-inventory-container modal-container active'
            : 'modal-inventory-container modal-container'
        }
        onClick={(e) => e.stopPropagation()}
      >
        <div className='inventory-wrapper'>
          <div className='inventory-container'>
            <InventoryItemList
              setSelected={setSelected}
              type='staked'
              items={staked}
            />
            <InventoryItemList
              setSelected={setSelected}
              type='unstaked'
              items={unstaked}
            />
          </div>
          <div className='button-container'>
            <Button
              onClick={() => unstake(staked, userAccount, updateInventory)}
              className='inventory-button unstake-button'
              variant='primary'
            >
              Unstake
            </Button>
            <Button
              onClick={() => stake(unstaked, userAccount, updateInventory)}
              className='inventory-button stake-button'
              variant='primary'
            >
              Stake
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inventory;
