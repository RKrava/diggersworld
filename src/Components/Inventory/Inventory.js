import './Inventory.css';
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Inventory(props) {
  return (
    <div
      className={props.active ? 'modal-wrapper active' : 'modal-wrapper'}
      onClick={() => props.setActive(false)}
    >
      <div
        className={
          props.active
            ? 'modal-inventory-container modal-container active'
            : 'modal-inventory-container modal-container'
        }
        onClick={(e) => e.stopPropagation()}
      >
        <div className="inventory-wrapper">
          <div className="inventory-container inventory-equipped-list"></div>
          <div className="inventory-container inventory-equipment-list"></div>
        </div>
      </div>
    </div>
  );
}
