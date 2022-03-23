import axios from 'axios'
import { ExplorerApi } from 'atomicassets'
import { InventoryItemType } from '../Components/types'

const stakedUrl =
    'https://testnet.wax.eosdetroit.io/v1/chain/get_table_rows'
const baseImgLink = 'https://ipfs.atomichub.io/ipfs/'
const api = new ExplorerApi(
    'https://test.wax.api.atomicassets.io',
    //"http://wax.api.atomicassets.io",
    'atomicassets',
    { fetch } as any,
)

export const InventoryApi = {
    getStakedList: async (lowerBound: string) => {
        const baseImgLink = 'https://ipfs.atomichub.io/ipfs/'
        const stakedList: Array<InventoryItemType> = []
        const api = new ExplorerApi(
            'https://test.wax.api.atomicassets.io',
            //"http://wax.api.atomicassets.io",
            'atomicassets',
            { fetch } as any,
        )
        const response = await axios.post(stakedUrl, {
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
        })
        await Promise.all(
            response.data.rows.map((row: { asset_id: string, durability: Number, next_mine: number }) => {
                return new Promise(async (resolve: any) => {
                    return api.getAsset(row.asset_id).then((asset) => {
                        stakedList.push({
                            id: asset.asset_id,
                            imgLink: baseImgLink + asset.data.img,
                            selected: false,
                            durability: row.durability,
                            nextMine: new Date(row.next_mine * 1000),
                            //lastMinedT: row.lastMinedT,
                        })
                        resolve()
                    })
                })
            }))
        return stakedList
    },
    getUnStakedList: async (owner: string) => {
        const assets = await api.getAssets({
            owner: 'romatester11',
            collection_name: 'testgamedigg',
        })

        return assets.map((asset) => {
            return ({
                id: asset.asset_id,
                imgLink: baseImgLink + asset.data.img,
                selected: false,
            })
        })
    },
}