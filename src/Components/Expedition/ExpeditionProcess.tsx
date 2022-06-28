import React, { FC, useEffect, useState } from 'react'
import expeditionCoalText from '../../img/expedition/add_t.png'
import expeditionBigBg from '../../img/expedition/big_info_bg.png'
import expeditionSection from '../../img/expedition/section.png'
import expeditionTelegaImg from '../../img/expedition/telega.png'
import expeditionTestBorder from '../../img/expedition/bag_border.png'
import expeditionPlus from '../../img/expedition/add.png'
import expeditionLuckText from '../../img/expedition/luck_select.png'
import expeditionInfoBg from '../../img/expedition/info_bg.png'
import { expeditionClaimThunk, expeditionLuckThunk, expeditionPushThunk } from '../../redux/user/expeditionThunk'
import expeditionPush from '../../img/expedition/push_btn.png'
import expeditionPushDis from '../../img/expedition/push-dis-btn.png'
import expeditionLuck from '../../img/expedition/luck_btn.png'
import expeditionLuckDis from '../../img/expedition/luck-dis-btn.png'
import expeditionLuckInfo from '../../img/expedition/luck.png'
import expeditionCloverPng from '../../img/expedition/clover.png'
import expeditionLost from '../../img/expedition/lost.png'
import expeditionScullPng from '../../img/expedition/scull.png'
import expeditionLongText from '../../img/expedition/long_text.png'
import expeditionShortText from '../../img/expedition/short_text.png'
import expeditionCompassSmall from '../../img/expedition/compass-small.png'
import expeditionMoveBg from '../../img/expedition/move-bg.png'
import expeditionArrivedText from '../../img/expedition/arrived-text.png'
import expeditionChest from '../../img/expedition/chest.png'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import data from '../../data.json'
import { useTimer } from 'react-timer-hook'
import { formatTime } from '../helpers'
import expeditionMinerBg from '../../img/expedition/miner-bg.png'
import expeditionEndDone from '../../img/expedition/end.png'
import expeditionExpCompText from '../../img/expedition/exp-complete-text.png'
import expeditionExpDivider from '../../img/expedition/diveder.png'
import expeditionClaimText from '../../img/expedition/claim-text.png'
import expeditionClaimBtn from '../../img/expedition/claim-btn.png'
import { getSectionNumberImage } from './helpers'

const expectedTemplateId = data['buy-template-id-small-bag']

type ExpeditionProcessType = {
  expedition: { asset_id: string, next_action_time: number | null, build_counter: number, journey_type: string, push_counter: number }
}

