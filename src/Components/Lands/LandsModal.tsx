import React, { FC, useEffect, useState } from 'react'

import './lands.css'
import exchangeCloseImg from '../../img/exchange-close.png'
import exchangeBackgroundImg from '../../img/exchange-background.png'
import landsTitleImg from '../../img/lands/lands-header.png'
import joinBtnImg from '../../img/lands/join-btn.png'
import setLandBtnImg from '../../img/lands/set-land-btn.png'
import settingsBtnImg from '../../img/lands/settings-btn.png'
import whiteBgImg from '../../img/table/white-text-plate.png'
import blueBgImg from '../../img/table/text-plate-blue.png'
import greenBgImg from '../../img/table/text-plate-green.png'
import goldBgImg from '../../img/table/text-plate-gold.png'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { LandsType } from '../types'
import { joinLandByIdThunk, stakeLandThunk } from '../../redux/user/landsThunk'
import data from '../../data.json'
import Settings from './Settings'

export type LandsPropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}

const LandsModal: FC<LandsPropsType> = ({ active, setActive }) => {
  const landsList = useSelector((state: RootState) => state.user.landList)
  const userLandIndex = useSelector((state: RootState) => state.user.landIndex)
  const userData = useSelector((state: RootState) => state.user.userData)
  const unStakedList = useSelector((state: RootState) => state.user.unStakedList)
  const [openSettings, changeOpenSettings] = useState<boolean | LandsType>(false)

  const [listToShow, updateListToShow] = useState<Array<LandsType>>([])
  const dispatch = useDispatch()
  const landsId: Array<LandsType> = []

  for (let i = 1; i < 51; i++) {
    const obj = {
      index: i,
      owner: '???',
      asset_id: '',
      template_id: 0,
      commision: '?',
      old_bonus: 0,
      new_bonus: 0,
      staked_resources: [],
      players_counter: 0
    }
    landsId.push(obj)
  }

  const userHaveLand = !unStakedList.find(i => i.template_id == data['land-template-id-common']
    || i.template_id == data['land-template-id-rare']
    || i.template_id == data['land-template-id-mythic'])

  const userLand = landsList?.find(land => land.owner == userData.accountName)

  useEffect(() => {
    const newList = landsId.map(item => {
      const foundedItem = landsList.find(land => land.index === item.index) as any
      if (!!foundedItem) {
        return foundedItem
      }
      return item
    })
    updateListToShow(newList)
  }, [
    landsList.length,
    landsList,
    userLandIndex,
    userLand?.commision,
    userLand?.players_counter,
    userLand?.template_id,
    unStakedList.length
  ])

  useEffect(() => {
    if (userLand && openSettings) {
      changeOpenSettings(userLand as any)
    }
  }, [userLand?.template_id, (userLand as any)?.new_bonus, (userLand as any)?.old_bonus])

  if ((openSettings as LandsType)?.owner) {
    return (
      <Settings
        setActive={changeOpenSettings}
        active
        item={openSettings as LandsType}
      />
    )
  }

  return (
    <div
      className={active ? 'modal-wrapper active' : 'modal-wrapper'}
      onClick={() => setActive(false)}
    >
      <div
        className={active ? 'modal-container-exchange active' : 'modal-container-exchange'}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ position: 'relative' }}>
          <img className='exchange-background' src={exchangeBackgroundImg} alt='' />
          <img id='lands-header' src={landsTitleImg} alt='' />
          <img className='exchange-close controls-container-button' onClick={() => setActive(false)}
               src={exchangeCloseImg} alt='' />

          <span id='lands-table-content-id-text'>
            ID
          </span>
          <span id='lands-table-content-fee-text'>
            Fee
          </span>
          <span id='lands-table-content-bonus-text'>
            Bonus
          </span>
          <span id='lands-table-content-owner-text'>
            Owner
          </span>
          <span id='lands-table-content-players-text'>
            Players
          </span>

          <div
            className='lands-table-list'
          >
            {
              listToShow.map((item) => {
                let countMultiplier = 1
                if (item.template_id == data['land-template-id-rare']) countMultiplier = 1.15
                if (item.template_id == data['land-template-id-mythic']) countMultiplier = 1.25
                return (
                  <React.Fragment key={`lands-${item.index}-${item.asset_id}`}>
                    <div className='lands-table-item'>
                      {item.owner === '???' ? (
                        <img
                          className='lands-table-item-white-bg'
                          srcSet={whiteBgImg} />
                      ) : (
                        <img
                          className='lands-table-item-white-bg'
                          srcSet={item.template_id == data['land-template-id-rare'] ? greenBgImg
                            : item.template_id == data['land-template-id-mythic'] ? goldBgImg : blueBgImg} />
                      )}
                      
                      <span className='lands-table-item-id'>
                        #{item.index}
                      </span>
                      <span className='lands-table-item-fee'>
                        {item.commision}%
                      </span>
                      <span className='lands-table-item-bonus'>
                        {item.old_bonus + item.new_bonus}%
                      </span>
                      <span className='lands-table-item-owner'>
                        {item.owner}
                      </span>
                      <span className='lands-table-item-players'>
                        {item.players_counter} / {Math.floor(30 * countMultiplier)}
                      </span>
                      <img
                        style={{
                          ...((item.index == userLandIndex || item.owner ==
                            '???' || item.owner == userData.accountName) && {
                            filter: 'brightness(0.7)',
                            pointerEvents: 'none'
                          })
                        }}
                        className='lands-table-item-join-btn controls-container-button-land'
                        src={joinBtnImg}
                        onClick={() => {
                          dispatch(joinLandByIdThunk(item.index))
                        }}
                        alt='' />

                      <img
                        style={{
                          ...((item.owner != userData.accountName) && {
                            filter: 'brightness(0.7)',
                            pointerEvents: 'none'
                          })
                        }}
                        className='lands-table-item-settings-btn controls-container-button-land'
                        src={settingsBtnImg}
                        alt=''
                        onClick={() => {
                          changeOpenSettings(item)
                        }}
                      />
                      <img
                        style={{
                          ...((item.owner != '???' || userHaveLand) && {
                            filter: 'brightness(0.7)',
                            pointerEvents: 'none'
                          })
                        }}
                        className='lands-table-item-set-land-btn controls-container-button-land'
                        src={setLandBtnImg}
                        alt=''
                        onClick={() => {
                          dispatch(stakeLandThunk(unStakedList, item.index))
                        }}
                      />
                    </div>
                  </React.Fragment>
                )
              })
            }
          </div>

        </div>
      </div>
    </div>
  )
}

export default LandsModal