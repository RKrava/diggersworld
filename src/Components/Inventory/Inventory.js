import './Inventory.css';
import React from 'react';

const Inventory = (props) => {
  return (
    <div className={props.active ? 'modal-wrapper active' : 'modal-wrapper'} onClick={() => props.setActive(false)}>
      <div className={props.active ? 'modal-container active' : 'modal-container'} onClick={e => e.stopPropagation()}>
        Inventory
      </div>
    </div>
  );
};

export default Inventory;