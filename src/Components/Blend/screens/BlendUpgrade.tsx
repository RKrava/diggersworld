import React from 'react'

import { useSelector } from 'react-redux'
import { RootState } from '../../../redux/store'
import bombToRare from '../../../img/reveal-screens/promote-bomb-to-rare.png'
import bombToEpic from '../../../img/reveal-screens/promote-bomb-to-epic.png'
import pickToRare from '../../../img/reveal-screens/promote-pick-to-rare.png'
import pickToEpic from '../../../img/reveal-screens/promote-pick-to-epic.png'
import jackhammerToEpic from '../../../img/reveal-screens/promote-hammer-to-epic.png'
import '../blend.css'
import { DEFAULT_MEMBERSHIP_SET } from '../BlendModal'

const BlendUpgrade = () => {
  const templates = useSelector((state: RootState) => state.user.templates)
  const blendResult = useSelector((state: RootState) => state.user.blendResult)
  const rarity = ['common', 'rare', 'epic', 'legendary']
  const template = templates.find((item: any) => item.template_id == blendResult?.item?.template_id)

  const set = {
    'bomb': {
      'rare': bombToRare,
      'epic': bombToEpic
    },
    'pickaxe': {
      'rare': pickToRare,
      'epic': pickToEpic
    },
    'jackhammer': {
      'epic': jackhammerToEpic
    }
  } as any

  const itemNextRarity = rarity[rarity.indexOf(template?.rarity || '') + 1]

  return (
    <>
      {template ? (
        <img id='blend-screen-promote-img' srcSet={set[template?.template_name || ''][itemNextRarity]} alt='' />
      ) : (
        <img id='blend-screen-promote-img' srcSet={DEFAULT_MEMBERSHIP_SET[blendResult?.item?.template_id || '']}
             alt='' />
      )}
    </>
  )
}

export default BlendUpgrade