import React from 'react'
import stoneImg from '../../img/reveal-screens/stone-member.png'
import goldImg from '../../img/reveal-screens/gold-member.png'
import rubyImg from '../../img/reveal-screens/ruby-member.png'

import './RevealScreen.css'

export enum MembershipEnum {
  STONE,
  GOLD,
  RUBY,
  EMERALD,
  DIAMOND
}

type MembershipType = {
  type: MembershipEnum
}

const Membership = ({ type }: MembershipType) => {

  return (
    <>
      <img
        id='reveal-screen-membership-img'
        src={type === MembershipEnum.STONE ? stoneImg :
          type === MembershipEnum.GOLD ? goldImg : rubyImg}
        alt=''
      />
    </>
  )
}

export default Membership