import './App.css';
import Login from '../Login/Login';
import React from "react";
import Main from '../Main/Main';
import * as waxjs from "@waxio/waxjs/dist";
import AnchorLink from 'anchor-link'
import AnchorLinkBrowserTransport from 'anchor-link-browser-transport'

function App() {
  let [isLoggined, setIsLogined] = React.useState(false);
  let [loginInfo, setLoginInfo] = React.useState({});
  let [wax, setWax] = React.useState(new waxjs.WaxJS({
    rpcEndpoint: 'https://wax.greymass.com'
  }));
  let [transport, setTransport] = React.useState(new AnchorLinkBrowserTransport());
  let [anchorLink, setLink] = React.useState(new AnchorLink({
    transport,
    chains: [{
        chainId: '1064487b3cd1a897ce03ae5b6a865651747e2e152090f99c1d19d44e01aea5a4',
        nodeUrl: 'https://wax.greymass.com',
    }]
  }));

  function onLogin(lType, uAccount) {
    setLoginInfo({loginType: lType, userAccount: uAccount})
    setIsLogined(true);
  };

  return (
    <>
      <Login wax={wax} anchorLink={anchorLink} onLogin={onLogin} show={!isLoggined}/>
      <Main wax={wax} loginInfo={loginInfo}/>
    </>
  );
}

export default App;
