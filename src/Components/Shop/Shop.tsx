import React, { FC, useState } from 'react'
import exchangeBackgroundImg from '../../img/exchange-background.png'
import exchangeCloseImg from '../../img/exchange-close.png'
import shopHeaderImg from '../../img/shop/Sh.png'
import infoBgImg from '../../img/shop/info-bg.png'
import dataBgImg from '../../img/shop/data-bg.png'
import tableImg from '../../img/shop/table.png'
import buyImg from '../../img/shop/buy.png'
import priceBarImg from '../../img/shop/price-bar.png'
import infoIconImg from '../../img/shop/info-icon.png'
import idleImg from '../../img/shop/Idle.png'
import selectedIdleImg from '../../img/shop/highlighted.png'
import buyBtnDisabledImg from '../../img/shop/buy-disabled.png'
import priceBarDisabledImg from '../../img/shop/price-bar-disabled.png'
import chestDescBgImg from '../../img/shop/chest-desc-bg.png'

import './shop.css'
import DiamondsPng from '../../img/diamonds.png'
import { ShopData } from './helpers'
import { useDispatch, useSelector } from 'react-redux'
import { shopThunk } from '../../redux/user/shopThunk'
import locketChestImg from '../../img/shop/locket-chest.png'
import { RootState } from '../../redux/store'
import { chainsData } from '../LoginChoose/helpers'
import SulfPng from '../../img/sulf.png'
import IronPng from '../../img/iron.png'

type ShopPropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}

const Shop: FC<ShopPropsType> = ({ active, setActive }) => {
  const [selectedChest, changeSelectedChest] = useState(0)
  const gameBalance = useSelector((state: RootState) => state.user.gameBalance)
  const dispatch = useDispatch()
  const isUserHaveTokens = (price: string | number, fullPrice: { iron: number, sulf: number, diamond: number} | undefined) => {
    if (fullPrice) {
      return gameBalance.iron >= fullPrice.iron && gameBalance.sulf >= fullPrice.sulf && gameBalance.diamond > fullPrice.diamond
    }
    return gameBalance.diamond >= +price
  }

  const generateShopCost = () => {
    let currentRow = 0

    return Object.entries(ShopData[selectedChest].fullPrice as any).map((entry: any) => {
      if (entry[1] != 0) {
        currentRow += 1

        return (
          <React.Fragment key={entry.toLocaleString()}>
            <img id={`shop-details-token-${currentRow}`}
                 src={entry[0] === 'sulf' ? SulfPng :
                   entry[0] === 'iron' ? IronPng : DiamondsPng}
                 alt='' />
            <span id={`shop-details-tokens-count-${currentRow}`}>
            {entry[1]}
          </span>
          </React.Fragment>
        )
      }
    })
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
        <div className='exchange-header'>
          <img className='exchange-background' src={exchangeBackgroundImg} alt='' />
          <img id='shop-header' src={shopHeaderImg} alt='' />
          <img className='exchange-close' onClick={() => setActive(false)} src={exchangeCloseImg} alt='' />

          <section id='shop-carousel' className='vertical-carousel-container'>
            {ShopData.map((item, index) => {
              const key = Math.floor(Math.random() * 10000000)
              return (
                <React.Fragment key={item.templateId + item.name + key}>
                  <div
                    style={{
                      ...(index !== 0 ? {
                        marginTop: '-7%',
                        zIndex: `${ShopData.length - index}`
                      } : { zIndex: `${ShopData.length}` })
                    }}
                    onClick={() => changeSelectedChest(index)}
                    className='shop-carousel-item'>
                    <img
                      className='shop-carousel-item-idle'
                      srcSet={selectedChest === index ? selectedIdleImg : idleImg}
                    />
                    <img className='shop-carousel-item-img' src={locketChestImg} alt='' />
                    <img className='shop-carousel-item-price-bar'
                         srcSet={isUserHaveTokens(item.price, item.fullPrice) ? priceBarImg : priceBarDisabledImg}
                         alt='' />
                    <span className='shop-carousel-item-price-bar-name' style={(item.cssId === 'small-bag' || item.cssId === 'drill') ? {left:'55%'} : {}}>
                      {item.name}
                    </span>
                    {
                      !item.fullPrice && (
                        <>
                          <img className='shop-carousel-item-price-bar-token' src={DiamondsPng} alt='' />
                          <span className='shop-carousel-item-price-bar-token-count'>
                            {item.price}
                          </span>
                        </>
                      )
                    }
                  </div>
                </React.Fragment>
              )
            })}
          </section>

          <img id='shop-details-background' src={infoBgImg} alt='' />
          <span id='shop-details-name'>
            {ShopData[selectedChest].name}
          </span>
          {ShopData[selectedChest].fullPrice ? (
            generateShopCost()
          ) : (
            <>
              <img id='shop-details-token' src={DiamondsPng} alt='' />
              <span id='shop-details-tokens-count'>
                {ShopData[selectedChest].price}
              </span>
            </>
          )}

          <img className='shop-details-chest-img' id={ShopData[selectedChest].cssId} src={ShopData[selectedChest].img}
               alt='' />
          <img id='shop-details-info-bg' src={dataBgImg} alt='' />
          <img id='shop-details-info-icon-img' src={infoIconImg} alt='' />
          <span id='shop-details-chances-text'>
            Chances:
          </span>

          {ShopData[selectedChest].rarityTool.map((item, index) => {
            return (
              <React.Fragment key={item.type + index}>
                <span id={'shop-details-type-text-' + (index + 1)}>
                  {item.type}
                </span>

                <span id={'shop-details-type-percent-' + (index + 1)}>
                  {item.percent <= 0 ? '' : `${item.percent} %`}
                </span>
              </React.Fragment>
            )
          })}

          <img id='shop-details-table' src={tableImg} alt='' />
          <img id='shop-details-chest-description' src={chestDescBgImg} alt='' />
          <span id='shop-details-chest-description-text'>{ShopData[selectedChest].description}</span>
          <img
            onClick={() => {
              dispatch(shopThunk(ShopData[selectedChest]))
            }}
            style={{ ...(!isUserHaveTokens(ShopData[selectedChest].price, ShopData[selectedChest].fullPrice) && { pointerEvents: 'none' }) }}
            id='shop-details-but-btn'
            className='controls-container-button'
            srcSet={isUserHaveTokens(ShopData[selectedChest].price, ShopData[selectedChest].fullPrice) ? buyImg : buyBtnDisabledImg}
            alt=''
          />
        </div>
      </div>
    </div>
  )
}

export default Shop