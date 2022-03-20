import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import * as waxjs from '@waxio/waxjs/dist';
import { BalanceType } from '../types';

export interface UserState {
  loginInfo: any;
  stakedList: any;
  unStakedList: any;
  wax: any;
  userBalance: BalanceType;
  gameBalance: BalanceType;
}

const initialState: UserState = {
  loginInfo: 0,
  wax: new waxjs.WaxJS({
    rpcEndpoint: 'https://wax.greymass.com',
  }),
  userBalance: {
    iron: 0,
    sulf: 0,
    oil: 0,
  },
  gameBalance: {
    iron: 0,
    sulf: 0,
    oil: 0,
  },
  stakedList: [],
  unStakedList: [],
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setLoginInfo: (state: UserState, action: PayloadAction<any>) => {
      state.loginInfo = action.payload;
    },
    setUserBalance: (state: UserState, action: PayloadAction<BalanceType>) => {
      state.userBalance = action.payload;
    },
    setGameBalance: (state: UserState, action: PayloadAction<BalanceType>) => {
      state.gameBalance = action.payload;
    },
    setStakedList: (state: UserState, action: PayloadAction<any>) => {
      state.stakedList = action.payload;
    },
    setUnStakedList: (state: UserState, action: PayloadAction<any>) => {
      state.unStakedList = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { setLoginInfo, setUserBalance, setGameBalance, setStakedList, setUnStakedList } = userSlice.actions;

export default userSlice.reducer;