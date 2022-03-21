import './LoginChoose.css';
import React, { FC, useState } from 'react';
import Waiting from '../Waiting/Waiting';
import AnchorLink from 'anchor-link';
import waxImg from '../../img/wax-primary-logo.png';
import anchorImg from '../../img/anchor.png';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import AnchorLinkBrowserTransport from 'anchor-link-browser-transport';
import { setUserData } from "../../redux/user/userSlice";
import { WalletEnum } from "../types";

type LoginChoosePropsType = {
  active: boolean,
  setActive: (isActive: boolean) => void
}

const LoginChoose: FC<LoginChoosePropsType> = ({ active, setActive }) => {
  const [isFetching, changeFetching] = useState(false);
  const userData = useSelector((state: RootState) => state.user.userData);

  const dispatch = useDispatch();

  const transport = new AnchorLinkBrowserTransport();
  const anchorLink = new AnchorLink({
    transport,
    chains: [
      {
        //chainId: '1064487b3cd1a897ce03ae5b6a865651747e2e152090f99c1d19d44e01aea5a4',
        //nodeUrl: 'https://wax.greymass.com',
        chainId:
          'f16b1833c747c43682f4386fca9cbb327929334a762755ebec17f6f23c9b8a12',
        nodeUrl: 'https://waxtestnet.greymass.com',
      },
    ],
  });

  const login = async (type: WalletEnum) => {
    setTimeout(() => {
      changeFetching(false);
    }, 40000);

    let newUserData = {
      loginType: userData.loginType,
      accountName: userData.accountName,
      anchorSession: userData.anchorSession,
      waxSession: userData.waxSession
    };

    newUserData.loginType = type;

    if (type === 'wax') {
      changeFetching(true);
      newUserData.accountName = await newUserData.waxSession.login();
    } else {
      changeFetching(true);
      const identity = await anchorLink.login('diggersworld');
      const { session } = identity;
      newUserData.anchorSession = session;
      newUserData.accountName = session.auth.toString().split('@')[0];
    }

    dispatch(setUserData(newUserData));
    changeFetching(false);
  };

  return isFetching ? (
    <Waiting active={true} />
  ) : (
    <div
      className={active ? 'modal-wrapper active' : 'modal-wrapper'}
      onClick={() => setActive(false)}
    >
      <div
        className={active ? 'modal-container active' : 'modal-container'}
        onClick={(e) => e.stopPropagation()}
      >
        <p className='login-choose-header'>Select wallet</p>
        <button className='login-choose-button' onClick={() => login(WalletEnum.wax)}>
          <img
            className='login-button--img'
            src={waxImg}
            alt='wax-cloud-wallet'
          />
          <p className='login-button--text'>Wax Wallet</p>
        </button>
        <button className='login-choose-button' onClick={() => login(WalletEnum.anchor)}>
          <img
            className='login-button--img'
            id='login-img-anchor'
            src={anchorImg}
            alt='anchor'
          />
          <p className='login-button--text'>Anchor</p>
        </button>
      </div>
    </div>
  );
};

export default LoginChoose;
