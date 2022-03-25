import './Inventory.css'
import React, { FC, useEffect, useState } from 'react'
import { Button } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import InventoryItemList from './InventoryItemList'
import { RootState } from '../../redux/store'
import {
    getStakedListThunk,
    getUnStakedListThunk,
    stakeThunk,
    unStakeThunk
} from '../../redux/user/inventoryThunk'
import { InventoryItemType } from '../types'

type InventoryPropsType = {
    active: boolean
    setActive: (isActive: boolean) => void
}

const Inventory: FC<InventoryPropsType> = ({ active, setActive }) => {
    const dispatch = useDispatch()
    const stakedList = useSelector((state: RootState) => state.user.stakedList)
    const unStakedList = useSelector((state: RootState) => state.user.unStakedList)
    const [selectedItem, changeSelectedItem] = useState<InventoryItemType | null>(null)

    const updateInventory = () => {
        dispatch(getUnStakedListThunk())
        dispatch(getStakedListThunk())
    }

    const setSelected = (id: string, type: string) => {
        if (type === 'staked') {
            changeSelectedItem(stakedList.find(item => item.id === id) || null)
        } else {
            changeSelectedItem(unStakedList.find(item => item.id === id) || null)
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
                            selectedItem={selectedItem}
                        />
                        <InventoryItemList
                            setSelected={setSelected}
                            type='unstaked'
                            items={unStakedList}
                            selectedItem={selectedItem}
                        />
                    </div>
                    <div className='button-container'>
                        <Button
                            onClick={() => {
                                dispatch(unStakeThunk(selectedItem))
                                changeSelectedItem(null)
                            }}
                            className='inventory-button unstake-button'
                            variant='primary'
                        >
                            Unstake
                        </Button>
                        <Button
                            onClick={() => {
                                dispatch(stakeThunk(selectedItem))
                                changeSelectedItem(null)
                            }}
                            className='inventory-button stake-button'
                            variant='primary'
                        >
                            Stake
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Inventory
