import React from 'react'

import './RevealScreen.css'
import { useSelector } from 'react-redux'
import { RootState } from '../../redux/store'

import plateImg from '../../img/reveal-screens/plate.png'
import sulfImg from '../../img/sulf.png'
import ironImg from '../../img/iron.png'
import diamondImg from '../../img/diamonds.png'
import { MineEnum } from '../../redux/user/userSlice'
import SapphiresPng from '../../img/sap.png'
import RubiesPng from '../../img/rub.png'
import EmeraldsPng from '../../img/esme.png'

type ReceiveType = {
  multiplier?: number
}

const Receive = ({ multiplier }: ReceiveType) => {
  const revealItem = useSelector((state: RootState) => state.user.revealItem)
  const revealType = useSelector((state: RootState) => state.user.revealType)
  const templates = useSelector((state: RootState) => state.user.templates)
  const template = templates.find(item => item.template_id == revealItem?.template_id)

  const set = {
    'sulf': sulfImg,
    'iron': ironImg,
    'diamond': diamondImg,
    'sapphire': SapphiresPng,
    'ruby': RubiesPng,
    'emerald': EmeraldsPng
  } as any

  const setNum = {
    [MineEnum.RISKY]: 6,
    [MineEnum.DANGEROUS]: 12
  }

  return (
    <>
      <img id='reveal-screen-receive-img' srcSet={plateImg} alt='' />
      <img id='reveal-screen-receive-token-img' src={set[template?.type || '']} alt='' />
      {multiplier ? (
        <span id='reveal-screen-receive-token-count'>
        {Number((template as any)?.rewards[template?.type || '']) * Number(setNum[revealType as MineEnum]) * (multiplier as number)}
      </span>
      ) : (
        <span id='reveal-screen-receive-token-count'>
          {Number((template as any)?.rewards[template?.type || '']) * (Number(revealItem?.durability) || 1)}
      </span>
      )}

    </>
  )
}

export default Receive