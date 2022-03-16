import React from 'react';
import './Waiting.css';

const Waiting = (props) => {
  return (
    <div className={props.active ? 'modal-wrapper active' : 'modal-wrapper'}>
      <div
        className={props.active ? 'modal-container active' : 'modal-container'}
        onClick={(e) => e.stopPropagation()}
      >
        <p className="popup-waiting-text">Waiting for transaction</p>
        <div className="cssload-loader">
          <div className="cssload-inner cssload-one" />
          <div className="cssload-inner cssload-two" />
          <div className="cssload-inner cssload-three" />
        </div>
      </div>
    </div>
  );
};

export default Waiting;
