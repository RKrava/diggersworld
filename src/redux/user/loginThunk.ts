import { AppThunk } from '../store'
import { setLoading, setMessage, setUserData, updateRpcEndpoint } from './userSlice'
import { MessageEnum } from '../types'
import { WalletEnum } from '../../Components/types'
import AnchorLink from 'anchor-link'
import AnchorLinkBrowserTransport from 'anchor-link-browser-transport'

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

      newUserData.loginType = type

      dispatch(setLoading(true))
      
      dispatch(updateRpcEndpoint({ link: selectedChain.nodeUrl }))
      if (type === 'wax') {
        newUserData.waxSession.login('diggersworld').then((data: any) => {
          dispatch(setUserData({ ...newUserData, accountName: data }))
          dispatch(setLoading(false))
        })
        // Maybe need catch, test when integrating wax wallet
      } else {
        const anchorLink = new AnchorLink({
          transport,
          chains: [selectedChain]
        })
        anchorLink.login('diggersworld').then((identity) => {
          const { session } = identity
          newUserData.anchorSession = session
          newUserData.accountName = session.auth.toString().split('@')[0]
          dispatch(setUserData(newUserData))
          dispatch(setLoading(false))

        }).catch((error: any) => {
          if (error.code !== 'E_CANCEL') {
            dispatch(setMessage({ type: MessageEnum.error, text: error.message }))
          }
          dispatch(setLoading(false))
        })

      }

    } catch (error) {
      const errorMessage = 'Unable to login. Please reload the page'
      dispatch(setMessage({ type: MessageEnum.error, text: errorMessage }))
    }
  }