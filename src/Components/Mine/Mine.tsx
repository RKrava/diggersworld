import React, { FC, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTimer } from 'react-timer-hook'

import { AppThunk, RootState } from '../../redux/store'
import { repairThunk, riskyAndDangerousMineThunk, safeMineThunk } from '../../redux/user/mineThunk'

import { InventoryItemType, TemplateType } from '../types'

import { formatTime, getStringFromUpperCase } from '../helpers'

import safeMineImg from '../../img/mine-old.png'
import repairImg from '../../img/repair.png'
import dangerousImg from '../../img/dangerous.png'
import riskyImg from '../../img/risky.png'
import yesImg from '../../img/yes.png'
import noImg from '../../img/no.png'
import 'bootstrap/dist/css/bootstrap.min.css'
import './Mine.css'
import SulfPng from '../../img/sulf.png'
import IronPng from '../../img/iron.png'
import DiamondsPng from '../../img/diamonds.png'
import { BalanceType } from '../../redux/types'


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
  const templates = useSelector((state: RootState) => state.user.templates)
  const userMembership = useSelector((state: RootState) => state.user.membership)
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

  const calculateRepairCost = (template: TemplateType | undefined) => {
    if (!template || !selectedItem) {
      return
    }
    let newRepairCost: BalanceType =
      {
        sulf: (template.repair_cost.sulf / template.init_durability) * (template.init_durability - selectedItem.durability),
        iron: (template.repair_cost.iron / template.init_durability) * (template.init_durability - selectedItem.durability),
        diamond: (template.repair_cost.diamond / template.init_durability) * (template.init_durability - selectedItem.durability)
      }
    return newRepairCost
  }

  const createStringWithImg = (balance: BalanceType | undefined) => {
    if (balance) {
      return Object.entries(balance).map(entry => {
        if (entry[1] != 0) {
          return <span key={entry[0]} style={{ marginLeft: '5px' }}>
            {entry[1]}
            <img style={{ width: '30px', margin: '-13px 0 0 3px' }}
                 src={entry[0] === 'sulf' ? SulfPng :
                   entry[0] === 'iron' ? IronPng : DiamondsPng}
                 alt='' />
          </span>
        }
        return null
      })
    }
    return null
  }

  useEffect(() => {
    if (!stakedList.filter(listItem => listItem.mineable)?.length) {
      setActive(false)
    }
  }, [stakedList])

  const allAreNull = (arr: any) => {
    return arr.every((element: any) => element === null)
  }

  const getHoursCount = (item: InventoryItemType, userCount: number) => {
    const itemTime = new Date(item?.nextMine).getTime()
    const currentTime = Date.now()
    const timeToReturn = (currentTime - itemTime) / 3600000
    // debugger
    if (Math.floor(timeToReturn) < 0) return 0
    if (Math.floor(timeToReturn) > userCount) return userCount
    return Math.floor(timeToReturn)
  }

  const shouldBeDisabled = (hours === 0 && minutes === 0 && seconds === 0)
  return (
    <div
      className={active ? 'modal-wrapper active' : 'modal-wrapper'}
      onClick={() => {
        setActive(false)
        changeSureWithRiskyDangerous({ isShow: false, text: '' })
      }}
    >
      {sureWithRiskyDangerous.isShow && (
        <div className={'modal-wrapper active'} onClick={(e) => e.stopPropagation()}>
          <div
            className={'modal-container active'}
            onClick={(e) => e.stopPropagation()}
          >
            {sureWithRiskyDangerous.text}
            <img
              src={yesImg}
              className='mine-control-button'
              onClick={() => {
                dispatch(sureWithRiskyDangerous.functionToCall)
                changeSureWithRiskyDangerous({ isShow: false, text: '' })
              }} />
            <img
              src={noImg}
              className='mine-control-button' onClick={() => changeSureWithRiskyDangerous({ isShow: false })} />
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
            if (!item.mineable) {
              return null
            }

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
        <div style={{ marginLeft: '50px' }}>
          <div className='craft-main-place'>
            <h2
              className='text-tool-name'>{getStringFromUpperCase(templates.find(t => t.template_id == selectedItem?.template_id)?.template_name as string)}
              &nbsp;
              {userMembership?.isMember && (
                <span>
                  {getHoursCount(selectedItem as InventoryItemType, userMembership.count + 1)}/{userMembership.count + 1}
                </span>
              )}
            </h2>
            <div style={{ display: 'flex' }}>
              <div style={{ marginLeft: '20px' }}>
                <img srcSet={selectedItem?.imgLink} className='craft-main-img' />
              </div>
              <div style={{ margin: '10px 0 15px 20px' }}>
                <p className='toolData'>
                  Time to mine: &nbsp;<span>{formatTime(hours)}</span>:<span>{formatTime(minutes)}</span>:
                  <span>{formatTime(seconds)}</span>
                </p>
                <p className='toolData'>Durability: {selectedItem?.durability}</p>
                <p className='toolData'>Type: <img className='craft-mine-token'
                                                   src={templates.find(t => t.template_id == selectedItem?.template_id)?.type === 'sulf' ? SulfPng :
                                                     templates.find(t => t.template_id == selectedItem?.template_id)?.type === 'iron' ? IronPng : DiamondsPng}
                                                   alt={'selectedTemplate?.type'} />
                </p>
                <p
                  className='toolData'>Rarity:&nbsp;{getStringFromUpperCase(templates.find(t => t.template_id == selectedItem?.template_id)?.rarity as string)}</p>
                <p
                  className='toolData'>Rewards: {createStringWithImg(templates.find(t => t.template_id == selectedItem?.template_id)?.rewards)}</p>
                {!allAreNull(createStringWithImg(calculateRepairCost(templates.find(t => t.template_id == selectedItem?.template_id))) || []) && (
                  <p className='toolData'>Repair
                    cost: {createStringWithImg(calculateRepairCost(templates.find(t => t.template_id == selectedItem?.template_id)))}</p>
                )}
              </div>
            </div>
            <div>
              <div style={{ flexDirection: 'row', justifyContent: 'center' }}>
                <img
                  src={safeMineImg}
                  className={shouldBeDisabled ? 'mine-control-button' : 'mine-control-button disabled'}
                  onClick={() => {
                    shouldBeDisabled && dispatch(safeMineThunk(selectedItem as InventoryItemType))
                  }}
                />
                <img src={riskyImg}
                     className={shouldBeDisabled ? 'mine-control-button' : 'mine-control-button disabled'}
                     onClick={() => {
                       if (shouldBeDisabled) {
                         changeSureWithRiskyDangerous({
                           isShow: true,
                           functionToCall: riskyAndDangerousMineThunk(selectedItem as InventoryItemType, true),
                           text: 'Are you sure want to start risky mine?!'
                         })
                       }
                     }}
                />
                <img src={dangerousImg}
                     className={shouldBeDisabled ? 'mine-control-button' : 'mine-control-button disabled'}
                     onClick={() => {
                       if (shouldBeDisabled) {
                         changeSureWithRiskyDangerous({
                           isShow: true,
                           functionToCall: riskyAndDangerousMineThunk(selectedItem as InventoryItemType, false),
                           text: 'Are you sure want to start dangerous mine?!'
                         })
                       }

                     }}
                />
              </div>
              <div>
                <img
                  src={repairImg}
                  className='mine-control-button'
                  onClick={() => dispatch(repairThunk(selectedItem as InventoryItemType))}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Mine