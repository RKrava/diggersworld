import React, { FC, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTimer } from 'react-timer-hook'

import { AppThunk, RootState } from '../../redux/store'
import {
  repairThunk,
  riskyAndDangerousMineThunk,
  safeMineThunk,
  submitRiskyDangerousResult
} from '../../redux/user/mineThunk'

import { InventoryItemType } from '../types'

import { formatTime } from '../helpers'

import safeMineImg from '../../img/mine.png'
import repairImg from '../../img/repair.png'
import dangerousImg from '../../img/dangerous.png'
import riskyImg from '../../img/risky.png'
import 'bootstrap/dist/css/bootstrap.min.css'
import './Mine.css'
import revealImg from '../../img/reveal.png'


type MinePropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}

type VerifyType = {
  isShow: boolean,
  functionToCall?: AppThunk
  text?: string
}

const Mine: FC<MinePropsType> = ({ active, setActive }) => {
  const stakedList = useSelector((state: RootState) => state.user.stakedList)
  const [sureWithRiskyDangerous, changeSureWithRiskyDangerous] = useState<VerifyType>({
    isShow: false,
    text: ''
  })
  const [selectedItem, changeSelectedItem] = useState<InventoryItemType | null>(
    null
  )
  const {
    seconds,
    minutes,
    hours,
    restart
  } = useTimer({
    expiryTimestamp: selectedItem?.nextMine || new Date()
  })

  const selectStakedItemAndRestartItsTimer = (selectedId?: string): void => {
    const selected =
      stakedList.find((item) => item.id === selectedId) || stakedList[0]
    changeSelectedItem(selected)
    restart(selected?.nextMine)
  }

  useEffect(() => {
    selectStakedItemAndRestartItsTimer(selectedItem?.id)
  }, [stakedList])

  const dispatch = useDispatch()

  const setSelected = (id: string) => {
    if (stakedList.length) {
      selectStakedItemAndRestartItsTimer(id)
    }
  }

  return (
    <div
      className={active ? 'modal-wrapper active' : 'modal-wrapper'}
      onClick={() => setActive(false)}
    >
      {sureWithRiskyDangerous.isShow && (
        <div className={'modal-wrapper active'}>
          <div
            className={'modal-container active'}
            onClick={(e) => e.stopPropagation()}
          >
            {sureWithRiskyDangerous.text}
            <button onClick={() => {
              dispatch(sureWithRiskyDangerous.functionToCall)
            }}>Yes
            </button>
            <button onClick={() => changeSureWithRiskyDangerous({ isShow: false })}>No</button>
          </div>
        </div>
      )}
      <div
        className={
          active
            ? 'modal-mine-container modal-container active'
            : 'modal-mine-container modal-container'
        }
        onClick={(e) => e.stopPropagation()}
      >
        <section className='vertical-carousel-container'>
          {stakedList.map((item: InventoryItemType) => {
            return (
              <img
                key={item.id}
                src={item.imgLink}
                onClick={() => setSelected(item.id)}
                className={
                  item.id === selectedItem?.id
                    ? 'carousel__img--item active'
                    : 'carousel__img--item'
                }
              />
            )
          })}
        </section>
        <div className='selected-item-info'>
          <p>
            Time to mine: <span>{formatTime(hours)}</span>:<span>{formatTime(minutes)}</span>:
            <span>{formatTime(seconds)}</span>
          </p>
          <p>Durability: {selectedItem?.durability}</p>
          <img
            src={safeMineImg}
            className={(hours === 0 && minutes === 0 && seconds === 0) ? 'mine-control-button' : 'mine-control-button disabled'}
            onClick={() =>
              dispatch(safeMineThunk(selectedItem as InventoryItemType))
            }
          />
          <img src={riskyImg}
               className={(hours === 0 && minutes === 0 && seconds === 0) ? 'mine-control-button' : 'mine-control-button disabled'}
               onClick={() => {
                 changeSureWithRiskyDangerous({
                   isShow: true,
                   functionToCall: riskyAndDangerousMineThunk(selectedItem as InventoryItemType, true),
                   text: 'Risky mine'
                 })
               }}
          />
          <img src={dangerousImg}
               className={(hours === 0 && minutes === 0 && seconds === 0) ? 'mine-control-button' : 'mine-control-button disabled'}
               onClick={() => {
                 changeSureWithRiskyDangerous({
                   isShow: true,
                   functionToCall: riskyAndDangerousMineThunk(selectedItem as InventoryItemType, false),
                   text: 'Dangerous mine'
                 })
               }}
          />
          <img
            src={repairImg}
            className='mine-control-button'
            onClick={() => dispatch(repairThunk(selectedItem as InventoryItemType))}
          />
        </div>
      </div>
    </div>
  )
}

export default Mine