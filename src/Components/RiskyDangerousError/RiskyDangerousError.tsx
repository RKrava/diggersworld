import React, { FC, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { RootState } from '../../redux/store'
import {
  continueRiskyDangerousProcess
} from '../../redux/user/mineThunk'

import { InventoryItemType } from '../types'

import 'bootstrap/dist/css/bootstrap.min.css'
import '../Mine/Mine.css'
import { ErrorRiskyDangerousItem } from '../../redux/types'

const RiskyDangerousError: FC = () => {
  const [listToView, changeListToView] = useState<Array<InventoryItemType & ErrorRiskyDangerousItem> | null>(null)
  const riskyDangerousData = useSelector((state: RootState) => state.user.riskyDangerousData)
  const [selectedItem, changeSelectedItem] = useState<InventoryItemType & ErrorRiskyDangerousItem | null>(
    null
  )
  const dispatch = useDispatch()

  useEffect(() => {
    if (riskyDangerousData?.errorItems?.length) {
      changeListToView(riskyDangerousData?.errorItems)
      changeSelectedItem(riskyDangerousData?.errorItems[0])
    }
  }, [riskyDangerousData?.errorItems?.length])

  if (!riskyDangerousData?.errorItems?.length) return null

  return (
    <div
      className={'modal-wrapper active'}
    >
      <div
        className={'modal-mine-container modal-container active'}
        onClick={(e) => e.stopPropagation()}
      >
        <section className='vertical-carousel-container'>
          {listToView?.map((item) => {
            return (
              <img
                key={item.id}
                src={item.imgLink}
                onClick={() => changeSelectedItem(item)}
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
          <button
            onClick={() => {
              dispatch(continueRiskyDangerousProcess(selectedItem as InventoryItemType & ErrorRiskyDangerousItem, !!selectedItem?.risky_m))
            }}
          >Continue process
          </button>
        </div>
      </div>
    </div>
  )
}

export default RiskyDangerousError