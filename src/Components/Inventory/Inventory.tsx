import './Inventory.css';
import React, { FC, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import InventoryItemList from './InventoryItemList';
import { getStaked, getUnstaked, stake, unstake } from './helpers';
import { useDispatch, useSelector } from 'react-redux';
import { setStakedList, setUnStakedList } from '../../redux/user/userSlice';
import { RootState } from '../../redux/store';

type InventoryPropsType = {
  active: boolean,
  setActive: (isActive: boolean) => void
}

const Inventory: FC<InventoryPropsType> = ({ active, setActive }) => {
  const dispatch = useDispatch();
  const stakedList = useSelector((state: RootState) => state.user.stakedList);
  const unStakedList = useSelector((state: RootState) => state.user.unStakedList);
  const userAccount = useSelector((state: RootState) => state.user.loginInfo).userAccount;
  
  const updateInventory = async () => {
    dispatch(setUnStakedList(await getUnstaked()));
    dispatch(setStakedList(await getStaked()));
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
              onClick={() => unstake(stakedList, userAccount, updateInventory)}
              className='inventory-button unstake-button'
              variant='primary'
            >
              Unstake
            </Button>
            <Button
              onClick={() => stake(unStakedList, userAccount, updateInventory)}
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
