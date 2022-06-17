import { AppThunk } from '../store'
import { getAuthData } from '../../Components/helpers'
import { changeExpeditionClaim, setExpeditionData, setLoading, setMessage } from './userSlice'
import { sendTransaction } from '../../api/transact.api'
import { MessageEnum } from '../types'
import { ExpeditionApi } from '../../api/expedition.api'
import { updateGameBalanceThunk } from './balanceThunk'
import data from '../../data.json'
import { getUnStakedListThunk } from './inventoryThunk'

export const expeditionBuildThunk = (): AppThunk =>
  async (dispatch, getState) => {
    try {
      const userData = getState().user.userData
      const expedition = getState().user.expedition

      const action = {
        'account': 'diggerswgame',
        'name': 'build',
        authorization: [getAuthData(userData)],
        'data': {
          'asset_owner': userData.accountName
        }
      }

      dispatch(setLoading(true))

      const transactionHandler = setInterval(async () => {
        const expeditionData = await ExpeditionApi.getExpeditionData()
        const user = expeditionData.find((item: any) => item.owner == userData.accountName)

        if (user.next_action_time > (expedition?.next_action_time || 0)) {
          const payload = {
            asset_id: user.asset_id,
            next_action_time: user.next_action_time,
            build_counter: user.build_counter,
            journey_type: user.journey_type,
            push_counter: user.push_counter
          }
          dispatch(setExpeditionData(payload))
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
              const errorMessage = 'Expedition Build error. Please reload the page'
              dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
            }
          }
          dispatch(setLoading(false))
          clearInterval(transactionHandler)
        })
    } catch (error) {
      dispatch(setLoading(false))
      const errorMessage = 'Expedition Build error. Please reload the page'
      dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
    }
  }

export const expeditionChooseThunk = (isShort: boolean): AppThunk =>
  async (dispatch, getState) => {
    try {
      const userData = getState().user.userData

      const action = {
        'account': 'diggerswgame',
        'name': 'startjourney',
        authorization: [getAuthData(userData)],
        'data': {
          'asset_owner': userData.accountName,
          'short_j': isShort
        }
      }

      dispatch(setLoading(true))

      const transactionHandler = setInterval(async () => {
        const expeditionData = await ExpeditionApi.getExpeditionData()
        const user = expeditionData.find((item: any) => item.owner == userData.accountName)

        if (user.journey_type != '') {
          const payload = {
            asset_id: user.asset_id,
            next_action_time: user.next_action_time,
            build_counter: user.build_counter,
            journey_type: user.journey_type,
            push_counter: user.push_counter
          }
          dispatch(setExpeditionData(payload))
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
              const errorMessage = 'Expedition choose error. Please reload the page'
              dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
            }
          }
          dispatch(setLoading(false))
          clearInterval(transactionHandler)
        })
    } catch (error) {
      dispatch(setLoading(false))
      const errorMessage = 'Expedition choose error. Please reload the page'
      dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
    }
  }

export const expeditionPushThunk = (): AppThunk =>
  async (dispatch, getState) => {
    try {
      const userData = getState().user.userData
      const expedition = getState().user.expedition
      const unStakedList = getState().user.unStakedList
      const expectedTemplateId = data['buy-template-id-small-bag']

      const action = {
        account: data.atomicAssetsAccountName,
        name: data.transferActionName,
        authorization: [getAuthData(userData)],
        data: {
          from: userData.accountName,
          to: data.game_account,
          asset_ids: [unStakedList.find(item => item.template_id == expectedTemplateId)?.id],
          memo: 'push'
        }
      }

      dispatch(setLoading(true))

      const transactionHandler = setInterval(async () => {
        const expeditionData = await ExpeditionApi.getExpeditionData()
        const user = expeditionData.find((item: any) => item.owner == userData.accountName)

        if (user.next_action_time > (expedition?.next_action_time || 0)) {
          const payload = {
            asset_id: user.asset_id,
            next_action_time: user.next_action_time,
            build_counter: user.build_counter,
            journey_type: user.journey_type,
            push_counter: user.push_counter
          }
          dispatch(setExpeditionData(payload))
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
              const errorMessage = 'Expedition push error. Please reload the page'
              dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
            }
          }
          dispatch(setLoading(false))
          clearInterval(transactionHandler)
        })
    } catch (error) {
      dispatch(setLoading(false))
      const errorMessage = 'Expedition push error. Please reload the page'
      dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
    }
  }

export const expeditionLuckThunk = (): AppThunk =>
  async (dispatch, getState) => {
    try {
      const userData = getState().user.userData
      const expedition = getState().user.expedition

      const action = {
        account: 'diggerswgame',
        name: 'pushrisky',
        authorization: [getAuthData(userData)],
        data: {
          'asset_owner': userData.accountName
        }
      }

      dispatch(setLoading(true))

      const transactionHandler = setInterval(async () => {
        const expeditionData = await ExpeditionApi.getExpeditionData()
        const user = expeditionData.find((item: any) => item.owner == userData.accountName)

        if (user.next_action_time > (expedition?.next_action_time || 0)) {
          const payload = {
            asset_id: user.asset_id,
            next_action_time: user.next_action_time,
            build_counter: user.build_counter,
            journey_type: user.journey_type,
            push_counter: user.push_counter
          }
          dispatch(setExpeditionData(payload))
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
              const errorMessage = 'Expedition luck error. Please reload the page'
              dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
            }
          }
          dispatch(setLoading(false))
          clearInterval(transactionHandler)
        })
    } catch (error) {
      dispatch(setLoading(false))
      const errorMessage = 'Expedition luck error. Please reload the page'
      dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
    }
  }


export const expeditionClaimThunk = (): AppThunk =>
  async (dispatch, getState) => {
    try {
      const userData = getState().user.userData
      const expedition = getState().user.expedition

      const action = {
        account: 'diggerswgame',
        name: 'claimjourney',
        authorization: [getAuthData(userData)],
        data: {
          'asset_owner': userData.accountName
        }
      }

      dispatch(setLoading(true))

      const transactionHandler = setInterval(async () => {
        const expeditionData = await ExpeditionApi.getExpeditionData()
        const user = expeditionData.find((item: any) => item.owner == userData.accountName)

        if (user.journey_type != expedition.journey_type) {
          const payload = {
            asset_id: user.asset_id,
            next_action_time: user.next_action_time,
            build_counter: user.build_counter,
            journey_type: user.journey_type,
            push_counter: user.push_counter
          }
          dispatch(setExpeditionData(payload))
          dispatch(updateGameBalanceThunk())
          dispatch(changeExpeditionClaim({ type: expedition.journey_type }))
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
              const errorMessage = 'Expedition luck error. Please reload the page'
              dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
            }
          }
          dispatch(setLoading(false))
          clearInterval(transactionHandler)
        })
    } catch (error) {
      dispatch(setLoading(false))
      const errorMessage = 'Expedition luck error. Please reload the page'
      dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
    }
  }