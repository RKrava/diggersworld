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
