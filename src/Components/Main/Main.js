import React, { useEffect } from "react";
import "./Main.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Button } from "react-bootstrap";
import Exchange from "../Exchange/Exchange";
import Inventory from "../Inventory/Inventory";
import Craft from "../Craft/Craft";
import axios from "axios";

export default function Main(props) {
  const userBalanceUrl =
    "https://testnet.wax.eosdetroit.io/v1/chain/get_currency_balance";
  const gameBalanceUrl =
    "https://testnet.wax.eosdetroit.io/v1/chain/get_table_rows";

  let [accountName, setAccountName] = React.useState("");
  let [exchangeActive, setExchangeActive] = React.useState(false);
  let [inventoryActive, setInventoryActive] = React.useState(false);
  let [craftActive, setCraftActive] = React.useState(false);
  let [userBalance, setUserBalance] = React.useState({
    iron: 0,
    sulf: 0,
    oil: 0,
  });
  let [gameBalance, setGameBalance] = React.useState({
    iron: 0,
    sulf: 0,
    oil: 0,
  });

  const exchangeShow = function () {
    updateUserBalance();
    setExchangeActive(true);
  };

  let getUserName = function () {
    return props.loginInfo.loginType === "wax"
      ? props.loginInfo.userAccount
      : props.loginInfo.userAccount.auth.toString().split("@")[0];
  };

  let updateUserBalance = function () {
    if (!props.loginInfo.userAccount) {
      return null;
    }

    axios
      .all([
        axios.post(userBalanceUrl, {
          code: "kirillllllll",
          account: getUserName(),
          symbol: "IRON",
        }),
        axios.post(userBalanceUrl, {
          code: "kirillllllll",
          account: getUserName(),
          symbol: "SULF",
        }),
        axios.post(userBalanceUrl, {
          code: "kirillllllll",
          account: getUserName(),
          symbol: "OIL",
        }),
      ])
      .then((response) => {
        setUserBalance({
          iron: parseFloat(response[0].data[0].slice(0, 6)),
          sulf: parseFloat(response[1].data[0].slice(0, 6)),
          oil: parseFloat(response[2].data[0].slice(0, 6)),
        });
      });
  };

  let updateGameBalance = function () {
    if (!props.loginInfo.userAccount) {
      return null;
    }

    axios
      .post(gameBalanceUrl, {
        code: "gametestdig1",
        table: "balance1",
        scope: "gametestdig1",
        json: true,
        index_position: "1",
        key_type: "",
        encode_type: "",
        lower_bound: getUserName(),
        upper_bound: getUserName(),
        limit: 10,
        reverse: false,
        show_payer: false,
      })
      .then((response) => {
        let balanceArray = response.data.rows[0].balance;
        setGameBalance({
          iron: parseFloat(balanceArray[1].slice(0, 6)),
          sulf: parseFloat(balanceArray[2].slice(0, 6)),
          oil: parseFloat(balanceArray[0].slice(0, 6)),
        });
      });
  };

  useEffect(() => {
    setAccountName(
      props.loginInfo.loginType === "anchor"
        ? props.loginInfo.userAccount.auth.toString()
        : props.loginInfo.userAccount
    );
    updateUserBalance();
    updateGameBalance();
  }, [props.loginInfo]);

  return (
    <div className="main-container">
      <div className="avatar-container">
        <h4>{accountName}</h4>
      </div>
      <div className="tokens-container">
        <div className="token-content" id="token-sulf">
          <p className="token-number">Sulfur: {gameBalance.sulf}</p>
        </div>
        <div className="token-content" id="token-iron">
          <p className="token-number">Iron: {gameBalance.iron}</p>
        </div>
        <div className="token-content" id="token-oil">
          <p className="token-number">Oil: {gameBalance.oil}</p>
        </div>
      </div>
      <div className="controls-container">
        <Exchange
          active={exchangeActive}
          setActive={setExchangeActive}
          userBalance={userBalance}
          gameBalance={gameBalance}
          wax={props.wax}
          anchorLink={props.anchorLink}
          userAccount={props.loginInfo.userAccount}
          updateGameBalance={updateGameBalance}
          updateUserBalance={updateUserBalance}
        />
        <Inventory active={inventoryActive} setActive={setInventoryActive} />
        <Craft active={craftActive} setActive={setCraftActive} />
        <Button
          className="control-button"
          onClick={() => setInventoryActive(true)}
          variant="primary"
        >
          Inventory
        </Button>
        <Button
          className="control-button"
          onClick={() => setCraftActive(true)}
          variant="primary"
        >
          Craft
        </Button>
        <Button
          className="control-button"
          onClick={() => exchangeShow()}
          variant="primary"
        >
          Exchange
        </Button>
      </div>
    </div>
  );
}
