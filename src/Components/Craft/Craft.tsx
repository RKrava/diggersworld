import React, { FC, useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './Craft.css'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { TemplateType } from '../types'
import { craftThunk } from '../../redux/user/craftThunk'
import craftImg from '../../img/craft-old.png'
import { getStringFromUpperCase } from '../helpers'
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

type CraftPropsType = {
  active: boolean,
  setActive: (isActive: boolean) => void
}

const Craft: FC<CraftPropsType> = ({ active, setActive }) => {
  const dispatch = useDispatch()
  const templates = useSelector((state: RootState) => state.user.templates)
  const [selectedTemplate, changeSelectedTemplate] = useState<TemplateType | null>(
    null
  )

  const selectTemplate = (selectedId?: string): void => {
    const selected =
      templates.find((template) => template.template_id === selectedId) || templates[0]
    changeSelectedTemplate(selected)
  }

  useEffect(() => {
    selectTemplate(selectedTemplate?.template_id)
  }, [templates])

  const setSelected = (id: string) => {
    if (templates.length) {
      selectTemplate(id)
    }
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
          <img id='craft-left-scroll' src={craftLeftScrollImg} alt='' />
          <img id='craft-right-scroll' src={craftRightScrollImg} alt='' />
          <div id='craft-block-1'>
            <img id='craft-block-1-img' src={craftBlockBgImg} alt='' />
            <img id='craft-block-1-item-img' src={craftItemBgImg} alt='' />
            <img id='craft-block-1-durability-img' src={durabilityImg} alt='' />
            <span id='craft-block-1-durability-text'>
              19
            </span>
            <span id='craft-block-1-rarity-text'>
              Rarity:
            </span>
            <span id='craft-block-1-rarity-desc-text'>
              Rare
            </span>
            <span id='craft-block-1-rewards-text'>
              Rewards:
            </span>
            <img id='craft-block-1-token' src={SulfPng} alt='' />
            <span id='craft-block-1-token-rewards'>
              175
            </span>
            <img id='craft-block-1-craft-cost-bg' src={craftCostBgImg} alt='' />
          </div>
          <div id='craft-block-2'>
            <img id='craft-block-2-img' src={craftBlockBgImg} alt='' />
            <img id='craft-block-2-item-img' src={craftItemBgImg} alt='' />
            <img id='craft-block-2-durability-img' src={durabilityImg} alt='' />
            <span id='craft-block-2-durability-text'>
              19
            </span>
            <span id='craft-block-2-rarity-text'>
              Rarity:
            </span>
            <span id='craft-block-2-rarity-desc-text'>
              Rare
            </span>
            <span id='craft-block-2-rewards-text'>
              Rewards:
            </span>
            <img id='craft-block-2-token' src={IronPng} alt='' />
            <span id='craft-block-2-token-rewards'>
              456
            </span>
            <img id='craft-block-2-craft-cost-bg' src={craftCostBgImg} alt='' />
          </div>
          <div id='craft-block-3'>
            <img id='craft-block-3-img' src={craftBlockBgImg} alt='' />
            <img id='craft-block-3-item-img' src={craftItemBgImg} alt='' />
            <img id='craft-block-3-durability-img' src={durabilityImg} alt='' />
            <span id='craft-block-3-durability-text'>
              19
            </span>
            <span id='craft-block-3-rarity-text'>
              Rarity:
            </span>
            <span id='craft-block-3-rarity-desc-text'>
              Rare
            </span>
            <span id='craft-block-3-rewards-text'>
              Rewards:
            </span>
            <img id='craft-block-3-token' src={DiamondsPng} alt='' />
            <span id='craft-block-3-token-rewards'>
              321
            </span>
            <img id='craft-block-3-craft-cost-bg' src={craftCostBgImg} alt='' />
          </div>
          <div id='craft-block-4'>
            <img id='craft-block-4-img' src={craftBlockBgImg} alt='' />
            <img id='craft-block-4-item-img' src={craftItemBgImg} alt='' />
            <img id='craft-block-4-durability-img' src={durabilityImg} alt='' />
            <span id='craft-block-4-durability-text'>
              19
            </span>
            <span id='craft-block-4-rarity-text'>
              Rarity:
            </span>
            <span id='craft-block-4-rarity-desc-text'>
              Rare
            </span>
            <span id='craft-block-4-rewards-text'>
              Rewards:
            </span>
            <img id='craft-block-4-token' src={DiamondsPng} alt='' />
            <span id='craft-block-4-token-rewards'>
              11
            </span>
            <img id='craft-block-4-craft-cost-bg' src={craftCostBgImg} alt='' />
          </div>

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

