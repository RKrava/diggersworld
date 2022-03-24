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
  active: boolean
  setActive: (isActive: boolean) => void
}

const Mine: FC<MinePropsType> = ({ active, setActive }) => {
  const stakedList = useSelector((state: RootState) => state.user.stakedList)
  const [selectedItem, changeSelectedItem] = useState<InventoryItemType | null>(
    null
  )
  const {
    seconds,
    minutes,
    hours,
    days,
    isRunning,
    start,
    pause,
    resume,
    restart
  } = useTimer({
    expiryTimestamp: selectedItem?.nextMine || new Date(),
    onExpire: () => console.warn('onExpire called')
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
      <div
        className={
          active
            ? 'modal-mine-container modal-container active'
            : 'modal-mine-container modal-container'
        }
        onClick={(e) => e.stopPropagation()}
      >
        <section className="vertical-carousel-container">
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
        <div className="selected-item-info">
          <p>
            Time to mine: <span>{hours}</span>:<span>{minutes}</span>:
            <span>{seconds}</span>
          </p>
          <p>Durability: {selectedItem?.durability}</p>
          <Button
            disabled={!(hours === 0 && minutes === 0 && seconds === 0)}
            className="mine-control-button"
            onClick={() =>
              dispatch(safeMineThunk(selectedItem as InventoryItemType))
            }
            variant="primary"
          >
            Mine
          </Button>
          <Button
            className="mine-control-button"
            onClick={() => dispatch(repairThunk())}
            variant="primary"
          >
            Repair
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Mine
