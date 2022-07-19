import { BalanceType } from '../redux/types'
import data from '../data.json'

export enum WalletEnum {
  wax = 'wax',
  anchor = 'anchor'
}

export type UserDataType = {
  loginType: WalletEnum,
  accountName: string,
  anchorSession: any,
  waxSession: any
};

export type InventoryItemType = {
  selected: boolean,
  id: string,
  template_id: string,
  durability: number,
  nextMine: Date,
  mineable: boolean,
  type?: string
};

export type TemplateType = {
  template_id: string,
  template_name: string,
  type: string,
  imgLink: string,
  rarity: string,
  charged_time: number,
  durability_consume: string,
  craftCost: BalanceType,
  init_durability: number,
  repair_cost: BalanceType,
  rewards: BalanceType,
};

export type riskyAndDangerousMineType = {
  code: string,
  table: string,
  scope: string,
  json: boolean,
  index_position: string,
  key_type: string,
  encode_type: string,
  lower_bound: string,
  upper_bound: string,
  limit: number,
  reverse: boolean,
  show_payer: boolean
}

export enum riskyAndDangerousMineEnum {
  BURN,
  UPGRADE,
  BREAK,
  BREAK_RECEIVE,
  RECEIVE_M,
  RECEIVE_2M,
  RECEIVE_4M,
  RECEIVE_FD,
  Nothing,
  MEMBERSHIP1 = 101,
  MEMBERSHIP2 = 102,
  MEMBERSHIP3 = 103,

  BOUNTY_WAX = 150
}

export const MembershipData = {
  [data.membershipStone]: 2,
  [data.membershipGold]: 4,
  [data.membershipRuby]: 12,
  [data.membershipEmerald]: 24,
  [data.membershipDiamond]: 99
}

export interface LandsType {
  index: number,
  owner: string,
  asset_id: string,
  template_id: number | string,
  commision: string | number,
  old_bonus: number,
  new_bonus: number,
  staked_resources: any,
  players_counter: number
}