import "./Inventory.css";
import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { ExplorerApi, RpcApi } from "atomicassets";
import InventoryItemList from "./InventoryItemList";
import { getStaked, getUnstaked, unstake, stake } from "./helpers";

export default function Inventory({ userAccount, active, setActive }) {
  const [staked, setStaked] = useState([]);
  const [unstaked, setUnstaked] = useState([]);

  const updateInventory = async () => {
    setUnstaked(await getUnstaked());
    setStaked(await getStaked());
  };

  const setSelected = function (id, type) {
    if (type === "staked") {
      setStaked(
        staked.map((item) => {
          if (item.id === id) {
            item.selected = !item.selected;
          }
          return item;
        })
      );
    } else {
      setUnstaked(
        unstaked.map((item) => {
          if (item.id === id) {
            item.selected = !item.selected;
          }
          return item;
        })
      );
    }
  };

  useEffect(() => {
    updateInventory();
  }, []);

  return (
    <div
      className={active ? "modal-wrapper active" : "modal-wrapper"}
      onClick={() => setActive(false)}
    >
      <div
        className={
          active
            ? "modal-inventory-container modal-container active"
            : "modal-inventory-container modal-container"
        }
        onClick={(e) => e.stopPropagation()}
      >
        <div className="inventory-wrapper">
          <div className="inventory-container">
            <InventoryItemList
              setSelected={setSelected}
              type="staked"
              items={staked}
            />
            <InventoryItemList
              setSelected={setSelected}
              type="unstaked"
              items={unstaked}
            />
          </div>
          <div className="button-container">
            <Button
              onClick={() => unstake(staked, userAccount, updateInventory)}
              className="inventory-button unstake-button"
              variant="primary"
            >
              Unstake
            </Button>
            <Button
              onClick={() => stake(unstaked, userAccount, updateInventory)}
              className="inventory-button stake-button"
              variant="primary"
            >
              Stake
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
