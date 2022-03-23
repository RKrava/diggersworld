import React, { FC, useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './Mine.css'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { InventoryItemType } from '../types'
import { setStakedList } from '../../redux/user/userSlice'
import { Button } from 'react-bootstrap'
import { repairThunk, safeMineThunk } from '../../redux/user/mineThunk'

type MinePropsType = {
    active: boolean,
    setActive: (isActive: boolean) => void
}

const Mine: FC<MinePropsType> = ({ active, setActive }) => {
    const stakedList = useSelector((state: RootState) => state.user.stakedList)

    const dispatch = useDispatch()

    const helperSetSelected = (list: Array<InventoryItemType>, id: string): Array<InventoryItemType> => {
        return list.map((item: InventoryItemType) => {
            if (item.id === id) {
                return { ...item, selected: !item.selected }
            }
            if (item.selected) {
                return { ...item, selected: false }
            }
            return item
        })
    }

    const setSelected = (id: string) => {
        dispatch(setStakedList(helperSetSelected(stakedList, id)))
    }

    return (
        <div className={active ? 'modal-wrapper active' : 'modal-wrapper'} onClick={() => setActive(false)}>
            <div
                className={active ? 'modal-mine-container modal-container active' : 'modal-mine-container modal-container'}
                onClick={e => e.stopPropagation()}>
                <section className='vertical-carousel-container'>
                    {
                        stakedList.map((item: InventoryItemType) => {
                            return <img key={item.id} src={item.imgLink} onClick={() => setSelected(item.id)}
                                        className={item.selected
                                            ? 'carousel__img--item active'
                                            : 'carousel__img--item'} />
                        })
                    }
                </section>
                <div className='selected-item-info'>
                    <p>Time to mine:</p>
                    <p>Durability:</p>
                    <Button
                        className='mine-control-button'
                        onClick={() => dispatch(safeMineThunk())}
                        variant='primary'
                    >
                        Mine
                    </Button>
                    <Button
                        className='mine-control-button'
                        onClick={() => dispatch(repairThunk())}
                        variant='primary'
                    >
                        Repair
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default Mine
