import React from 'react'

import './RevealScreen.css'
import { useSelector } from 'react-redux'
import { RootState } from '../../redux/store'

import plateImg from '../../img/reveal-screens/plate.png'
import sulfImg from '../../img/sulf.png'
import ironImg from '../../img/iron.png'
import diamondImg from '../../img/diamonds.png'
import { MineEnum } from '../../redux/user/userSlice'
import breakImg from '../../img/reveal-screens/break.png'
import arrowImg from '../../img/reveal-screens/arrow.png'
import SapphiresPng from '../../img/sap.png'
import RubiesPng from '../../img/rub.png'
import EmeraldsPng from '../../img/esme.png'

const ReceiveBreak = () => {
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
      <img id='reveal-screen-receive-break-img' src={breakImg} alt='' />
      <img id='reveal-screen-receive-break-arrow-img' src={arrowImg} alt='' />
      <img id='reveal-screen-receive-break-plate-img' srcSet={plateImg} alt='' />
      <img id='reveal-screen-receive-break-token-img' src={set[template?.type || '']} alt='' />
      <span id='reveal-screen-receive-break-token-count'>
        {Number((template as any)?.rewards[template?.type || '']) * Number(setNum[revealType as MineEnum])}
      </span>

    </>
  )
}

export default ReceiveBreak