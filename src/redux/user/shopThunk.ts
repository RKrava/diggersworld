import { AppThunk } from '../store'
import { changeUserStatus, setGameBalance, setLoading, setMessage, setUnStakedList } from './userSlice'
import { MessageEnum } from '../types'
import data from '../../data.json'
import { getAuthData } from '../../Components/helpers'
import { sendTransaction } from '../../api/transact.api'
import { InventoryApi } from '../../api/inventory.api'
import { updateGameBalanceThunk } from './balanceThunk'
import { BalanceApi } from '../../api/balance.api'
import { getUnStakedListThunk } from './inventoryThunk'

export const shopThunk = (item: any): AppThunk =>
  async (dispatch, getState) => {
    try {
      if (!item.templateId) return
      const userData = getState().user.userData
      const oldGameBalance = getState().user.gameBalance

      const action = {
        account: data.game_account,
        name: 'buy',
        authorization: [getAuthData(userData)],
        data: {
          player: userData.accountName,
          template_id: item.templateId
        }
      }
      dispatch(setLoading(true))

      const transactionHandler = setInterval(async () => {
        const newGameBalanceResp = await BalanceApi.updateGameBalance(userData.accountName)
        const balanceArray = newGameBalanceResp.data.rows.length === 0
          ? ['0', '0', '0']
          : newGameBalanceResp.data.rows[0].balance
        const newGameBalance = {
          iron: parseFloat(balanceArray[1].slice(0, 6)),
          sulf: parseFloat(balanceArray[2].slice(0, 6)),
          diamond: parseFloat(balanceArray[0].slice(0, 6)),
          emerald: parseFloat(balanceArray[3].slice(0, 6)),
          sapphire: parseFloat(balanceArray[4].slice(0, 6)),
          ruby: parseFloat(balanceArray[5].slice(0, 6))
        }
        if (
          oldGameBalance.diamond > newGameBalance.diamond ||
          oldGameBalance.sulf > newGameBalance.sulf ||
          oldGameBalance.iron > newGameBalance.iron ||
          oldGameBalance.emerald > newGameBalance.emerald ||
          oldGameBalance.sapphire > newGameBalance.sapphire ||
          oldGameBalance.ruby > newGameBalance.ruby
        ) {
          dispatch(setGameBalance(newGameBalance))
          dispatch(getUnStakedListThunk())
          dispatch(updateGameBalanceThunk())
          dispatch(setLoading(false))
          clearInterval(transactionHandler)
        }
      }, 1000)

      sendTransaction(userData, action)
        .catch((error: any) => {
          if (error?.json?.error?.name === 'tx_cpu_usage_exceeded' ||
            error?.json?.error?.name === 'tx_ram_usage_exceeded' ||
            error?.json?.error?.name === 'tx_net_usage_exceeded') {

            const message = error.json.error.what
            dispatch(setMessage({ type: MessageEnum.error, text: message }))
          } else {
            if (error.code !== 'E_CANCEL') {
              const errorMessage = 'Buy error'
              dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
            }
          }
          dispatch(setLoading(false))
          clearInterval(transactionHandler)
        })
    } catch (error) {
      dispatch(setLoading(false))
      const errorMessage = 'Buy error'
      dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
    }
  }
