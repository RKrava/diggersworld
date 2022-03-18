import "./Inventory.css";
import React, { useEffect, useState } from "react";
import InventoryItem from "./InventoryItem";

export default function InventoryItemList(props) {
  return (
    <div
      className={
        props.type === "staked"
          ? "inventory-container-list inventory-staked-list"
          : "inventory-container-list inventory-unstaked-list"
      }
    >
      {props.items.map((item) => {
        return (
          <InventoryItem
            item={item}
            key={item.id}
            setSelected={props.setSelected}
            type={props.type}
          />
        );
      })}
    </div>
  );
}
