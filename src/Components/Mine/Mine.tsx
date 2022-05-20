import React, { FC, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTimer } from 'react-timer-hook'

import { AppThunk, RootState } from '../../redux/store'
import { repairThunk, riskyAndDangerousMineThunk, safeMineThunk } from '../../redux/user/mineThunk'

import { InventoryItemType, TemplateType } from '../types'

import {
  formatTime,
  getAvailableListToMine,
  getAvailableToRepair,
  getInventoryImg,
  getStringFromUpperCase
} from '../helpers'


import riskyImg from '../../img/risky.png'
import yesImg from '../../img/yes.png'
import noImg from '../../img/no.png'
import 'bootstrap/dist/css/bootstrap.min.css'
import './Mine.css'
import SulfPng from '../../img/sulf.png'
import IronPng from '../../img/iron.png'
import DiamondsPng from '../../img/diamonds.png'
import { BalanceEnum, BalanceType } from '../../redux/types'
import exchangeBackgroundImg from '../../img/exchange-background.png'
import exchangeCloseImg from '../../img/exchange-close.png'
import mineTitlePng from '../../img/mine/mine-title.png'
import mineSecondBgPng from '../../img/mine/selected-item-pr-bg.png'
import safeMineBtnImg from '../../img/mine/safe-btn.png'
import safeMineDisabledBtnImg from '../../img/mine/safe-of-btn.png'
import repairBtnImg from '../../img/mine/repair-btn.png'
import repairDisabledBtnImg from '../../img/mine/repair-off-btn.png'
import riskyMineBtnImg from '../../img/mine/risky-btn.png'
import riskyMineDisabledBtnImg from '../../img/mine/risky-of-btn.png'
import dangerousMineDisabledBtnImg from '../../img/mine/dangerous-off-btn.png'
import dangerousMineBtnImg from '../../img/mine/dangerous-btn.png'

import mineItemBgImg from '../../img/mine/item-bg.png'
import selectBgImg from '../../img/mine/select-bg.png'
import selectTitleTextImg from '../../img/mine/select-ttile.png'
import timerBgImg from '../../img/mine/timer-bg.png'
import watchImg from '../../img/mine/watch.png'
import textDividerImg from '../../img/mine/text-divider.png'
import timeToMineTextImg from '../../img/mine/time-to-mine.png'
import memberCounterBgImg from '../../img/mine/member-counter-bg.png'
import memberCounterIconImg from '../../img/mine/member-counter-icon.png'
import mineAllImg from '../../img/mine/MineALLON.png'
import mineAllDisabledImg from '../../img/mine/MineALLOFF.png'
import repairAllImg from '../../img/mine/RepairALLON.png'
import repairAllDisabledImg from '../../img/mine/RepairALLOFF.png'
import { getRewards } from '../Craft/Craft'
import RiskyDangerousTable from '../RiskyDangerousMineTable/RiskyDangerousTable'
import { mineAllThunk, repairAllThunk } from '../../redux/user/mineAllThunk'
import data from '../../data.json'

type MinePropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}

type VerifyType = {
  isShow: boolean,
  functionToCall?: AppThunk
  isRisky?: boolean
  text?: string
}

