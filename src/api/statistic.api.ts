import { httpClient } from '../Components/App/App'

export const StatisticApi = {
  addUserToTable: async (accountName: string) => {
    return httpClient.post('/new', {
      wallet: accountName
    })
  },
  updateUserStatistic: async (accountName: string, type: string) => {
    return httpClient.put(`/update/${accountName}`, {
      type: type
    })
  }
}
