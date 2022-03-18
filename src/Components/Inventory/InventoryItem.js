import "./Inventory.css";
import React, { useEffect, useState } from "react";

export default function InventoryItem(props) {
  return (
    <div
      className={
        props.item.selected ? "inventory-item selected" : "inventory-item"
      }
      onClick={() => {
        props.setSelected(props.item.id, props.type);
      }}
    >
      <img className="inventory-item-img" src={props.item.imgLink} />
    </div>
  );
}
