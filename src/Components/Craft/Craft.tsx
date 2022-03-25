import React, { FC, useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './Craft.css'
import { Button } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { InventoryItemType, TemplateType } from '../types'
import { craftThunk } from '../../redux/user/craftThunk'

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
                className={active ? 'modal-mine-container modal-container active' : 'modal-mine-container modal-container'}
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
                    <Button
                        className='mine-control-button'
                        onClick={() => dispatch(craftThunk(selectedTemplate as TemplateType))}
                        variant='primary'
                    >
                        Craft
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default Craft

