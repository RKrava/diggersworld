import React, { FC, useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './Craft.css'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { TemplateType } from '../types'
import { craftThunk } from '../../redux/user/craftThunk'
import craftImg from '../../img/craft.png'
import { getBalanceString } from '../helpers'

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
  return (
    <div className={active ? 'modal-wrapper active' : 'modal-wrapper'} onClick={() => setActive(false)}>
      <div
        className={active ? 'modal-craft-container modal-container active' : 'modal-craft-container modal-container'}
        onClick={e => e.stopPropagation()}>
        <section className='vertical-carousel-container'>
          {
            templates.map((template: TemplateType) => {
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
        <div className='selected-item-info'>
          <h2>{selectedTemplate?.template_name}</h2>
          <img srcSet={selectedTemplate?.imgLink} className='craft-main-img' />
          <p className='toolData'>Rarity: {selectedTemplate?.rarity}</p>
          <p className='toolData'>Type: {selectedTemplate?.type}</p>
          <p className='toolData'>Craft cost: {getBalanceString(selectedTemplate?.craftCost)}</p>
          <p className='toolData'>Rewards: {getBalanceString(selectedTemplate?.rewards)}</p>
          <p className='toolData'>Durability: {selectedTemplate?.init_durability}</p>
          <p className='toolData'>Repair cost: {getBalanceString(selectedTemplate?.repair_cost)}</p>
          <img
            src={craftImg}
            className='craft-control-button'
            onClick={() => dispatch(craftThunk(selectedTemplate as TemplateType))}
          />
        </div>
      </div>
    </div>
  )
}

export default Craft

