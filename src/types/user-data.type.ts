import { WalletEnum } from 'enums/wallet.enum'

export type UserDataType = {
  loginType: WalletEnum,
  accountName: string,
  anchorSession: any,
  waxSession: any
};