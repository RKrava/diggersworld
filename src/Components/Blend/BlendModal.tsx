import React, { FC, useState } from 'react'
import './blend.css'
import blendModalBg from '../../img/blend/blend-bg.png'
import blendHeaderBg from '../../img/blend/blend-title.png'
import exchangeCloseImg from '../../img/exchange-close.png'
import cellsBg from '../../img/blend/4-cells.png'
import blendBtn from '../../img/blend/blend-btn.png'
import blendDisBtn from '../../img/blend/blend-disabled.png'
import firstElectrImg from '../../img/blend/1-electr.png'
import secondElectrImg from '../../img/blend/2-electr.png'
import thirdElectrImg from '../../img/blend/3-electr.png'
import forthElectrImg from '../../img/blend/4-electr.png'
import rightBgImg from '../../img/blend/right-bg.png'
import availableTextImg from '../../img/text_available.png'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { InventoryItemType } from '../types'
import BlendItemsList from './BlendItemsList'
import { getInventoryImg } from '../helpers'
import rareBomb from '../../img/craft/bomb_rare.png'
import epicBomb from '../../img/craft/bomb_epic.png'
import legBomb from '../../img/craft/bomb_leg.png'
import pickRare from '../../img/craft/pick_rare.png'
import pickEpic from '../../img/craft/pick_epic.png'
import pickLeg from '../../img/craft/pick_leg.png'
import hammerEpic from '../../img/craft/hammer_epic.png'
import { blendThunk } from '../../redux/user/blendThunk'
import membershipTextImg from '../../img/text_membership.png'
import data from '../../data.json'
import membershipGold from '../../img/member_gold.png'
import membershipRuby from '../../img/member_ruby.png'
import membershipEmerald from '../../img/member_emerald.png'

type BlendPropsType = {
  active: boolean
  setActive: (isActive: boolean) => void
}

export const acceptableMemberships = [data.membershipStone, data.membershipGold, data.membershipRuby]

const DEFAULT_IMG = [firstElectrImg, secondElectrImg, thirdElectrImg, forthElectrImg]

const DEFAULT_PERCENTS = [0, 52, 80, 100]

const DEFAULT_SET = {
  'bomb': {
    'common': rareBomb,
    'rare': epicBomb,
    'epic': legBomb
  },
  'pickaxe': {
    'common': pickRare,
    'rare': pickEpic,
    'epic': pickLeg
  },
  'jackhammer': {
    'rare': hammerEpic,
    'epic': pickLeg
  }
} as any

export const DEFAULT_MEMBERSHIP_SET = {
  [data.membershipStone]: membershipGold,
  [data.membershipGold]: membershipRuby,
  [data.membershipRuby]: membershipEmerald
} as any

export const DEFAULT_MEMBERSHIP_PERCENTS = {
  [data.membershipStone]: [0, 15, 28, 35],
  [data.membershipGold]: [0, 18, 30, 40],
  [data.membershipRuby]: [0, 22, 35, 60]
} as any

