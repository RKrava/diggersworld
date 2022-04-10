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
  imgLink: string,
  durability: Number,
  nextMine: Date
};

export type TemplateType = {
  template_id: string,
  template_name: string,
  type: string,
  imgLink: string,
  rarity: string,
  reward: number,
  charge_time: string,
  durability_consume: string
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
}