const ExpeditionProcess: FC<ExpeditionProcessType> = ({ expedition }) => {
  const unStakedList = useSelector((state: RootState) => state.user.unStakedList)
  const [expCounter, changeExpCounter] = useState(0)
  const [isPushAvailable, changeIsPushAvailable] = useState(false)
  const dispatch = useDispatch()

  const pushConstCount: { [key: string]: number } = {
    'long': 60,
    'short': 24
  }
  const {
    minutes,
    hours,
    seconds,
    restart
  } = useTimer({
    expiryTimestamp: (new Date((expedition?.next_action_time || 0) * 1000) || new Date()) as Date
  })

  useEffect(() => {
    if (expedition?.next_action_time) {
      restart((expedition?.next_action_time * 1000) as any)
    }
  }, [expedition])

  useEffect(() => {
    if (hours == 0 && minutes == 0 && seconds == 0) {
      changeExpCounter(expedition.push_counter)
    } else {
      if (expedition.build_counter == 10) {
        changeExpCounter(expedition.push_counter - 1 <= 0 ? 0 : expedition.push_counter - 1)
      }
    }
  }, [minutes, seconds, expedition])

  useEffect(() => {
    const isAvailable = (!!unStakedList.find(item => item.template_id == expectedTemplateId)) && hours == 0 && minutes == 0 && seconds == 0
    changeIsPushAvailable(isAvailable)
  }, [minutes, seconds, expedition, unStakedList.length])

  if (expCounter == pushConstCount[expedition.journey_type]) {
    return (
      <React.Fragment>
        <>
          <img id='expedition-miner-bg' src={expeditionMinerBg} alt='' />
          <img id='expedition-section-count' src={getSectionNumberImage(expCounter)} alt='' />
          <img id='expedition-section-1' src={expeditionSection} alt='' />
          <img id='expedition-section-2' src={expeditionSection} alt='' />
          <img id='expedition-telega' src={expeditionTelegaImg} alt='' />
          <img id='expedition-compass-small' src={expeditionCompassSmall} alt='' />
          <span id='expedition-expedition-progress-text'>Expedition progress</span>
          <span
            id='expedition-expedition-progress-count'>
                  {expCounter} / {pushConstCount[expedition.journey_type]}
                </span>
          <img id='expedition-expedition-move-bg' src={expeditionMoveBg} alt='' />
          <img id='expedition-arrive-text' src={expeditionArrivedText} alt='' />

          <img id='expedition-complete-text' src={expeditionExpCompText} alt='' />
          <img id='expedition-comp-divider' src={expeditionExpDivider} alt='' />
          <img id='expedition-claim-text' src={expeditionClaimText} alt='' />

          <img
            onClick={() => {
              dispatch(expeditionClaimThunk())
            }}
            className='controls-container-button'
            id='expedition-start-btn'
            src={expeditionClaimBtn}
            alt=''
          />


          <img id='expedition-done-chest' src={expeditionChest} alt='' />
          <img id='expedition-done-end' src={expeditionEndDone} alt='' />
        </>
      </React.Fragment>
    )
  }

  return (
    <React.Fragment>
      <img id='expedition-coal-text' src={expeditionCoalText} alt='' />
      <img id='expedition-big-bg' src={expeditionBigBg} alt='' />
      <img id='expedition-section-1' src={expeditionSection} alt='' />
      <img id='expedition-section-2' src={expeditionSection} alt='' />
      <img id='expedition-telega' src={expeditionTelegaImg} alt='' />
      <img id='expedition-bag-border' src={expeditionTestBorder} alt='' />
      <img id='expedition-add' src={expeditionPlus} alt='' />
      <img id='expedition-luck-text' src={expeditionLuckText} alt='' />
      <img id='expedition-info-bg' src={expeditionInfoBg} alt='' />

      <img
        style={{ ...(!isPushAvailable && { pointerEvents: 'none' }) }}
        onClick={() => {
          dispatch(expeditionPushThunk())
        }}
        className='controls-container-button'
        id='expedition-push-btn'
        src={isPushAvailable ? expeditionPush : expeditionPushDis}
        alt=''
      />

      <img
        style={{ ...((expCounter < 2 && (hours == 0 || minutes == 0 || seconds == 0)) && { pointerEvents: 'none' }) }}
        onClick={() => {
          dispatch(expeditionLuckThunk())
        }}
        className='controls-container-button'
        id='expedition-luck-btn'
        src={(expCounter >= 2 && (hours == 0 || minutes == 0 || seconds == 0)) ? expeditionLuck : expeditionLuckDis}
        alt=''
      />

      <img id='expedition-luck-info' src={expeditionLuckInfo} alt='' />
      <img id='expedition-clover' src={expeditionCloverPng} alt='' />
      <span id='expedition-luck-percent'>60%</span>

      <img id='expedition-lost-text' src={expeditionLost} alt='' />
      <img id='expedition-scull' src={expeditionScullPng} alt='' />
      <span id='expedition-lost-percent'>40%</span>

      {expedition.journey_type === 'long' ? (
        <img
          id='expedition-long-text'
          src={expeditionLongText}
          alt=''
        />
      ) : (
        <img
          id='expedition-short-text'
          src={expeditionShortText}
          alt=''
        />
      )}
      <img id='expedition-compass-small' src={expeditionCompassSmall} alt='' />
      <span id='expedition-expedition-progress-text'>Expedition progress</span>
      <span
        id='expedition-expedition-progress-count'>
                  {expCounter} / {pushConstCount[expedition.journey_type]}
                </span>

      {(hours != 0 || minutes != 0 || seconds != 0) && (
        <>
          <img id='expedition-expedition-move-bg' src={expeditionMoveBg} alt='' />

          <span id='expedition-expedition-move-text'>Still on move</span>

          <span id='expedition-expedition-move-count'>{formatTime(hours)}h {formatTime(minutes)}m</span>
        </>
      )}
    </React.Fragment>
  )
}

export default ExpeditionProcess