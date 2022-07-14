import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { BalanceType, ErrorRiskyDangerousItem, MessageEnum } from '../types'
import { InventoryItemType, TemplateType, UserDataType, WalletEnum } from '../../Components/types'

export enum MineEnum {
  DANGEROUS,
  RISKY
}

export interface UserState {
  blendResult: {
    code: string,
    text: string,
    item?: InventoryItemType | null
  }
  isLoggedIn: boolean
  isLoading: boolean
  feePercent: number
  discounts: {
    craft: number,
    fee: number,
    mine: number,
    bonusSlot: boolean,
    burnProtect: boolean,
    mineType: string
  }
  isNewUser: {
    isNew: boolean,
    referralInviter: string | null
  }
  message: {
    type: MessageEnum,
    text: string | null
  }
  membership: {
    isMember: boolean,
    count: number
    tempId: string
  } | null
  userData: UserDataType
  stakedList: Array<InventoryItemType>
  unStakedList: Array<InventoryItemType>
  templates: Array<TemplateType>
  userBalance: BalanceType
  gameBalance: BalanceType
  riskyDangerousData: any,
  revealMessage: {
    text: string | null
  }
  isUserBot: boolean
  revealItem: InventoryItemType | null
  revealType: MineEnum | null
  expedition: {
    asset_id: string,
    next_action_time: number | null,
    build_counter: number,
    journey_type: string,
    push_counter: number
  },
  expeditionClaim: {
    type: null | string
  },
  landIndex: number,
  landList: Array<
    {
      index: number;
      owner: string;
      asset_id: string;
      template_id: string;
      commision: number;
      players_counter: string;
  }>
}

