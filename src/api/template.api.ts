import axios from 'axios'
import { ExplorerApi } from 'atomicassets'
import { TemplateType } from '../Components/types'
import data from '../data.json'

const api = new ExplorerApi(
  data.apiEndPointUrl,
    'atomicassets',
    { fetch } as any
)

export const TemplateApi = {
    getItems: async () => {
        const templateList: Array<TemplateType> = []
        const response = await axios.post(data.apiGetTableRowsUrl, {
            'code': data.game_account,
            'table': data.templateToolsTable,
            'scope': data.game_account,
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
                        return api.getTemplate(data.collection_name, row.template_id).then((template) => {
                            templateList.push({
                                imgLink: data.baseImgLink + template.immutable_data.img,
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
