import axios from 'axios'
import { ExplorerApi } from 'atomicassets'
import { InventoryItemType } from '../Components/types'
import data from '../data.json'
import { chainsData } from '../Components/LoginChoose/helpers'

const api = new ExplorerApi(
  data.apiEndPointUrl,
  'atomicassets',
  { fetch } as any
)

export const InventoryApi = {
  getToolsTable: async (accountName: string) => {
    const index = Math.floor(Math.random() * chainsData.length)
    return await axios.post(chainsData[index].nodeUrl + data.apiGetTableRowsUrl, {
      json: true,
      code: data.game_account,
      table: data.inventoryToolsTable,
      scope: data.game_account,
      index_position: '2',
      key_type: 'name',
      encode_type: '',
      lower_bound: accountName,
      upper_bound: accountName,
      limit: 1000,
      reverse: false,
      show_payer: false
    })
  },
  getStakedList: async (accountName: string) => {
    // const stakedList: Array<InventoryItemType> = []
    //
    // const response = await axios.post('https://diggersworld-wax-rpc.global.binfra.one/v1/chain/get_table_rows', {
    //   json: true,
    //   code: data.game_account,
    //   table: data.inventoryToolsTable,
    //   scope: data.game_account,
    //   index_position: '2',
    //   key_type: 'name',
    //   encode_type: '',
    //   lower_bound: accountName,
    //   upper_bound: accountName,
    //   limit: 100,
    //   reverse: false,
    //   show_payer: false
    // })
    //
    // response.data.rows.map(
    //   (row: { asset_id: string; durability: number; next_mine: number; template_id: string }) => {
    //     stakedList.push({
    //       id: row.asset_id,
    //       selected: false,
    //       durability: row.durability,
    //       nextMine: new Date(row.next_mine * 1000),
    //       template_id: row?.template_id as string,
    //       mineable: true
    //     })
    //   }
    // )
    //
    // const memberResponse = await axios.post('https://diggersworld-wax-rpc.global.binfra.one/v1/chain/get_table_rows', {
    //   json: true,
    //   code: data.game_account,
    //   table: data.inventoryMembershipTable,
    //   scope: data.game_account,
    //   index_position: '1',
    //   key_type: 'name',
    //   encode_type: '',
    //   lower_bound: accountName,
    //   upper_bound: accountName,
    //   limit: 100,
    //   reverse: false,
    //   show_payer: false
    // })
    //
    // memberResponse.data.rows.map(
    //   (row: { asset_id: string; template_id: string }) => {
    //     stakedList.push({
    //       id: row.asset_id,
    //       selected: false,
    //       durability: 0,
    //       nextMine: new Date(),
    //       template_id: row?.template_id as string,
    //       mineable: false
    //     })
    //   }
    // )
    //
    // const passesResponse = await axios.post('https://diggersworld-wax-rpc.global.binfra.one/v1/chain/get_table_rows', {
    //   json: true,
    //   code: data.game_account,
    //   table: 'passes',
    //   scope: data.game_account,
    //   index_position: '1',
    //   key_type: 'name',
    //   encode_type: '',
    //   lower_bound: accountName,
    //   upper_bound: accountName,
    //   limit: 100,
    //   reverse: false,
    //   show_payer: false
    // })
    //
    // passesResponse.data.rows.map(
    //   (row: { asset_id: string; template_id: string }) => {
    //     stakedList.push({
    //       id: row.asset_id,
    //       selected: false,
    //       durability: 0,
    //       nextMine: new Date(),
    //       template_id: row.template_id as string,
    //       mineable: false
    //     })
    //   }
    // )
    //
    // const trolleysResponse = await axios.post('https://diggersworld-wax-rpc.global.binfra.one/v1/chain/get_table_rows', {
    //   json: true,
    //   code: data.game_account,
    //   table: 'trolley',
    //   scope: data.game_account,
    //   index_position: '1',
    //   key_type: 'name',
    //   encode_type: '',
    //   lower_bound: accountName,
    //   upper_bound: accountName,
    //   limit: 100,
    //   reverse: false,
    //   show_payer: false
    // })
    //
    // trolleysResponse.data.rows.map(
    //   (row: { asset_id: string; template_id: string }) => {
    //     stakedList.push({
    //       id: row.asset_id,
    //       selected: false,
    //       durability: 0,
    //       nextMine: new Date(),
    //       template_id: data.inventoryTrolley as string,
    //       mineable: false
    //     })
    //   }
    // )

    const stakedList: Array<InventoryItemType> = []
    let index = Math.floor(Math.random() * chainsData.length)
    const response = await axios.post(chainsData[index].nodeUrl + data.apiGetTableRowsUrl, {
      json: true,
      code: data.game_account,
      table: data.inventoryToolsTable,
      scope: data.game_account,
      index_position: '2',
      key_type: 'name',
      encode_type: '',
      lower_bound: accountName,
      upper_bound: accountName,
      limit: 100,
      reverse: false,
      show_payer: false
    })
    await Promise.all(
      response.data.rows.map(
        (row: { asset_id: string; durability: number; next_mine: number }) => {
          return new Promise(async (resolve: any) => {
            return api.getAsset(row.asset_id).then((asset) => {
              stakedList.push({
                id: asset.asset_id,
                selected: false,
                durability: row.durability,
                nextMine: new Date(row.next_mine * 1000),
                template_id: asset.template?.template_id as string,
                mineable: true
              })
              resolve()
            })
          })
        }
      )
    )

    const memberResponse = await axios.post(chainsData[index].nodeUrl + data.apiGetTableRowsUrl, {
      json: true,
      code: data.game_account,
      table: data.inventoryMembershipTable,
      scope: data.game_account,
      index_position: '1',
      key_type: 'name',
      encode_type: '',
      lower_bound: accountName,
      upper_bound: accountName,
      limit: 100,
      reverse: false,
      show_payer: false
    })
    await Promise.all(
      memberResponse.data.rows.map(
        (row: { asset_id: string; }) => {
          return new Promise(async (resolve: any) => {
            return api.getAsset(row.asset_id).then((asset) => {
              stakedList.push({
                id: asset.asset_id,
                selected: false,
                durability: 0,
                nextMine: new Date(),
                template_id: asset.template?.template_id as string,
                mineable: false
              })
              resolve()
            })
          })
        }
      )
    )

    index = Math.floor(Math.random() * chainsData.length)

    const passesResponse = await axios.post(chainsData[index].nodeUrl + data.apiGetTableRowsUrl, {
      json: true,
      code: data.game_account,
      table: 'passes',
      scope: data.game_account,
      index_position: '1',
      key_type: 'name',
      encode_type: '',
      lower_bound: accountName,
      upper_bound: accountName,
      limit: 100,
      reverse: false,
      show_payer: false
    })
    await Promise.all(
      passesResponse.data.rows.map(
        (row: { asset_id: string; }) => {
          return new Promise(async (resolve: any) => {
            return api.getAsset(row.asset_id).then((asset) => {
              stakedList.push({
                id: asset.asset_id,
                selected: false,
                durability: 0,
                nextMine: new Date(),
                template_id: asset.template?.template_id as string,
                mineable: false
              })
              resolve()
            })
          })
        }
      )
    )

    const trolleysResponse = await axios.post(chainsData[index].nodeUrl + data.apiGetTableRowsUrl, {
      json: true,
      code: data.game_account,
      table: 'trolley',
      scope: data.game_account,
      index_position: '1',
      key_type: 'name',
      encode_type: '',
      lower_bound: accountName,
      upper_bound: accountName,
      limit: 100,
      reverse: false,
      show_payer: false
    })
    await Promise.all(
      trolleysResponse.data.rows.map(
        (row: { asset_id: string; }) => {
          return new Promise(async (resolve: any) => {
            return api.getAsset(row.asset_id).then((asset) => {
              stakedList.push({
                id: asset.asset_id,
                selected: false,
                durability: 0,
                nextMine: new Date(),
                template_id: asset.template?.template_id as string,
                mineable: false
              })
              resolve()
            })
          })
        }
      )
    )

    stakedList.sort((a, b) => {
      return a.template_id === b.template_id ? 0 :
        a.template_id > b.template_id ? 1 : -1
    })
    return stakedList
  },
  getUnStakedList: async (owner: string) => {
    const assets = await api.getAssets({
      owner: owner,
      collection_name: data.collection_name,
      schema_name: 'tools'
    })

    const memberships = await api.getAssets({
      owner: owner,
      collection_name: data.collection_name,
      schema_name: 'membership'
    })

    const passes = await api.getAssets({
      owner: owner,
      collection_name: data.collection_name,
      schema_name: 'pass'
    })

    const trolleys = await api.getAssets({
      owner: owner,
      collection_name: data.collection_name,
      schema_name: 'trolley'
    })

    const scrolls = await api.getAssets({
      owner: owner,
      collection_name: data.collection_name,
      schema_name: 'scrolls'
    })

    const bags = await api.getAssets({
      owner: owner,
      collection_name: data.collection_name,
      schema_name: 'bags'
    })

    const territories = await api.getAssets({
      owner: owner,
      collection_name: data.collection_name,
      schema_name: 'territory'
    })

    let unstakedList = assets.map((asset) => {
      return {
        id: asset.asset_id,
        imgLink: data.baseImgLink + asset.data.img,
        selected: false,
        template_id: asset.template?.template_id as string,
        type: 'tools'
      }
    })

    memberships.map((membership) => {
      unstakedList.push({
        id: membership.asset_id,
        imgLink: data.baseImgLink + membership.data.img,
        selected: false,
        template_id: membership.template?.template_id as string,
        type: 'member'
      })
    })

    passes.map((pass) => {
      unstakedList.push({
        id: pass.asset_id,
        imgLink: data.baseImgLink + pass.data.img,
        selected: false,
        template_id: pass.template?.template_id as string,
        type: 'pass'
      })
    })

    trolleys.map((trolley) => {
      unstakedList.push({
        id: trolley.asset_id,
        imgLink: data.baseImgLink + trolley.data.img,
        selected: false,
        template_id: trolley.template?.template_id as string,
        type: 'trolley'
      })
    })

    scrolls.map((scroll) => {
      unstakedList.push({
        id: scroll.asset_id,
        imgLink: data.baseImgLink + scroll.data.img,
        selected: false,
        template_id: scroll.template?.template_id as string,
        type: 'scroll'
      })
    })

    bags.map((scroll) => {
      unstakedList.push({
        id: scroll.asset_id,
        imgLink: data.baseImgLink + scroll.data.img,
        selected: false,
        template_id: scroll.template?.template_id as string,
        type: 'bag'
      })
    })

    territories.map((territory) => {
      unstakedList.push({
        id: territory.asset_id,
        imgLink: data.baseImgLink + territory.data.img,
        selected: false,
        template_id: territory.template?.template_id as string,
        type: 'territory'
      })
    })

    unstakedList.sort((a, b) => {
      return a.template_id === b.template_id ? 0 :
        a.template_id > b.template_id ? 1 : -1
    })

    // const rpcResponse = await axios.post('https://diggersworld-wax-rpc.global.binfra.one/v1/chain/get_table_rows', {
    //   'code': 'atomicassets',
    //   'table': 'assets',
    //   'scope': owner,
    //   'json': true,
    //   'index_position': '1',
    //   'key_type': '',
    //   'encode_type': '',
    //   'lower_bound': '',
    //   'upper_bound': '',
    //   'limit': 10000,
    //   'reverse': false,
    //   'show_payer': false
    // })
    // let rpcResponse2 = { data: { rows: [], next_key: '' } }
    // if (rpcResponse.data['next_key']) {
    //   rpcResponse2 = await axios.post('https://diggersworld-wax-rpc.global.binfra.one/v1/chain/get_table_rows', {
    //     'code': 'atomicassets',
    //     'table': 'assets',
    //     'scope': owner,
    //     'json': true,
    //     'index_position': '1',
    //     'key_type': '',
    //     'encode_type': '',
    //     'lower_bound': rpcResponse.data['next_key'],
    //     'upper_bound': '',
    //     'limit': 10000,
    //     'reverse': false,
    //     'show_payer': false
    //   })
    // }
    // let rpcResponse3 = { data: { rows: [], next_key: '' } }
    // if (rpcResponse2.data['next_key']) {
    //   rpcResponse3 = await axios.post('https://diggersworld-wax-rpc.global.binfra.one/v1/chain/get_table_rows', {
    //     'code': 'atomicassets',
    //     'table': 'assets',
    //     'scope': owner,
    //     'json': true,
    //     'index_position': '1',
    //     'key_type': '',
    //     'encode_type': '',
    //     'lower_bound': rpcResponse2.data['next_key'],
    //     'upper_bound': '',
    //     'limit': 10000,
    //     'reverse': false,
    //     'show_payer': false
    //   })
    // }
    // let rpcResponse4 = { data: { rows: [] } }
    // if (rpcResponse3.data['next_key']) {
    //   rpcResponse4 = await axios.post('https://diggersworld-wax-rpc.global.binfra.one/v1/chain/get_table_rows', {
    //     'code': 'atomicassets',
    //     'table': 'assets',
    //     'scope': owner,
    //     'json': true,
    //     'index_position': '1',
    //     'key_type': '',
    //     'encode_type': '',
    //     'lower_bound': rpcResponse2.data['next_key'],
    //     'upper_bound': '',
    //     'limit': 10000,
    //     'reverse': false,
    //     'show_payer': false
    //   })
    // }
    // const mainArray = [...rpcResponse.data.rows, ...rpcResponse2.data.rows, ...rpcResponse3.data.rows, ...rpcResponse4.data.rows]
    //
    // const rpcData = mainArray.filter((item: any) => item['collection_name'] === data.collection_name)
    //
    // const assets = rpcData.filter((item: any) => item['schema_name'] === 'tools')
    //
    // const memberships = rpcData.filter((item: any) => item['schema_name'] === 'membership')
    //
    // const passes = rpcData.filter((item: any) => item['schema_name'] === 'pass')
    //
    // const trolleys = rpcData.filter((item: any) => item['schema_name'] === 'trolley')
    //
    // const scrolls = rpcData.filter((item: any) => item['schema_name'] === 'scrolls')
    //
    // const bags = rpcData.filter((item: any) => item['schema_name'] === 'bags')
    //
    // const territories = rpcData.filter((item: any) => item['schema_name'] === 'territories')
    //
    // let unstakedList = assets.map((asset: any) => {
    //   return {
    //     id: asset.asset_id,
    //     imgLink: '',
    //     selected: false,
    //     template_id: asset.template_id as string,
    //     type: 'tools'
    //   }
    // })
    //
    // memberships.map((membership: any) => {
    //   unstakedList.push({
    //     id: membership.asset_id,
    //     imgLink: '',
    //     selected: false,
    //     template_id: membership.template_id as string,
    //     type: 'member'
    //   })
    // })
    //
    // passes.map((pass: any) => {
    //   unstakedList.push({
    //     id: pass.asset_id,
    //     imgLink: '',
    //     selected: false,
    //     template_id: pass.template_id as string,
    //     type: 'pass'
    //   })
    // })
    //
    // trolleys.map((trolley: any) => {
    //   unstakedList.push({
    //     id: trolley.asset_id,
    //     imgLink: '',
    //     selected: false,
    //     template_id: trolley.template_id as string,
    //     type: 'trolley'
    //   })
    // })
    //
    // scrolls.map((scroll: any) => {
    //   unstakedList.push({
    //     id: scroll.asset_id,
    //     imgLink: '',
    //     selected: false,
    //     template_id: scroll.template_id as string,
    //     type: 'scroll'
    //   })
    // })
    //
    // bags.map((scroll: any) => {
    //   unstakedList.push({
    //     id: scroll.asset_id,
    //     imgLink: '',
    //     selected: false,
    //     template_id: scroll.template_id as string,
    //     type: 'bag'
    //   })
    // })
    //
    // territories.map((scroll: any) => {
    //   unstakedList.push({
    //     id: scroll.asset_id,
    //     imgLink: '',
    //     selected: false,
    //     template_id: scroll.template_id as string,
    //     type: 'territory'
    //   })
    // })
    //
    // unstakedList.sort((a: any, b: any) => {
    //   return a.template_id === b.template_id ? 0 :
    //     a.template_id > b.template_id ? 1 : -1
    // })

    return unstakedList as Array<{ id: string, imgLink: string, selected: boolean, template_id: string }>
  }
}
