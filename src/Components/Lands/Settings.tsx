import React, { FC, useState } from 'react'

import './lands.css'
import exchangeBackgroundImg from '../../img/exchange-background.png'
import landsTitleImg from '../../img/lands/lands-header.png'
import upgradeBtnImg from '../../img/lands/upgrade-btn.png'
import boostBtnImg from '../../img/lands/boost-btn.png'
import unstakeBtnImg from '../../img/lands/unstake-btn.png'
import exchangeCloseImg from '../../img/exchange-close.png'
import { InventoryItemType, LandsType } from '../types'
import { getInventoryImg, getTokenImage } from '../helpers'
import data from '../../data.json'
import { BalanceEnum } from '../../redux/types'
import exchangeSubmitImg from '../../img/exchange-submit.png'
import dataBgImg from '../../img/shop/data-bg.png'
import { boostLandThunk, changeFeeThunk, unStakeLandThunk, upgradeLandThunk } from '../../redux/user/landsThunk'
import { useDispatch } from 'react-redux'

type SettingsPropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
  item: LandsType
}

const DEFAULT_MAX_VALUE = 5
const DEFAULT_MIN_VALUE = 0

const Settings: FC<SettingsPropsType> = ({ active, setActive, item }) => {
  const [feeCount, changeFeeCount] = useState(item.commision)
  const dispatch = useDispatch()
  const getUpgradePrice = () => {
    if (item.template_id == data['land-template-id-common']) {
      return '8 000'
    }

    if (item.template_id == data['land-template-id-rare']) {
      return '20 000'
    }

    return 0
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

          <img id={'lands-settings-template-img'} srcSet={getInventoryImg(item as any)} alt='' />
          <span id={'lands-settings-fee-text'}>Fee:</span>
          <input
            className='lands-token-input'
            type='number'
            name={'feeCount'}
            value={feeCount}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              let value = parseFloat(e.currentTarget.value)
              if (value > DEFAULT_MAX_VALUE) value = DEFAULT_MAX_VALUE
              if (value <= DEFAULT_MIN_VALUE) value = DEFAULT_MIN_VALUE
              changeFeeCount(value)
            }}
          />
          <img
            id='lands-fee-submit'
            src={exchangeSubmitImg}
            onClick={() => {
              dispatch(changeFeeThunk(item.index, Number(feeCount)))
            }}
            alt=''
          />

          <div>
            <img id='setting-boost-bg-1' src={dataBgImg} alt='' />
            <span
              id='setting-boost-text-old'
              className='setting-boost-text'
            >
              Boost
            </span>
            <img
              id='setting-boost-old-first-token'
              src={getTokenImage('sulf')}
              alt=''
            />
            <img
              id='setting-boost-old-second-token'
              src={getTokenImage('iron')}
              alt=''
            />
            <img
              id='setting-boost-old-third-token'
              src={getTokenImage('diamond')}
              alt=''
            />
            <span id='setting-boost-old-cost'>
              100 000
            </span>
            <img
              id='setting-boost-old-first-token-cost'
              src={getTokenImage('sulf')}
              alt=''
            />
            <img
              id='setting-boost-old-second-token-cost'
              src={getTokenImage('iron')}
              alt=''
            />
            <img
              id='setting-boost-old-third-token-cost'
              src={getTokenImage('diamond')}
              alt=''
            />
            <span id='setting-boost-old-bonus'>
              Current boost: {item.old_bonus}%
            </span>
            <img
              id={'setting-boost-btn-1'}
              src={boostBtnImg}
              alt=''
              onClick={() => {
                dispatch(boostLandThunk(item.index, false))
              }}
            />
          </div>

          <div>
            <img id='setting-boost-bg-2' src={dataBgImg} alt='' />

            <span
              id='setting-boost-text-new'
              className='setting-boost-text'
            >
              Boost
            </span>
            <img
              id='setting-boost-new-first-token'
              src={getTokenImage('emerald')}
              alt=''
            />
            <img
              id='setting-boost-new-second-token'
              src={getTokenImage('ruby')}
              alt=''
            />
            <img
              id='setting-boost-new-third-token'
              src={getTokenImage('sapphire')}
              alt=''
            />
            <span id='setting-boost-new-cost'>
              10 000
            </span>
            <img
              id='setting-boost-new-first-token-cost'
              src={getTokenImage('emerald')}
              alt=''
            />
            <img
              id='setting-boost-new-second-token-cost'
              src={getTokenImage('ruby')}
              alt=''
            />
            <img
              id='setting-boost-new-third-token-cost'
              src={getTokenImage('sapphire')}
              alt=''
            />
            <span id='setting-boost-new-bonus'>
              Current boost: {item.new_bonus}%
            </span>
            <img
              id={'setting-boost-btn-2'}
              src={boostBtnImg}
              alt=''
              onClick={() => {
                dispatch(boostLandThunk(item.index, true))
              }}
            />
          </div>

          <div style={getUpgradePrice() === 0 ? { display: 'none' } : {}}>
            <img id='setting-upgrade-bg-3' src={dataBgImg} alt='' />

            <span
              id='setting-upgrade-text'
              className='setting-boost-text'
            >
              Upgrade
            </span>
            <span id='setting-upgrade-cost'>
              {getUpgradePrice()}
            </span>
            <img
              id='setting-upgrade-first-token'
              src={getTokenImage('emerald')}
              alt=''
            />
            <img
              id='setting-upgrade-second-token'
              src={getTokenImage('ruby')}
              alt=''
            />
            <img
              id='setting-upgrade-third-token'
              src={getTokenImage('sapphire')}
              alt=''
            />

            <img
              onClick={() => {
                dispatch(upgradeLandThunk(item.index))
              }}
              id='lands-upgrade-btn'
              src={upgradeBtnImg}
              alt='' />
          </div>

          <img
            onClick={() => {
              dispatch(unStakeLandThunk(item.index))
              setActive(false)
            }}
            id='lands-unstake-btn'
            src={unstakeBtnImg}
            alt=''
          />
        </div>
      </div>
    </div>
  )
}

export default Settings