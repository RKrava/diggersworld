import axios from 'axios';
import { ExplorerApi } from 'atomicassets';
import {InventoryItemType, UserDataType} from "../types";
import { sendTransaction } from "../api/transact.api";

const baseImgLink = 'https://ipfs.atomichub.io/ipfs/';
const getStakedUrl =
  'https://testnet.wax.eosdetroit.io/v1/chain/get_table_rows';
const api = new ExplorerApi(
  'https://test.wax.api.atomicassets.io',
  //"http://wax.api.atomicassets.io",
  'atomicassets',
  { fetch } as any,
);

export const getStaked = async () => {
  let stakedList: Array<InventoryItemType> = [];

  const response = await axios.post(getStakedUrl, {
    json: true,
    code: 'gametestdig1',
    table: 'tools',
    scope: 'gametestdig1',
    index_position: '2',
    key_type: 'name',
    encode_type: '',
    lower_bound: 'romatester11',
    upper_bound: '',
    limit: 10,
    reverse: false,
    show_payer: false,
  });

  await Promise.all(
    response.data.rows.map((row: {asset_id : string}) => {
      return new Promise(async (resolve: any) => {
        return api.getAsset(row.asset_id).then((asset) => {
          stakedList.push({
            id: asset.asset_id,
            imgLink: baseImgLink + asset.data.img,
            selected: false,
            //lastMinedT: row.lastMinedT,
          });
          resolve();
        });
      });
    }),
  );

  return stakedList;
};

export const getUnstaked = async () => {
  const assets = await api.getAssets({
    owner: 'romatester11',
    collection_name: 'testgamedigg',
  });
  let unstakedList: Array<InventoryItemType> = [];

  assets.map((asset) => {
    unstakedList.push({
      id: asset.asset_id,
      imgLink: baseImgLink + asset.data.img,
      selected: false
    });
  });

  return unstakedList;
};

export const stake = (unstaked: Array<InventoryItemType>, userData: UserDataType, updateInventory: () => void) => {
  const item = unstaked.filter((item: InventoryItemType) => item.selected)[0];

  const action = {
    account: 'atomicassets',
    name: 'transfer',
    authorization: [userData.anchorSession.auth],
    data: {
      from: userData.accountName,
      to: 'gametestdig1',
      asset_ids: [item.id],
      memo: 'stake',
    },
  };

  sendTransaction(userData, action).then(({transaction}: any) => {
    console.log(`Transaction broadcast! Id: ${transaction.id}`);
    setTimeout(() => updateInventory(), 20000);
  });
};

export const unstake = (staked: Array<InventoryItemType>, userData: UserDataType, updateInventory: () => void) => {
  const item = staked.filter((item) => item.selected)[0];

  const action = {
    account: 'gametestdig1',
    name: 'unstake',
    authorization: [userData.anchorSession.auth],
    data: {
      asset_owner: 'romatester11',
      asset_id: item.id,
    },
  };

  sendTransaction(userData, action).then(({ transaction }: any) => {
    console.log(`Transaction broadcast! Id: ${transaction.id}`);
    setTimeout(() => updateInventory(), 20000);
  });
};
