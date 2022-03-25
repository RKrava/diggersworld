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
