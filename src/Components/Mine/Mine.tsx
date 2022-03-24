import React, { FC, useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './Mine.css'
import { useDispatch, useSelector } from 'react-redux'
import { useTimer } from 'react-timer-hook'
import { RootState } from '../../redux/store'
import { InventoryItemType } from '../types'
import { Button } from 'react-bootstrap'
import { repairThunk, safeMineThunk } from '../../redux/user/mineThunk'

type MinePropsType = {
    active: boolean,
    setActive: (isActive: boolean) => void
}

/*
{
        seconds,
        minutes,
        hours,
        days,
        isRunning,
        start,
        pause,
        resume,
        restart,
    }
 */

const Mine: FC<MinePropsType> = ({ active, setActive }) => {
    const time = new Date()
    time.setSeconds(time.getSeconds() + 600)

    const stakedList = useSelector((state: RootState) => state.user.stakedList)
    const [selectedItem, changeSelectedItem] = useState<InventoryItemType | null>(null)
    let timer = useTimer({
        expiryTimestamp: selectedItem?.nextMine || time,
        onExpire: () => console.warn('onExpire called'),
    })

    useEffect(() => {
        changeSelectedItem(stakedList[0])
    }, [stakedList])

    const dispatch = useDispatch()

    const setSelected = (id: string) => {
        changeSelectedItem(stakedList.find((item) => item.id === id) || null)
        timer.restart(selectedItem?.nextMine || new Date(), true)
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
                                        className={item.id === selectedItem?.id
                                            ? 'carousel__img--item active'
                                            : 'carousel__img--item'} />
                        })
                    }
                </section>
                <div className='selected-item-info'>
                    <p>Time to mine: </p>
                    <div style={{ fontSize: '100px' }}>
                        <span>{timer.hours}</span>:<span>{timer.minutes}</span>:<span>{timer.seconds}</span>
                    </div>
                    <p>Durability: {selectedItem?.durability}</p>
                    <Button
                        className='mine-control-button'
                        onClick={() => dispatch(safeMineThunk(selectedItem as InventoryItemType))}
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
