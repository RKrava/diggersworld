import React, { FC } from 'react'
import rightSocket from '../../img/inventory_soket_right.png'
import './blend.css'


const BlendItemSocket = () => {
  return (
    <div
      className={'blend-item'}
    >
      <img className='blend-item-img' src={rightSocket} />
    </div>
  )
}

export default BlendItemSocket