const initialState: UserState = {
  expedition: {
    asset_id: '',
    next_action_time: null,
    build_counter: 0,
    journey_type: '',
    push_counter: 0
  },
  blendResult: {
    code: '',
    text: '',
    item: null
  },
  discounts: {
    craft: 0,
    fee: 0,
    mine: 0,
    bonusSlot: false,
    burnProtect: false,
    mineType: ''
  },
  message: {
    type: MessageEnum.noType,
    text: null
  },
  isUserBot: false,
  isNewUser: {
    isNew: false,
    referralInviter: null
  },
  isLoading: false,
  isLoggedIn: false,
  feePercent: 0,
  membership: null,
  userData: {
    loginType: WalletEnum.wax,
    accountName: '',
    anchorSession: {},
    waxSession: {}
  },
  userBalance: {
    iron: 0,
    sulf: 0,
    diamond: 0,
    emerald: 0,
    ruby: 0,
    sapphire: 0
  },
  gameBalance: {
    iron: 0,
    sulf: 0,
    diamond: 0,
    emerald: 0,
    ruby: 0,
    sapphire: 0
  },
  stakedList: [],
  unStakedList: [],
  templates: [],
  riskyDangerousData: {},
  revealMessage: {
    text: null
  },
  revealItem: null,
  revealType: null,
  expeditionClaim: {
    type: null
  },
  landIndex: 0,
  landList: []
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserData: (state: UserState, action: PayloadAction<any>) => {
      state.userData = action.payload
      state.isLoggedIn = true
    },
    setUserBalance: (state: UserState, action: PayloadAction<BalanceType>) => {
      state.userBalance = action.payload
    },
    setGameBalance: (state: UserState, action: PayloadAction<BalanceType>) => {
      state.gameBalance = action.payload
    },
    setStakedList: (state: UserState, action: PayloadAction<any>) => {
      state.stakedList = action.payload
    },
    setUnStakedList: (state: UserState, action: PayloadAction<any>) => {
      state.unStakedList = action.payload
    },
    setTemplates: (state: UserState, action: PayloadAction<any>) => {
      state.templates = action.payload
    },
    setFeePercent: (state: UserState, action: PayloadAction<number>) => {
      state.feePercent = action.payload
    },
    setMessage: (
      state: UserState,
      action: PayloadAction<{
        type: MessageEnum,
        text: string | null
      }>
    ) => {
      state.message.type = action.payload.type
      state.message.text = action.payload.text
    },
    setRevealMessage: (
      state: UserState,
      action: PayloadAction<{
        text: string | null
      }>
    ) => {
      state.revealMessage.text = action.payload.text
    },
    setLoading: (
      state: UserState,
      action: PayloadAction<boolean>
    ) => {
      state.isLoading = action.payload
    },
    setRiskyDangerousResult: (
      state: UserState,
      action: PayloadAction<{
        isLoading: false,
        item: InventoryItemType | null,
        result?: string
      }>
    ) => {
      state.isLoading = action.payload.isLoading
      state.riskyDangerousData = {
        ...state.riskyDangerousData,
        resultItem: action.payload.item,
        result: action.payload?.result
      }
    },
    setRiskyDangerousError: (
      state: UserState,
      action: PayloadAction<Array<ErrorRiskyDangerousItem> | null>
    ) => {
      state.riskyDangerousData = {
        ...state.riskyDangerousData,
        errorItems: action.payload
      }
    },
    changeUserStatus: (
      state: UserState,
      action: PayloadAction<{
        isNew: boolean,
        referralInviter: string | null
      }>
    ) => {
      state.isNewUser.isNew = action.payload.isNew
      state.isNewUser.referralInviter = action.payload.referralInviter
    },
    changeUserMembership: (
      state: UserState,
      action: PayloadAction<{
        isMember: boolean,
        count: number,
        tempId: string
      } | null>
    ) => {
      state.membership = action.payload
    },
    setItemForReveal: (
      state: UserState,
      action: PayloadAction<{
        item: InventoryItemType,
        type: MineEnum
      }>
    ) => {
      state.revealItem = action.payload.item
      state.revealType = action.payload.type
    },
    updateUserBot: (
      state: UserState,
      action: PayloadAction<boolean>
    ) => {
      state.isUserBot = action.payload
    },
    updateUserDiscounts: (
      state: UserState,
      action: PayloadAction<{
        craft: number,
        fee: number,
        mine: number,
        bonusSlot: boolean,
        burnProtect: boolean,
        mineType: string
      }>
    ) => {
      state.discounts = action.payload
    },
    setBlendResult: (
      state: UserState,
      action: PayloadAction<{
        code: string,
        text: string,
        item?: InventoryItemType
      }>
    ) => {
      state.blendResult = action.payload
    },
    setExpeditionData: (
      state: UserState,
      action: PayloadAction<{
        asset_id: string,
        next_action_time: number | null,
        build_counter: number,
        journey_type: string,
        push_counter: number
      }>
    ) => {
      state.expedition = action.payload
    },
    changeExpeditionClaim: (
      state: UserState,
      action: PayloadAction<{
        type: string | null,
      }>
    ) => {
      state.expeditionClaim = action.payload
    },
    setLandIndex: (
      state: UserState,
      action: PayloadAction<number>
    ) => {
      state.landIndex = action.payload
    },
    setLandList: (
      state: UserState,
      action: PayloadAction<Array<
        {
          index: number;
          owner: string;
          asset_id: string;
          template_id: string;
          commision: number;
          players_counter: string;
        }>>
    ) => {
      state.landList = action.payload
    }
  }
})

// Action creators are generated for each case reducer function
export const {
  setUserData,
  setUserBalance,
  setGameBalance,
  setStakedList,
  setUnStakedList,
  setFeePercent,
  setMessage,
  setTemplates,
  setLoading,
  setRiskyDangerousResult,
  setRiskyDangerousError,
  changeUserStatus,
  changeUserMembership,
  setRevealMessage,
  setItemForReveal,
  updateUserBot,
  updateUserDiscounts,
  setBlendResult,
  setExpeditionData,
  changeExpeditionClaim,
  setLandIndex,
  setLandList
} = userSlice.actions

export default userSlice.reducer
