import React, { FC } from 'react'

import './lands.css'
import exchangeCloseImg from '../../img/exchange-close.png'
import exchangeBackgroundImg from '../../img/exchange-background.png'
import landsTitleImg from '../../img/lands/lands-header.png'
import joinBtnImg from '../../img/lands/join-btn.png'
import setLandBtnImg from '../../img/lands/set-land-btn.png'
import settingsBtnImg from '../../img/lands/settings-btn.png'
import whiteBgImg from '../../img/table/white-text-plate.png'

type LandsPropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}

const LandsModal: FC<LandsPropsType> = ({ active, setActive }) => {
  const landsId = []

  for (let i = 1; i < 51; i++) {
    landsId.push(i)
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
              landsId.map((item: any) => {
                return (
                  <React.Fragment key={`lands-${item}`}>
                    <div className='lands-table-item'>
                      <img className='lands-table-item-white-bg' src={whiteBgImg} />
                      <span className='lands-table-item-id'>
                        #{item}
                      </span>
                      <span className='lands-table-item-fee'>
                        5%
                      </span>
                      <span className='lands-table-item-owner'>
                        diggerstest1
                      </span>
                      <span className='lands-table-item-players'>
                        0 / 50
                      </span>
                      <img className='lands-table-item-join-btn controls-container-button-land' src={joinBtnImg}
                           alt='' />
                      <img className='lands-table-item-settings-btn controls-container-button-land' src={settingsBtnImg}
                           alt='' />
                      <img className='lands-table-item-set-land-btn controls-container-button-land' src={setLandBtnImg}
                           alt='' />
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