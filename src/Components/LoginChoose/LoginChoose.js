import "./LoginChoose.css";
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import waximg from "../../img/wax-primary-logo.png";
import anchorimg from "../../img/anchor.png";

export default function LoginChoose(props) {
  let userAccount = undefined;

  async function login(type) {
    if (type === "wax") {
      userAccount = await props.wax.login();
    } else {
      const identity = await props.anchorLink.login("diggersworld");
      const { session } = identity;
      userAccount = session;
    }
    props.onLogin(type, userAccount);
  }

  return (
    <div
      className={props.active ? "modal-wrapper active" : "modal-wrapper"}
      onClick={() => props.setActive(false)}
    >
      <div
        className={props.active ? "modal-container active" : "modal-container"}
        onClick={(e) => e.stopPropagation()}
      >
        <p className="login-choose-header">Select wallet</p>
        <button className="login-choose-button" onClick={() => login("wax")}>
          <img
            className="login-button--img"
            src={waximg}
            alt="wax-cloud-wallet"
          />
          <p className="login-button--text">Wax Wallet</p>
        </button>
        <button className="login-choose-button" onClick={() => login("anchor")}>
          <img
            className="login-button--img"
            id="login-img-anchor"
            src={anchorimg}
            alt="anchor"
          />
          <p className="login-button--text">Anchor</p>
        </button>
      </div>
    </div>
  );
}
