import React from 'react'
import exchangeBackgroundImg from '../../img/exchange-background.png'
import exchangeCloseImg from '../../img/exchange-close.png'
import tableBgImg from '../../img/table/bg.png'
import dangerousTitleImg from '../../img/table/dange-title.png'
import riskyTitleImg from '../../img/table/risky-title.png'
import yesImg from '../../img/table/yes.png'
import noImg from '../../img/table/no.png'
import whiteBgImg from '../../img/table/white-text-plate.png'
import violetBgImg from '../../img/table/violet-text-plate.png'

import './RiskyDangerousTable.css'
import { useDispatch, useSelector } from 'react-redux'
import { InventoryItemType } from '../types'
import {
  dangerousMineRarityTableData,
  dangerousMineTableData, legendaryDangerousData, legendaryDangerousTableData,
  riskyMineRarityTableData,
  riskyMineTableData
} from './helpers'
import { getStringFromUpperCase } from '../helpers'
import { RootState } from '../../redux/store'

type RiskyDangerousTableType = {
  active: boolean,
  closeHandler: (value: any) => void,
  submitFunction: any,
  selectedItem: InventoryItemType
  isRisky: boolean
}

const RiskyDangerousTable: React.FC<RiskyDangerousTableType> = ({
                                                                  active,
                                                                  closeHandler,
                                                                  submitFunction,
                                                                  isRisky = true,
                                                                  selectedItem
                                                                }) => {
  const dispatch = useDispatch()
  const templates = useSelector((state: RootState) => state.user.templates)

  let objectToUse: any

  const template = templates.find(temp => temp.template_id == selectedItem?.template_id)

  if (!selectedItem || !template) return null

  let rarityData: any

  if (isRisky) {
    objectToUse = riskyMineTableData
    rarityData = riskyMineRarityTableData
  } else {
    if (template.rarity === 'legendary') {
      objectToUse = legendaryDangerousData
      rarityData = legendaryDangerousTableData
    } else {
      objectToUse = dangerousMineTableData
      rarityData = dangerousMineRarityTableData
    }
  }
  // console.log('rarityData', rarityData)
  return (
    <div
      className={active ? 'modal-wrapper active' : 'modal-wrapper'}
      onClick={() => {
        closeHandler({ isShow: false })
      }}
    >
      <div
        className={
          active
            ? 'modal-container-exchange active'
            : 'modal-container-exchange'
        }
        onClick={(e) => e.stopPropagation()}
      >
        <div className='table-container'>
          <img className='exchange-background' src={exchangeBackgroundImg} alt='' />
          <img id='table-header-name-text' src={isRisky ? riskyTitleImg : dangerousTitleImg} alt='' />
          <span id='table-text'>
            After using unsafe mine, the tool goes on cooldown for
            <span
              style={{ color: '#FFED7D' }}> {rarityData['time']} hours</span>
          </span>
          <img id='table-content-bg-img' src={tableBgImg} alt='' />
          <span id='table-content-rarity-text'>
            Rarity
          </span>
          <span id='table-content-epic-text'>
            {getStringFromUpperCase(template?.rarity || '')}
          </span>
          {
            Object.keys(objectToUse).map((key) => {
              return (
                <React.Fragment key={objectToUse[key]}>
                  <img
                    id={`table-white-bg-${key}`}
                    className='table-white-bg'
                    src={whiteBgImg}
                    alt='' />
                  <span
                    id={`table-white-text-${key}`}
                    className='table-white-text'>{objectToUse[key]}</span>
                  <img id={`table-violet-bg-${key}`} className='table-violet-bg' src={violetBgImg} alt='' />
                  <span id={`table-violet-text-${key}`} className='table-violet-text'>
                    {rarityData[(template?.rarity === 'legendary' && !isRisky) ? template.template_name : template?.rarity][key]}
                  </span>
                </React.Fragment>
              )
            })
          }

          {/*<img id='table-white-bg-1' className='table-white-bg' src={whiteBgImg} alt='' />*/}
          {/*<span id='table-white-text-1' className='table-white-text'>Receive tokens for full durability</span>*/}
          {/*<img id='table-white-bg-2' className='table-white-bg' src={whiteBgImg} alt='' />*/}
          {/*<span id='table-white-text-2' className='table-white-text'>Receive tokens for full durability</span>*/}
          {/*<img id='table-white-bg-3' className='table-white-bg' src={whiteBgImg} alt='' />*/}
          {/*<span id='table-white-text-3' className='table-white-text'>Receive tokens for full durability</span>*/}
          {/*<img id='table-white-bg-4' className='table-white-bg' src={whiteBgImg} alt='' />*/}
          {/*<span id='table-white-text-4' className='table-white-text'>Receive tokens for full durability</span>*/}
          {/*<img id='table-white-bg-5' className='table-white-bg' src={whiteBgImg} alt='' />*/}
          {/*<span id='table-white-text-5' className='table-white-text'>Receive tokens for full durability</span>*/}
          {/*<img id='table-white-bg-6' className='table-white-bg' src={whiteBgImg} alt='' />*/}
          {/*<span id='table-white-text-6' className='table-white-text'>Receive tokens for full durability</span>*/}
          {/*<img id='table-white-bg-7' className='table-white-bg' src={whiteBgImg} alt='' />*/}
          {/*<span id='table-white-text-7' className='table-white-text'>Receive tokens for full durability</span>*/}
          {/*<img id='table-white-bg-8' className='table-white-bg' src={whiteBgImg} alt='' />*/}
          {/*<span id='table-white-text-8' className='table-white-text'>Receive tokens for full durability</span>*/}

          {/*<img id='table-violet-bg-1' className='table-violet-bg' src={violetBgImg} alt='' />*/}
          {/*<span id='table-violet-text-1' className='table-violet-text'>50%</span>*/}
          {/*<img id='table-violet-bg-2' className='table-violet-bg' src={violetBgImg} alt='' />*/}
          {/*<span id='table-violet-text-2' className='table-violet-text'>50%</span>*/}
          {/*<img id='table-violet-bg-3' className='table-violet-bg' src={violetBgImg} alt='' />*/}
          {/*<span id='table-violet-text-3' className='table-violet-text'>50%</span>*/}
          {/*<img id='table-violet-bg-4' className='table-violet-bg' src={violetBgImg} alt='' />*/}
          {/*<span id='table-violet-text-4' className='table-violet-text'>50%</span>*/}
          {/*<img id='table-violet-bg-5' className='table-violet-bg' src={violetBgImg} alt='' />*/}
          {/*<span id='table-violet-text-5' className='table-violet-text'>50%</span>*/}
          {/*<img id='table-violet-bg-6' className='table-violet-bg' src={violetBgImg} alt='' />*/}
          {/*<span id='table-violet-text-6' className='table-violet-text'>50%</span>*/}
          {/*<img id='table-violet-bg-7' className='table-violet-bg' src={violetBgImg} alt='' />*/}
          {/*<span id='table-violet-text-7' className='table-violet-text'>50%</span>*/}
          {/*<img id='table-violet-bg-8' className='table-violet-bg' src={violetBgImg} alt='' />*/}
          {/*<span id='table-violet-text-8' className='table-violet-text'>50%</span>*/}
          <img
            id='table-yes-btn'
            onClick={() => {
              dispatch(submitFunction)
              closeHandler({ isShow: false })
            }}
            src={yesImg}
            alt='' />
          <img
            onClick={() => {
              closeHandler({ isShow: false })
            }}
            id='table-no-btn'
            src={noImg}
            alt=''
          />
        </div>
      </div>
    </div>
  )
}

export default RiskyDangerousTable
