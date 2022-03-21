import './Inventory.css';
import React, { FC, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import InventoryItemList from './InventoryItemList';
import { getUnstaked, stake, unstake } from './helpers';
import { useDispatch, useSelector } from 'react-redux';
import { setStakedList, setUnStakedList } from '../../redux/user/userSlice';
import { RootState } from '../../redux/store';
import {InventoryItemType} from "../types";
import { getStakedListThunk } from "../../redux/user/userThunk";

type InventoryPropsType = {
  active: boolean,
  setActive: (isActive: boolean) => void
}

const Inventory: FC<InventoryPropsType> = ({ active, setActive }) => {
  const dispatch = useDispatch();
  const stakedList = useSelector((state: RootState) => state.user.stakedList);
  const unStakedList = useSelector((state: RootState) => state.user.unStakedList);
  const userData = useSelector((state: RootState) => state.user.userData);
  
  const updateInventory = async () => {
    dispatch(setUnStakedList(await getUnstaked()));
    dispatch(getStakedListThunk());
  };

  const helperSetSelected = (list: Array<InventoryItemType>, id: string): Array<InventoryItemType> => {
    return list.map((item: InventoryItemType) => {
      if (item.id === id) {
        return { ...item, selected: !item.selected };
      }
      if (item.selected) {
        return { ...item, selected: false };
      }
      return item;
    });
  };

  const setSelected = function(id: string, type: string) {
    if (type === 'staked') {
      dispatch(setStakedList(helperSetSelected(stakedList, id)));
    } else {
      dispatch(setUnStakedList(helperSetSelected(unStakedList, id)));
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
              items={stakedList}
            />
            <InventoryItemList
              setSelected={setSelected}
              type='unstaked'
              items={unStakedList}
            />
          </div>
          <div className='button-container'>
            <Button
              onClick={() => unstake(stakedList, userData, updateInventory)}
              className='inventory-button unstake-button'
              variant='primary'
            >
              Unstake
            </Button>
            <Button
              onClick={() => stake(unStakedList, userData, updateInventory)}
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
