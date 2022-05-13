import React from 'react'
import exchangeBackgroundImg from '../../img/exchange-background.png'
import exchangeCloseImg from '../../img/exchange-close.png'
import tableBgImg from '../../img/table/bg.png'
import dangerousTitleImg from '../../img/table/dange-title.png'
import yesImg from '../../img/table/yes.png'
import noImg from '../../img/table/no.png'
import whiteBgImg from '../../img/table/white-text-plate.png'
import violetBgImg from '../../img/table/violet-text-plate.png'

import './RiskyDangerousTable.css'
import { useDispatch } from 'react-redux'

type RiskyDangerousTableType = {
  active: boolean,
  closeHandler: (value: any) => void,
  submitFunction: any
}

const RiskyDangerousTable: React.FC<RiskyDangerousTableType> = ({
                                                                  active,
                                                                  closeHandler,
                                                                  submitFunction
                                                                }) => {
  const dispatch = useDispatch()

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
          <img id='table-header-name-text' src={dangerousTitleImg} alt='' />
          <span id='table-text'>
            After using unsafe mine, the tool goes on cooldown for
            <span style={{ color: '#FFED7D' }}> 12 hours</span>
          </span>
          <img id='table-content-bg-img' src={tableBgImg} alt='' />
          <span id='table-content-rarity-text'>
            Rarity
          </span>
          <span id='table-content-epic-text'>
            Epic
          </span>

          <img id='table-white-bg-1' className='table-white-bg' src={whiteBgImg} alt='' />
          <img id='table-white-bg-2' className='table-white-bg' src={whiteBgImg} alt='' />
          <img id='table-white-bg-3' className='table-white-bg' src={whiteBgImg} alt='' />
          <img id='table-white-bg-4' className='table-white-bg' src={whiteBgImg} alt='' />
          <img id='table-white-bg-5' className='table-white-bg' src={whiteBgImg} alt='' />
          <img id='table-white-bg-6' className='table-white-bg' src={whiteBgImg} alt='' />

          <img id='table-violet-bg-1' className='table-violet-bg' src={violetBgImg} alt='' />
          <img id='table-violet-bg-2' className='table-violet-bg' src={violetBgImg} alt='' />
          <img id='table-violet-bg-3' className='table-violet-bg' src={violetBgImg} alt='' />
          <img id='table-violet-bg-4' className='table-violet-bg' src={violetBgImg} alt='' />
          <img id='table-violet-bg-5' className='table-violet-bg' src={violetBgImg} alt='' />
          <img id='table-violet-bg-6' className='table-violet-bg' src={violetBgImg} alt='' />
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