const BlendModal: FC<BlendPropsType> = ({ active, setActive }) => {
  const unStakedList = useSelector((state: RootState) => state.user.unStakedList)
  const templates = useSelector((state: RootState) => state.user.templates)
  const [choosedBlend, changeChoosedBlend] = useState<string>('tools')
  const [selectedUnStakedItems, changeSelectedUnStakedItem] = useState<Array<InventoryItemType>>([])
  const dispatch = useDispatch()

  const setSelected = (id: string) => {
    const itemToSelect = unStakedList.find(item => item.id === id) as InventoryItemType
    if (choosedBlend === 'tools') {
      if (!!selectedUnStakedItems.find(item => item.id === itemToSelect.id)) {
        changeSelectedUnStakedItem(selectedUnStakedItems.filter(item => item.id !== itemToSelect.id))
      } else {
        if ((selectedUnStakedItems?.length || 0) + 1 === 5) return
        const selectedTemplate = templates.find(template => template.template_id == itemToSelect.template_id)
        if (selectedUnStakedItems.length) {
          if (selectedTemplate?.template_id != selectedUnStakedItems[0].template_id) return
        }
        const newArray = [...selectedUnStakedItems, itemToSelect]
        changeSelectedUnStakedItem(newArray)
      }
    } else {
      if (!!selectedUnStakedItems.find(item => item.id === itemToSelect.id)) {
        changeSelectedUnStakedItem(selectedUnStakedItems.filter(item => item.id !== itemToSelect.id))
      } else {
        if ((selectedUnStakedItems?.length || 0) + 1 === 5) return

        if (selectedUnStakedItems.length) {
          if (itemToSelect?.template_id != selectedUnStakedItems[0].template_id) return
        }
        const newArray = [...selectedUnStakedItems, itemToSelect]
        changeSelectedUnStakedItem(newArray)
      }
    }

  }

  const getItemPromoteImg = () => {
    if (choosedBlend === 'tools') {
      const template = templates.find(item => item.template_id == selectedUnStakedItems[0].template_id)
      return DEFAULT_SET[(template as any).template_name][(template as any).rarity]
    } else {
      return DEFAULT_MEMBERSHIP_SET[selectedUnStakedItems[0].template_id]
    }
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
          <img className='blend-background' src={blendModalBg} alt='' />
          <img id='blend-header' src={blendHeaderBg} alt='' />
          <img className='blend-close-btn' onClick={() => setActive(false)} src={exchangeCloseImg} alt='' />

          <img id='blend-cells' src={cellsBg} alt='' />

          <img
            style={{ ...(selectedUnStakedItems.length < 2 && { pointerEvents: 'none' }) }}
            onClick={() => {
              dispatch(blendThunk(selectedUnStakedItems, choosedBlend === 'memberships'))
              changeSelectedUnStakedItem([])
            }}
            className='controls-container-button'
            id='blend-submit-btn'
            src={selectedUnStakedItems.length >= 2 ? blendBtn : blendDisBtn}
            alt=''
          />

          {selectedUnStakedItems.length >= 1 && (
            <>
            <span id='blend-status-text'>
              Success
            </span>
              <span id='blend-counter-text'>
                {choosedBlend === 'tools' ? (
                  `${DEFAULT_PERCENTS[selectedUnStakedItems.length - 1]}%`
                ) : (
                  `${DEFAULT_MEMBERSHIP_PERCENTS[selectedUnStakedItems[0].template_id][selectedUnStakedItems.length - 1]}%`
                )}


              </span>
            </>
          )}

          {
            selectedUnStakedItems.map((item, index) => {
              return (
                <React.Fragment key={index + item.id}>
                  <img className='blend-cell-style' id={`blend-cell-${index + 1}`} src={getInventoryImg(item)} alt='' />
                  <img className='blend-electr-style' id={`blend-electr-${index + 1}`} src={DEFAULT_IMG[index]}
                       alt='' />
                </React.Fragment>
              )
            })
          }

          {selectedUnStakedItems.length >= 1 && <img id='blend-cell-final' src={getItemPromoteImg()} alt='' />}

          <img
            className={`${choosedBlend === 'tools' && 'selected'}`}
            id='blend-available-icon'
            src={availableTextImg}
            onClick={() => {
              changeSelectedUnStakedItem([])
              changeChoosedBlend('tools')
            }}
            alt=''
          />
          <img
            className={`${choosedBlend !== 'tools' && 'selected'}`}
            id='blend-memberships-icon'
            src={membershipTextImg}
            onClick={() => {
              changeSelectedUnStakedItem([])
              changeChoosedBlend('memberships')
            }}
            alt=''
          />

          <img id='blend-items-block' src={rightBgImg} alt='' />
          {choosedBlend === 'tools' ? (
            <BlendItemsList
              setSelected={setSelected}
              items={unStakedList.filter(item => item.type !== 'member' && item.type !== 'pass').filter(item => {
                const template = templates.find(temp => temp.template_id == item.template_id)
                return (template?.rarity === 'common' || template?.rarity === 'rare') && template.template_name !== 'drill'
              })}
              selectedItems={selectedUnStakedItems}
            />
          ) : (
            <BlendItemsList
              setSelected={setSelected}
              items={unStakedList.filter(item => item.type === 'member').filter(item => {
                return acceptableMemberships.includes(String(item.template_id))
              })}
              selectedItems={selectedUnStakedItems}
            />
          )}

        </div>
      </div>
    </div>
  )
}

export default BlendModal