import React from 'react'

import './RevealScreen.css'
import { useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import bombToRare from '../../img/reveal-screens/promote-bomb-to-rare.png'
import bombToEpic from '../../img/reveal-screens/promote-bomb-to-epic.png'
import bombToLegendary from '../../img/reveal-screens/promote-bomb-to-leg.png'
import pickToRare from '../../img/reveal-screens/promote-pick-to-rare.png'
import pickToEpic from '../../img/reveal-screens/promote-pick-to-epic.png'
import pickToLegendary from '../../img/reveal-screens/promote-pick-to-leg.png'
import jackhammerToEpic from '../../img/reveal-screens/promote-hammer-to-epic.png'
import jackhammerToLegendary from '../../img/reveal-screens/promote-hammer-to-leg.png'
import emeraldToRare from '../../img/reveal-screens/promote-emerald-to-rare.png'
import emeraldToEpic from '../../img/reveal-screens/promote-emerald-to-epic.png'
import rubyToRare from '../../img/reveal-screens/promote-ruby-to-rare.png'
import rubyToEpic from '../../img/reveal-screens/promote-ruby-to-epic.png'
import sapphireToRare from '../../img/reveal-screens/promote-sapphire-to-rare.png'
import sapphireToEpic from '../../img/reveal-screens/promote-sapphire-to-epic.png'

const Promote = () => {
  const revealItem = useSelector((state: RootState) => state.user.revealItem)
  const templates = useSelector((state: RootState) => state.user.templates)
  const rarity = ['common', 'rare', 'epic', 'legendary']
  const template = templates.find(item => item.template_id == revealItem?.template_id)

  const set = {
    'bomb': {
      'rare': bombToRare,
      'epic': bombToEpic,
      'legendary': bombToLegendary
    },
    'pickaxe': {
      'rare': pickToRare,
      'epic': pickToEpic,
      'legendary': pickToLegendary
    },
    'jackhammer': {
      'epic': jackhammerToEpic,
      'legendary': jackhammerToLegendary
    }
  } as any

  const drills = {
    'emerald': {
      'epic': emeraldToEpic,
      'rare': emeraldToRare
    },
    'ruby': {
      'epic': rubyToEpic,
      'rare': rubyToRare
    },
    'sapphire': {
      'epic': sapphireToEpic,
      'rare': sapphireToRare
    }
  } as any

  const itemNextRarity = rarity[rarity.indexOf(template?.rarity || '') + 1]

  return (
    <>
      {template?.template_name === 'drill' ? (
        <img id='reveal-screen-promote-img' srcSet={drills[template?.type || ''][itemNextRarity] ?? null}
             alt='' />
      ) : (
        <img id='reveal-screen-promote-img' srcSet={set[template?.template_name || ''][itemNextRarity] ?? null}
             alt='' />
      )}
    </>
  )
}

export default Promote