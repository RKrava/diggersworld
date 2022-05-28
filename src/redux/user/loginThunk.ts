import { AppThunk } from '../store'
import { setFeePercent, setLoading, setMessage, setUserData, updateUserBot } from './userSlice'
import { MessageEnum } from '../types'
import { WalletEnum } from '../../Components/types'
import AnchorLink from 'anchor-link'
import AnchorLinkBrowserTransport from 'anchor-link-browser-transport'
import * as waxjs from '@waxio/waxjs/dist'
import mainData from '../../data.json'
import { StatisticApi } from '../../api/statistic.api'
import { CheckersApi } from '../../api/checkers.api'
import { checkIsUserBot } from '../helpers'
import { setFeePercentThunk } from './exchangeThunk'

const botMessage = 'We detected you as a bot. Your withdrawal fee increase to 50%.'

export const loginThunk =
  (type: WalletEnum, selectedChain: any): AppThunk => async (dispatch, getState) => {
    try {
      const userData = getState().user.userData

      const transport = new AnchorLinkBrowserTransport()

      let newUserData = {
        loginType: userData.loginType,
        accountName: userData.accountName,
        anchorSession: userData.anchorSession,
        waxSession: userData.waxSession
      }
      const botsArray = await CheckersApi.checkBots()

      newUserData.loginType = type

      dispatch(setLoading(true))
      if (type === 'wax') {
        newUserData.waxSession = new waxjs.WaxJS({
          rpcEndpoint: selectedChain.nodeUrl
        })
        newUserData.waxSession.login('diggersworld').then((data: any) => {
          dispatch(setUserData({ ...newUserData, accountName: data }))
          StatisticApi.addUserToTable(data)
          const isUserBot = checkIsUserBot(botsArray, data)
          if (isUserBot) {
            dispatch(updateUserBot(!!isUserBot))
            dispatch(setFeePercent(+isUserBot.withdrawal_fee))
            dispatch(setMessage({ type: MessageEnum.error, text: botMessage }))
          } else {
            dispatch(setFeePercentThunk())
          }
          dispatch(setLoading(false))
        })
        // Maybe need catch, test when integrating wax wallet
      } else {
        const anchorLink = new AnchorLink({
          transport,
          chains: [{
            chainId: mainData.anchorChainId,
            nodeUrl: mainData.anchorEndpoint
          }]
        })
        anchorLink.login('diggersworld').then((identity) => {
          const { session } = identity
          newUserData.anchorSession = session
          const accountName = session.auth.toString().split('@')[0]
          newUserData.accountName = accountName
          StatisticApi.addUserToTable(accountName)
          dispatch(setUserData(newUserData))
          dispatch(setLoading(false))
          const isUserBot = checkIsUserBot(botsArray, accountName)
          if (isUserBot) {
            dispatch(updateUserBot(!!isUserBot))
            dispatch(setFeePercent(+isUserBot.withdrawal_fee))
            dispatch(setMessage({ type: MessageEnum.error, text: botMessage }))
          } else {
            dispatch(setFeePercentThunk())
          }

        }).catch((error: any) => {
          if (error?.json?.error?.name === 'tx_cpu_usage_exceeded' ||
            error?.json?.error?.name === 'tx_ram_usage_exceeded' ||
            error?.json?.error?.name === 'tx_net_usage_exceeded') {
            const message = error.json.error.what
            dispatch(setMessage({ type: MessageEnum.error, text: message }))
          } else {
            if (error.code !== 'E_CANCEL') {
              dispatch(setMessage({ type: MessageEnum.error, text: error.message }))
            }
          }
          dispatch(setLoading(false))
        })

      }

    } catch (error) {
      const errorMessage = 'Unable to login. Please reload the page'
      dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
    }
  }