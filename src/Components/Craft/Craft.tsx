import React, { FC, useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './Craft.css'
import { Button } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { InventoryItemType } from '../types'
import { useTimer } from 'react-timer-hook'
import { repairThunk, safeMineThunk } from '../../redux/user/mineThunk'

type CraftPropsType = {
    active: boolean,
    setActive: (isActive: boolean) => void
}

const Craft: FC<CraftPropsType> = ({ active, setActive }) => {
    const dispatch = useDispatch()

    return (
        <div className={active ? 'modal-wrapper active' : 'modal-wrapper'} onClick={() => setActive(false)}>
            <div
                className={active ? 'modal-mine-container modal-container active' : 'modal-mine-container modal-container'}
                onClick={e => e.stopPropagation()}>
                <section className='vertical-carousel-container'>

                </section>
                <div className='selected-item-info'>
                    <Button
                        className='mine-control-button'
                        onClick={() => {
                        }}
                        variant='primary'
                    >
                        Craft
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default Craft

