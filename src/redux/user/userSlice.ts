import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import * as waxjs from '@waxio/waxjs/dist'
import { BalanceType } from '../types'
import {
    InventoryItemType, TemplateType,
    UserDataType,
    WalletEnum
} from '../../Components/types'

export interface UserState {
    isLoggedIn: boolean
    isError: boolean
    errorMessage: string
    feePercent: number
    userData: UserDataType
    stakedList: Array<InventoryItemType>
    unStakedList: Array<InventoryItemType>
    templates: Array<TemplateType>
    userBalance: BalanceType
    gameBalance: BalanceType
}

const initialState: UserState = {
    isError: false,
    errorMessage: '',
    isLoggedIn: false,
    feePercent: 0,
    userData: {
        loginType: WalletEnum.wax,
        accountName: '',
        anchorSession: {},
        waxSession: new waxjs.WaxJS({
            rpcEndpoint: 'https://wax.greymass.com'
        })
    },
    userBalance: {
        iron: 0,
        sulf: 0,
        oil: 0
    },
    gameBalance: {
        iron: 0,
        sulf: 0,
        oil: 0
    },
    stakedList: [],
    unStakedList: [],
    templates: []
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
        setError: (
            state: UserState,
            action: PayloadAction<{ errorMessage: string; isError: boolean }>
        ) => {
            state.errorMessage = action.payload.errorMessage
            state.isError = action.payload.isError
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
    setError,
    setTemplates
} = userSlice.actions

export default userSlice.reducer
