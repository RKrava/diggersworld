import React, { useEffect } from "react";
import './Main.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button } from "react-bootstrap";
import Exchange from "../Exchange/Exchange";
import Inventory from "../Inventory/Inventory";
import Craft from "../Craft/Craft";
import axios from 'axios'

export default function Main(props) {
  const userBalanceUrl = 'https://testnet.wax.eosdetroit.io/v1/chain/get_currency_balance';

  let [accountName, setAccountName] = React.useState('');
  let [exchangeActive, setExchangeActive] = React.useState(false);
  let [inventoryActive, setInventoryActive] = React.useState(false);
  let [craftActive, setCraftActive] = React.useState(false);
  let [userBalance, setUserBalance] = React.useState({iron: 0, sulf: 0, oil: 0});

  let updateUserBalance = function() {
    axios.all([
      axios.post(userBalanceUrl, 
        {
          "code": "kirillllllll",
          "account": "gametestdig1",
          "symbol": "IRON"
        }),
      axios.post(userBalanceUrl, 
      {
          "code": "kirillllllll",
          "account": "gametestdig1",
          "symbol": "SULF"
      }),
      axios.post(userBalanceUrl, 
      {
        "code": "kirillllllll",
        "account": "gametestdig1",
        "symbol": "OIL"
      })
    ])
    .then((response) => {
      setUserBalance({iron: response[0].data[0], sulf: response[1].data[0], oil: response[2].data[0]});
    });
  };

  useEffect(() => {
    setAccountName(props.loginInfo.userAccount);
    updateUserBalance();
  }, [props.loginInfo]);

  return (
    <div className='main-container'>
      <div className='avatar-container'>
        <h4>{accountName}</h4>
      </div>
      <div className="tokens-container">
        <div className="token-content" id="token-sulf"><p className="token-number">{userBalance.sulf}</p></div>
        <div className="token-content" id="token-iron"><p className="token-number">{userBalance.iron}</p></div>
        <div className="token-content" id="token-oil"><p className="token-number">{userBalance.oil}</p></div>
      </div>
        <div className='controls-container'>
          <Exchange
            active={exchangeActive}
            setActive={setExchangeActive}/>
          <Inventory
            active={inventoryActive}
            setActive={setInventoryActive}/>
          <Craft
            active={craftActive}
            setActive={setCraftActive}/>
          <Button className="control-button" onClick = {() => setInventoryActive(true)} variant="primary">Inventory</Button>
          <Button className="control-button" onClick = {() => setCraftActive(true)} variant="primary">Craft</Button>
          <Button className="control-button" onClick = {() => setExchangeActive(true)} variant="primary">Exchange</Button>
      </div>
    </div>)
}


