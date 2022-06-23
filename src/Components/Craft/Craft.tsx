import React, { FC, useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './Craft.css'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { InventoryItemType, TemplateType } from '../types'
import { craftThunk } from '../../redux/user/craftThunk'
import craftImg from '../../img/craft-old.png'
import { getCraftImages, getStringFromUpperCase } from '../helpers'
import SulfPng from '../../img/sulf.png'
import IronPng from '../../img/iron.png'
import DiamondsPng from '../../img/diamonds.png'
import { BalanceEnum, BalanceType } from '../../redux/types'
import { Container, Row } from 'react-bootstrap'
import exchangeBackgroundImg from '../../img/exchange-background.png'
import exchangeCloseImg from '../../img/exchange-close.png'
import craftTitleImg from '../../img/title-craft.png'
import craftLeftScrollImg from '../../img/left-craft-scroll.png'
import craftRightScrollImg from '../../img/right-craft-scroll.png'
import craftTextImg from '../../img/craft-name.png'
import craftBlockBgImg from '../../img/craft/craft-block-bg.png'
import craftItemBgImg from '../../img/craft/craft-item-bg.png'
import durabilityImg from '../../img/craft/durability.png'
import craftCostBgImg from '../../img/craft/craft-cost-bg.png'
import craftBtnImg from '../../img/craft/craft-btn.png'
import craftDisabledBtnImg from '../../img/craft/craft-off-btn.png'
import data from '../../data.json'

type CraftPropsType = {
  active: boolean,
  setActive: (isActive: boolean) => void
}

export const getRewards = (balance: BalanceType | undefined, discount = 0) => {
  if (balance) {

    return Object.entries(balance).map(entry => {
      if (entry[1] != 0) {
        if (discount) {
          return Number(entry[1] * (1 + discount)).toFixed(1)
        }
        return entry[1]
      }
      return null
    }).filter(entire => entire !== null)
  }
  return null
}

const Craft: FC<CraftPropsType> = ({ active, setActive }) => {
  const dispatch = useDispatch()
  const templates = useSelector((state: RootState) => state.user.templates)
  const gameBalance = useSelector((state: RootState) => state.user.gameBalance)
  const stakedList = useSelector((state: RootState) => state.user.stakedList)
  const discounts = useSelector((state: RootState) => state.user.discounts)
  const [selectedTemplate, changeSelectedTemplate] = useState<TemplateType | null>(
    null
  )
  const [isUserPassHolder, updateUserPassHolder] = useState(false)
  const [currentStep, updateCurrentStep] = useState(0)

  const selectTemplate = (selectedId?: string): void => {
    const selected =
      templates.find((template) => template.template_id === selectedId) || templates[0]
    changeSelectedTemplate(selected)
  }

  useEffect(() => {
    updateUserPassHolder(!!stakedList.find(sl => sl.template_id == data.pass))
  }, [stakedList.length])

  useEffect(() => {
    selectTemplate(selectedTemplate?.template_id)
  }, [templates])

  const getCraftCost = (balance: BalanceType | undefined, currentColumn: number) => {
    if (balance) {
      let currentRow = 0
      const craftDiscount = 1 - discounts.craft - (isUserPassHolder ? 0.05 : 0)

      return Object.entries(balance).map(entry => {
        if (entry[1] != 0) {
          currentRow += 1
          return (
            <React.Fragment key={entry.toLocaleString()}>
              <img
                id={`craft-block-${currentColumn}-token-cost-craft-${currentRow}`}
                className='craft-block-token-cost-craft'
                src={entry[0] === 'sulf' ? SulfPng :
                  entry[0] === 'iron' ? IronPng : DiamondsPng}
                alt='' />
              <span
                id={`craft-block-${currentColumn}-craft-cost-craft-count-${currentRow}`}
                className='craft-block-craft-cost-craft-count-text'>
              {craftDiscount != 1 ? Number(entry[1] * craftDiscount).toFixed(1) : entry[1]}
             </span>
            </React.Fragment>
          )
        }
        return null
      })
    }
    return null
  }

  const getCraftRepair = (balance: BalanceType | undefined, currentColumn: number) => {
    if (balance) {
      let currentRow = 0
      return Object.entries(balance).map(entry => {
        if (entry[1] != 0) {
          currentRow += 1
          return (
            <React.Fragment key={entry.toLocaleString()}>
              <img
                id={`craft-block-${currentColumn}-token-cost-repair-${currentRow}`}
                className='craft-block-token-cost-craft'
                src={entry[0] === 'sulf' ? SulfPng :
                  entry[0] === 'iron' ? IronPng : DiamondsPng}
                alt='' />
              <span
                id={`craft-block-${currentColumn}-craft-cost-repair-count-${currentRow}`}
                className='craft-block-craft-cost-craft-count-text'>
              {entry[1]}
            </span>
            </React.Fragment>
          )
        }
        return null
      })
    }
    return null
  }

  const isUserHaveTokens = (balance: BalanceType) => {
    let counter = 0
    const craftDiscount = 1 - discounts.craft - (isUserPassHolder ? 0.05 : 0)

    Object.keys(balance).forEach((key) => {
      if ((gameBalance[key as BalanceEnum] >= (balance[key as BalanceEnum] * craftDiscount)) && balance[key as BalanceEnum]) {
        counter += 1
      }
    })
    return counter === 2
  }

  return (
    <div className={active ? 'modal-wrapper active' : 'modal-wrapper'} onClick={() => setActive(false)}>
      <div
        className={active ? 'modal-container-exchange active' : 'modal-container-exchange'}
        onClick={(e) => e.stopPropagation()}
      >
        <div id='craft-container'>
          <img className='exchange-background' src={exchangeBackgroundImg} alt='' />
          <img id='craft-header' src={craftTitleImg} alt='' />
          <img id='craft-name' src={craftTextImg} alt='' />
          <img className='exchange-close' onClick={() => setActive(false)} src={exchangeCloseImg} alt='' />
          <img
            onClick={() => {
              if (currentStep === 0) return
              const nextStep = currentStep - 4
              updateCurrentStep(nextStep)
            }}
            id='craft-left-scroll'
            src={craftLeftScrollImg}
            alt='' />
          <img
            onClick={() => {
              const nextStep = currentStep + 4
              if (nextStep >= 12) return
              updateCurrentStep(nextStep)
            }}
            id='craft-right-scroll'
            src={craftRightScrollImg}
            alt=''
          />

          {templates.filter(item => item.rarity !== 'legendary').filter((item, index) => index >= currentStep && index < currentStep + 4).map((template, index) => {
            const rightIndex = index + 1

            return (
              <div key={rightIndex} id={`craft-block-${rightIndex}`}>
                <img id={`craft-block-${rightIndex}-img`} src={craftBlockBgImg} alt='' />
                <img id={`craft-block-${rightIndex}-item-img`} srcSet={getCraftImages(template)} alt='' />
                <img id={`craft-block-${rightIndex}-durability-img`} src={durabilityImg} alt='' />
                <span id={`craft-block-${rightIndex}-durability-text`}>
                  {template.init_durability}
                </span>
                <span id={`craft-block-${rightIndex}-rarity-text`}>
                  Rarity:
                </span>
                <span id={`craft-block-${rightIndex}-rarity-desc-text`}>
                  {getStringFromUpperCase(template.rarity as string)}
                </span>
                <span id={`craft-block-${rightIndex}-rewards-text`}>
                  Rewards:
                </span>
                <img id={`craft-block-${rightIndex}-token`} src={template?.type === 'sulf' ?
                  SulfPng : template?.type === 'iron' ? IronPng : DiamondsPng} alt='' />
                <span id={`craft-block-${rightIndex}-token-rewards`}>
                  {getRewards(template?.rewards)}
                </span>
                <img id={`craft-block-${rightIndex}-craft-cost-bg`} src={craftCostBgImg} alt='' />
                <span id={`craft-block-${rightIndex}-craft-cost-text`} className='craft-block-craft-cost-text'>
                  Cost:
                </span>
                <span id={`craft-block-${rightIndex}-craft-cost-craft-text`}
                      className='craft-block-craft-cost-craft-text'>
                  Craft
                </span>
                <span id={`craft-block-${rightIndex}-craft-cost-repair-text`}
                      className='craft-block-craft-cost-craft-text'>
                  Repair
                </span>
                {getCraftCost(template?.craftCost, rightIndex)}
                {getCraftRepair(template?.repair_cost, rightIndex)}
                {isUserHaveTokens(template?.craftCost) ? (
                  <img
                    onClick={() => dispatch(craftThunk(template))}
                    id={`craft-block-${rightIndex}-craft-btn`}
                    className='craft-block-craft-btn'
                    src={craftBtnImg}
                    alt=''
                  />
                ) : (
                  <img
                    id={`craft-block-${rightIndex}-craft-btn`}
                    className='craft-block-craft-btn'
                    src={craftDisabledBtnImg}
                    alt='' />
                )}

              </div>
            )
          })}
          {/*<div id='craft-block-1'>*/}
          {/*<img id='craft-block-1-img' src={craftBlockBgImg} alt='' />*/}
          {/*<img id='craft-block-1-item-img' src={craftItemBgImg} alt='' />*/}
          {/*<img id='craft-block-1-durability-img' src={durabilityImg} alt='' />*/}
          {/*<span id='craft-block-1-durability-text'>*/}
          {/*  19*/}
          {/*</span>*/}
          {/*<span id='craft-block-1-rarity-text'>*/}
          {/*  Rarity:*/}
          {/*</span>*/}
          {/*<span id='craft-block-1-rarity-desc-text'>*/}
          {/*  Rare*/}
          {/*</span>*/}
          {/*<span id='craft-block-1-rewards-text'>*/}
          {/*  Rewards:*/}
          {/*</span>*/}
          {/*<img id='craft-block-1-token' src={SulfPng} alt='' />*/}
          {/*<span id='craft-block-1-token-rewards'>*/}
          {/*  175*/}
          {/*</span>*/}
          {/*<img id='craft-block-1-craft-cost-bg' src={craftCostBgImg} alt='' />*/}
          {/*<span id='craft-block-1-craft-cost-text' className='craft-block-craft-cost-text'>*/}
          {/*  Cost:*/}
          {/*</span>*/}
          {/*<span id='craft-block-1-craft-cost-craft-text' className='craft-block-craft-cost-craft-text'>*/}
          {/*  Craft*/}
          {/*</span>*/}
          {/*<span id='craft-block-1-craft-cost-repair-text' className='craft-block-craft-cost-craft-text'>*/}
          {/*  Repair*/}
          {/*</span>*/}
          {/*<img id='craft-block-1-token-cost-craft-1' className='craft-block-token-cost-craft' src={SulfPng} alt='' />*/}
          {/*<span id='craft-block-1-craft-cost-craft-count-1' className='craft-block-craft-cost-craft-count-text'>*/}
          {/*  2560*/}
          {/*</span>*/}

          {/*<img id='craft-block-1-token-cost-craft-2' className='craft-block-token-cost-craft' src={IronPng} alt='' />*/}
          {/*<span id='craft-block-1-craft-cost-craft-count-2' className='craft-block-craft-cost-craft-count-text'>*/}
          {/*  2560*/}
          {/*</span>*/}

          {/*<img id='craft-block-1-token-cost-repair-1' className='craft-block-token-cost-craft' src={SulfPng} alt='' />*/}
          {/*<span id='craft-block-1-craft-cost-repair-count-1' className='craft-block-craft-cost-craft-count-text'>*/}
          {/*  150*/}
          {/*</span>*/}

          {/*<img id='craft-block-1-token-cost-repair-2' className='craft-block-token-cost-craft' src={SulfPng} alt='' />*/}
          {/*<span id='craft-block-1-craft-cost-repair-count-2' className='craft-block-craft-cost-craft-count-text'>*/}
          {/*  150*/}
          {/*</span>*/}

          {/*<img id='craft-block-1-craft-btn' className='craft-block-craft-btn' src={craftBtnImg} alt='' />*/}
          {/*</div>*/}

          {/*<div id='craft-block-2'>*/}
          {/*  <img id='craft-block-2-img' src={craftBlockBgImg} alt='' />*/}
          {/*  <img id='craft-block-2-item-img' src={craftItemBgImg} alt='' />*/}
          {/*  <img id='craft-block-2-durability-img' src={durabilityImg} alt='' />*/}
          {/*  <span id='craft-block-2-durability-text'>*/}
          {/*    19*/}
          {/*  </span>*/}
          {/*  <span id='craft-block-2-rarity-text'>*/}
          {/*    Rarity:*/}
          {/*  </span>*/}
          {/*  <span id='craft-block-2-rarity-desc-text'>*/}
          {/*    Rare*/}
          {/*  </span>*/}
          {/*  <span id='craft-block-2-rewards-text'>*/}
          {/*    Rewards:*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-2-token' src={IronPng} alt='' />*/}
          {/*  <span id='craft-block-2-token-rewards'>*/}
          {/*    456*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-2-craft-cost-bg' src={craftCostBgImg} alt='' />*/}
          {/*  <span id='craft-block-2-craft-cost-text' className='craft-block-craft-cost-text'>*/}
          {/*    Cost:*/}
          {/*  </span>*/}
          {/*  <span id='craft-block-2-craft-cost-craft-text' className='craft-block-craft-cost-craft-text'>*/}
          {/*    Craft*/}
          {/*  </span>*/}
          {/*  <span id='craft-block-2-craft-cost-repair-text' className='craft-block-craft-cost-craft-text'>*/}
          {/*    Repair*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-2-token-cost-craft-1' className='craft-block-token-cost-craft' src={SulfPng} alt='' />*/}
          {/*  <span id='craft-block-2-craft-cost-craft-count-1' className='craft-block-craft-cost-craft-count-text'>*/}
          {/*    2560*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-2-token-cost-craft-2' className='craft-block-token-cost-craft' src={IronPng} alt='' />*/}
          {/*  <span id='craft-block-2-craft-cost-craft-count-2' className='craft-block-craft-cost-craft-count-text'>*/}
          {/*    2560*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-2-token-cost-repair-1' className='craft-block-token-cost-craft' src={SulfPng} alt='' />*/}
          {/*  <span id='craft-block-2-craft-cost-repair-count-1' className='craft-block-craft-cost-craft-count-text'>*/}
          {/*    150*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-2-token-cost-repair-2' className='craft-block-token-cost-craft' src={SulfPng} alt='' />*/}
          {/*  <span id='craft-block-2-craft-cost-repair-count-2' className='craft-block-craft-cost-craft-count-text'>*/}
          {/*    150*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-2-craft-btn' className='craft-block-craft-btn' src={craftBtnImg} alt='' />*/}

          {/*</div>*/}
          {/*<div id='craft-block-3'>*/}
          {/*  <img id='craft-block-3-img' src={craftBlockBgImg} alt='' />*/}
          {/*  <img id='craft-block-3-item-img' src={craftItemBgImg} alt='' />*/}
          {/*  <img id='craft-block-3-durability-img' src={durabilityImg} alt='' />*/}
          {/*  <span id='craft-block-3-durability-text'>*/}
          {/*    19*/}
          {/*  </span>*/}
          {/*  <span id='craft-block-3-rarity-text'>*/}
          {/*    Rarity:*/}
          {/*  </span>*/}
          {/*  <span id='craft-block-3-rarity-desc-text'>*/}
          {/*    Rare*/}
          {/*  </span>*/}
          {/*  <span id='craft-block-3-rewards-text'>*/}
          {/*    Rewards:*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-3-token' src={DiamondsPng} alt='' />*/}
          {/*  <span id='craft-block-3-token-rewards'>*/}
          {/*    321*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-3-craft-cost-bg' src={craftCostBgImg} alt='' />*/}
          {/*  <span id='craft-block-3-craft-cost-text' className='craft-block-craft-cost-text'>*/}
          {/*    Cost:*/}
          {/*  </span>*/}
          {/*  <span id='craft-block-3-craft-cost-craft-text' className='craft-block-craft-cost-craft-text'>*/}
          {/*    Craft*/}
          {/*  </span>*/}
          {/*  <span id='craft-block-3-craft-cost-repair-text' className='craft-block-craft-cost-craft-text'>*/}
          {/*    Repair*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-3-token-cost-craft-1' className='craft-block-token-cost-craft' src={SulfPng} alt='' />*/}
          {/*  <span id='craft-block-3-craft-cost-craft-count-1' className='craft-block-craft-cost-craft-count-text'>*/}
          {/*    2560*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-3-token-cost-craft-2' className='craft-block-token-cost-craft' src={IronPng} alt='' />*/}
          {/*  <span id='craft-block-3-craft-cost-craft-count-2' className='craft-block-craft-cost-craft-count-text'>*/}
          {/*    2560*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-3-token-cost-repair-1' className='craft-block-token-cost-craft' src={SulfPng} alt='' />*/}
          {/*  <span id='craft-block-3-craft-cost-repair-count-1' className='craft-block-craft-cost-craft-count-text'>*/}
          {/*    150*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-3-token-cost-repair-2' className='craft-block-token-cost-craft' src={SulfPng} alt='' />*/}
          {/*  <span id='craft-block-3-craft-cost-repair-count-2' className='craft-block-craft-cost-craft-count-text'>*/}
          {/*    150*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-3-craft-btn' className='craft-block-craft-btn' src={craftBtnImg} alt='' />*/}

          {/*</div>*/}

          {/*<div id='craft-block-4'>*/}
          {/*  <img id='craft-block-4-img' src={craftBlockBgImg} alt='' />*/}
          {/*  <img id='craft-block-4-item-img' src={craftItemBgImg} alt='' />*/}
          {/*  <img id='craft-block-4-durability-img' src={durabilityImg} alt='' />*/}
          {/*  <span id='craft-block-4-durability-text'>*/}
          {/*    19*/}
          {/*  </span>*/}
          {/*  <span id='craft-block-4-rarity-text'>*/}
          {/*    Rarity:*/}
          {/*  </span>*/}
          {/*  <span id='craft-block-4-rarity-desc-text'>*/}
          {/*    Rare*/}
          {/*  </span>*/}
          {/*  <span id='craft-block-4-rewards-text'>*/}
          {/*    Rewards:*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-4-token' src={DiamondsPng} alt='' />*/}
          {/*  <span id='craft-block-4-token-rewards'>*/}
          {/*    11*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-4-craft-cost-bg' src={craftCostBgImg} alt='' />*/}
          {/*  <span id='craft-block-4-craft-cost-text' className='craft-block-craft-cost-text'>*/}
          {/*    Cost:*/}
          {/*  </span>*/}
          {/*  <span id='craft-block-4-craft-cost-craft-text' className='craft-block-craft-cost-craft-text'>*/}
          {/*    Craft*/}
          {/*  </span>*/}
          {/*  <span id='craft-block-4-craft-cost-repair-text' className='craft-block-craft-cost-craft-text'>*/}
          {/*    Repair*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-4-token-cost-craft-1' className='craft-block-token-cost-craft' src={SulfPng} alt='' />*/}
          {/*  <span id='craft-block-4-craft-cost-craft-count-1' className='craft-block-craft-cost-craft-count-text'>*/}
          {/*    2560*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-4-token-cost-craft-2' className='craft-block-token-cost-craft' src={IronPng} alt='' />*/}
          {/*  <span id='craft-block-4-craft-cost-craft-count-2' className='craft-block-craft-cost-craft-count-text'>*/}
          {/*    2560*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-4-token-cost-repair-1' className='craft-block-token-cost-craft' src={SulfPng} alt='' />*/}
          {/*  <span id='craft-block-4-craft-cost-repair-count-1' className='craft-block-craft-cost-craft-count-text'>*/}
          {/*    150*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-4-token-cost-repair-2' className='craft-block-token-cost-craft' src={SulfPng} alt='' />*/}
          {/*  <span id='craft-block-4-craft-cost-repair-count-2' className='craft-block-craft-cost-craft-count-text'>*/}
          {/*    150*/}
          {/*  </span>*/}
          {/*  <img id='craft-block-4-craft-btn' className='craft-block-craft-btn' src={craftBtnImg} alt='' />*/}

          {/*</div>*/}

        </div>
      </div>
      {/*<div*/}
      {/*  className={active ? 'modal-craft-container modal-container active' : 'modal-craft-container modal-container'}*/}
      {/*  onClick={e => e.stopPropagation()}>*/}
      {/*  <section className='vertical-carousel-container'>*/}
      {/*    {*/}
      {/*      templates.map((template: TemplateType) => {*/}
      {/*        if (template.rarity === 'legendary')*/}
      {/*        {return null}*/}

      {/*        return (*/}
      {/*          <img*/}
      {/*            key={template.template_id}*/}
      {/*            src={template.imgLink}*/}
      {/*            onClick={() => setSelected(template.template_id)}*/}
      {/*            className={*/}
      {/*              template.template_id === selectedTemplate?.template_id*/}
      {/*                ? 'carousel__img--item active'*/}
      {/*                : 'carousel__img--item'*/}
      {/*            }*/}

      {/*          />*/}
      {/*        )*/}
      {/*      })}*/}
      {/*  </section>*/}
      {/*  <div style={{ marginLeft: '55px' }}>*/}
      {/*    <div className='craft-main-place'>*/}
      {/*      <h2 className='text-tool-name'>{getStringFromUpperCase(selectedTemplate?.template_name as string)}</h2>*/}
      {/*      <div style={{ display: 'flex' }}>*/}
      {/*        <div style={{ marginLeft: '20px' }}>*/}
      {/*          <img srcSet={selectedTemplate?.imgLink} className='craft-main-img' />*/}
      {/*        </div>*/}
      {/*        <div style={{ margin: '10px 0 15px 20px' }}>*/}
      {/*          <p className='toolData'>Rarity: {getStringFromUpperCase(selectedTemplate?.rarity as string)}</p>*/}
      {/*          <p className='toolData'>Type: <img className='craft-mine-token'*/}
      {/*                                             src={selectedTemplate?.type === 'sulf' ? SulfPng :*/}
      {/*                                               selectedTemplate?.type === 'iron' ? IronPng : DiamondsPng}*/}
      {/*                                             alt={selectedTemplate?.type} /></p>*/}
      {/*          <p className='toolData'>Craft cost: {createStringWithImg(selectedTemplate?.craftCost)}</p>*/}
      {/*          <p className='toolData'>Rewards: {createStringWithImg(selectedTemplate?.rewards)}</p>*/}
      {/*          <p className='toolData'>Durability: {selectedTemplate?.init_durability}</p>*/}
      {/*          <p className='toolData'>Repair cost: {createStringWithImg(selectedTemplate?.repair_cost)}</p>*/}
      {/*        </div>*/}
      {/*      </div>*/}

      {/*      <img*/}
      {/*        src={craftImg}*/}
      {/*        className='craft-control-button'*/}
      {/*        onClick={() => dispatch(craftThunk(selectedTemplate as TemplateType))}*/}
      {/*      />*/}
      {/*    </div>*/}
      {/*  </div>*/}
      {/*</div>*/}
    </div>
  )
}

export default Craft