export const calculateRepairCost = (template: TemplateType | undefined, selectedItem: any) => {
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

export const isUserHaveTokens = (balance: BalanceType, gameBalance: BalanceType) => {
  let counter = 0
  Object.keys(balance).forEach((key) => {
    if ((gameBalance[key as BalanceEnum] >= balance[key as BalanceEnum]) && balance[key as BalanceEnum]) {
      counter += 1
    }
  })
  return counter === 2
}

const Mine: FC<MinePropsType> = ({ active, setActive }) => {
  const stakedList = useSelector((state: RootState) => state.user.stakedList)
  const templates = useSelector((state: RootState) => state.user.templates)
  const gameBalance = useSelector((state: RootState) => state.user.gameBalance)
  const userMembership = useSelector((state: RootState) => state.user.membership)
  const [sureWithRiskyDangerous, changeSureWithRiskyDangerous] = useState<VerifyType>({
    isShow: false,
    text: ''
  })
  const [selectedItem, changeSelectedItem] = useState<InventoryItemType | null>(
    null
  )
  const [isItemHaveFullDurability, changeItemHaveFullDurability] = useState(false)
  const [isUserPassHolder, updateUserPassHolder] = useState(false)
  const {
    seconds,
    minutes,
    hours,
    restart
  } = useTimer({
    expiryTimestamp: selectedItem?.nextMine || new Date()
  })

  useEffect(() => {
    updateUserPassHolder(!!stakedList.find(sl => sl.template_id == data.pass))
  }, [stakedList.length])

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

  const createStringWithImg = (balance: BalanceType | undefined) => {
    if (balance) {
      let currentRow = 0
      return Object.entries(balance).map(entry => {
        if (entry[1] != 0) {
          currentRow += 1
          return (
            <>
              <img
                id={`mine-repair-cost-token-${currentRow}`}
                src={entry[0] === 'sulf' ? SulfPng :
                  entry[0] === 'iron' ? IronPng : DiamondsPng}
                alt='' />
              <span
                id={`mine-repair-cost-token-count-${currentRow}`}>
              {entry[1]}
             </span>
            </>
          )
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
    if (Math.floor(timeToReturn) < 0) return 0
    if (timeToReturn > 0 && timeToReturn < 1) return 1
    if (Math.ceil(timeToReturn) > userCount) return userCount
    return Math.ceil(timeToReturn)
  }

  const getIsFullDurability = () => {
    const temp = templates.find(item => item.template_id == selectedItem?.template_id)
    return temp?.init_durability === selectedItem?.durability
  }

  useEffect(() => {
    changeItemHaveFullDurability(getIsFullDurability())
  }, [selectedItem])

  const allAreNullBoolean = allAreNull(createStringWithImg(calculateRepairCost(templates.find(t => t.template_id == selectedItem?.template_id), selectedItem)) || [])

  const shouldBeDisabled = (hours === 0 && minutes === 0 && seconds === 0)

  return (
    <div
      className={active ? 'modal-wrapper active' : 'modal-wrapper'}
      onClick={() => {
        setActive(false)
        changeSureWithRiskyDangerous({ isShow: false, text: '' })
      }}
    >
      <RiskyDangerousTable
        active={sureWithRiskyDangerous.isShow}
        closeHandler={changeSureWithRiskyDangerous}
        selectedItem={selectedItem as InventoryItemType}
        isRisky={sureWithRiskyDangerous.isRisky as boolean}
        submitFunction={sureWithRiskyDangerous.functionToCall}
      />
      <div
        className={
          active
            ? 'modal-container-exchange active'
            : 'modal-container-exchange'
        }
        onClick={(e) => e.stopPropagation()}
      >
        <div id='mine-container'>
          <section className='vertical-carousel-container'>
            {stakedList.map((item: InventoryItemType) => {
              if (!item.mineable) {
                return null
              }

              return (
                <img
                  key={`${item.nextMine} + ${item.id}`}
                  src={getInventoryImg(item)}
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
          {isUserPassHolder ? (
            <>
              <img onClick={() => {
                dispatch(mineAllThunk())
              }} id='mine-mine-all-btn'
                   style={{ ...(!getAvailableListToMine(stakedList).length && { pointerEvents: 'none' }) }}
                   srcSet={getAvailableListToMine(stakedList).length ? mineAllImg : mineAllDisabledImg}
                   alt='' />
              <img onClick={() => {
                dispatch(repairAllThunk())
              }} id='mine-repair-all-btn'
                   style={{ ...(!getAvailableToRepair(stakedList, templates, gameBalance).length && { pointerEvents: 'none' }) }}
                   srcSet={getAvailableToRepair(stakedList, templates, gameBalance).length ? repairAllImg : repairAllDisabledImg}
                   alt='' />
            </>
          ) : null}


          <img className='exchange-background' src={exchangeBackgroundImg} alt='' />
          <img id='mine-header' src={mineTitlePng} alt='' />
          <img className='exchange-close' onClick={() => setActive(false)} src={exchangeCloseImg} alt='' />
          <img id='mine-second-block-bg-img' src={mineSecondBgPng} alt='' />
          <img id='mine-select-bg' src={selectBgImg} alt='' />
          <img id='mine-item-bg' src={mineItemBgImg} alt='' />
          <img id='mine-select-title-text' src={selectTitleTextImg} alt='' />
          <img id='mine-selected-item' src={getInventoryImg(selectedItem as InventoryItemType)} alt='' />
          {createStringWithImg(calculateRepairCost(templates.find(t => t.template_id == selectedItem?.template_id), selectedItem))}
          <span
            className='mine-item-name-text'>
            {getStringFromUpperCase(templates.find(t => t.template_id == selectedItem?.template_id)?.template_name as string)}
            {/*&nbsp;*/}

          </span>
          <img id='mine-timer-bg-img' src={timerBgImg} alt='' />
          <img id='mine-time-to-mine-img' src={timeToMineTextImg} alt='' />
          {userMembership?.isMember ? (
            <>
              <img id='mine-member-counter-bg-img' src={memberCounterBgImg} alt='' />
              <img id='mine-member-counter-icon-img' src={memberCounterIconImg} alt='' />
              <span id='mine-member-counter-text'>
                {getHoursCount(selectedItem as InventoryItemType, userMembership.count + 1)}/{userMembership.count + 1}
              </span>
            </>
          ) : null}
          <span id='mine-timer-text'>
            {formatTime(hours)}:{formatTime(minutes)}:{formatTime(seconds)}
          </span>
          <img id='mine-watch' src={watchImg} alt='' />

          <span id='mine-text-rarity' className='mine-text-default'>
            Rarity
          </span>
          <span id='mine-text-rarity-description' className='mine-text-description'>
            {getStringFromUpperCase(templates.find(t => t.template_id == selectedItem?.template_id)?.rarity as string)}
          </span>
          <img id='mine-rarity-divider' className='mine-text-divider' src={textDividerImg} alt='' />

          <span id='mine-text-durability' className='mine-text-default'>
            Durability
          </span>
          <span id='mine-text-durability-description' className='mine-text-description'>
           {selectedItem?.durability}
          </span>
          <img id='mine-durability-divider' className='mine-text-divider' src={textDividerImg} alt='' />

          <span id='mine-text-type' className='mine-text-default'>
            Type
          </span>
          <span id='mine-text-type-description' className='mine-text-description'>
           {templates.find(t => t.template_id == selectedItem?.template_id)?.type === 'sulf' ? 'Sulfur' :
             templates.find(t => t.template_id == selectedItem?.template_id)?.type === 'iron' ? 'Iron' : 'Diamond'}
          </span>
          <img id='mine-type-divider' className='mine-text-divider' src={textDividerImg} alt='' />

          <span id='mine-rewards-text'>
            Rewards:
          </span>
          <span id='mine-rewards-count'>
            {getRewards(templates.find(t => t.template_id == selectedItem?.template_id)?.rewards)}
          </span>
          <img id={`mine-rewards-token`}
               src={templates.find(t => t.template_id == selectedItem?.template_id)?.type === 'sulf' ?
                 SulfPng : templates.find(t => t.template_id == selectedItem?.template_id)?.type === 'iron' ? IronPng : DiamondsPng}
               alt='' />

          <img id='mine-btn-safe'
               onClick={() => {
                 shouldBeDisabled && dispatch(safeMineThunk(selectedItem as InventoryItemType))
               }} className={(shouldBeDisabled && selectedItem?.durability) ? 'mine-buttons' : 'mine-buttons disabled'}
               srcSet={(shouldBeDisabled && selectedItem?.durability) ? safeMineBtnImg : safeMineDisabledBtnImg} alt=''
               style={window.innerHeight < 370 ? { top: '80%' } : {}} />
          <img id='mine-btn-risky' onClick={() => {
            if (shouldBeDisabled && isItemHaveFullDurability) {
              changeSureWithRiskyDangerous({
                isShow: true,
                isRisky: true,
                functionToCall: riskyAndDangerousMineThunk(selectedItem as InventoryItemType, true),
                text: 'Are you sure want to start risky mine?!'
              })
            }
          }} className={(shouldBeDisabled && isItemHaveFullDurability) ? 'mine-buttons' : 'mine-buttons disabled'}
               src={(shouldBeDisabled && isItemHaveFullDurability) ? riskyMineBtnImg : riskyMineDisabledBtnImg} alt=''
               style={window.innerHeight < 370 ? { top: '80%' } : {}} />

          <img id='mine-btn-dangerous' onClick={() => {
            if (shouldBeDisabled && isItemHaveFullDurability) {
              changeSureWithRiskyDangerous({
                isShow: true,
                isRisky: false,
                functionToCall: riskyAndDangerousMineThunk(selectedItem as InventoryItemType, false),
                text: 'Are you sure want to start dangerous mine?!'
              })
            }
          }} className={shouldBeDisabled && isItemHaveFullDurability ? 'mine-buttons' : 'mine-buttons disabled'}
               src={shouldBeDisabled && isItemHaveFullDurability ? dangerousMineBtnImg : dangerousMineDisabledBtnImg}
               alt=''
               style={window.innerHeight < 370 ? { top: '80%' } : {}} />
          {!allAreNullBoolean && isUserHaveTokens(calculateRepairCost(templates.find(t => t.template_id == selectedItem?.template_id), selectedItem) as BalanceType, gameBalance) ?
            (
              <img
                srcSet={repairBtnImg}
                className='mine-buttons'
                id='mine-btn-repair'
                onClick={() => dispatch(repairThunk(selectedItem as InventoryItemType))}
              />
            ) : (
              <img
                style={{ pointerEvents: 'none' }}
                srcSet={repairDisabledBtnImg}
                className='mine-buttons'
                id='mine-btn-repair'
              />
            )}
        </div>
      </div>
    </div>
  )
}

export default Mine