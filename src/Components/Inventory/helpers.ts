import axios from 'axios';
import { ExplorerApi } from 'atomicassets';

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
  let stakedList: any = [];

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

  // response.data.rows.map(async (row) => {
  //   const asset = await api.getAsset(row.asset_id);
  //   stakedList.push({
  //     id: asset.asset_id,
  //     imgLink: baseImgLink + asset.data.img,
  //     selected: false,
  //     lastMinedT: asset.lastMinedT,
  //   });
  // });
  await Promise.all(
    response.data.rows.map((row: any) => {
      return new Promise(async (resolve: any) => {
        return api.getAsset(row.asset_id).then((asset: any) => {
          stakedList.push({
            id: asset.asset_id,
            imgLink: baseImgLink + asset.data.img,
            selected: false,
            lastMinedT: asset.lastMinedT,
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
  let unstakedList: any = [];

  assets.map((asset) => {
    unstakedList.push({
      id: asset.asset_id,
      imgLink: baseImgLink + asset.data.img,
      selected: false,
    });
  });

  return unstakedList;
};

export const stake = (unstaked: any, userAccount: any, updateInventory: any) => {
  const item = unstaked.filter((item: any) => item.selected)[0];

  const action = {
    account: 'kirillllllll',
    name: 'transfers',
    authorization: [userAccount.auth],
    data: {
      from: userAccount.auth.toString().split('@')[0],
      to: 'gametestdig1',
      asset_ids: [item.id],
      memo: 'stake',
    },
  };

  userAccount.transact({ action }).then(({ transaction }: any) => {
    console.log(`Transaction broadcast! Id: ${transaction.id}`);
    setTimeout(() => updateInventory(), 20000);
  });
};

export const unstake = (staked: any, userAccount: any, updateInventory: any) => {
  const item = staked.filter((item: any) => item.selected)[0];

  const action = {
    account: 'gametestdig1',
    name: 'unstake',
    authorization: [userAccount.auth],
    data: {
      asset_owner: 'romatester11',
      asset_id: item.id,
    },
  };

  userAccount.transact({ action }).then(({ transaction }: any) => {
    console.log(`Transaction broadcast! Id: ${transaction.id}`);
    setTimeout(() => updateInventory(), 20000);
  });
};
