import './Inventory.css'
import React, { FC, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import InventoryItemList from './InventoryItemList'
import { RootState } from '../../redux/store'
import { getStakedListThunk, getUnStakedListThunk, stakeThunk, unStakeThunk } from '../../redux/user/inventoryThunk'
import { InventoryItemType } from '../types'
import stakeImg from '../../img/stake.png'
import unstakeImg from '../../img/Unstake.png'
import exchangeCloseImg from '../../img/exchange-close.png'
import inventoryImg from '../../img/inventory-title.png'
import inventoryItemsBackground from '../../img/inventory_items_bg.png'
import toolsTextImg from '../../img/text_tools.png'
import availableTextImg from '../../img/text_available.png'
import membershipTextImg from '../../img/text_membership.png'
import exchangeBackgroundImg from '../../img/exchange-background.png'


type InventoryPropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}

const Inventory: FC<InventoryPropsType> = ({ active, setActive }) => {
  const dispatch = useDispatch()

  const [inventoryType, setInventoryType] = useState('tools')
  const stakedList = useSelector((state: RootState) => state.user.stakedList)
  const unStakedList = useSelector((state: RootState) => state.user.unStakedList)
  const [selectedStakedItem, changeSelectedStakedItem] = useState<InventoryItemType | null>(null)
  const [selectedUnStakedItem, changeSelectedUnStakedItem] = useState<InventoryItemType | null>(null)

  const updateInventory = () => {
    dispatch(getUnStakedListThunk())
    dispatch(getStakedListThunk())
  }

  const setSelected = (id: string, type: string) => {
    if (type === 'staked') {
      const itemToSelect = stakedList.find(item => item.id === id) || null
      changeSelectedStakedItem(itemToSelect === selectedStakedItem ? null : itemToSelect)
    } else {
      const itemToSelect = unStakedList.find(item => item.id === id) || null
      changeSelectedUnStakedItem(itemToSelect === selectedUnStakedItem ? null : itemToSelect)
    }
  }

  useEffect(() => {
    updateInventory()
  }, [active])

  return (
    <div
      className={active ? 'modal-wrapper active' : 'modal-wrapper'}
      onClick={() => setActive(false)}
    >
      <div
        className={
          active
            ? 'modal-inventory-container active'
            : 'modal-inventory-container'
        }
        onClick={(e) => e.stopPropagation()}
      >
        <div className='inventory-main-container'>
          <img id='inventory-background' src={exchangeBackgroundImg} alt='' />
          <img id='inventory-close' onClick={() => setActive(false)} src={exchangeCloseImg} alt='' />
          <img id='inventory-header' src={inventoryImg} alt='' />
          <img id='inventory-items-stacked-background' src={inventoryItemsBackground} alt='' />
          <img id='inventory-items-unstacked-background' src={inventoryItemsBackground} alt='' />
          <img id='inventory-tools-icon' className={inventoryType === 'tools' ? 'selected' : ''} src={toolsTextImg}
               alt='' onClick={() => setInventoryType('tools')} />
          <img id='inventory-membership-icon' className={inventoryType === 'membership' ? 'selected' : ''}
               src={membershipTextImg} alt='' onClick={() => setInventoryType('membership')} />
          <img id='inventory-available-icon' src={availableTextImg} alt='' />

          <InventoryItemList
            setSelected={setSelected}
            type='staked'
            items={stakedList.filter(sl => sl.mineable === (inventoryType === 'tools'))}
            selectedItem={selectedStakedItem}
          />
          <InventoryItemList
            setSelected={setSelected}
            type='unstaked'
            items={unStakedList.filter(item => item.type !== 'scroll' && item.type !== 'bag' && item.type !== 'territory')}
            selectedItem={selectedUnStakedItem}
          />
          <div className='unstake-button-container' style={window.innerHeight < 370 ? { bottom: '5%' } : {}}>
            <img
              src={unstakeImg}
              style={{ ...(!selectedStakedItem && { pointerEvents: 'none' }) }}
              onClick={() => {
                dispatch(unStakeThunk(selectedStakedItem))
                changeSelectedStakedItem(null)
              }}
              className='inventory-button unstake-button'
            />
          </div>
          <div className='stake-button-container' style={window.innerHeight < 370 ? { bottom: '5%' } : {}}>
            <img
              src={stakeImg}
              style={{ ...(!selectedUnStakedItem && { pointerEvents: 'none' }) }}
              onClick={() => {
                dispatch(stakeThunk(selectedUnStakedItem))
                changeSelectedUnStakedItem(null)
              }}
              className='inventory-button stake-button'
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Inventory
