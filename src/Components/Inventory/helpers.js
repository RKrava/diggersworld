import axios from "axios";
import { ExplorerApi } from "atomicassets";

const baseImgLink = "https://ipfs.atomichub.io/ipfs/";
const getStakedUrl =
  "https://testnet.wax.eosdetroit.io/v1/chain/get_table_rows";
const api = new ExplorerApi(
  "https://test.wax.api.atomicassets.io",
  //"http://wax.api.atomicassets.io",
  "atomicassets",
  { fetch }
);

export const getStaked = async () => {
  let stakedList = [];

  const response = await axios.post(getStakedUrl, {
    json: true,
    code: "gametestdig1",
    table: "tools",
    scope: "gametestdig1",
    index_position: "2",
    key_type: "name",
    encode_type: "",
    lower_bound: "romatester11",
    upper_bound: "",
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
    response.data.rows.map((row) => {
      return new Promise(async (resolve) => {
        return api.getAsset(row.asset_id).then((asset) => {
          stakedList.push({
            id: asset.asset_id,
            imgLink: baseImgLink + asset.data.img,
            selected: false,
            lastMinedT: asset.lastMinedT,
          });
          resolve();
        });
      });
    })
  );

  return stakedList;
};

export const getUnstaked = async () => {
  const assets = await api.getAssets({
    owner: "romatester11",
    collection_name: "testgamedigg",
  });
  let unstakedList = [];

  assets.map((asset) => {
    unstakedList.push({
      id: asset.asset_id,
      imgLink: baseImgLink + asset.data.img,
      selected: false,
    });
  });

  return unstakedList;
};

export const stake = (unstaked, userAccount, updateInventory) => {
  const item = unstaked.filter((item) => item.selected)[0];

  const action = {
    account: "kirillllllll",
    name: "transfers",
    authorization: [userAccount.auth],
    account: "atomicassets",
    name: "transfer",
    data: {
      from: userAccount.auth.toString().split("@")[0],
      to: "gametestdig1",
      asset_ids: [item.id],
      memo: "stake",
    },
  };

  userAccount.transact({ action }).then(({ transaction }) => {
    console.log(`Transaction broadcast! Id: ${transaction.id}`);
    setTimeout(() => updateInventory(), 20000);
  });
};

export const unstake = (staked, userAccount, updateInventory) => {
  const item = staked.filter((item) => item.selected)[0];

  const action = {
    account: "gametestdig1",
    name: "unstake",
    authorization: [userAccount.auth],
    data: {
      asset_owner: "romatester11",
      asset_id: item.id,
    },
  };

  userAccount.transact({ action }).then(({ transaction }) => {
    console.log(`Transaction broadcast! Id: ${transaction.id}`);
    setTimeout(() => updateInventory(), 20000);
  });
};
