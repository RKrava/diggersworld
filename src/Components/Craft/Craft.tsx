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
        className={active ? 'modal-craft-container modal-container active' : 'modal-craft-container modal-container'}
        onClick={e => e.stopPropagation()}>
        <section className='vertical-carousel-container'>
          {
            templates.map((template: TemplateType) => {
              if (template.rarity === 'legendary')
              {return null}

              return (
                <img
                  key={template.template_id}
                  src={template.imgLink}
                  onClick={() => setSelected(template.template_id)}
                  className={
                    template.template_id === selectedTemplate?.template_id
                      ? 'carousel__img--item active'
                      : 'carousel__img--item'
                  }

                />
              )
            })}
        </section>
        <div style={{ marginLeft: '55px' }}>
          <div className='craft-main-place'>
            <h2 className='text-tool-name'>{getStringFromUpperCase(selectedTemplate?.template_name as string)}</h2>
            <div style={{ display: 'flex' }}>
              <div style={{ marginLeft: '20px' }}>
                <img srcSet={selectedTemplate?.imgLink} className='craft-main-img' />
              </div>
              <div style={{ margin: '10px 0 15px 20px' }}>
                <p className='toolData'>Rarity: {getStringFromUpperCase(selectedTemplate?.rarity as string)}</p>
                <p className='toolData'>Type: <img className='craft-mine-token'
                                                   src={selectedTemplate?.type === 'sulf' ? SulfPng :
                                                     selectedTemplate?.type === 'iron' ? IronPng : DiamondsPng}
                                                   alt={selectedTemplate?.type} /></p>
                <p className='toolData'>Craft cost: {createStringWithImg(selectedTemplate?.craftCost)}</p>
                <p className='toolData'>Rewards: {createStringWithImg(selectedTemplate?.rewards)}</p>
                <p className='toolData'>Durability: {selectedTemplate?.init_durability}</p>
                <p className='toolData'>Repair cost: {createStringWithImg(selectedTemplate?.repair_cost)}</p>
              </div>
            </div>

            <img
              src={craftImg}
              className='craft-control-button'
              onClick={() => dispatch(craftThunk(selectedTemplate as TemplateType))}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Craft

