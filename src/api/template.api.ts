import axios from 'axios'
import { ExplorerApi } from 'atomicassets'
import { TemplateType } from '../Components/types'

const apiUrl = 'https://testnet.wax.eosdetroit.io/v1/chain/get_table_rows'
const baseImgLink = 'https://ipfs.atomichub.io/ipfs/'
const api = new ExplorerApi(
    'https://test.wax.api.atomicassets.io',
    //"http://wax.api.atomicassets.io",
    'atomicassets',
    { fetch } as any
)

export const TemplateApi = {
    getItems: async () => {
        const templateList: Array<TemplateType> = []
        const response = await axios.post(apiUrl, {
            'code': 'gametestdig1',
            'table': 'toolsconfig',
            'scope': 'gametestdig1',
            'json': true,
            'index_position': '1',
            'key_type': '',
            'encode_type': '',
            'lower_bound': '',
            'upper_bound': '',
            'limit': 100,
            'reverse': false,
            'show_payer': false
        })
        await Promise.all(
            response.data.rows.map(
                (row: {
                    template_id: string;
                    template_name: string;
                    type: string;
                    rarity: string;
                    charged_time: string;
                    durability_consume: string;
                    rewards: Array<number>
                }) => {
                    return new Promise(async (resolve: any) => {
                        return api.getTemplate('testgamedigg', row.template_id).then((template) => {
                            templateList.push({
                                imgLink: baseImgLink + template.immutable_data.img,
                                template_id: row.template_id,
                                template_name: row.template_name,
                                type: row.type,
                                rarity: row.rarity,
                                reward: row.rewards[0],
                                charge_time: row.charged_time,
                                durability_consume: row.durability_consume
                            })
                            resolve()
                        })
                    })
                }
            )
        )
        return templateList
    }
}
