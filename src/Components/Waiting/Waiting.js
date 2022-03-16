import "./Waiting.css";
import React from "react";

export default function Waiting(props) {
  return (
    <div className={props.active ? "modal-wrapper active" : "modal-wrapper"}>
      <div
        className={props.active ? "modal-container active" : "modal-container"}
        onClick={(e) => e.stopPropagation()}
      >
        <p className="popup-waiting-text">Waiting for transaction</p>
        <div className="cssload-loader">
          <div className="cssload-inner cssload-one"></div>
          <div className="cssload-inner cssload-two"></div>
          <div className="cssload-inner cssload-three"></div>
        </div>
      </div>
    </div>
  );
}
