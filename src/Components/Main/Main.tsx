import React, { FC, useEffect, useState } from 'react'
import './Main.css'
import { Button } from 'react-bootstrap'
import Exchange from '../Exchange/Exchange'
import Inventory from '../Inventory/Inventory'
import Craft from '../Craft/Craft'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { updateGameBalanceThunk, updateUserBalanceThunk } from '../../redux/user/balanceThunk'
import Mine from '../Mine/Mine'

type MainPropsType = {}

const Main: FC<MainPropsType> = () => {
    const [exchangeActive, setExchangeActive] = useState(false)
    const [inventoryActive, setInventoryActive] = useState(false)
    const [mineActive, setMineActive] = useState(false)
    const [craftActive, setCraftActive] = useState(false)
    const dispatch = useDispatch()

    const gameBalance = useSelector((state: RootState) => state.user.gameBalance)
    const userData = useSelector((state: RootState) => state.user.userData)

    const exchangeShow = () => {
        dispatch(updateUserBalanceThunk())
        setExchangeActive(true)
    }

    useEffect(() => {
        dispatch(updateUserBalanceThunk())
        dispatch(updateGameBalanceThunk())
    }, [userData])

    return (
        <div className='main-container'>
            <div className='avatar-container'>
                <h4>{userData.accountName}</h4>
            </div>
            <div className='tokens-container'>
                <div className='token-content' id='token-sulf'>
                    <p className='token-number'>Sulfur: {gameBalance.sulf}</p>
                </div>
                <div className='token-content' id='token-iron'>
                    <p className='token-number'>Iron: {gameBalance.iron}</p>
                </div>
                <div className='token-content' id='token-oil'>
                    <p className='token-number'>Oil: {gameBalance.oil}</p>
                </div>
            </div>
            <div className='controls-container'>
                <Exchange
                    active={exchangeActive}
                    setActive={setExchangeActive}
                />
                <Inventory
                    active={inventoryActive}
                    setActive={setInventoryActive}
                />
                <Craft active={craftActive} setActive={setCraftActive} />
                <Mine active={mineActive} setActive={setMineActive} />
                <Button
                    className='control-button'
                    onClick={() => setMineActive(true)}
                    variant='primary'
                >
                    Mine
                </Button>
                <Button
                    className='control-button'
                    onClick={() => setInventoryActive(true)}
                    variant='primary'
                >
                    Inventory
                </Button>
                <Button
                    className='control-button'
                    onClick={() => setCraftActive(true)}
                    variant='primary'
                >
                    Craft
                </Button>
                <Button
                    className='control-button'
                    onClick={() => exchangeShow()}
                    variant='primary'
                >
                    Exchange
                </Button>
            </div>
        </div>
    )
}

export default Main
