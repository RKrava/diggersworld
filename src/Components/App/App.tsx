import React, { useState } from 'react';
import * as waxjs from '@waxio/waxjs/dist';
import AnchorLink from 'anchor-link';
import AnchorLinkBrowserTransport from 'anchor-link-browser-transport';

import Login from '../Login/Login';
import Main from '../Main/Main';
import Waiting from '../Waiting/Waiting';

import './App.css';

const App = () => {
  const [isLoggined, setIsLogined] = useState(false);
  const [waitingActive, setWaitingActive] = useState(false);
  const [loginInfo, setLoginInfo] = useState({});
  const wax = new waxjs.WaxJS({
    rpcEndpoint: 'https://wax.greymass.com',
  });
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

  const onLogin = (lType: any, uAccount: any) => {
    setLoginInfo({ loginType: lType, userAccount: uAccount });
    setIsLogined(true);
  };

  return (
    <>
      <Waiting active={waitingActive} />
      <Login
        wax={wax}
        anchorLink={anchorLink}
        onLogin={onLogin}
        show={!isLoggined}
      />
      <Main
        wax={wax}
        loginInfo={loginInfo}
        setWaitingActive={setWaitingActive}
      />
    </>
  );
};

export default App;
